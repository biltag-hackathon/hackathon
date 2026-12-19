import base64
import hashlib
import hmac
import json
import time
from xml.etree import ElementTree as ET

import pytest
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PublicKey
from fastapi.testclient import TestClient
from twilio.request_validator import RequestValidator

import access
import channels
from main import app

client = TestClient(app)
number = "+905550000001"
endpoint = "https://demo.invalid"


def pin(value):
    return (
        "1122" * 8
        + ":"
        + hashlib.pbkdf2_hmac(
            "sha256", value.encode(), bytes.fromhex("1122" * 8), 600000
        ).hex()
    )


@pytest.fixture(autouse=True)
def setup(tmp_path, monkeypatch):
    monkeypatch.setenv("ACCESS_DB", str(tmp_path / "test.sqlite"))
    config = tmp_path / "users.json"
    config.write_text(
        json.dumps(
            [
                {
                    "owner": "ada",
                    "number": number,
                    "verified": True,
                    "studentConsent": True,
                    "guardianConsent": True,
                    "call": True,
                    "sms": True,
                    "pin": pin("1234"),
                }
            ]
        )
    )
    for k, v in {
        "ACCESS_LIVE": "1",
        "ACCESS_PILOTS": str(config),
        "GATEWAY_USER": "demo",
        "GATEWAY_PASSWORD": "fake",
        "GATEWAY_DEVICE": "test",
        "GATEWAY_SIGNING_KEY": "demo",
        "GATEWAY_NUMBER": "+905550000002",
        "TWILIO_ACCOUNT_SID": "ACdemo",
        "TWILIO_FROM": "+15550100000",
        "TWILIO_AUTH_TOKEN": "dummy",
        "PUBLIC_BASE_URL": endpoint,
    }.items():
        monkeypatch.setenv(k, v)
    app.dependency_overrides[access.student] = lambda: "ada"
    yield
    app.dependency_overrides.clear()


def send(text="SORU", mid="1", stamp=None, key="demo", sender=number, device="test"):
    raw = json.dumps(
        {
            "event": "sms:received",
            "deviceId": device,
            "id": mid,
            "payload": {
                "messageId": mid,
                "message": text,
                "sender": sender,
                "simNumber": 2,
            },
        },
        ensure_ascii=False,
    ).encode()
    now = str(stamp or int(time.time()))
    sig = hmac.new(key.encode(), raw + now.encode(), hashlib.sha256).hexdigest()
    return client.post(
        "/webhooks/sms", content=raw, headers={"X-Timestamp": now, "X-Signature": sig}
    )


def call(step="start", turn=0, digits="", speech="", sid="CA123", bad=False):
    path = f"/webhooks/voice?step={step}&turn={turn}"
    form = {
        "AccountSid": "ACdemo",
        "CallSid": sid,
        "From": number,
        "To": "+15550100000",
        "Digits": digits,
        "SpeechResult": speech,
    }
    sig = RequestValidator("dummy").compute_signature(endpoint + path, form)
    return client.post(
        path, data=form, headers={"X-Twilio-Signature": "bad" if bad else sig}
    )


def sync(items=None):
    r = client.post("/v1/access/sync", json=items or [])
    assert r.status_code == 200, r.text
    return r.json()


def test_sms_auth_answer_once_sim_and_same_sim(monkeypatch):
    assert send(key="other").status_code == 403
    assert send(stamp=1000000000).status_code == 403
    assert send(device="other").status_code == 403
    assert not send(sender="+905550000003").json()["accepted"]
    assert send("EAI abcdef1234 parts SORU").json()["accepted"]
    assert send(mid="1").json()["duplicate"]
    assert send("EAI abcdef1234 parts SORU", "2").json()["duplicate"]
    assert send("A", "3").json()["accepted"]
    assert send("B", "4").json()["duplicate"]
    feed = sync()
    assert [r["kind"] for r in feed["events"]] == ["quiz", "ok"]
    calls = []

    class Fake:
        def raise_for_status(self):
            pass

        def json(self):
            return {"id": "sent"}

    def transport(url, **kwargs):
        calls.append(kwargs["json"])
        return Fake()

    monkeypatch.setattr(channels.httpx, "post", transport)
    assert channels.run_one() and channels.run_one() and not channels.run_one()
    assert len(calls) == 2 and calls[0]["simNumber"] == 2
    assert calls[0]["phoneNumbers"] == [number]
    text, signature = calls[0]["textMessage"]["text"].split("\n#")
    Ed25519PublicKey.from_public_bytes(base64.b64decode(feed["publicKey"])).verify(
        base64.b64decode(signature), ("ada\n" + text).encode()
    )
    assert send("DUR", "5").json()["stopped"]
    assert not send("SORU", "6").json()["accepted"]


def test_shared_access_and_history():
    data = {"id": "abcdef1234", "text": "Denk kesirler soru", "simulate": True}
    first = sync([data])
    assert first["events"][0]["topic"] == "equal"
    assert sync([data]) == first
    assert send("B").json()["accepted"]
    assert sync()["events"][-1]["link"] == data["id"]
    app.dependency_overrides[access.student] = lambda: "other"
    assert sync()["events"] == []
    del app.dependency_overrides[access.student]
    assert client.post("/v1/access/sync", json=[]).status_code == 401


