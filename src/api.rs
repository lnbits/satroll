use crate::{
    Result,
    host::*,
    lnbits::extension::{host as wit, utils_lightning as lightning},
    model::*,
};
use serde_json::{Value, json};
use std::fmt::Write;

pub fn list_wallets(_: Value) -> Result {
    Ok(json!(wallets()))
}
pub fn links(v: Value) -> Result {
    let filter = match v["wallet"].as_str() {
        Some(id) if v["allWallets"] != "true" => json!({"wallet":id}),
        _ => json!({}),
    };
    Ok(json!(
        list::<Link>("links", filter)?
            .iter()
            .map(details)
            .collect::<Vec<_>>()
    ))
}
pub fn read_link(v: Value) -> Result {
    Ok(details(&link(&v)?))
}
pub fn create_link(v: Value) -> Result {
    save(v, None)
}
pub fn update_link(v: Value) -> Result {
    let old = link(&v)?;
    save(v, Some(old))
}
pub fn delete_link(v: Value) -> Result {
    // Bets carry an immutable wallet and terms so deletion cannot invalidate a prize.
    remove("links", &link(&v)?.id)?;
    Ok(Value::Null)
}
pub fn withdraw_check(v: Value) -> Result {
    let id = key(&v, "the_hash")?;
    let reference = key(&v, "lnurl_id")?;
    let _: Link = get("links", reference)?;
    transaction(|tx| {
        let seen = exists_in("checks", id, Some(tx));
        if seen {
            let previous: Value = get_in("checks", id, Some(tx))?;
            if previous["lnurl_id"] != reference {
                return Err("Hash belongs to another link.");
            }
        } else {
            set_in("checks", &json!({"id":id,"lnurl_id":reference}), Some(tx))?;
        }
        Ok(json!({"lnurl":true,"hash":seen}))
    })
}

pub fn display(v: Value) -> Result {
    let l = link(&v)?;
    Ok(
        json!({"id":l.id,"title":l.title,"chance":l.chance,"multiplier":l.multiplier,"min_bet":l.min_bet,"max_bet":l.max_bet}),
    )
}
pub fn pay_info(v: Value) -> Result {
    let l = link(&v)?;
    Ok(
        json!({"tag":"payRequest","metadata":l.metadata(),"minSendable":l.min_bet*1000,"maxSendable":l.max_bet*1000,
        "callback":format!("{}/api/v1/ext/satroll/lnurlp/cb/{}",l.base_url,l.id)}),
    )
}

pub fn pay_callback(v: Value) -> Result {
    let l = link(&v)?;
    let amount = key(&v, "amount")?
        .parse::<u64>()
        .map_err(|_| "Invalid amount.")?;
    let proof = secret();
    let mut bet = Bet::new(secret().secret, &l, proof.hash, amount)?;
    set("bets", &bet)?;
    let mut metadata = String::new();
    for b in l.metadata().bytes() {
        write!(metadata, "{b:02x}").map_err(|_| "Invalid metadata.")?;
    }
    let inv = wit::create_invoice_public(&wit::InvoicePublicRequest {
        source_id: bet.id.clone(),
        amount: (amount / 1000) as f64,
        currency: "sat".into(),
        memo: "Satsdice bet".into(),
        extra: vec![("link".into(), l.id.clone())],
        description_hash: None,
        unhashed_description: Some(metadata),
    });
    let hash = decode(&inv.payment_request, amount)?;
    if hash != inv.payment_hash {
        return Err("Invoice binding failed.");
    }
    transaction(|tx| {
        bind(&hash, &bet.id, tx)?;
        bet.payment_hash = hash;
        bet.state = State::Waiting;
        set_in("bets", &bet, Some(tx))
    })?;
    let url = format!(
        "{}/ext/satroll/win/{}/{}?receipt={}",
        l.base_url, l.id, bet.id, proof.secret
    );
    Ok(
        json!({"pr":inv.payment_request,"routes":[],"successAction":{"tag":"url","description":"Check the attached link","url":url},"disposable":l.disposable}),
    )
}

pub fn record_payment(event: Value) -> Result {
    let bet: Bet = get("bets", key(&event["extra"], "source_id")?)?;
    bet.check_event(&event)?;
    settle(bet)?;
    Ok(json!({"processed":true}))
}

