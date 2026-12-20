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
    for name in (
        "ACCESS_ASSISTANT",
        "GEMINI_API_KEY",
        "GEMINI_MODEL",
        "GEMINI_REASONING",
        "TWILIO_TRIAL",
        "TWILIO_TRIAL_INBOUND",
        "ESITAI_GGUF",
        "ESITAI_MODEL_URL",
        "ESITAI_LLM_URL",
        "ESITAI_RAG_URL",
        "ESITAI_SORU_BANKASI",
        "ESITAI_OGRENCI_ESLEME",
        "GATEWAY_SIM",
    ):
        monkeypatch.delenv(name, raising=False)
    channels.assistant.engines.cache_clear()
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


def send(
    text="SORU", mid="1", stamp=None, key="demo", sender=number, device="test", sim=2
):
    raw = json.dumps(
        {
            "event": "sms:received",
            "deviceId": device,
            "id": mid,
            "payload": {
                "messageId": mid,
                "message": text,
                "sender": sender,
                "simNumber": sim,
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


def test_izzet_plain_sms_replies_and_app_cards(monkeypatch):
    monkeypatch.setenv("ACCESS_ASSISTANT", "izzet")
    monkeypatch.setenv("GATEWAY_SIM", "1")
    outgoing = []

    def fake_delivery(job, recipient, body):
        outgoing.append((recipient, job["sim"], body))
        return job["id"]

    monkeypatch.setattr(channels, "deliver", fake_delivery)
    assert send("BASLA", sender="0" + number[-10:], sim=None).json()["accepted"]
    assert send("BASLA").json()["duplicate"]
    assert send("IPUCU", mid="2").json()["accepted"]
    assert send("A", mid="3").json()["accepted"]
    assert send("EAI abcdef1234 parts SORU", mid="4").json()["accepted"]
    assert not outgoing
    for _ in range(4):
        assert channels.run_one()
    assert not channels.run_one()
    assert outgoing[0][:2] == (number, 1)
    assert "A) 3/12" in outgoing[0][2]
    assert "Ipucu" in outgoing[1][2]
    assert "Dogru" in outgoing[2][2]
    assert outgoing[3][2].startswith("EAI1 abcdef1234")
    events = sync()["events"]
    # Start: welcome + question; hint; answer: result + next question; app card.
    assert [e["kind"] for e in events] == [
        "lesson", "quiz", "lesson", "ok", "quiz", "quiz"
    ]
    first, result = events[1], events[3]
    assert first["question"] == result["question"] and result["link"] == first["id"]
    assert result["verdict"] == "dogru" and result["attempt"] == 1
    assert first["options"] == ["3/12", "12/3", "3/9"]
    assert send("DUR", mid="5").json()["stopped"]
    assert not send("BASLA", mid="6").json()["accepted"]


def test_izzet_twilio_signed_call(monkeypatch):
    monkeypatch.setenv("ACCESS_ASSISTANT", "izzet")
    assert call(bad=True).status_code == 403
    assert "doğrulanamadı" in call("talk", 3, "1", sid="other").text
    assert "doğrulanamadı" in call("pin", 2, "0000", sid="other").text
    assert "uygun" in call().text
    assert "kodunu" in call("ready", 1, "1").text
    greeting = call("pin", 2, "1234")
    assert "Sorunu kendi" in greeting.text and "şut" not in greeting.text
    first = call("talk", 3, "1")
    assert "şut" in first.text and "A) 3 bölü 12" in first.text
    assert "bir, iki veya üç tuşla" in first.text
    assert "şut" in call("talk", 4, "5").text
    answer = call("talk", 5, speech="bir")
    assert "Doğru" in answer.text
    assert answer.text == call("talk", 5, "2").text
    assert len(sync()["events"]) == 4
    assert (
        ET.fromstring(call("talk", 6, speech="bitir").text).find("Hangup") is not None
    )
    assert not channels.run_one()


def test_two_option_voice_prompts_follow_the_student_profile(monkeypatch):
    monkeypatch.setenv("ACCESS_ASSISTANT", "izzet")
    student = access.pilot(owner="ada")
    # Grade 3 starts with the two-option question of its own grade.
    student.update(sinif_duzeyi=3, ilgi_alani="hayvanlar")
    monkeypatch.setattr(channels, "pilot", lambda *args, **kwargs: student)
    call()
    call("ready", 1, "1")
    call("pin", 2, "1234")
    question = call("talk", 3, speech="test").text
    assert "payda" in question and "bir veya iki tuşla" in question
    retry = call("talk", 4, "3").text
    assert "bir veya iki tuşla" in retry and "ya da C" not in retry
    assert "Doğru" in call("talk", 5, "2").text


def test_gemini_sms_and_signed_voice_do_not_send_call_metadata(monkeypatch):
    import io
    import urllib.request

    monkeypatch.setenv("ACCESS_ASSISTANT", "izzet")
    monkeypatch.setenv("GEMINI_API_KEY", "test-key")
    requests = []

    def model(request, timeout):
        requests.append(request)
        message = {"content": "Doğru, payı güzel buldun!"}
        return io.BytesIO(json.dumps({"choices": [{"message": message}]}).encode())

    monkeypatch.setattr(urllib.request, "urlopen", model)
    assert send("BASLA").json()["accepted"]
    assert send("A", mid="2").json()["accepted"]
    result = next(e for e in sync()["events"] if e["kind"] == "ok")
    assert "payi güzel buldun" in result["text"]
    call()
    call("ready", 1, "1")
    call("pin", 2, "1234")
    call("talk", 3, "1")
    answer = call("talk", 4, "1")
    assert "payı güzel buldun" in answer.text
    assert call("talk", 4, "1").text == answer.text
    assert len(requests) == 2
    for request in requests:
        assert (
            request.full_url
            == "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions"
        )
        assert request.get_header("Authorization") == "Bearer test-key"
        assert json.loads(request.data)["model"] == "gemini-3.5-flash-lite"
        for private in [number, "CA123", "1234", "test-key"]:
            assert private not in request.data.decode()


def test_empty_gemini_response_keeps_voice_lesson_open(monkeypatch):
    import io
    import urllib.request

    monkeypatch.setenv("ACCESS_ASSISTANT", "izzet")
    monkeypatch.setenv("GEMINI_API_KEY", "test-key")
    monkeypatch.setattr(
        urllib.request, "urlopen", lambda *args, **kwargs: io.BytesIO(b'{"choices":[]}')
    )
    call()
    call("ready", 1, "1")
    call("pin", 2, "1234")
    call("talk", 3, "1")
    answer = call("talk", 4, "1")
    assert "Doğru" in answer.text and "Gather" in answer.text


def test_free_question_does_not_grade_or_advance_the_quiz(monkeypatch):
    monkeypatch.setenv("ACCESS_ASSISTANT", "izzet")
    student = {**access.pilot(owner="ada"), "sinif_duzeyi": 4, "ilgi_alani": "pizza"}
    monkeypatch.setattr(channels, "pilot", lambda *a, **kw: student)
    greeting = call("pin", 2, "1234").text
    assert "Chirp3-HD-Aoede" in greeting and "Sorunu" in greeting
    assert "pizza" in call("talk", 3, speech="Payda nedir?").text
    question = call("talk", 4, "1").text
    assert "yendi" in question
    assert "dinliyorum" in call("talk", 5, "6").text
    assert "pizza" in call("talk", 6, speech="Anlamadım").text
    assert "yendi" in call("talk", 7, speech="teste dön").text
    assert not channels.run_one()


@pytest.mark.parametrize("sms_ready", [True, False])
def test_long_voice_explanation_uses_existing_sms_queue_only_once(
    monkeypatch, sms_ready
):
    monkeypatch.setenv("ACCESS_ASSISTANT", "izzet")
    if not sms_ready:
        with access.transaction() as db:
            access.stop(db, "ada", "sms")
    call("pin", 2, "1234")
    result = call("talk", 3, speech="Pay ve paydayı adım adım anlat").text
    assert result == call("talk", 3, speech="tekrar").text
    assert ("SMS sırasına" in result) == sms_ready
    assert "Bir kesirde" in result and "devam et" not in result
    assert "Gather" in call("talk", 4, "7").text
    with access.transaction() as db:
        rows = db.execute(
            "select body,owner from jobs where kind='sms' and state='pending'"
        ).fetchall()
        assert len(rows) == int(sms_ready)
        if sms_ready:
            assert rows[0]["owner"] == "ada" and len(rows[0]["body"]) > 175
            assert "1234" not in rows[0]["body"]


def test_stop_while_sms_is_preparing(monkeypatch):
    monkeypatch.setenv("ACCESS_ASSISTANT", "izzet")

    def stop_during_reply(*args):
        with access.transaction() as db:
            access.stop(db, "ada", "sms")
        return channels.assistant.SmsTurn(["Yanıt"], "basla")

    monkeypatch.setattr(channels.assistant, "sms_turn", stop_during_reply)
    assert send("BASLA").json()["accepted"]
    assert not channels.run_one()
    assert not sync()["events"]


def test_gateway_port_only_serves_signed_webhooks(monkeypatch):
    from gateway import app as gateway

    external = TestClient(gateway)
    assert external.get("/docs").status_code == 404
    assert external.post("/v1/access/sync", json=[]).status_code == 404
    for path in ("/webhooks/sms", "/webhooks/voice"):
        assert external.post(path).status_code == 403
    monkeypatch.delenv("ACCESS_LIVE")
    assert not send("YARDIM").json()["accepted"]
    assert call().status_code == 403


def test_pilot_registration_requires_consent_and_hashes_pin(tmp_path, monkeypatch):
    import channel_setup

    path = tmp_path / "enrol.json"
    path.write_text("[]")
    monkeypatch.setenv("ACCESS_PILOTS", str(path))
    owner = "11111111-1111-1111-1111-111111111111"
    answers = iter(
        [
            owner,
            "ikisi",
            "evet",
            "evet",
            "hayır",
            owner,
            "ikisi",
            "evet",
            "evet",
            "evet",
        ]
    )
    private = iter([number, number, "1234", "1234"])
    monkeypatch.setattr("builtins.input", lambda _: next(answers))
    monkeypatch.setattr(channel_setup, "getpass", lambda _: next(private))
    with pytest.raises(SystemExit):
        channel_setup.add_pilot()
    assert path.read_text() == "[]"
    channel_setup.add_pilot()
    p = access.pilot(owner=owner)
    assert access.consent(p, "call") and access.consent(p, "sms")
    assert channels.valid_pin(p["pin"], "1234") and p["pin"] != "1234"
    assert (path.stat().st_mode & 0o777) == 0o600


def test_voice_trial_only_accepts_incoming_calls(monkeypatch):
    with access.transaction() as db:
        assert access.enqueue(db, "ada", "call", int(time.time()), "parts", "old-job")
    monkeypatch.setenv("TWILIO_TRIAL", "1")
    assert "call" not in sync()["allowed"]
    assert "sms" in sync()["allowed"]
    xml = call().text
    assert 'input="dtmf speech"' in xml and "ertelemek" not in xml
    assert "kodunu" in call("ready", 1, "1").text
    assert "geri arama" in call("ready", 1, "2", sid="CA2").text
    assert "Hangup" in call("talk", 10, "1").text
    assert not channels.run_one()


def test_adult_trial_consent_is_scoped_to_inbound_voice(monkeypatch):
    monkeypatch.setenv("ACCESS_LIVE", "0")
    monkeypatch.setenv("TWILIO_TRIAL", "1")
    monkeypatch.setenv("TWILIO_TRIAL_INBOUND", "1")
    p = {**access.pilot(owner="ada"), "guardianConsent": False}
    assert not access.consent(p, "call")
    p["adultTrialConsent"] = True
    assert access.consent(p, "call")
    assert not access.consent(p, "sms")
    assert not access.consent({**p, "studentConsent": False}, "call")
    assert not access.consent({**p, "verified": False}, "call")
    assert not access.consent({**p, "pin": ""}, "call")
    assert access.enabled("call") and not access.outbound_enabled("call")
    assert not access.enabled("sms")
    monkeypatch.setattr(channels, "pilot", lambda *args, **kwargs: p)
    assert call(bad=True).status_code == 403
    assert "Başlamak" in call().text
    assert "kodunu" in call("ready", 1, "1").text
    assert "doğrulanamadı" in call("pin", 2, "0000").text
    monkeypatch.setenv("TWILIO_TRIAL", "0")
    assert not access.consent(p, "call") and not access.enabled("call")


def test_origin_proof_and_voice_only_routes(tmp_path):
    from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey

    from voice_gateway import create_app

    key = Ed25519PrivateKey.generate()
    path = tmp_path / "origin"
    path.write_bytes(key.private_bytes_raw())
    app = TestClient(create_app(path))
    nonce = "ab" * 32
    proof = app.get("/_voice/proof", params={"nonce": nonce})
    assert proof.headers["cache-control"] == "no-store"
    key.public_key().verify(
        base64.b64decode(proof.content), b"esitai-voice-v1:" + nonce.encode()
    )
    assert app.get("/_voice/proof?nonce=other").status_code == 422
    assert app.post("/webhooks/voice").status_code == 403
    for path in ("/webhooks/sms", "/v1/access/sync", "/docs", "/openapi.json"):
        assert app.post(path).status_code == 404


def test_spoken_controls_keep_quiz_and_tutor_context(monkeypatch):
    monkeypatch.setenv("ACCESS_ASSISTANT", "izzet")
    call("pin", 2, "1234")
    assert "şut" in call("talk", 3, speech="Bana soru sor.").text
    assert "Tüm şut" in call("talk", 4, speech="Bir ipucu verir misin?").text
    assert "şut" in call("talk", 5, speech="Tekrar et.").text
    assert "dinliyorum" in call("talk", 6, speech="Soru sor!").text
    answer = call("talk", 7, speech="Pay ve paydayı adım adım anlat.").text
    assert "Payda" in answer and "Bir kesirde" in answer
    continuation = call("talk", 8, speech="Açıklamanın devamını anlatır mısın?").text
    assert "Açıklama bitti" in continuation
    assert "Bir kesirde" in call("talk", 9, speech="Tekrar").text
    assert "şut" in call("talk", 10, speech="Teste dön").text


@pytest.mark.parametrize(
    ("spoken", "key"),
    [
        ("İp ucu", "4"),
        ("İpucu ver", "4"),
        ("Tekrar", "5"),
        ("Soruyu tekrar eder misin?", "5"),
        ("Soru sor", "6"),
        ("Soru sormak istiyorum", "6"),
        ("Devam et", "7"),
        ("Açıklamanın devamı", "7"),
        ("Devamını oku", "7"),
    ],
)
def test_spoken_command_aliases(spoken, key):
    assert channels.assistant.voice_command(spoken) == key


def test_izzet_cards_for_app_students_carry_results(monkeypatch):
    monkeypatch.setenv("ACCESS_ASSISTANT", "izzet")
    outgoing = []
    monkeypatch.setattr(
        channels, "deliver", lambda job, to, body: outgoing.append(body) or job["id"]
    )
    seen = []
    real = channels.assistant.context
    monkeypatch.setattr(
        channels.assistant,
        "context",
        lambda p, grade=None: seen.append(grade) or real(p, grade),
    )
    r = client.post("/v1/access/sync?grade=4", json=[])
    assert r.status_code == 200
    feed = r.json()
    assert send("BASLA", mid="c1").json()["accepted"]
    assert send("C", mid="c2").json()["accepted"]
    while channels.run_one():
        pass
    assert seen[0] == 4
    key = Ed25519PublicKey.from_public_bytes(base64.b64decode(feed["publicKey"]))
    cards = [c for body in outgoing for c in body.split("\nEAI1 ")]
    # Welcome + question, then the wrong-answer result (same question stays).
    assert len(cards) == 3 and outgoing[0].startswith("EAI1 ")
    for card in cards:
        card = card if card.startswith("EAI1 ") else "EAI1 " + card
        text, signature = card.rsplit("\n#", 1)
        key.verify(base64.b64decode(signature), ("ada\n" + text).encode())
    # Grade 4: the first question comes from the student's own grade.
    assert "A) 5/8 | B) 3/8 | C) 8/3" in outgoing[0] and "question=soru-0003" in outgoing[0]
    result = next(c for c in cards if " retry " in c.split("\n")[0])
    assert "@ verdict=yanlis;attempt=1;misconception=Y03;skill=parca-butun" in result
    events = sync()["events"]
    wrong = next(e for e in events if e["kind"] == "retry")
    assert wrong["misconception"] == "Y03" and wrong["topic"] == "parts"