def test_call_context_pin_and_retries():
    assert call(bad=True).status_code == 403
    xml = ET.fromstring(call().text)
    assert xml.find("Gather").get("language") == "tr-TR"
    assert "kodunu" in call("ready", 1, speech="Evet").text
    assert "doğrulanamadı" in call("pin", 2, "1111", sid="wrong").text
    assert "doğrulanamadı" in call("talk", 3, "1", sid="wrong").text
    assert "şut" in call("pin", 2, "1234").text
    assert "Gol sayısı" in call("talk", 3, speech="ipucu").text
    response = call("talk", 4, speech="bir")
    assert "Doğru!" in response.text
    assert call("talk", 4, "2").text == response.text
    assert len(sync()["events"]) == 2
    assert "saat sonra" in call("ready", 1, "2", sid="later").text
    assert "kapatıldı" in call("ready", 1, "9", sid="stop").text
    assert sync()["plans"][0]["state"] == "cancelled"


def test_plan_and_fail_closed(monkeypatch):
    data = {
        "id": "test123456",
        "topic": "equal",
        "kind": "call",
        "due": int(time.time()) + 90,
        "studentConsent": True,
        "guardianConsent": True,
    }
    plan = lambda d: client.post("/v1/access/plan", json=d)
    assert plan({**data, "guardianConsent": False}).status_code == 403
    assert plan(data).is_success and plan(data).is_success
    assert len(sync()["plans"]) == 1 and not channels.run_one()
    with access.transaction() as db:
        db.execute("update jobs set due=?", (int(time.time()) - 1,))
    monkeypatch.setattr(
        channels, "deliver", lambda *args: (_ for _ in ()).throw(TimeoutError())
    )
    assert channels.run_one() and not channels.run_one()
    assert sync()["plans"][0]["state"] == "unknown"
    monkeypatch.delenv("ACCESS_LIVE")
    assert plan(data).status_code == 403


def test_rehearsal_never_calls_or_changes_permissions(monkeypatch):
    monkeypatch.delenv("ACCESS_LIVE")
    monkeypatch.delenv("PUBLIC_BASE_URL")
    for i, v in enumerate(["", "1", "4", "1", "9"]):
        data = {"session": "1234test", "turn": i, "choice": v, "topic": "parts"}
        r = client.post("/v1/access/rehearse", json=data)
        assert r.json()["done"] == (i == 4)
    assert len(sync()["events"]) == 2 and not sync()["plans"]
    with access.transaction() as db:
        assert not access.blocked(db, "ada", "call")


def test_delivery_waits_for_all_unique_parts():
    send()
    with access.transaction() as db:
        job = db.execute("select id from jobs").fetchone()[0]
    for event, identifier, expected in [
        ("sms:sent", "out", "sent"),
        ("sms:delivered", "p1", "delivery-report"),
        ("sms:delivered", "p1", "delivery-report"),
        ("sms:delivered", "p2", "delivered"),
    ]:
        raw = json.dumps(
            {
                "deviceId": "test",
                "event": event,
                "id": identifier,
                "payload": {"messageId": job, "partsCount": 2},
            }
        ).encode()
        stamp = str(int(time.time()))
        signature = hmac.new(b"demo", raw + stamp.encode(), hashlib.sha256).hexdigest()
        result = client.post(
            "/webhooks/sms",
            content=raw,
            headers={"X-Timestamp": stamp, "X-Signature": signature},
        )
        assert result.is_success
        with access.transaction() as db:
            assert db.execute("select state from jobs").fetchone()[0] == expected


def test_scheduled_call_adapter_and_expired_consent(monkeypatch):
    dispatched = []

    class FakeClient:
        def __init__(self, *args):
            self.calls = self

        def create(self, **kwargs):
            dispatched.append(kwargs)
            return type("TestCall", (), {"sid": "CA123"})

    monkeypatch.setattr(channels, "Client", FakeClient)
    with access.transaction() as db:
        access.enqueue(db, "ada", "call", int(time.time()), "equal", "job-a")
        access.enqueue(db, "ada", "call", int(time.time()), "parts", "job-b")
    assert channels.run_one()
    assert (
        dispatched[0]["to"] == number
        and dispatched[0]["url"] == endpoint + "/webhooks/voice"
    )
    monkeypatch.delenv("ACCESS_PILOTS")
    assert channels.run_one() and len(dispatched) == 1


def test_invalid_telephony_setup_disables_channel(monkeypatch):
    assert set(sync()["allowed"]) == {"sms", "call"}
    assert not access.consent({**access.pilot("ada"), "pin": ""}, "call")
    monkeypatch.setenv("PUBLIC_BASE_URL", "http://demo.invalid")
    monkeypatch.setenv("GATEWAY_NUMBER", "0000")
    assert sync()["allowed"] == []
