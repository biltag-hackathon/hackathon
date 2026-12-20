"""Authenticated, manually initiated Twilio trial calls for the adult demo group."""

import base64
import hashlib
import hmac
import json
import os
import re
import secrets
import time
from contextlib import suppress
from pathlib import Path
from typing import Literal
from urllib.parse import parse_qs, parse_qsl, urlsplit
from xml.etree import ElementTree

import httpx
from fastapi import APIRouter, Depends, Header, HTTPException, Request, Response
from pydantic import BaseModel, ConfigDict, Field
from starlette.concurrency import run_in_threadpool
from twilio.twiml.voice_response import VoiceResponse

import trial_gemini
from access import blocked, consent, enabled, enqueue, local_auth, pilot, transaction
from channel_assistant import voice_command
from channels import ask, base, digest, save_voice_callback, seen, valid_pin, voice_turn

router = APIRouter(prefix="/team")
PRIVATE = Path.home() / ".config" / "esitai"


def read_private(filename):
    if os.getenv("ESITAI_VOICE_DSN"):
        from voice_store import registry

        return registry()[filename]
    path = PRIVATE / filename
    try:
        if path.is_symlink() or path.stat().st_mode & 0o077:
            raise HTTPException(503)
        return json.loads(path.read_text())
    except (OSError, ValueError):
        raise HTTPException(503)


def team_member(response: Response, authorization: str = Header(default="")):
    response.headers["Cache-Control"] = "private, no-store"
    if os.getenv("ESITAI_TEAM_CALLS") != "1" or os.getenv("TWILIO_TRIAL") != "1":
        raise HTTPException(503)
    if not re.fullmatch(r"Bearer [A-Za-z0-9_-]{32}", authorization):
        raise HTTPException(401)
    supplied = hashlib.sha256(authorization[7:].encode()).hexdigest()
    for owner, key_hash in read_private("arama-ekibi.json").items():
        if hmac.compare_digest(supplied, key_hash):
            p = pilot(owner=owner)
            if consent(p, "call") and p.get("adultTrialConsent") is True:
                return owner
    raise HTTPException(403)


def roster():
    members = read_private("arama-ekibi.json")
    for row in read_private("test-ogrencileri.json"):
        if row["id"] not in members:
            continue
        p = pilot(owner=row["id"])
        if not consent(p, "call") or p.get("adultTrialConsent") is not True:
            continue
        if not p["number"].endswith(row["telefonSonDort"]):
            continue
        yield digest(row["id"]), p, row


def team_homework(owner):
    """Use a scoped cloud assignment or the local test student's own classroom permissions."""
    unavailable = (
        "Şu an ödevlerini kontrol edemiyorum. Biraz sonra tekrar sorabilirsin."
    )
    if os.getenv("ESITAI_VOICE_DSN"):
        from voice_store import registry

        return registry()["homework"].get(owner, unavailable)
    try:
        row = next((r for _, p, r in roster() if p["owner"] == owner), None)
        url, key = local_auth()
        if not row or not re.fullmatch(r"http://(?:127\.0\.0\.1|localhost):\d+", url):
            return unavailable
        with httpx.Client(
            base_url=url,
            headers={"apikey": key},
            trust_env=False,
            follow_redirects=False,
            timeout=0.45,
        ) as client:
            account = (
                client.post(
                    "/auth/v1/token?grant_type=password",
                    json={"email": row["eposta"], "password": row["parola"]},
                )
                .raise_for_status()
                .json()
            )
            client.headers["Authorization"] = "Bearer " + account["access_token"]
            try:
                if account["user"]["id"] != owner:
                    return unavailable
                rooms = (
                    client.post(
                        "/rest/v1/rpc/my_classrooms", json={"expected_user": owner}
                    )
                    .raise_for_status()
                    .json()
                )
                if rooms == []:
                    return "Henüz bir sınıfa katılmamışsın. Ödevlerini görmek için uygulamadan sınıf koduyla katılabilirsin."
                if not isinstance(rooms, list):
                    return unavailable
                courses = (
                    client.post(
                        "/rest/v1/rpc/my_courses", json={"expected_user": owner}
                    )
                    .raise_for_status()
                    .json()["courses"]
                )
            finally:
                # End only this lookup's session, leaving the app and web sessions alone.
                with suppress(httpx.HTTPError):
                    client.post("/auth/v1/logout?scope=local")
        tasks = [c for c in courses if c["title"].startswith("Ödev · ")]
        if not tasks:
            return "Sınıflarında yayımlanmış bir ödev görünmüyor."
        titles = [c["title"].removeprefix("Ödev · ").strip() for c in tasks]
        summary = (
            f"Sana atanmış {len(titles)} ödev görünüyor. "
            + ". ".join(titles[:3])
            + "."
            + (" Kalanları uygulamada görebilirsin." if len(titles) > 3 else "")
        )
        topics = tasks[0].get("topics") or []
        if topics:
            summary += " " + topics[0]["body"].strip()
        return summary
    except (
        HTTPException,
        httpx.HTTPError,
        KeyError,
        ValueError,
        TypeError,
        AttributeError,
    ):
        return unavailable


