mod api;
mod host;
mod model;

use serde_json::{Value, json};
wit_bindgen::generate!({ path: "wasm/satroll.wit", world: "satroll", generate_all });
struct Extension;
type Result<T = Value> = std::result::Result<T, &'static str>;

fn run(input: String, name: &str, handler: fn(Value) -> Result) -> String {
    let output = serde_json::from_str(&input)
        .map_err(|_| "Invalid JSON.")
        .and_then(handler);
    if matches!(name, "record_payment" | "reconcile") {
        return match output {
            Ok(data) => json!({"ok":true,"data":data}),
            Err(error) => json!({"ok":false,"error":error}),
        }
        .to_string();
    }
    let (status, body) = match output {
        Ok(data) => (if name == "create_link" { 201 } else { 200 }, data),
        Err(reason)
            if matches!(
                name,
                "pay_info" | "pay_callback" | "withdraw_info" | "withdraw_callback"
            ) =>
        {
            (200, json!({"status":"ERROR","reason":reason}))
        }
        Err(reason) => (
            if reason == "Record not found." {
                404
            } else {
                400
            },
            json!({"detail":reason}),
        ),
    };
    json!({"status":status,"body":body,"headers":{"cache-control":"private, no-store"}}).to_string()
}

macro_rules! routes{
    ($($name:ident),*)=>{impl Guest for Extension{
        $(fn $name(input:String)->String{ run(input,stringify!($name),api::$name) })*
    }};
}
routes!(
    list_wallets,
    links,
    read_link,
    create_link,
    update_link,
    delete_link,
    withdraw_check,
    display,
    bet_result,
    pay_info,
    pay_callback,
    withdraw_info,
    withdraw_callback,
    record_payment,
    reconcile
);
export!(Extension);
#[cfg(test)]
mod tests;
