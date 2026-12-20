"""SMSGate and Twilio adapters. No delivery occurs in the API process."""

import argparse
import getpass
import hashlib
import hmac
import json
import os
import re
import secrets
import time
from typing import Literal
from urllib.parse import parse_qsl

import httpx
from fastapi import (
    APIRouter,
    BackgroundTasks,
    Depends,
    HTTPException,
    Request,
    Response,
)
from pydantic import BaseModel, Field
from starlette.concurrency import run_in_threadpool
from twilio.request_validator import RequestValidator
from twilio.rest import Client
from twilio.twiml.voice_response import VoiceResponse

import channel_assistant as assistant
from access import (
    QUESTIONS,
    TOPICS,
    blocked,
    consent,
    enabled,
    enqueue,
    exchange,
    get_event,
    latest,
    normalize,
    outbound_enabled,
    pilot,
    profile,
    stop,
    student,
    transaction,
    wire,
)
from voice_tutor import MORE

router = APIRouter()
webhooks = APIRouter()
GATEWAY = "https://api.sms-gate.app/3rdparty/v1/messages"
env = os.getenv


def digest(text):
    return hashlib.sha256(text.encode()).hexdigest()[:24]


def pin_hash(value):
    salt = secrets.token_bytes(16)
    return (
        salt.hex()
        + ":"
        + hashlib.pbkdf2_hmac("sha256", value.encode(), salt, 600000).hex()
    )


def valid_pin(stored, value):
    try:
        salt, expected = stored.split(":")
        return hmac.compare_digest(
            hashlib.pbkdf2_hmac(
                "sha256", value.encode(), bytes.fromhex(salt), 600000
            ).hex(),
            expected,
        )
    except (ValueError, AttributeError):
        return False


def seen(db, key):
    result = db.execute("select response from callbacks where key=?", (key,)).fetchone()
    if result and env("ESITAI_VOICE_DSN"):
        from voice_store import unseal

        return unseal(result[0])
    return result[0] if result else None


def save_voice_callback(db, key, value, *, once=False):
    if env("ESITAI_VOICE_DSN"):
        from voice_store import seal

        value = seal(value)
    statement = "insert or ignore" if once else "insert"
    db.execute(statement + " into callbacks(key,response) values(?,?)", (key, value))


