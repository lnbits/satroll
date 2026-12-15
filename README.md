# Satroll

**Rust WASM migration of [LNbits Satsdice](https://github.com/lnbits/satsdice/tree/27e2c816c2770e0cab3614bbbfa25362b91996cb)** by arcbtc, prusnak, talvasconcelos and dni. The original interface, icon and attribution are preserved under the MIT license. See [LICENSE](LICENSE) and [THIRD_PARTY_LICENSE](THIRD_PARTY_LICENSE).

Create a public Lightning dice link with an adjustable stake, multiplier and haircut. A player scans the LNURL-pay code, pays and opens the wallet's success link. Each settled invoice earns one roll. Winners scan a single-use LNURL-withdraw code for the exact prize.

![Satroll link management in LNbits](screenshots/satroll-1440-light-admin.png)

## Compatibility and installation

**Requires LNbits dev [a77b1dcedbff4c97b641d0af1b3d13457e35d28a](https://github.com/lnbits/lnbits/commit/a77b1dcedbff4c97b641d0af1b3d13457e35d28a).** The numeric manifest field matches that checkout's version string. Released v1.7.1 lacks essential storage transaction, invoice status and payment refresh APIs. No stable release has been verified.

1. Download `satroll-0.1.1.zip` and `SHA256SUMS` from [v0.1.1](https://github.com/lnbits/satroll/releases/tag/v0.1.1) and run `sha256sum -c SHA256SUMS`. The automatic GitHub source archives include development files and are unsuitable for the installer.
2. On the pinned build use Extensions with a trusted WASM manifest containing the release. For a private development instance, generate a manifest as below, serve it over HTTPS and add the URL to `LNBITS_WASM_EXTENSIONS_MANIFESTS`. Restart LNbits and open Extensions.
3. Review the permission requests, install and activate Satroll, then enable it for your account. The installer initializes empty storage. Existing Python records and URLs stay with Satsdice.

Run this in a v0.1.1 checkout with the verified download in the current folder to create a private manifest.

```sh
python3 - <<'PY' > satroll-dev.json
import json
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile
source = Path("satroll-0.1.1.zip")
with ZipFile(source) as archive:
    release = json.loads(archive.read("satroll/config.json"))
repo = "https://github.com/lnbits/satroll"
release.update(repo=repo, archive=f"{repo}/releases/download/v0.1.1/{source.name}",
               details_link="https://raw.githubusercontent.com/lnbits/satroll/v0.1.1/config.json",
               hash=sha256(source.read_bytes()).hexdigest())
print(json.dumps({"extensions": [release]}, indent=2))
PY
```

## Configure and play

- Open Satroll and select **New satsdice**. Choose a dedicated Lightning wallet, enter a title, whole-sat minimum and maximum, a 1.5–20 multiplier and a haircut. Keep enough balance for outstanding prizes plus routing fees. Satroll adds no payout fee.
- Approve the per-wallet background grant for external destinations. Its per-payment cap must cover the largest prize on all links using that wallet. This cap allows repeated transfers. It does not bound total spending.
- The displayed chance is `90 / multiplier − haircut` rounded to two decimals. The original rule draws a uniform integer from 0 through 100 inclusive. A roll strictly below the threshold wins. A displayed 60 therefore wins on 60 of 101 outcomes. The prize is the stake times the multiplier rounded down to whole sats. The server uses host randomness with rejection sampling. Players must trust the server to run this draw.
- Share the public page or pay QR, never a result page. Players need an LNURL wallet that opens success URLs. Every result URL is a **bearer receipt**. Protect it and any withdrawal QR. Use HTTPS and redact query strings from proxy and application logs, especially `receipt`, `k1` and `pr`. A missing receipt cannot be recovered from a payment hash.
- Editing or deleting a link preserves existing bets at their initial wallet and terms. Retain the wallet, funds and authorization until all payouts settle.

<img src="screenshots/satroll-390-dark-public.png" width="300" alt="Public pay link on a phone in dark mode">

## Access and recovery

| Permission | Use |
| --- | --- |
| `ext.storage.read`, `ext.storage.write` and `ext.storage.transaction` | Owner-scoped links, bets and invoice references. Commit the draw and each withdrawal reservation atomically. |
| `wallet.list` | Offer and verify the user's receiving Lightning wallets. |
| `utils.basic` | Generate secrets and rolls, verify receipts, validate and decode BOLT11. |
| `wallet.create_invoice_public` | Issue invoices only against a stored bet and its wallet. |
| `wallet.invoice_status` | Verify settlement against the invoice hash and bet source before drawing. |
| `wallet.pay_invoice_background` | Pay the exact prize under the winning link's wallet grant. |
| `scheduler.user` and `wallet.payments.refresh` | Check pending payouts once a minute with the owner's permissions. |

Owner operations under `/api/v1/ext/satroll` use LNbits account authorization. `GET /wallets` lists eligible choices. `GET /links` lists owned links and accepts a `wallet` filter. `POST /links` requires a wallet ID, title, HTTPS origin as `base_url`, bet limits, multiplier and chance. Use the same LNbits origin as the public page. A loopback HTTP origin is allowed in tests. `GET`, `PUT` and `DELETE` on `/links/{link_id}` manage one record. `GET /withdraws/{the_hash}/{lnurl_id}` records first use and detects repeats. The UI shows examples. Public display details omit wallet identifiers. The wallet receives pay and withdraw callback URLs through LNURL. There is no WebSocket dependency.

Payment events and result checks both verify incoming settlement. The single stored result survives reloads. Before paying, Satroll commits a reservation and binds the exact invoice hash. Confirmed failures or a pre-dispatch grant rejection allow a fresh invoice. The schedule verifies pending payments by the outgoing checking ID, amount and hash. An interrupted response without trustworthy direction stays reserved. **Do not resend.** The operator must reconcile it with the wallet's outgoing payment records. A hash lookup alone can also match an incoming invoice. There is no automatic override.

## Build and test

Use Node 24, Rust 1.96.1, uv with Python 3.12 and empty development directories. Python runs only the packaging and test tools. The extension has no Python runtime dependency.

```sh
export RUSTUP_TOOLCHAIN=1.96.1
rustup toolchain install 1.96.1 --profile minimal --component rustfmt,clippy --target wasm32-wasip2
export LNBITS_CORE_PATH="$PWD/.ci/core"
export LNBITS_REGISTRY_PATH="$PWD/.ci/registry"
export SATSDICE_SOURCE="$PWD/.ci/satsdice"
git clone https://github.com/lnbits/lnbits "$LNBITS_CORE_PATH"
git -C "$LNBITS_CORE_PATH" checkout a77b1dcedbff4c97b641d0af1b3d13457e35d28a
git clone https://github.com/lnbits/lnbits-extensions-wasm "$LNBITS_REGISTRY_PATH"
git -C "$LNBITS_REGISTRY_PATH" checkout f8fc89e69dd1ee6c6a90f42f33405ddf7cf25687
git clone https://github.com/lnbits/satsdice "$SATSDICE_SOURCE"
git -C "$SATSDICE_SOURCE" checkout 27e2c816c2770e0cab3614bbbfa25362b91996cb
(cd "$LNBITS_CORE_PATH" && uv sync --frozen --python 3.12 && npm ci && npx playwright install chromium)
export PYTHON="$LNBITS_CORE_PATH/.venv/bin/python"
npm ci --ignore-scripts
make check
make build
make package
make test-integration
```

`make check` runs format checks, Clippy on native and WASM, and locked Rust tests. `make package` rebuilds the UI and component, validates the runtime-only ZIP using registry tooling and writes `dist/SHA256SUMS`. `make test-integration` packages once, installs that exact ZIP through LNbits on disposable SQLite and FakeWallet, then runs the API suite and Playwright together. Use `SATROLL_PORT` to select an available loopback port. The test substitutes local registry bytes and exchange rates. No production service or real payment is needed.

| Coverage | Verification |
| --- | --- |
| Input validation, payout math, event ownership, single-use state, recovery | Rust tests in `src/tests.rs` |
| Install, permission approval, schema, activation, deactivation, reactivation | `dev/host.py` and real manager |
| Two users, link CRUD, LNURL invoice and metadata, duplicate settlement, prize, grant rejection, concurrent claims | `dev/integration.py` with real FakeWallet invoices |
| Pending and ambiguous payout responses | Two simulated wallet responses after actual local transfers, plus scheduled refresh |
| Owner table and dialog, public pay, loss, winning QR, themes, mobile, console, CSP, QR decoding and print confirmation | `dev/test.mjs` with Chromium |

The optional `SATSDICE_SOURCE` checkout enables matching Python and WASM screenshots under `dist`. The original win and loss screens use seeded records. Satroll uses settled test invoices. Captures mask withdrawal codes. The LNbits wrapper owns outer page height and dialog bounds. QR density varies with URL length. Save SVG opens an image for long-press or right-click. Print requests LNbits confirmation for a self-contained HTML label. The title is plain text and the selected LNURL is encoded in an embedded PNG. Playwright decodes the printed PNG and checks the selected URL. A simulated NDEF writer verifies both QR payloads. Physical printers and NFC tags have not been tested. The NFC control depends on Web NFC being available to the sandbox.

## Releases

Update matching package, config and lockfile versions and `RELEASE.md`. Review screenshots and the generated component, commit, and wait for CI on `main` to pass. Tag the exact passing commit as `v0.1.1` for this patch. Push the tag once. Actions runs the complete test suite and hands the verified ZIP and checksum directly to the release job. Compare the public downloads with that run's `verified` artifact. Publish any correction under a new patch version.
