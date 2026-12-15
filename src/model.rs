use crate::Result;
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};

#[derive(Serialize, Deserialize, Debug)]
pub struct Link {
    #[serde(default)]
    pub id: String,
    pub wallet: String,
    pub title: String,
    pub base_url: String,
    pub min_bet: u64,
    pub max_bet: u64,
    pub multiplier: f64,
    pub chance: f64,
    #[serde(default)]
    pub haircut: f64,
    #[serde(default = "enabled")]
    pub disposable: bool,
    #[serde(default)]
    pub open_time: u64,
}

impl Link {
    pub fn validate(&self, wallets: &[Value]) -> Result<()> {
        if !wallets.iter().any(|w| w["value"] == self.wallet) {
            return Err("Select an owned Lightning wallet.");
        }
        if self.title.trim().is_empty()
            || self.title.len() > 128
            || self.title.chars().any(char::is_control)
        {
            return Err("Use a title of 1 to 128 bytes.");
        }
        if !origin(&self.base_url) {
            return Err("Use the LNbits HTTPS origin.");
        }
        if self.min_bet == 0 || self.max_bet < self.min_bet || self.max_bet > 2_100_000_000_000_000
        {
            return Err("Invalid bet range.");
        }
        if !(1.5..=20.).contains(&self.multiplier)
            || !(0.0..=100.0).contains(&self.haircut)
            || !(0.0..=100.0).contains(&self.chance)
        {
            return Err("Invalid multiplier, haircut or chance.");
        }
        hundredths(self.chance)?;
        hundredths(self.multiplier)?;
        self.prize(self.max_bet * 1000)?;
        Ok(())
    }

    pub fn prize(&self, msat: u64) -> Result<u64> {
        if !msat.is_multiple_of(1000) || !(self.min_bet..=self.max_bet).contains(&(msat / 1000)) {
            return Err("Choose a whole number of sats in the advertised range.");
        }
        let sats = (msat / 1000)
            .checked_mul(hundredths(self.multiplier)?)
            .ok_or("Prize overflow.")?
            / 100;
        sats.checked_mul(1000)
            .filter(|v| *v > 0 && *v <= i64::MAX as u64)
            .ok_or("Prize out of range.")
    }

    pub fn metadata(&self) -> String {
        json!([[
            "text/plain",
            format!(
                "{} (Chance: {}%, Multiplier: {})",
                self.title, self.chance, self.multiplier
            )
        ]])
        .to_string()
    }
}

#[derive(Serialize, Deserialize, Debug, PartialEq, Eq, Clone, Copy)]
#[serde(rename_all = "snake_case")]
pub enum State {
    Creating,
    Waiting,
    Lost,
    Won,
    Reserved,
    Pending,
    Paid,
    Expired,
}

#[derive(Serialize, Deserialize, Debug, PartialEq, Eq)]
pub struct Bet {
    pub id: String,
    pub link_id: String,
    pub wallet: String,
    pub base_url: String,
    pub receipt_hash: String,
    pub amount_msat: u64,
    pub prize_msat: u64,
    pub payment_hash: String,
    pub threshold: u64,
    pub roll: i16,
    pub state: State,
    pub k1: String,
    pub payout_hash: String,
    pub checking_id: String,
}

impl Bet {
    pub fn new(id: String, link: &Link, receipt_hash: String, amount_msat: u64) -> Result<Self> {
        Ok(Self {
            id,
            link_id: link.id.clone(),
            wallet: link.wallet.clone(),
            base_url: link.base_url.clone(),
            receipt_hash,
            amount_msat,
            prize_msat: link.prize(amount_msat)?,
            payment_hash: String::new(),
            threshold: hundredths(link.chance)?,
            roll: -1,
            state: State::Creating,
            k1: String::new(),
            payout_hash: String::new(),
            checking_id: String::new(),
        })
    }

    pub fn check_event(&self, event: &Value) -> Result<()> {
        if event["extension"] != "satroll"
            || event["walletId"] != self.wallet
            || event["amount"] != self.amount_msat
            || event["extra"]["source_id"] != self.id
            || event["paymentHash"] != self.payment_hash
            || event["status"] != "success"
            || event["pending"] != false
            || self.payment_hash.is_empty()
        {
            return Err("Unrelated settlement.");
        }
        Ok(())
    }