@webhooks.post("/webhooks/sms")
async def sms(request: Request, background: BackgroundTasks):
    raw = await request.body()
    stamp = request.headers.get("X-Timestamp", "")
    signature = request.headers.get("X-Signature", "")
    secret = env("GATEWAY_SIGNING_KEY")
    if (
        not secret
        or not re.fullmatch(r"[0-9]{10}", stamp)
        or abs(time.time() - int(stamp)) > 300
    ):
        raise HTTPException(403)
    expected = hmac.new(
        secret.encode(), raw + stamp.encode(), hashlib.sha256
    ).hexdigest()
    if not re.fullmatch("[a-fA-F0-9]{64}", signature) or not hmac.compare_digest(
        expected, signature.lower()
    ):
        raise HTTPException(403)
    try:
        data = json.loads(raw)
        payload = data["payload"]
        mid = payload["messageId"]
        event = data["event"]
        if not data["deviceId"] or data["deviceId"] != env("GATEWAY_DEVICE"):
            raise HTTPException(403)
        if (
            not isinstance(mid, str)
            or not mid
            or not isinstance(data["id"], str)
            or not data["id"]
            or not isinstance(event, str)
        ):
            raise ValueError()
    except (KeyError, ValueError, TypeError):
        raise HTTPException(422)
    with transaction() as db:
        if event in ("sms:sent", "sms:delivered", "sms:failed", "sms:cancelled"):
            job = db.execute(
                "select state from jobs where id=? and kind='sms'", (mid,)
            ).fetchone()
            if not job or job[0] in ("delivered", "cancelled", "failed"):
                return {"accepted": False}
            parts = payload.get("partsCount")
            if type(parts) is not int or parts < 1:
                parts = None
            db.execute(
                "insert or ignore into delivery values(?,?,?,?)",
                (mid, data["id"], event, parts),
            )
            expected_count, reports = db.execute(
                """select max(case when kind='sms:sent' then parts end),
                sum(kind='sms:delivered') from delivery where message=?""",
                (mid,),
            ).fetchone()
            if event in ("sms:failed", "sms:cancelled"):
                state = event.split(":")[1]
            elif expected_count and reports >= expected_count:
                state = "delivered"
            else:
                state = "delivery-report" if reports else "sent"
            db.execute("update jobs set state=? where id=?", (state, mid))
            return {"accepted": True}
        if event != "sms:received":
            raise HTTPException(422)
        sim = payload.get("simNumber")
        if sim is None and re.fullmatch(r"[1-9]\d?", env("GATEWAY_SIM", "")):
            sim = int(env("GATEWAY_SIM"))
        message = payload.get("message")
        if (
            type(sim) != int
            or sim < 1
            or not isinstance(message, str)
            or not 1 <= len(message) <= 300
        ):
            raise HTTPException(422)
        if not isinstance(payload.get("sender"), str) or not payload["sender"]:
            raise HTTPException(422)
        sender = payload["sender"].strip()
        if re.fullmatch(r"(?:0|90)?5[0-9]{9}", sender):
            sender = "+90" + sender[-10:]
        p = pilot(number=sender)
        if not p or not consent(p, "sms") or not enabled("sms"):
            return {"accepted": False}
        owner = p["owner"]
        key = "sms-" + digest(data["deviceId"] + ":" + mid)
        event_key = "in-" + digest(data["id"])
        if seen(db, key) or seen(db, event_key):
            return {"duplicate": True}
        db.executemany(
            "insert into callbacks values(?,'received')", [(key,), (event_key,)]
        )
        match = re.fullmatch(
            r"EAI ([a-z0-9_-]{8,40}) (parts|equal|compare) (.{1,180})", message.strip()
        )
        prompt = match[3] if match else message
        if normalize(prompt) in ("dur", "stop", "iptal"):
            stop(db, owner, "sms")
            return {"stopped": True}
        if blocked(db, owner, "sms"):
            return {"accepted": False}
        request_id = match[1] if match else digest(key)
        if get_event(db, owner, request_id):
            return {"duplicate": True}
        # EAI commands and references to signed quizzes must stay on the
        # original three-choice path, including a reply to a scheduled quiz.
        previous = latest(db, owner)
        card_answer = (
            previous
            and previous["kind"] == "quiz"
            # İzzet's questions carry "question"; only app cards use this path.
            and "question" not in previous
            and normalize(prompt) in ("a", "b", "c", "1", "2", "3")
        )
        if assistant.selected() and not match and not card_answer:
            # The gateway gets an immediate acknowledgement. Never hold the SQLite
            # write lock across inference, and never send through two gateways.
            topic = previous["topic"] if previous else "parts"
            accepted = enqueue(db, owner, "sms", int(time.time()), topic, key, "", sim)
            if accepted:
                db.execute("update jobs set state='preparing' where id=?", (key,))
                background.add_task(prepare_sms, owner, key, request_id, prompt, topic)
            return {"accepted": accepted}
        row = exchange(
            db, owner, request_id, prompt, "sms", match[2] if match else None
        )
        if row["id"] != request_id:
            return {"duplicate": True}
        accepted = enqueue(
            db,
            owner,
            "sms",
            int(time.time()),
            row["topic"],
            key,
            wire(db, owner, row),
            sim,
        )
        return {"accepted": accepted}


def remember(db, owner, key, topic, text, channel):
    row = {
        "id": key,
        "topic": topic,
        "channel": channel,
        "kind": "lesson",
        "text": "" if env("ESITAI_VOICE_DSN") else text,
        "time": int(time.time() * 1000),
    }
    db.execute(
        "insert into events values(?,?,?,?)",
        (owner, key, row["time"], json.dumps(row, ensure_ascii=False)),
    )


# İzzet's question bank skills, mapped to the app's three fraction lessons.
SKILL_TOPIC = {
    "pay-payda": "parts",
    "parca-butun": "parts",
    "denk-kesir": "equal",
    "sadelestirme": "equal",
    # Adding fractions starts from equivalent fractions with a common denominator.
    "toplama-cikarma": "equal",
    "karsilastirma": "compare",
}