pub fn bet_result(v: Value) -> Result {
    let bet = with_receipt(&v)?;
    if key(&v, "link_id")? != bet.link_id {
        return Err("Receipt belongs to another link.");
    }
    let bet = settle(bet)?;
    let mut out = json!({"state":bet.state});
    if bet.state == State::Won {
        out["value"] = json!(bet.prize_msat / 1000);
        out["withdraw"] = json!(format!(
            "{}/api/v1/ext/satroll/lnurlw/{}?receipt={}",
            bet.base_url,
            bet.id,
            key(&v, "receipt")?
        ));
    }
    Ok(out)
}

pub fn withdraw_info(v: Value) -> Result {
    let bet = with_receipt(&v)?;
    if bet.state != State::Won {
        return Err("No unclaimed prize.");
    }
    Ok(
        json!({"tag":"withdrawRequest","callback":format!("{}/api/v1/ext/satroll/lnurlw/cb/{}",bet.base_url,bet.id),
        "k1":bet.k1,"minWithdrawable":bet.prize_msat,"maxWithdrawable":bet.prize_msat,"defaultDescription":"Satsdice winnings!"}),
    )
}

pub fn withdraw_callback(v: Value) -> Result {
    let id = key(&v, "bet")?;
    let challenge = key(&v, "k1")?;
    let requested: Bet = get("bets", id)?;
    requested.authorize(challenge)?;
    let pr = v["pr"].as_str().ok_or("Missing invoice.")?;
    let hash = decode(pr, requested.prize_msat)?;
    let mut bet = transaction(|tx| {
        let mut current: Bet = get_in("bets", id, Some(tx))?;
        current.reserve(challenge, &hash, requested.prize_msat)?;
        bind(&hash, id, tx)?;
        set_in("bets", &current, Some(tx))?;
        Ok(current)
    })?;
    let response = wit::pay_invoice(&wit::PayInvoiceRequest {
        wallet_id: bet.wallet.clone(),
        payment_request: pr.into(),
        max_sat: Some(bet.prize_msat / 1000),
        description: "Satsdice winnings!".into(),
        extra: vec![("bet".into(), id.into())],
    });
    if !response.ok {
        // Only grant failures known to precede wallet dispatch can release the reservation.
        if grant_denied(&response) {
            bet.state = State::Won;
            set("bets", &bet)?;
            return Err("Wallet grant required. Contact the operator, then use a new invoice.");
        }
        return Err("Unconfirmed payout. Do not retry.");
    }
    bet.confirm(Payout {
        hash: response.payment_hash.as_deref().unwrap_or_default(),
        checking: response.checking_id.as_deref().unwrap_or_default(),
        amount: response.amount_msat,
        status: response.status.as_deref().unwrap_or_default(),
        success: response.success,
        pending: response.pending,
    })?;
    set("bets", &bet)?;
    match bet.state {
        State::Paid => Ok(json!({"status":"OK"})),
        State::Won => Err("Payment failed. Use a new invoice."),
        _ => Err("Payout pending. Do not retry."),
    }
}

pub fn reconcile(_: Value) -> Result {
    let mut count = 0;
    let mut queue = list::<Bet>("bets", json!({"state":"pending"}))?;
    if queue.len() > 10 {
        let start = ((now() / 60) * 10) as usize % queue.len();
        queue.rotate_left(start);
    }
    for mut bet in queue.into_iter().take(10) {
        if bet.checking_id.is_empty() || bet.state != State::Pending {
            continue;
        }
        let r = wit::refresh_payment(&wit::RefreshPaymentRequest {
            wallet_id: bet.wallet.clone(),
            checking_id: bet.checking_id.clone(),
        });
        bet.confirm(Payout {
            hash: &r.payment_hash,
            checking: &r.checking_id,
            amount: r.amount_msat,
            status: &r.status,
            success: r.success,
            pending: r.pending,
        })?;
        if bet.state != State::Pending {
            set("bets", &bet)?;
            count += 1;
        }
    }
    Ok(json!({"confirmed":count}))
}

fn settle(bet: Bet) -> Result<Bet> {
    if bet.state != State::Waiting {
        return Ok(bet);
    }
    let s = status(&bet.payment_hash, &bet.id);
    if s.pending || (!s.paid && !s.failed) {
        return Ok(bet);
    }
    transaction(|tx| {
        let mut current: Bet = get_in("bets", &bet.id, Some(tx))?;
        if current != bet {
            return Err("Bet changed. Reload the result.");
        }
        if s.failed && !s.paid {
            current.state = State::Expired;
        } else if s.paid && !s.failed {
            let roll = sample(&secret().secret).ok_or("No usable draw. Reload the result.")?;
            current.draw(s.amount_msat, roll, secret().secret)?;
        } else {
            return Err("Unconfirmed settlement.");
        }
        set_in("bets", &current, Some(tx))?;
        Ok(current)
    })
}

