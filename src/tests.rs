use crate::{model::*, run};
use serde_json::{Value, json};
fn link() -> Link {
    serde_json::from_value(json!({"id":"game","wallet":"wallet","base_url":"https://demo.test","title":"Coffee draw","min_bet":1,"max_bet":1000,"multiplier":1.5,"chance":42.05})).unwrap()
}
fn bet() -> Bet {
    let mut b = Bet::new("source".into(), &link(), "a".repeat(64), 11000).unwrap();
    b.payment_hash = "b".repeat(64);
    b.state = State::Waiting;
    b
}
fn pending() -> Bet {
    let mut b = bet();
    b.draw(11000, 0, "c".repeat(64)).unwrap();
    b.reserve(&"c".repeat(64), &"d".repeat(64), 16000).unwrap();
    b
}
#[test]
fn link_validation() {
    let mut l = link();
    let w = [json!({"value":"wallet"})];
    assert!(l.validate(&[]).is_err());
    assert!(l.validate(&w).is_ok());
    for origin in [
        "https://a@b",
        "https://a/path",
        "http://example.test",
        "javascript:bad",
        "https://example.test:0",
        "https://bad#fragment",
        "https://a?b",
    ] {
        l.base_url = origin.into();
        assert!(l.validate(&w).is_err(), "{origin}")
    }
    l.base_url = "http://127.0.0.1:18200".into();
    assert!(l.validate(&w).is_ok());
    l.min_bet = 0;
    assert!(l.validate(&w).is_err());
    l.min_bet = 1001;
    assert!(l.validate(&w).is_err());
    l.min_bet = 1;
    l.max_bet = u64::MAX;
    assert!(l.validate(&w).is_err());
    l.max_bet = 2;
    l.chance = 100.01;
    assert!(l.validate(&w).is_err());
    l.chance = 100.;
    l.multiplier = 1.234;
    assert!(l.validate(&w).is_err());
}
#[test]
fn prize_and_rounding() {
    let mut l = link();
    for invalid in [0, 999, 1001, 1001000, u64::MAX] {
        assert!(l.prize(invalid).is_err())
    }
    assert_eq!(l.prize(1000), Ok(1000));
    assert_eq!(l.prize(1_000_000), Ok(1_500_000));
    assert_eq!(l.prize(11000), Ok(16000));
    l.multiplier = 2.3;
    assert_eq!(l.prize(100_000), Ok(230_000));
}
#[test]
fn entropy_rejection_preserves_python_inclusive_draw() {
    let mut counts = [0; 101];
    for b in 0..=255 {
        if let Some(roll) = sample(&format!("{b:02x}")) {
            counts[roll as usize] += 1;
        }
    }
    assert_eq!(counts, [2; 101]);
    assert_eq!(sample("ffca64"), Some(100));
    assert_eq!(sample("ffca"), None);
    assert_eq!(sample("ffca65"), Some(0));
}
#[test]
fn exact_event_binding() {
    let b = bet();
    let e = json!({"paymentHash":b.payment_hash,"amount":11000,"status":"success","walletId":"wallet","extension":"satroll","extra":{"source_id":"source"},"pending":false});
    b.check_event(&e).unwrap();
    for (field, wrong) in [
        ("paymentHash", json!("other")),
        ("amount", json!(-11000)),
        ("amount", json!(11)),
        ("walletId", json!("other")),
        ("status", json!("failed")),
        ("extension", json!("foreign")),
        ("pending", json!(true)),
        ("extra", json!({})),
    ] {
        let mut v = e.clone();
        v[field] = wrong;
        assert!(b.check_event(&v).is_err());
    }
}
#[test]
fn one_recorded_roll_with_frozen_odds() {
    for (roll, state) in [
        (0, State::Won),
        (42, State::Won),
        (43, State::Lost),
        (100, State::Lost),
    ] {
        let mut b = bet();
        assert!(b.draw(-11000, roll, "c".repeat(64)).is_err());
        assert!(b.draw(11, roll, "c".repeat(64)).is_err());
        b.draw(11000, roll, "c".repeat(64)).unwrap();
        assert_eq!(b.state, state);
        let mut saved: Bet = serde_json::from_value(json!(b)).unwrap();
        assert!(saved.draw(11000, 1, "d".repeat(64)).is_err());
        assert_eq!(saved, b);
    }
}
#[test]
fn challenge_and_amount_mandatory() {
    let mut b = bet();
    let k = "c".repeat(64);
    let hash = "d".repeat(64);
    assert!(b.reserve(&k, &hash, 16000).is_err());
    b.draw(11000, 0, k.clone()).unwrap();
    assert!(b.reserve("wrong", &hash, 16000).is_err());
    assert!(b.reserve(&k, &hash, 15999).is_err());
    assert!(b.reserve(&k, &hash, 16001).is_err());
    assert!(b.reserve(&k, &"b".repeat(64), 16000).is_err());
    b.reserve(&k, &hash, 16000).unwrap();
    assert!(b.reserve(&k, &hash, 16000).is_err());
}
#[test]
fn pending_ambiguous_and_final_results() {
    let mut b = pending();
    let hash = "d".repeat(64);
    let response = |checking, status, amount| Payout {
        hash: &hash,
        checking,
        status,
        amount,
        success: status == "success",
        pending: status == "pending",
    };
    assert!(b.confirm(response("", "success", 16000)).is_err());
    assert!(b.confirm(response("ref", "success", 15000)).is_err());
    assert!(b.confirm(response("ref", "unknown", 16000)).is_err());
    assert_eq!(b.state, State::Reserved);
    b.confirm(response("ref", "pending", 16000)).unwrap();
    assert!(b.confirm(response("other", "failed", 16000)).is_err());
    assert_eq!(b.state, State::Pending);
    b.confirm(response("ref", "success", 16000)).unwrap();
    assert_eq!(b.state, State::Paid);
    assert!(b.confirm(response("ref", "failed", 16000)).is_err());
    assert!(b.authorize(&"c".repeat(64)).is_err());
}
#[test]
fn confirmed_failed_payment_can_use_fresh_invoice() {
    let mut b = pending();
    b.confirm(Payout {
        hash: &"d".repeat(64),
        checking: "ref",
        amount: 16000,
        status: "failed",
        success: false,
        pending: false,
    })
    .unwrap();
    b.reserve(&"c".repeat(64), &"e".repeat(64), 16000).unwrap();
    assert!(b.checking_id.is_empty());
}
#[test]
fn lnurl_and_http_errors_are_distinct() {
    for (name, status) in [("pay_info", 200), ("read_link", 400)] {
        let v: Value = serde_json::from_str(&run("bad".into(), name, |_| Ok(Value::Null))).unwrap();
        assert_eq!(v["status"], status);
        assert_eq!(v["headers"]["cache-control"], "private, no-store");
        if status == 200 {
            assert_eq!(v["body"]["status"], "ERROR")
        }
    }
}