def sms_rows(db, owner, request_id, turn, topic):
    """Learning records for one assistant turn: feedback or result, then a new question."""
    now = int(time.time() * 1000)
    asked = turn.asked
    feedback = " ".join(
        m for m in turn.messages if not asked or m != asked["message"]
    ).strip()
    rows = []
    a = turn.answered
    if a:
        quiz = db.execute(
            """select record from events where owner=? and json_extract(record,'$.kind')='quiz'
            and json_extract(record,'$.question')=? order by rowid desc limit 1""",
            (owner, a["id"]),
        ).fetchone()
        rows.append(
            {
                "id": request_id + "-r",
                "topic": SKILL_TOPIC.get(a["skill"], topic),
                "channel": "sms",
                "time": now,
                "kind": "ok" if a["verdict"] == "dogru" else "retry",
                "link": json.loads(quiz[0])["id"] if quiz else "q" + digest(a["id"]),
                "text": feedback or ("Doğru!" if a["verdict"] == "dogru" else "Tekrar dene."),
                "verdict": a["verdict"],
                "attempt": a["attempt"],
                "misconception": a["misconception"],
                "skill": a["skill"],
                "grade": a["grade"],
                "question": a["id"],
            }
        )
    elif feedback:
        rows.append(
            {
                "id": request_id,
                "topic": topic,
                "channel": "sms",
                "time": now,
                "kind": "lesson",
                "text": feedback,
            }
        )
    if asked:
        rows.append(
            {
                "id": request_id + "-q",
                "topic": SKILL_TOPIC.get(asked["skill"], topic),
                "channel": "sms",
                "time": now + 1,
                "kind": "quiz",
                "text": asked["text"],
                "options": asked["options"],
                "skill": asked["skill"],
                "grade": asked["grade"],
                "question": asked["id"],
            }
        )
    return rows


def prepare_sms(owner, job, request_id, prompt, topic):
    p = pilot(owner)
    with transaction() as db:
        if not consent(p, "sms") or not enabled("sms") or blocked(db, owner, "sms"):
            db.execute("update jobs set state='cancelled' where id=?", (job,))
            return
        grade = profile(db, owner)["grade"]
    try:
        turn = assistant.sms_turn(p, prompt, request_id, grade)
        body = turn.text
        if not body or len(body) > 700:
            raise ValueError("Invalid assistant response")
    except Exception:  # noqa: BLE001 - fail closed at the optional model boundary
        with transaction() as db:
            db.execute(
                "update jobs set state='failed' where id=? and state='preparing'",
                (job,),
            )
        return
    with transaction() as db:
        current = pilot(owner)
        if (
            not consent(current, "sms")
            or current["number"] != p["number"]
            or blocked(db, owner, "sms")
            or not enabled("sms")
        ):
            db.execute("update jobs set state='cancelled' where id=?", (job,))
            return
        rows = sms_rows(db, owner, request_id, turn, topic)
        # Students with the app receive signed cards it can read and verify;
        # keypad phones keep the plain text. "cards": false opts a line out.
        if rows and profile(db, owner)["app"] and current.get("cards", True):
            cards = "\n".join(wire(db, owner, r) for r in rows)
            if len(cards) <= 1800:
                body = cards
        queued = db.execute(
            "update jobs set body=?,state='pending' where id=? and state='preparing'",
            (body, job),
        ).rowcount
        if queued:
            db.executemany(
                "insert or ignore into events values(?,?,?,?)",
                [
                    (owner, r["id"], r["time"], json.dumps(r, ensure_ascii=False))
                    for r in rows
                ],
            )


def base():
    public = env("PUBLIC_BASE_URL", "").rstrip("/")
    if not public.startswith("https://"):
        raise HTTPException(503)
    return public


def say(response, message):
    voice = env("TWILIO_TURKISH_VOICE") or "Google.tr-TR-Chirp3-HD-Aoede"
    response.say(message, language="tr-TR", voice=voice)


def ask(message, step, turn, *, action=None, interrupt=None):
    response = VoiceResponse()
    pin = step == "pin"
    # During playback only the independent stop listener can act on speech.
    # Never let ordinary speech recognition cut off a lesson.
    if interrupt:
        response.stop().transcription(name=interrupt)
    if step == "talk":
        say(response, message)
    gather = response.gather(
        input="dtmf" if pin else "dtmf speech",
        num_digits=4 if pin else 1,
        action=action or f"{base()}/webhooks/voice?step={step}&turn={turn}",
        method="POST",
        language="tr-TR",
        timeout=9 if step == "talk" else 6,
        speech_timeout=1 if step == "talk" else "auto",
        action_on_empty_result=True,
    )
    if step != "talk":
        say(gather, message)
    return str(response)


def end(message):
    r = VoiceResponse()
    say(r, message)
    r.hangup()
    return str(r)