class Action(BaseModel):
    model_config = ConfigDict(extra="forbid")
    action: Literal["list", "pin", "call", "status"]
    target: str = Field(default="", pattern=r"^[0-9a-f]{24}$")
    request_id: str = Field(default="", pattern=r"^[0-9a-f-]{36}$")


def provider(resource="", *, form=None, realtime=False):
    sid = os.environ["TWILIO_ACCOUNT_SID"]
    url = "https://api.twilio.com/2010-04-01/Accounts/" + sid + resource + ".json"
    try:
        # Retry only TCP/TLS establishment. Never repeat a POST after writing it.
        with httpx.Client(
            transport=httpx.HTTPTransport(retries=1 if realtime else 2),
            timeout=httpx.Timeout(1.5, connect=0.8)
            if realtime
            else httpx.Timeout(5, connect=1.5),
            follow_redirects=False,
        ) as client:
            result = client.request(
                "GET" if form is None else "POST",
                url,
                auth=(sid, os.environ["TWILIO_AUTH_TOKEN"]),
                data=form,
            )
        if result.is_error:
            code = result.json().get("code")
            if result.is_client_error:
                raise HTTPException(
                    422, f"Twilio {code}" if isinstance(code, int) else "Twilio"
                )
            raise HTTPException(502)
        result.raise_for_status()
        data = result.json()
        if not isinstance(data, dict):
            raise HTTPException(502)
        return data
    except (httpx.ConnectError, httpx.ConnectTimeout):
        raise HTTPException(503, "twilio_connect")
    except (httpx.HTTPError, ValueError, AttributeError):
        raise HTTPException(502)


def call_status(job, owner):
    with transaction() as db:
        row = db.execute(
            "select state,remote from jobs where owner=? and id=? and kind='call'",
            (owner, job),
        ).fetchone()
    if not row:
        raise HTTPException(404)
    if row["state"] != "accepted":
        return {"state": row["state"]}
    info = provider("/Calls/" + row["remote"])
    if info.get("status") == "completed":
        with transaction() as db:
            if not db.execute(
                "select 1 from callbacks where key=?",
                (f"voice:{row['remote']}:start:0",),
            ).fetchone():
                return {"state": "unreached"}
    return {"state": info.get("status", "unknown")}


def gather_token(listener):
    # The transcription and ordinary speech callbacks must never redeem each
    # other's capabilities, even when the trial proxy omits the signed headers.
    raw = hmac.digest(
        os.environ["TWILIO_AUTH_TOKEN"].encode(),
        b"esitai-listen-v1:" + listener.encode(),
        "sha256",
    )
    return base64.urlsafe_b64encode(raw).decode().rstrip("=")


def trial_url(db, job, step, turn, listener=None):
    # A new opaque capability for each Gather. No phone, PIN or account secret in URLs.
    token = gather_token(listener) if listener else secrets.token_urlsafe(32)
    now = int(time.time())
    db.execute("delete from trial_turns where expires<=?", (now,))
    db.execute(
        "insert into trial_turns values(?,?,?,?,?)",
        (job, hashlib.sha256(token.encode()).hexdigest(), step, turn, now + 120),
    )
    return base() + "/webhooks/voice?ticket=" + token


def listener_name(token):
    return "stop-" + hashlib.sha256(token.encode()).hexdigest()[:16]


def protect_speech(response, listener):
    # Only listen to the caller while Say is playing. Gather starts afterwards.
    # Do not send any of this track to Gemini or persist its transcript.
    name = listener_name(listener)
    commands = VoiceResponse()
    commands.start().transcription(
        name=name,
        track="inbound_track",
        language_code="tr-TR",
        transcription_engine="google",
        speech_model="short",
        partial_results=False,
        status_callback_url=base() + "/webhooks/voice?ticket=" + listener,
    )
    commands.stop().transcription(name=name)
    start, stop = ElementTree.fromstring(str(commands))
    response.insert(0, start)
    response.insert(list(response).index(response.find("Gather")), stop)