fn with_receipt(v: &Value) -> Result<Bet> {
    let bet: Bet = get("bets", key(v, "bet")?)?;
    let receipt = key(v, "receipt")?;
    if !is_hash(receipt)
        || !lightning::verify_preimage(&lightning::Proof {
            preimage: receipt.into(),
            payment_hash: bet.receipt_hash.clone(),
        })
        .valid
    {
        return Err("Invalid receipt.");
    }
    Ok(bet)
}
fn bind(hash: &str, bet: &str, tx: &str) -> Result<()> {
    if exists_in("invoices", hash, Some(tx)) {
        return Err("Invoice already used.");
    }
    set_in("invoices", &json!({"id":hash,"bet":bet}), Some(tx))
}
fn decode(pr: &str, amount: u64) -> Result<String> {
    if pr.is_empty() || pr.len() > 8192 {
        return Err("Invalid invoice.");
    }
    let request = lightning::Bolt11Request { bolt11: pr.into() };
    if !lightning::validate_invoice(&request).valid {
        return Err("Invalid invoice.");
    }
    let invoice = lightning::decode_invoice(&request);
    if invoice.amount_msat != Some(amount) || invoice.expires_at.is_none_or(|t| t <= now()) {
        return Err("Invoice amount or expiry is invalid.");
    }
    invoice
        .payment_hash
        .filter(|s| is_hash(s))
        .ok_or("Invalid payment hash.")
}
fn save(mut v: Value, old: Option<Link>) -> Result {
    if let Some(ref previous) = old {
        if v["wallet"].is_null() {
            v["wallet"] = json!(previous.wallet);
        }
        if v["base_url"].is_null() {
            v["base_url"] = json!(previous.base_url);
        }
    }
    let mut l: Link = serde_json::from_value(v).map_err(|_| "Invalid link settings.")?;
    l.validate(&wallets())?;
    ensure_job()?;
    (l.id, l.open_time) = old.map_or_else(|| (secret().secret, now()), |p| (p.id, p.open_time));
    set("links", &l)?;
    Ok(details(&l))
}
fn details(link: &Link) -> Value {
    // These legacy response fields were always zero.
    let mut out = json!(link);
    for name in ["amount", "served_meta", "served_pr"] {
        out[name] = json!(0);
    }
    out
}
fn link(v: &Value) -> Result<Link> {
    get("links", key(v, "link_id")?)
}
fn key<'a>(v: &'a Value, name: &str) -> Result<&'a str> {
    v[name]
        .as_str()
        .filter(|s| !s.is_empty() && s.len() <= 256)
        .ok_or("Required parameter missing.")
}
fn secret() -> lightning::RandomSecretAndHashResponse {
    lightning::random_secret_and_hash(lightning::RandomSecretAndHashRequest { length: 32 })
}

fn grant_denied(p: &wit::PayResponse) -> bool {
    !p.ok
        && !p.pending
        && !p.success
        && p.payment_hash.is_none()
        && p.checking_id.is_none()
        && p.payment_request.is_none()
        && p.status.is_none()
        && p.amount_msat == 0
        && p.fee_msat == 0
        && matches!(
            p.error.as_deref(),
            Some(
                "missing background payment grant"
                    | "missing wallet background grant"
                    | "background grant disabled"
                    | "payment exceeds max amount"
                    | "Background payment destination not allowed."
                    | "Background payments to the same wallet are not allowed."
                    | "Could not validate background payment destination."
                    | "external destination not allowed"
                    | "destination wallet is not owned by user"
                    | "wallet cannot send payments"
                    | "extension disabled for user"
                    | "extension access revoked"
            )
        )
}

#[test]
fn destination_denials_require_no_evidence_of_dispatch() {
    for reason in [
        "Background payment destination not allowed.",
        "Background payments to the same wallet are not allowed.",
        "Could not validate background payment destination.",
    ] {
        let mut p = wit::PayResponse {
            ok: false,
            error: Some(reason.into()),
            checking_id: None,
            payment_hash: None,
            status: None,
            amount_msat: 0,
            fee_msat: 0,
            pending: false,
            success: false,
            payment_request: None,
        };
        assert!(grant_denied(&p));
        p.pending = true;
        assert!(!grant_denied(&p));
        p.pending = false;
        p.payment_hash = Some("ab".repeat(32));
        assert!(!grant_denied(&p));
        p.payment_hash = None;
        p.error = Some(format!("Payment failed: {reason}"));
        assert!(!grant_denied(&p));
        p.error = Some("timeout".into());
        assert!(!grant_denied(&p));
    }
}