    pub fn draw(&mut self, amount: i64, roll: u8, k1: String) -> Result<()> {
        if amount <= 0 || amount as u64 != self.amount_msat || roll > 100 || !is_hash(&k1) {
            return Err("Invalid settlement.");
        }
        if self.state != State::Waiting || self.roll != -1 {
            return Err("Already processed.");
        }
        self.roll = roll as i16;
        if u64::from(roll) * 100 < self.threshold {
            self.k1 = k1;
            self.state = State::Won;
        } else {
            self.state = State::Lost;
        }
        Ok(())
    }

    pub fn authorize(&self, key: &str) -> Result<()> {
        if self.state != State::Won || !is_hash(key) || key != self.k1 {
            return Err("Invalid or spent withdrawal.");
        }
        Ok(())
    }

    pub fn reserve(&mut self, key: &str, hash: &str, amount: u64) -> Result<()> {
        self.authorize(key)?;
        if amount != self.prize_msat || !is_hash(hash) || hash == self.payment_hash {
            return Err("Use a fresh invoice for the exact prize.");
        }
        self.state = State::Reserved;
        self.payout_hash = hash.to_owned();
        self.checking_id.clear();
        Ok(())
    }

    // Only an outgoing response can establish a trusted checking ID. A later
    // refresh by hash alone could refer to an incoming invoice on this wallet.
    pub fn confirm(&mut self, receipt: Payout<'_>) -> Result<()> {
        if !matches!(self.state, State::Reserved | State::Pending)
            || self.payout_hash != receipt.hash
            || receipt.amount != self.prize_msat
            || receipt.checking.is_empty()
            || (self.state == State::Pending && self.checking_id != receipt.checking)
        {
            return Err("Unconfirmed payout. Do not retry.");
        }
        self.state = match (receipt.status, receipt.success, receipt.pending) {
            ("success", true, false) => State::Paid,
            ("pending", false, true) => State::Pending,
            ("failed", false, false) => State::Won,
            _ => return Err("Unconfirmed payout. Do not retry."),
        };
        self.checking_id = receipt.checking.into();
        Ok(())
    }
}

pub struct Payout<'a> {
    pub hash: &'a str,
    pub checking: &'a str,
    pub amount: u64,
    pub status: &'a str,
    pub success: bool,
    pub pending: bool,
}

pub fn is_hash(s: &str) -> bool {
    s.len() == 64 && s.bytes().all(|b| b.is_ascii_hexdigit())
}

// Maintain the original inclusive randint(0,100) distribution. Reject the
// incomplete tail instead of reducing every random byte modulo 101.
pub fn sample(bytes: &str) -> Option<u8> {
    bytes
        .as_bytes()
        .chunks_exact(2)
        .filter_map(|pair| u8::from_str_radix(std::str::from_utf8(pair).ok()?, 16).ok())
        .find(|&b| b < 202)
        .map(|b| b % 101)
}

fn enabled() -> bool {
    true
}

fn hundredths(n: f64) -> Result<u64> {
    let scaled = n * 100.;
    if !n.is_finite() || n < 0. || (scaled - scaled.round()).abs() > 1e-8 {
        return Err("Use at most two decimal places.");
    }
    Ok(scaled.round() as u64)
}

fn origin(value: &str) -> bool {
    let https = value.starts_with("https://");
    let Some(host) = value
        .strip_prefix("https://")
        .or_else(|| value.strip_prefix("http://"))
    else {
        return false;
    };
    let (host, port) = host
        .rsplit_once(':')
        .map_or((host, None), |(h, p)| (h, Some(p)));
    if port.is_some_and(|p| p.parse::<u16>().unwrap_or(0) == 0) || host.len() > 253 {
        return false;
    }
    let local = matches!(host, "127.0.0.1" | "localhost" | "[::1]") || host.ends_with(".onion");
    (https || local)
        && (host == "[::1]"
            || host.split('.').all(|part| {
                !part.is_empty()
                    && part.len() <= 63
                    && !part.starts_with('-')
                    && !part.ends_with('-')
                    && part.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
            }))
}