def stop_event(listener, params):
    # A final, isolated command only. Interim "dur..." might become "durum".
    if (
        params.get("TranscriptionEvent") != "transcription-content"
        or params.get("Track") != "inbound_track"
        or str(params.get("Final")).lower() != "true"
        or not trial_gemini.available()
    ):
        return
    try:
        data = json.loads(params.get("TranscriptionData", ""))
    except (ValueError, TypeError):
        return
    if not isinstance(data, dict) or not isinstance(data.get("transcript"), str):
        return
    if voice_command(data["transcript"]) != "dur":
        return
    token = gather_token(listener)
    token_hash = hashlib.sha256(token.encode()).hexdigest()
    key = "interrupted-" + token_hash
    now = int(time.time())
    with transaction() as db:
        row = db.execute(
            "select j.remote,j.owner from trial_turns t join jobs j on j.id=t.job "
            "where t.token_hash=? and t.expires>? and t.step='talk' "
            "and j.state='accepted' and j.kind='call' and j.id like 'team-%' "
            "and j.created>?",
            (token_hash, now, now - 630),
        ).fetchone()
        if not row or seen(db, key):
            return
        sid, owner = row["remote"], row["owner"]
        p = pilot(owner=owner)
        if (
            not sid
            or params.get("CallSid") != sid
            or params.get("AccountSid") != os.environ["TWILIO_ACCOUNT_SID"]
            or seen(db, "verified-" + sid) != owner
            or not consent(p, "call")
            or not p.get("adultTrialConsent")
            or blocked(db, owner, "call")
        ):
            raise HTTPException(403)
        save_voice_callback(db, key, "paused", once=True)
    # Modify only this call. Preserve the pending one-use question ticket.
    xml = ask(
        "Durdum. Seni dinliyorum.",
        "talk",
        0,
        action=base() + "/webhooks/voice?ticket=" + token,
        interrupt=listener_name(listener),
    )
    provider("/Calls/" + sid, form={"Twiml": xml}, realtime=True)


def trial_turn(token, params):
    if os.getenv("ESITAI_VOICE_DSN"):
        from voice_store import call_connection

        with call_connection():
            return handle_turn(token, params)
    return handle_turn(token, params)


def handle_turn(token, params):
    token_hash = hashlib.sha256(token.encode()).hexdigest()
    with transaction() as db:
        row = db.execute(
            "select t.job,t.step,t.turn,j.remote,j.owner from trial_turns t "
            "join jobs j on t.job=j.id where t.token_hash=? and t.expires>? "
            "and j.kind='call' and j.state='accepted' and j.id like 'team-%' "
            "and j.created>?",
            (token_hash, int(time.time()), int(time.time()) - 630),
        ).fetchone()
        if not row or blocked(db, row["owner"], "call"):
            raise HTTPException(403)
        p = pilot(owner=row["owner"])
    sid = row["remote"]
    if not consent(p, "call") or p.get("adultTrialConsent") is not True or not sid:
        raise HTTPException(403)
    expected = {
        "CallSid": sid,
        "AccountSid": os.environ["TWILIO_ACCOUNT_SID"],
        "From": os.environ["TWILIO_FROM"],
        "To": p["number"],
        "Direction": "outbound-api",
    }
    if any(k in params and params[k] != v for k, v in expected.items()):
        raise HTTPException(403)
    # Trial proxy requests can lack the original Twilio headers. Confirm the
    # exact live call with Twilio using the stored SID, never a supplied SID.
    info = provider("/Calls/" + sid, realtime=True)
    if info.get("status") != "in-progress" or any(
        info.get(field) != expected[key]
        for field, key in (
            ("sid", "CallSid"),
            ("account_sid", "AccountSid"),
            ("from", "From"),
            ("to", "To"),
            ("direction", "Direction"),
        )
    ):
        raise HTTPException(403)
    with transaction() as db:
        if (
            pilot(owner=row["owner"]) != p
            or blocked(db, row["owner"], "call")
            or not db.execute(
                "delete from trial_turns where token_hash=? and expires>?",
                (token_hash, int(time.time())),
            ).rowcount
        ):
            raise HTTPException(403)
        interrupted = row["step"] == "talk" and seen(db, "interrupted-" + token_hash)
    value = params.get("Digits") or params.get("SpeechResult", "")
    # The TTS engine does not report an exact word offset. Replay the current
    # passage on resume instead of skipping its unheard ending.
    if interrupted and voice_command(value) in ("7", "yedi"):
        value = "5"
    adult_demo = trial_gemini.available() and row["owner"] in read_private(
        "arama-ekibi.json"
    )
    xml = voice_turn(
        p,
        sid,
        row["step"],
        row["turn"],
        value,
        adult_demo=adult_demo,
        homework_lookup=team_homework,
    )
    # Derive the next step solely from our own generated TwiML.
    response = ElementTree.fromstring(xml)
    gather = response.find("Gather")
    redirect = response.find("Redirect")
    if gather is not None or redirect is not None:
        target = gather.attrib["action"] if gather is not None else redirect.text
        action = parse_qs(urlsplit(target).query)
        listener = None
        if (
            adult_demo
            and gather is not None
            and action["step"] == ["talk"]
            and response.find("Say") is not None
        ):
            listener = secrets.token_urlsafe(32)
            protect_speech(response, listener)
        with transaction() as db:
            url = trial_url(
                db, row["job"], action["step"][0], int(action["turn"][0]), listener
            )
        if gather is not None:
            gather.set("action", url)
        else:
            redirect.text = url
        xml = ElementTree.tostring(response, encoding="unicode")
    return Response(
        xml, media_type="application/xml", headers={"Cache-Control": "no-store"}
    )


