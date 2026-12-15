"""Pay real FakeWallet invoices. Only the two deliberately interrupted responses are simulated."""

import asyncio
import hashlib
import re
import secrets
from unittest.mock import patch
from urllib.parse import parse_qs, urlparse

import bolt11
import httpx
from lnbits.core.crud.payments import get_standalone_payment
from lnbits.core.services import payments
from lnbits.core.services.scheduler import scheduler
from lnbits.core.wasm_ext.storage.crud import storage_get_row
from lnbits.core.wasm_ext.wasm.events import dispatch_wasm_invoice_paid
from lnbits.core.wasm_ext.wasm.scheduler import dispatch_wasm_schedule
from lnbits.helpers import sha256s

EXT = "/api/v1/ext/satroll"


async def exercise(owner, base, original):
    me = (await owner.get("/api/v1/auth")).raise_for_status().json()
    owner_wallet = me["wallets"][0]
    wallet = owner_wallet["id"]
    owner_id = sha256s(me["id"])
    password = secrets.token_hex(18)
    credentials = {"username": "player", "password": password}
    (
        await owner.post(
            "/users/api/v1/user", json=dict(credentials, password_repeat=password)
        )
    ).raise_for_status()

    async with httpx.AsyncClient(
        base_url=base, timeout=45, trust_env=False
    ) as guest, httpx.AsyncClient(base_url=base, timeout=45, trust_env=False) as public:
        token = (
            (await guest.post("/api/v1/auth", json=credentials))
            .raise_for_status()
            .json()["access_token"]
        )
        guest.headers["Authorization"] = "Bearer " + token
        (await guest.put("/api/v1/extension/satroll/enable")).raise_for_status()
        player = (
            (await guest.get("/api/v1/auth")).raise_for_status().json()["wallets"][0]
        )
        for account in [player, owner_wallet]:
            (
                await owner.put(
                    "/users/api/v1/balance", json={"id": account["id"], "amount": 5000}
                )
            ).raise_for_status()
        links = EXT + "/links"
        params = dict(
            title="Coffee draw",
            min_bet=10,
            max_bet=1000,
            haircut=0,
            multiplier=1.5,
            chance=60,
            wallet=wallet,
            base_url=base,
            disposable=True,
        )
        assert (await public.get(links)).status_code in (401, 403)
        assert (await guest.post(links, json=params)).status_code == 400
        assert (
            await owner.post(links, json=dict(params, min_bet=1001))
        ).status_code == 400
        assert (await owner.get(links)).raise_for_status().json() == []
        saved = (await owner.post(links, json=params)).raise_for_status().json()
        assert saved["amount"] == saved["served_meta"] == saved["served_pr"] == 0
        views = {}
        if original:
            from satsdice import crud, models

            prior = (
                (
                    await public.post(
                        "/satsdice/api/v1/links",
                        headers={"X-Api-Key": owner_wallet["adminkey"]},
                        json=params,
                    )
                )
                .raise_for_status()
                .json()
            )
            for outcome in ("WIN", "LOSS"):
                ref = secrets.token_hex(32)
                args = dict(payment_hash=ref, satsdice_pay=prior["id"])
                sale = await crud.create_satsdice_payment(
                    models.CreateSatsDicePayment(value=11, **args)
                )
                sale.lost = outcome == "LOSS"
                sale.paid = not sale.lost
                await crud.update_satsdice_payment(sale)
                if sale.paid:
                    await crud.create_satsdice_withdraw(
                        models.CreateSatsDiceWithdraw(value=16, used=0, **args)
                    )
                views["OLD_" + outcome] = (
                    base + "/satsdice/win/" + prior["id"] + "/" + ref
                )
        link = links + "/" + saved["id"]
        assert (await guest.get(links)).raise_for_status().json() == []
        assert (await guest.get(link)).status_code == 404
        assert (
            await guest.put(link, json=dict(params, wallet=player["id"]))
        ).status_code == 404
        assert (await guest.delete(link)).status_code == 404
        assert (
            await owner.put(link, json=dict(params, wallet=player["id"]))
        ).status_code == 400
        checked = EXT + "/withdraws/" + secrets.token_hex(16) + "/" + saved["id"]
        for expected in [False, True]:
            assert (await owner.get(checked)).raise_for_status().json() == {
                "lnurl": True,
                "hash": expected,
            }
        assert (
            "wallet"
            not in (await public.get(EXT + "/display/" + saved["id"]))
            .raise_for_status()
            .json()
        )
        print(
            "PASS authenticated create, reads, constraints, two-user isolation and withdrawal references",
            flush=True,
        )

        async def invoice(amount):
            p = (
                (
                    await public.post(
                        "/api/v1/payments",
                        headers={"X-Api-Key": player["inkey"]},
                        json={
                            "out": False,
                            "amount": amount,
                            "memo": "Prize",
                            "unit": "sat",
                        },
                    )
                )
                .raise_for_status()
                .json()
            )
            return p.get("bolt11") or p["payment_request"]

        async def round_trip(chance):
            current = dict(params, chance=chance, disposable=False)
            game = (await owner.post(links, json=current)).raise_for_status().json()
            path = links + "/" + game["id"]
            metadata = (
                (await public.get(EXT + "/lnurlp/" + game["id"]))
                .raise_for_status()
                .json()
            )
            assert metadata["tag"] == "payRequest"
            assert (
                metadata["minSendable"] == 10000 and metadata["maxSendable"] == 1000000
            )
            assert metadata["callback"].startswith(base + EXT)

            async def make(amount):
                response = await public.get(
                    metadata["callback"], params={"amount": amount}
                )
                if response.is_error:
                    detail = re.sub(r"[a-zA-Z0-9_-]{18,}", "[redacted]", response.text)
                    raise RuntimeError(
                        f"LNURL pay callback {response.status_code} {detail[:180]}"
                    )
                return response.json()

            for invalid in [0, 9999, 10001, 1000001, "x"]:
                assert (await make(invalid))["status"] == "ERROR"
            response = await make(11000)
            bill = bolt11.decode(response["pr"])
            assert bill.amount_msat == 11000
            assert (
                bill.description_hash
                == hashlib.sha256(metadata["metadata"].encode()).hexdigest()
            )
            assert response["disposable"] is False
            action = response["successAction"]
            assert action["tag"] == "url" and action["url"].startswith(
                base + "/ext/satroll/win/"
            )
            parsed = urlparse(action["url"])
            bet = parsed.path.split("/")[-1]
            receipt = parse_qs(parsed.query)["receipt"][0]
            result = EXT + "/result/" + game["id"] + "/" + bet

            async def read():
                return (
                    (await public.post(result, json={"receipt": receipt}))
                    .raise_for_status()
                    .json()
                )

            assert (await read()) == {"state": "waiting"}
            assert (
                await public.post(result, json={"receipt": bill.payment_hash})
            ).status_code == 400
            assert (
                await public.post(
                    EXT + "/result/" + saved["id"] + "/" + bet,
                    json={"receipt": receipt},
                )
            ).status_code == 400
            (
                await owner.put(path, json=dict(current, multiplier=20, chance=0))
            ).raise_for_status()
            (await owner.delete(path)).raise_for_status()
            (
                await public.post(
                    "/api/v1/payments",
                    headers={"X-Api-Key": player["adminkey"]},
                    json={"out": True, "bolt11": response["pr"]},
                )
            ).raise_for_status()
            payment = await get_standalone_payment(bill.payment_hash, incoming=True)
            assert payment.success and payment.wallet_id == wallet
            await dispatch_wasm_invoice_paid(payment)
            before = await storage_get_row("satroll", "bets", bet, owner_id)
            assert 0 <= before["roll"] <= 100
            a, b, _ = await asyncio.gather(
                read(), read(), dispatch_wasm_invoice_paid(payment)
            )
            assert a == b
            assert before == await storage_get_row("satroll", "bets", bet, owner_id)
            if a["state"] == "lost":
                views["NEW_LOSS"] = action["url"]
                assert before["roll"] >= chance
                return None
            views["NEW_WIN"] = action["url"]
            assert before["roll"] < chance
            assert a["value"] == 16 and "wallet" not in a
            assert a["withdraw"].startswith(base + EXT)
            withdraw = (await public.get(a["withdraw"])).raise_for_status().json()
            assert withdraw["minWithdrawable"] == withdraw["maxWithdrawable"] == 16000
            assert withdraw["callback"].startswith(base + EXT)

            async def claim(pr, key=withdraw["k1"]):
                r = await public.get(withdraw["callback"], params={"pr": pr, "k1": key})
                if r.status_code != 200:
                    detail = re.sub(r"[a-zA-Z0-9_-]{18,}", "[redacted]", r.text)
                    raise RuntimeError(
                        f"LNURL withdraw callback {r.status_code} {detail[:180]}"
                    )
                return r.json()["status"]

            return read, claim, bet

        assert await round_trip(0) is None
        print(
            "PASS LNURL metadata hash, settlement, duplicate events and stable results after edit and deletion",
            flush=True,
        )

        async def win():
            for _ in range(8):
                game = await round_trip(100)
                if game:
                    return game
            raise RuntimeError("Eight high-chance losses in a row")

        read, claim, _ = await win()
        assert await claim("bad") == "ERROR"
        assert await claim(await invoice(15)) == "ERROR"
        assert await claim(await invoice(17)) == "ERROR"
        assert await claim(await invoice(16), "bad") == "ERROR"
        assert await claim(await invoice(16)) == "ERROR"
        assert (await read())["state"] == "won"
        (
            await owner.post(
                "/api/v1/extension/satroll/permissions/background-payment",
                json={
                    "wallet_id": wallet,
                    "max_amount": 3000,
                    "destination_policy": "external_allowed",
                },
            )
        ).raise_for_status()
        a, b = await invoice(16), await invoice(16)
        results = await asyncio.gather(claim(a), claim(b))
        assert sorted(results) == ["ERROR", "OK"]
        assert (await read()) == {"state": "paid"}
        assert await claim(await invoice(16)) == "ERROR"
        print(
            "PASS challenge, exact amount, grant rejection, concurrent prize, replay denial",
            flush=True,
        )

        (job,) = (
            await scheduler.list_paginated("extension:satroll", user_id=me["id"])
        ).data
        assert job.handler == "reconcile"
        pay = payments.pay_invoice

        async def delayed(**kwargs):
            paid = await pay(**kwargs)
            assert paid.is_out and paid.success and paid.wallet_id == wallet
            return paid.model_copy(update={"status": "pending"})

        read, claim, bet = await win()
        with patch.object(payments, "pay_invoice", delayed):
            assert await claim(await invoice(16)) == "ERROR"
        await dispatch_wasm_schedule(job)
        assert (await read()) == {"state": "paid"}
        assert await claim(await invoice(16)) == "ERROR"

        async def lost(**kwargs):
            await pay(**kwargs)
            raise ValueError("Simulated response loss")

        read, claim, bet = await win()
        with patch.object(payments, "pay_invoice", lost):
            assert await claim(await invoice(16)) == "ERROR"
        await dispatch_wasm_schedule(job)
        assert (await read()) == {"state": "reserved"}
        assert await claim(await invoice(16)) == "ERROR"
        print("PASS user schedule refresh and ambiguous payout protection", flush=True)
        await win()
        return views
