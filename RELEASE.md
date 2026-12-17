## Satroll v0.1.2

A Rust WASM migration of [LNbits Satsdice](https://github.com/lnbits/satsdice/tree/27e2c816c2770e0cab3614bbbfa25362b91996cb) with configurable Lightning dice links, settlement-bound draws, single-use LNURL prizes and per-wallet payment grants.

Printing uses the HTML print bridge. Each label contains the title as plain text and a PNG QR code for the selected LNURL. The print preview is checked by decoding that image.

This patch raises the minimum LNbits version to **1.8.0-rc1** for transactional draws and payment status checks. Tested against core [b8e160f74](https://github.com/lnbits/lnbits/commit/b8e160f74de0118bc2e0e25f7b905000c059d0a8).

Use `satroll-0.1.2.zip` and verify `SHA256SUMS` before installation. This release initializes new storage. Python data stays with Satsdice. See the [installation and recovery guide](https://github.com/lnbits/satroll/blob/v0.1.2/README.md) for permissions, game odds, result link privacy and handling interrupted withdrawals.

Tests use isolated FakeWallet payments and a browser print preview. Physical printers, NFC tags and live Lightning funds are unverified.
