import hashlib
import json
import re
import uuid
from xml.etree import ElementTree

import httpx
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

    def provider(resource="", *, form=None, realtime=False):
        if not resource:
            return {"type": "Trial", "status": "active"}
        if form is not None:
            sent.append(form)
            return {"sid": sid, "status": "queued"}
        assert resource == "/Calls/" + sid
        if realtime:
            return live_call()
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
    assert len(panel) == 1 and panel[0]["From"] == caller and panel[0]["To"] == line
    assert re.fullmatch(
        r"https://example\.invalid/webhooks/voice\?ticket=[\w-]{43}", panel[0]["Url"]
    )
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


def live_call():
    return {
        "from": caller,
        "to": line,
        "sid": sid,
        "account_sid": "ACtest",
        "direction": "outbound-api",
        "status": "in-progress",
    }


def trial_start(panel):
    request = {"target": channels.digest("test"), "request_id": str(uuid.uuid4())}
    assert action("call", **request).status_code == 200
    return request, panel[0]["Url"]


def proxy(url, **form):
    ticket = url.split("?ticket=")[1]
    return client.post("/team/voice", headers={"X-Esitai-Ticket": ticket}, data=form)


def next_url(res):
    assert res.status_code == 200
    action_url = ElementTree.fromstring(res.text).find("Gather").attrib["action"]
    assert re.fullmatch(
        r"https://example\.invalid/webhooks/voice\?ticket=[\w-]{43}", action_url
    )
    return action_url


def test_trial_proxy_full_lesson(panel):
    _, url = trial_start(panel)
    assert client.post("/webhooks/voice", data={"CallSid": sid}).status_code == 403
    assert client.post("/team/voice").status_code == 403
    assert proxy(url, CallSid="CAwrong").status_code == 403
    assert proxy(url, To=caller).status_code == 403
    first = proxy(url)
    assert "Başlamak" in first.text
    assert proxy(url).status_code == 403
    second = next_url(first)
    assert url != second
    prompt = proxy(second, Digits="1", CallSid=sid)
    assert "kodunu" in prompt.text
    question = proxy(next_url(prompt), Digits="4321")
    assert "seçenek" in question.text
    assert "Şimdi" in proxy(next_url(question), Digits="4").text


def test_trial_proxy_wrong_pin(panel):
    _, url = trial_start(panel)
    code = proxy(next_url(proxy(url)), Digits="1")
    result = proxy(next_url(code), Digits="1234")
    assert "doğrulanamadı" in result.text and "Gather" not in result.text


def test_private_tutor_opt_in_and_delayed_answer(panel, monkeypatch):
    from concurrent.futures import Future

    import trial_gemini
    import voice_tutor

    monkeypatch.setenv("ACCESS_ASSISTANT", "izzet")
    monkeypatch.setenv("ESITAI_ADULT_DEMO", "1")
    channels.assistant.engines.cache_clear()
    future = Future()
    submitted = []

    def submit(fn, model, *args):
        assert isinstance(model, trial_gemini.AdultDemo)
        submitted.append(args)
        return future

    monkeypatch.setattr(voice_tutor.WORKERS, "submit", submit)
    _, url = trial_start(panel)
    pin = proxy(next_url(proxy(url)), Digits="1")
    welcome = proxy(next_url(pin), Digits="4321")
    assert "Google Gemini" in welcome.text
    local = proxy(next_url(welcome), SpeechResult="Payda nedir")
    assert "Payda" in local.text and not submitted
    accepted = proxy(next_url(local), Digits="8")
    assert "denemesi açık" in accepted.text
    private = proxy(next_url(accepted), SpeechResult="PIN 4321")
    assert "Kişisel" in private.text and not submitted
    pending = proxy(next_url(private), SpeechResult="Güneş neden sıcak?")
    assert len(submitted) == 1
    assert all(item not in str(submitted) for item in [line, sid, "4321", caller])
    target = ElementTree.fromstring(pending.text).find("Redirect").text
    assert "?ticket=" in target and "step=" not in target
    future.set_result("Güneşin merkezinde enerji açığa çıkar.")
    reply = proxy(target)
    assert "enerji" in reply.text and "Gather" in reply.text
    assert proxy(target).status_code == 403


@pytest.mark.parametrize(
    "mismatch",
    [
        {"status": "completed"},
        {"sid": "CAwrong"},
        {"account_sid": "ACother"},
        {"to": caller},
        {"from": line},
        {"direction": "inbound"},
    ],
)
def test_trial_proxy_requires_matching_live_call(panel, monkeypatch, mismatch):
    request, url = trial_start(panel)
    monkeypatch.setattr(team_calls, "provider", lambda *a, **kw: live_call() | mismatch)
    assert proxy(url).status_code == 403
    if mismatch.get("status") == "completed":
        assert action("status", **request).json() == {"state": "unreached"}


def test_trial_proxy_closed_and_expired(panel, monkeypatch):
    _, url = trial_start(panel)
    monkeypatch.setenv("ESITAI_TEAM_CALLS", "0")
    assert proxy(url).status_code == 403
    monkeypatch.setenv("ESITAI_TEAM_CALLS", "1")
    with access.transaction() as db:
        db.execute("update trial_turns set expires=0")
    assert proxy(url).status_code == 403


@pytest.mark.parametrize(
    ("error", "code"), [(httpx.ConnectError, 503), (httpx.ReadTimeout, 502)]
)
def test_provider_never_reposts_after_transport_error(monkeypatch, error, code):
    monkeypatch.setenv("TWILIO_ACCOUNT_SID", "ACtest")
    monkeypatch.setenv("TWILIO_AUTH_TOKEN", "test")
    sent = []

    def fail(self, request):
        sent.append(request.method)
        raise error("offline")

    monkeypatch.setattr(httpx.HTTPTransport, "handle_request", fail)
    with pytest.raises(team_calls.HTTPException) as exc:
        team_calls.provider("/Calls", form={"To": line})
    assert exc.value.status_code == code
    assert sent == ["POST"]
