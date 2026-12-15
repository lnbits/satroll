## Satroll v0.1.1

A Rust WASM migration of [LNbits Satsdice](https://github.com/lnbits/satsdice/tree/27e2c816c2770e0cab3614bbbfa25362b91996cb) with configurable Lightning dice links, settlement-bound draws, single-use LNURL prizes and per-wallet payment grants.

This patch uses the HTML print bridge. Each label contains the title as plain text and a PNG QR code for the selected LNURL. The print preview is checked by decoding that image.

**Requires LNbits dev [a77b1dcedbff4c97b641d0af1b3d13457e35d28a](https://github.com/lnbits/lnbits/commit/a77b1dcedbff4c97b641d0af1b3d13457e35d28a).** Released v1.7.1 lacks required transaction and wallet APIs despite sharing the numeric project version.

Use `satroll-0.1.1.zip` and verify `SHA256SUMS` before installation. This release initializes new storage. Python data stays with Satsdice. See the [installation and recovery guide](https://github.com/lnbits/satroll/blob/v0.1.1/README.md) for permissions, game odds, result link privacy and handling interrupted withdrawals.

Tests use isolated FakeWallet payments and a browser print preview. Physical printers, NFC tags and live Lightning funds are unverified.