def spoken(text):
    return (
        re.sub(r"(\d+)/(\d+)", r"\1 bölü \2", text)
        .replace(">", " büyüktür ")
        .replace("<", " küçüktür ")
        .replace("=", " eşittir ")
        .replace("×", " çarpı ")
        .replace("÷", " bölü ")
        .replace("+", " artı ")
    )


def dialogue(db, p, sid, step, turn, value, topic, demo=False):
    def prompt(text, stage, index):
        return {"text": text, "done": False} if demo else ask(text, stage, index)

    def finish(text):
        return {"text": text, "done": True} if demo else end(text)

    owner = p["owner"]
    command = normalize(value)
    trial = not demo and env("TWILIO_TRIAL") == "1"
    if turn > (9 if trial else 12) or (not demo and blocked(db, owner, "call")):
        return finish("Görüşme sona erdi.")
    if step == "start":
        if trial:
            return prompt(
                "Eşit AI. Başlamak için bir, aramaları kapatmak için dokuz.",
                "ready",
                1,
            )
        return prompt(
            "Eşit AI. Şimdi uygun musun? Başlamak için bir, bir saat ertelemek için iki, otomatik aramaları kapatmak için dokuz.",
            "ready",
            1,
        )
    if demo and command in ("9", "dokuz", "dur", "kapat", "bitir"):
        return finish("Prova sona erdi. Arama ayarları değişmedi.")
    if step == "ready":
        if command in ("2", "iki", "ertele"):
            if demo:
                return finish("Erteleme provası tamamlandı. Arama planlanmadı.")
            if trial:
                return finish("Deneme hattından geri arama yapılamıyor.")
            ok = enqueue(
                db,
                owner,
                "call",
                int(time.time()) + 3600,
                topic,
                "later-" + digest(sid),
            )
            return finish(
                "Bir saat sonra tekrar arayacağız." if ok else "Arama ertelenemedi."
            )
        if command in ("9", "dokuz", "kapat"):
            stop(db, owner, "call")
            return finish("Otomatik aramalar kapatıldı.")
        if command not in ("1", "bir", "evet", "uygunum"):
            return finish("Görüşmek üzere.")
        if not demo:
            return prompt("Dört haneli öğrenci kodunu tuşla.", "pin", turn + 1)
        step = "pin"
    if step == "pin":
        if not demo and not valid_pin(p.get("pin", ""), value):
            return finish("Kod doğrulanamadı. Görüşme sona erdi.")
        save_voice_callback(db, "verified-" + sid, owner, once=True)
        command = "soru"
    if seen(db, "verified-" + sid) != owner:
        return finish("Kod doğrulanamadı.")
    if step == "talk" and assistant.voice_command(value) == "dur":
        return prompt("Durdum. Seni dinliyorum.", "talk", turn + 1)
    if command in ("9", "dokuz", "kapat"):
        stop(db, owner, "call")
        return finish("Otomatik aramalar kapatıldı.")
    if not demo and assistant.selected() and step == "wait":
        return assistant.VoiceTurn(False, "", waiting=True)
    if not command or command in ("bitir", "hayir", "gorusuruz"):
        return finish("Görüşmek üzere.")
    if not demo and assistant.selected() and step in ("pin", "talk"):
        return assistant.VoiceTurn(step == "pin", value)
    context = seen(db, "context-" + sid)
    last = get_event(db, owner, context) if context else None
    if last:
        topic = last["topic"]
    if last and last["kind"] == "quiz":
        if command in ("ipucu", "4", "dort"):
            hint = QUESTIONS[topic][last["variant"]][3]
            return prompt(hint + " Şimdi bir, iki veya üçü seç.", "talk", turn + 1)
        if command in ("tekrar", "tekrarla"):
            command = "repeat"
        choice = {"bir": "1", "iki": "2", "uc": "3", "a": "1", "b": "2", "c": "3"}.get(
            command, command
        )
        if choice in ("1", "2", "3"):
            command = "yanit " + last["id"] + " " + choice
    elif command in ("1", "bir"):
        command = "soru"
    elif command in ("2", "iki"):
        command = "farkli anlat"
    elif command in ("3", "uc"):
        topic = TOPICS[(TOPICS.index(topic) + 1) % 3]
        command = "anlat"
    row = (
        last
        if last and command == "repeat"
        else exchange(
            db,
            owner,
            digest(f"{sid}:{turn}"),
            command,
            "demo" if demo else "voice",
            topic,
        )
    )
    db.execute(
        "insert or replace into callbacks values(?,?)", ("context-" + sid, row["id"])
    )
    text = spoken(row["text"])
    if row["kind"] == "quiz":
        text += " " + " ".join(
            f"{i + 1}. seçenek {spoken(opt)}." for i, opt in enumerate(row["options"])
        )
        text += " Bir, iki, üç veya ipucu için dört."
    else:
        text += " Yeni soru için bir, başka örnek için iki, sonraki konu için üç. Bitirmek için bitir de."
    return prompt(text, "talk", turn + 1)


