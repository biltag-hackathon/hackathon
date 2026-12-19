import hashlib
import json
import uuid

import pytest
from fastapi.testclient import TestClient
from twilio.request_validator import RequestValidator

import access
import channels
import team_calls
from voice_gateway import app

client = TestClient(app)
endpoint = "/team/calls"
test_key = "a" * 32
headers = {"Authorization": "Bearer " + test_key}
sid = "CA" + "a" * 32
line = "+905550000101"
caller = "+15550000000"


@pytest.fixture
def panel(tmp_path, monkeypatch):
    for name, value in {
        "ACCESS_PILOTS": str(tmp_path / "pilots.json"),
        "ACCESS_DB": str(tmp_path / "test.sqlite"),
        "ACCESS_LIVE": "0",
        "TWILIO_TRIAL": "1",
        "TWILIO_TRIAL_INBOUND": "1",
        "ESITAI_TEAM_CALLS": "1",
        "TWILIO_AUTH_TOKEN": "test",
        "TWILIO_ACCOUNT_SID": "ACtest",
        "TWILIO_FROM": caller,
        "PUBLIC_BASE_URL": "https://example.invalid",
    }.items():
        monkeypatch.setenv(name, value)
    monkeypatch.setattr(team_calls, "PRIVATE", tmp_path)
    files = {
        "pilots.json": [
            {
                "owner": "test",
                "number": line,
                "verified": True,
                "studentConsent": True,
                "adultTrialConsent": True,
                "call": True,
                "sinif_duzeyi": 5,
                "pin": channels.pin_hash("4321"),
            }
        ],
        "arama-ekibi.json": {"test": hashlib.sha256(test_key.encode()).hexdigest()},
        "test-ogrencileri.json": [
            {
                "id": "test",
                "ad": "Test",
                "aramaPIN": "4321",
                "telefonSonDort": "0101",
                "parola": "private-password",
            }
        ],
    }
    for filename, contents in files.items():
        path = tmp_path / filename
        path.write_text(json.dumps(contents))
        path.chmod(0o600)
    sent = []

    def provider(resource="", *, form=None):
        if not resource:
            return {"type": "Trial", "status": "active"}
        if form is not None:
            sent.append(form)
            return {"sid": sid, "status": "queued"}
        assert resource == "/Calls/" + sid
        return {"status": "ringing"}

    monkeypatch.setattr(team_calls, "provider", provider)
    return sent


def action(kind, **kwargs):
    return client.post(endpoint, headers=headers, json={"action": kind, **kwargs})


def test_only_team_can_reveal_pin(panel):
    assert client.post(endpoint, json={"action": "list"}).status_code == 401
    assert (
        client.post(
            endpoint,
            headers={"Authorization": "Bearer " + "b" * 32},
            json={"action": "list"},
        ).status_code
        == 403
    )
    listing = action("list")
    assert "no-store" in listing.headers["cache-control"]
    assert "4321" not in listing.text and "private-password" not in listing.text
    key = listing.json()["lines"][0]["id"]
    assert action("pin", target=key).json() == {"pin": "4321"}
    assert (
        action(
            "call", target=key, number=line, request_id=str(uuid.uuid4())
        ).status_code
        == 422
    )
    assert (
        action("call", target="b" * 24, request_id=str(uuid.uuid4())).status_code == 404
    )
    assert not panel


def webhook(call_id):
    form = {
        "AccountSid": "ACtest",
        "From": caller,
        "To": line,
        "CallSid": call_id,
        "Direction": "outbound-api",
    }
    signature = RequestValidator("test").compute_signature(
        "https://example.invalid/webhooks/voice", form
    )
    return client.post(
        "/webhooks/voice", data=form, headers={"X-Twilio-Signature": signature}
    )


def test_manual_call_retries_status_and_callback(panel):
    request = {"target": channels.digest("test"), "request_id": str(uuid.uuid4())}
    assert webhook(sid).status_code == 403
    assert action("call", **request).json() == {"state": "queued"}
    assert action("call", **request).json() == {"state": "accepted"}
    assert action("status", **request).json() == {"state": "ringing"}
    assert (
        action(
            "call", target=request["target"], request_id=str(uuid.uuid4())
        ).status_code
        == 429
    )
    assert panel == [
        {"From": caller, "To": line, "Url": "https://example.invalid/webhooks/voice"}
    ]
    assert "Başlamak" in webhook(sid).text
    assert webhook("CAother").status_code == 403
    assert not channels.run_one()


def test_paid_or_blocked_lines_never_dial(panel, monkeypatch):
    request = {"target": channels.digest("test"), "request_id": str(uuid.uuid4())}
    with access.transaction() as db:
        access.stop(db, "test", "call")
    assert action("call", **request).status_code == 403
    monkeypatch.setattr(
        team_calls, "provider", lambda *a, **kw: {"type": "Full", "status": "active"}
    )
    assert action("call", **request).json()["detail"] == "trial_required"
    assert not panel