@router.post("/voice")
async def trial_voice(request: Request, x_esitai_ticket: str = Header(default="")):
    if (
        os.getenv("ESITAI_TEAM_CALLS") != "1"
        or os.getenv("TWILIO_TRIAL") != "1"
        or not enabled("call")
        or not re.fullmatch(r"[A-Za-z0-9_-]{43}", x_esitai_ticket)
        or request.url.query
    ):
        raise HTTPException(403)
    raw = await request.body()
    if len(raw) > 32768:
        raise HTTPException(413)
    try:
        pairs = parse_qsl(raw.decode(), keep_blank_values=True, max_num_fields=150)
    except ValueError:
        raise HTTPException(400)
    params = dict(pairs)
    if len(params) != len(pairs):
        raise HTTPException(403)
    if "TranscriptionEvent" in params:
        await run_in_threadpool(stop_event, x_esitai_ticket, params)
        # The portfolio relay accepts only TwiML responses on this route.
        return Response("<Response/>", media_type="application/xml")
    return await run_in_threadpool(trial_turn, x_esitai_ticket, params)


def dial(p, job, actor):
    if os.getenv("ESITAI_VOICE_DSN") and os.getenv("ESITAI_ALLOW_DIAL") != "1":
        raise HTTPException(503, "dial_disabled")
    account = provider()
    if account.get("type") != "Trial" or account.get("status") != "active":
        raise HTTPException(403, "trial_required")
    owner = p["owner"]
    now = int(time.time())
    with transaction() as db:
        current = pilot(owner=owner)
        if not consent(current, "call") or current != p or blocked(db, owner, "call"):
            raise HTTPException(403, "disabled")
        existing = db.execute("select state from jobs where id=?", (job,)).fetchone()
        if existing:
            return {"state": existing["state"]}
        if db.execute(
            "select 1 from jobs where kind='call' and owner=? and created>? and state!='failed'",
            (owner, now - 60),
        ).fetchone():
            raise HTTPException(429, "cooldown")
        if not enqueue(db, owner, "call", now, "parts", job, "team:" + digest(actor)):
            raise HTTPException(429, "quota")
        # The standard worker must never pick up an interactive request.
        db.execute("update jobs set state='sending' where id=?", (job,))
        url = trial_url(db, job, "start", 0)
    try:
        result = provider(
            "/Calls",
            form={
                "From": os.environ["TWILIO_FROM"],
                "To": p["number"],
                "Url": url,
            },
        )
        remote = result.get("sid")
        if not isinstance(remote, str) or not re.fullmatch(
            r"CA[0-9a-fA-F]{32}", remote
        ):
            raise HTTPException(502)
    except HTTPException as exc:
        # No automatic retries if Twilio may already have accepted the call.
        with transaction() as db:
            db.execute("delete from trial_turns where job=?", (job,))
            db.execute(
                "update jobs set state=? where id=?",
                (
                    "failed"
                    if exc.status_code == 422 or exc.detail == "twilio_connect"
                    else "unknown",
                    job,
                ),
            )
        raise
    with transaction() as db:
        db.execute(
            "update jobs set state='accepted',remote=? where id=?", (remote, job)
        )
    return {"state": result.get("status") or "accepted"}


@router.post("/calls")
def team_calls(action: Action, actor: str = Depends(team_member)):
    if not enabled("call"):
        raise HTTPException(503)
    if action.action == "list":
        rows = []
        with transaction() as db:
            for key, p, row in roster():
                rows.append(
                    {
                        "id": key,
                        "name": row["ad"],
                        "number": p["number"],
                        "grade": p["sinif_duzeyi"],
                        "disabled": blocked(db, p["owner"], "call"),
                        "self": p["owner"] == actor,
                    }
                )
        return {"lines": rows, "from": os.environ["TWILIO_FROM"]}
    if not action.target:
        raise HTTPException(422)
    for key, p, row in roster():
        if key != action.target:
            continue
        if action.action == "pin":
            if not valid_pin(p["pin"], row["aramaPIN"]):
                raise HTTPException(409)
            return {"pin": row["aramaPIN"]}
        if not action.request_id:
            raise HTTPException(422)
        job = "team-" + digest(actor + ":" + key + ":" + action.request_id)
        if action.action == "status":
            return call_status(job, p["owner"])
        return dial(p, job, actor)
    raise HTTPException(404)