@webhooks.post("/webhooks/voice")
async def voice(request: Request, step: str = "start", turn: int = 0):
    if not enabled("call"):
        raise HTTPException(403)
    raw = await request.body()
    try:
        pairs = parse_qsl(raw.decode(), keep_blank_values=True, max_num_fields=150)
    except ValueError:
        raise HTTPException(400)
    params = dict(pairs)
    url = (
        base()
        + request.url.path
        + ("?" + request.url.query if request.url.query else "")
    )
    signature = request.headers.get("X-Twilio-Signature", "")
    if (
        not signature
        or len(params) != len(pairs)
        or not RequestValidator(env("TWILIO_AUTH_TOKEN")).validate(
            url, params, signature
        )
        or params.get("AccountSid") != env("TWILIO_ACCOUNT_SID")
    ):
        raise HTTPException(403)
    outbound = params.get("Direction", "").startswith("outbound")
    if params.get("From" if outbound else "To") != env("TWILIO_FROM"):
        raise HTTPException(403)
    p = pilot(number=params.get("To" if outbound else "From", ""))
    sid = params.get("CallSid")
    if not sid or not consent(p, "call"):
        return Response(end("Bu hat kayıtlı değil."), media_type="application/xml")
    if outbound and env("TWILIO_TRIAL") == "1":
        # Only accept callbacks for a call created by the protected team panel.
        with transaction() as db:
            authorized = db.execute(
                "select 1 from jobs where id like 'team-%' and owner=? "
                "and remote=? and kind='call' and created>?",
                (p["owner"], sid, int(time.time()) - 900),
            ).fetchone()
        if not authorized or not p.get("adultTrialConsent"):
            raise HTTPException(403)
    value = params.get("Digits") or params.get("SpeechResult", "")
    xml = await run_in_threadpool(voice_turn, p, sid, step, turn, value)
    return Response(xml, media_type="application/xml")


def voice_turn(p, sid, step, turn, value, *, adult_demo=False, homework_lookup=None):
    owner = p["owner"]
    key = f"voice:{sid}:{step}:{turn}"
    with assistant.call_lock(sid):
        with transaction() as db:
            if blocked(db, owner, "call"):
                return end("Otomatik aramalar kapalı.")
            previous = seen(db, key)
            if previous:
                return previous
            job = db.execute(
                "select topic from jobs where remote=? and owner=?", (sid, owner)
            ).fetchone()
            prev = latest(db, owner)
            topic = job[0] if job else (prev["topic"] if prev else "parts")
            reply = dialogue(db, p, sid, step, turn, value, topic)
            if not isinstance(reply, assistant.VoiceTurn):
                save_voice_callback(db, key, reply)
                return reply

        try:
            result = assistant.voice_reply(
                p, sid, reply, adult_demo=adult_demo, homework_lookup=homework_lookup
            )
        except Exception:  # noqa: BLE001 - end the call without disclosing provider errors
            result = assistant.Reply(
                "Ders asistanına ulaşılamadı. Lütfen tekrar ara.", True
            )
        with transaction() as db:
            current = pilot(owner)
            if (
                not consent(current, "call")
                or current["number"] != p["number"]
                or blocked(db, owner, "call")
                or not enabled("call")
            ):
                return end("Görüşme sona erdi.")
            text = result.text
            if result.sms:
                queued = (
                    consent(current, "sms")
                    and outbound_enabled("sms")
                    and not blocked(db, owner, "sms")
                    and len(result.sms) <= 700
                    and enqueue(
                        db,
                        owner,
                        "sms",
                        int(time.time()),
                        topic,
                        "lesson-" + digest(key),
                        result.sms,
                    )
                )
                if queued:
                    text += " Ayrıntıları SMS sırasına ekledim."
                if result.has_more:
                    text += MORE
            if result.waiting:
                response = VoiceResponse()
                if text:
                    say(response, text)
                response.pause(length=1)
                response.redirect(
                    f"{base()}/webhooks/voice?step=wait&turn={turn + 1}", method="POST"
                )
                xml = str(response)
            else:
                xml = (
                    end(spoken(text))
                    if result.finished
                    else ask(spoken(text), "talk", turn + 1)
                )
                remember(db, owner, digest(key), topic, text, "voice")
            save_voice_callback(db, key, xml)
        return xml


