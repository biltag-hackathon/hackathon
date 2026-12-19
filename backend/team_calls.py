"""Authenticated, manually initiated Twilio trial calls for the adult demo group."""

import hashlib
import hmac
import json
import os
import re
import time
from pathlib import Path
from typing import Literal

import httpx
from fastapi import APIRouter, Depends, Header, HTTPException, Response
from pydantic import BaseModel, ConfigDict, Field

from access import blocked, consent, enabled, enqueue, pilot, transaction
from channels import base, digest, valid_pin

router = APIRouter(prefix="/team")
PRIVATE = Path.home() / ".config" / "esitai"


def read_private(filename):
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


class Action(BaseModel):
    model_config = ConfigDict(extra="forbid")
    action: Literal["list", "pin", "call", "status"]
    target: str = Field(default="", pattern=r"^[0-9a-f]{24}$")
    request_id: str = Field(default="", pattern=r"^[0-9a-f-]{36}$")


def provider(resource="", *, form=None):
    sid = os.environ["TWILIO_ACCOUNT_SID"]
    url = "https://api.twilio.com/2010-04-01/Accounts/" + sid + resource + ".json"
    try:
        result = httpx.request(
            "GET" if form is None else "POST",
            url,
            auth=(sid, os.environ["TWILIO_AUTH_TOKEN"]),
            data=form,
            timeout=5,
            follow_redirects=False,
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
    return {"state": info.get("status", "unknown")}


def dial(p, job, actor):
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
    try:
        result = provider(
            "/Calls",
            form={
                "From": os.environ["TWILIO_FROM"],
                "To": p["number"],
                "Url": base() + "/webhooks/voice",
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
            db.execute(
                "update jobs set state=? where id=?",
                ("failed" if exc.status_code == 422 else "unknown", job),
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