class Rehearsal(BaseModel):
    session: str = Field(pattern=r"^[a-z0-9_-]{8,40}$")
    turn: int = Field(ge=0, le=13)
    choice: str = Field(max_length=30)
    topic: Literal["parts", "equal", "compare"]


@router.post("/v1/access/rehearse")
def rehearse(data: Rehearsal, owner: str = Depends(student)):
    sid = "demo-" + digest(owner + ":" + data.session)
    turn = data.turn
    key = f"{sid}:{turn}"
    with transaction() as db:
        previous = seen(db, key)
        if previous:
            return json.loads(previous)
        if turn:
            parent = seen(db, f"{sid}:{turn - 1}")
            if not parent or json.loads(parent)["done"]:
                raise HTTPException(409)
        stage = "start" if not turn else "ready" if turn == 1 else "talk"
        result = dialogue(
            db, {"owner": owner}, sid, stage, turn, data.choice, data.topic, demo=True
        )
        db.execute("insert into callbacks values(?,?)", (key, json.dumps(result)))
        return result


def deliver(job, number, body):
    if job["kind"] == "sms":
        response = httpx.post(
            GATEWAY,
            auth=(env("GATEWAY_USER"), env("GATEWAY_PASSWORD")),
            json={
                "id": job["id"],
                "textMessage": {"text": body},
                "phoneNumbers": [number],
                "deviceId": env("GATEWAY_DEVICE"),
                "simNumber": job["sim"] or int(env("GATEWAY_SIM", "1")),
                "ttl": 1800,
            },
            timeout=10,
        )
        response.raise_for_status()
        return response.json()["id"]
    return (
        Client(env("TWILIO_ACCOUNT_SID"), env("TWILIO_AUTH_TOKEN"))
        .calls.create(
            to=number,
            from_=env("TWILIO_FROM"),
            url=base() + "/webhooks/voice",
            method="POST",
            timeout=25,
            time_limit=300,
        )
        .sid
    )


def run_one():
    """Claim exactly once. Uncertain network outcomes require reconciliation."""
    with transaction() as db:
        # A restart can interrupt background inference. Never send its empty placeholder.
        db.execute(
            "update jobs set state='failed' where state='preparing' and created<?",
            (int(time.time()) - 900,),
        )
        job = db.execute(
            "select * from jobs where state='pending' and due<=? and ((kind='sms' and ?) or (kind='call' and ?)) order by due,rowid limit 1",
            (int(time.time()), outbound_enabled("sms"), outbound_enabled("call")),
        ).fetchone()
        if not job:
            return False
        owner, kind = job["owner"], job["kind"]
        p = pilot(owner)
        if not outbound_enabled(kind):
            return False
        if (
            not consent(p, kind)
            or blocked(db, owner, kind)
            or int(time.time()) - job["due"] > 900
        ):
            db.execute("update jobs set state='cancelled' where id=?", (job["id"],))
            return True
        db.execute("update jobs set state='sending' where id=?", (job["id"],))
        body = job["body"]
        if kind == "sms" and not body:
            body = wire(
                db,
                owner,
                exchange(db, owner, digest(job["id"]), "soru", "sms", job["topic"]),
            )
    try:
        remote = deliver(job, p["number"], body)
        state = "accepted"
    except Exception:  # noqa: BLE001 - never retry ambiguous provider outcomes automatically
        state, remote = "unknown", None
    with transaction() as db:
        db.execute(
            "update jobs set state=?,remote=? where id=? and state='sending'",
            (state, remote, job["id"]),
        )
    return True


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("command", choices=["pin", "worker", "once"])
    command = parser.parse_args().command
    if command == "pin":
        value = getpass.getpass("4 haneli kod: ")
        if not re.fullmatch("[0-9]{4}", value):
            raise SystemExit("Geçersiz kod")
        print(pin_hash(value))
    elif env("ACCESS_LIVE") != "1":
        raise SystemExit("Canlı gönderim kapalı.")
    elif command == "once":
        run_one()
    else:
        while True:
            if not run_one():
                time.sleep(3)
