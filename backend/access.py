"""Account-scoped lesson events, SMS cards and scheduled work for the pilot."""

import base64
import hashlib
import json
import os
import re
import secrets
import sqlite3
import time
from contextlib import contextmanager
from pathlib import Path
from typing import Literal

import httpx
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from fastapi import APIRouter, Depends, Header, HTTPException, Query
from pydantic import BaseModel, Field

import llm

router = APIRouter()
TOPICS = ("parts", "equal", "compare")
CONTENT = json.loads(
    (
        Path(__file__).resolve().parents[1] / "packages/shared/src/explanations.json"
    ).read_text()
)
QUESTIONS = {
    "parts": [
        (
            "12 şutun 3'ü gol. Gollerin tüm şutlara oranı nedir?",
            ["3/12", "12/3", "9/12"],
            0,
            "Gol sayısı üstte, toplam şut sayısı altta.",
        ),
        (
            "5/9 kesrinin paydası kaçtır?",
            ["5", "9", "4"],
            1,
            "Payda çizginin altındaki sayıdır.",
        ),
    ],
    "equal": [
        (
            "Hangi kesir 1/2 ile denktir?",
            ["1/4", "2/4", "2/3"],
            1,
            "Payı ve paydayı aynı sayıyla çarp.",
        ),
        (
            "6/9 en sade biçimiyle nedir?",
            ["1/3", "3/2", "2/3"],
            2,
            "İki sayıyı da 3 ile böl.",
        ),
    ],
    "compare": [
        (
            "Hangisi daha büyük?",
            ["1/4", "1/2", "Eşitler"],
            1,
            "Bir yarım, iki çeyrek eder.",
        ),
        (
            "Hangisi daha küçük?",
            ["2/5", "4/5", "Eşitler"],
            0,
            "Paydalar eşitse payı küçük olan daha küçüktür.",
        ),
    ],
}


@contextmanager
def transaction():
    if os.getenv("ESITAI_VOICE_DSN"):
        from voice_store import transaction as cloud_transaction

        with cloud_transaction() as db:
            yield db
        return
    path = Path(os.getenv("ACCESS_DB", Path(__file__).with_name("access.sqlite")))
    path.touch(mode=0o600, exist_ok=True)
    db = sqlite3.connect(path, timeout=8)
    db.row_factory = sqlite3.Row
    try:
        db.executescript("""
          create table if not exists secrets(name text primary key, value blob not null);
          create table if not exists events(owner text,id text,ts integer,record text,primary key(owner,id));
          create table if not exists jobs(id text primary key,owner text,kind text,due integer,topic text,
            state text,sim integer,body text,remote text, created integer);
          create table if not exists callbacks(key text primary key,response text);
          create table if not exists trial_turns(
            job text primary key, token_hash text unique not null, step text not null,
            turn integer not null, expires integer not null);
          create table if not exists delivery(message text, event text primary key, kind text, parts integer);
          create table if not exists blocked(owner text,kind text,primary key(owner,kind));
          create table if not exists profiles(owner text primary key,grade integer,app integer not null default 0);
        """)
        db.execute("begin immediate")
        db.execute(
            "insert or ignore into secrets values('sign',?)", (secrets.token_bytes(32),)
        )
        yield db
        db.commit()
    finally:
        db.close()


def signer(db):
    return Ed25519PrivateKey.from_private_bytes(
        db.execute("select value from secrets where name='sign'").fetchone()[0]
    )


# Learning fields a card may carry on its optional "@ " line.
CARD_FIELDS = ("verdict", "attempt", "misconception", "skill", "grade", "question")


def line(value):
    return " ".join(str(value).replace("|", "/").split())


def wire(db, owner, row):
    # Logical SMS; SMSGate handles carrier segmentation and Android reassembly.
    text = (
        "EAI1 "
        + " ".join([row["id"], row["topic"], row["kind"], row.get("link", "-")])
        + "\n"
        + line(row["text"])
    )
    if row["kind"] == "quiz":
        text += "\n" + " | ".join(
            f"{'ABCD'[i]}) {line(x)}" for i, x in enumerate(row["options"][:4])
        )
    meta = ";".join(
        f"{k}={re.sub(r'[^A-Za-z0-9_.-]', '', str(row[k]))[:40]}"
        for k in CARD_FIELDS
        if row.get(k) not in (None, "")
    )
    if meta:
        text += "\n@ " + meta
    signature = signer(db).sign((owner + "\n" + text).encode())
    return text + "\n#" + base64.b64encode(signature).decode()


def local_auth():
    config = Path(__file__).resolve().parents[1] / "apps/web/.env.local"
    values = (
        dict(
            line.split("=", 1)
            for line in config.read_text().splitlines()
            if "=" in line
        )
        if config.exists()
        else {}
    )
    url = os.getenv("SUPABASE_URL") or values.get("NEXT_PUBLIC_SUPABASE_URL", "")
    if not (
        url.startswith("https://")
        or re.fullmatch(r"http://(127.0.0.1|localhost):\d+", url)
    ):
        raise HTTPException(503, "Supabase bağlantısı ayarlanmamış.")
    return url, os.getenv("SUPABASE_PUBLISHABLE_KEY") or values.get(
        "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", ""
    )


def student(authorization: str = Header(default="")):
    return require_role(authorization, "student")


def require_role(authorization: str, expected: str):
    if not authorization.startswith("Bearer "):
        raise HTTPException(401)
    url, key = local_auth()
    try:
        with httpx.Client(
            base_url=url,
            headers={"apikey": key, "Authorization": authorization},
            timeout=5,
        ) as client:
            user = client.get("/auth/v1/user")
            if user.status_code != 200:
                raise HTTPException(401)
            owner = user.json()["id"]
            role = client.get(
                "/rest/v1/profiles", params={"id": "eq." + owner, "select": "role"}
            )
            if role.status_code != 200 or role.json() != [{"role": expected}]:
                raise HTTPException(403)
            return owner
    except httpx.HTTPError as e:
        raise HTTPException(503) from e


def pilot(owner=None, number=None):
    # Pre-enrolled test lines only. A web request can never choose an arbitrary recipient.
    config = os.getenv("ACCESS_PILOTS")
    if os.getenv("ESITAI_VOICE_DSN"):
        from voice_store import registry

        pilots = registry()["pilots"]
    elif not config:
        return None
    else:
        pilots = json.loads(Path(config).read_text())
    if owner is None and not number:
        return None
    matches = [
        p
        for p in pilots
        if (owner is None or p["owner"] == owner)
        and (number is None or p["number"] == number)
        and p.get("verified") is True
        and re.fullmatch(r"\+90\d{10}", p["number"])
    ]
    return matches[0] if len(matches) == 1 else None


def consent(p, kind):
    # Adult testers can use the trial voice service. Scheduling and SMS
    # remain separate from manually initiated team calls.
    adult_trial = (
        kind == "call"
        and os.getenv("TWILIO_TRIAL") == "1"
        and p is not None
        and p.get("verified") is True
        and p.get("adultTrialConsent") is True
    )
    return bool(
        p
        and p.get("studentConsent") is True
        and (p.get("guardianConsent") is True or adult_trial)
        and p.get(kind) is True
        and (
            kind != "call"
            or re.fullmatch(r"[a-f0-9]{32}:[a-f0-9]{64}", str(p.get("pin")))
        )
    )


def enabled(kind):
    if kind == "call" and not os.getenv("PUBLIC_BASE_URL", "").startswith("https://"):
        return False
    if kind == "sms" and not re.fullmatch(
        r"\+90[0-9]{10}", os.getenv("GATEWAY_NUMBER", "")
    ):
        return False
    keys = (
        [
            "GATEWAY_USER",
            "GATEWAY_PASSWORD",
            "GATEWAY_DEVICE",
            "GATEWAY_NUMBER",
            "GATEWAY_SIGNING_KEY",
        ]
        if kind == "sms"
        else [
            "TWILIO_ACCOUNT_SID",
            "TWILIO_AUTH_TOKEN",
            "TWILIO_FROM",
            "PUBLIC_BASE_URL",
        ]
    )
    inbound_trial = (
        kind == "call"
        and os.getenv("TWILIO_TRIAL") == "1"
        and os.getenv("TWILIO_TRIAL_INBOUND") == "1"
    )
    return (os.getenv("ACCESS_LIVE") == "1" or inbound_trial) and all(
        os.getenv(k) for k in keys
    )


def outbound_enabled(kind):
    return enabled(kind) and not (kind == "call" and os.getenv("TWILIO_TRIAL") == "1")


def blocked(db, owner, kind):
    return bool(
        db.execute(
            "select 1 from blocked where owner=? and kind=?", (owner, kind)
        ).fetchone()
    )


def stop(db, owner, kind):
    db.execute("insert or ignore into blocked values(?,?)", (owner, kind))
    db.execute(
        "update jobs set state='cancelled' where owner=? and kind=? and state in ('pending','preparing')",
        (owner, kind),
    )


def profile(db, owner):
    row = db.execute(
        "select grade,app from profiles where owner=?", (owner,)
    ).fetchone()
    return {"grade": row[0], "app": bool(row[1])} if row else {"grade": None, "app": False}


def latest(db, owner, kind=None):
    if kind is None:
        row = db.execute(
            "select record from events where owner=? order by rowid desc limit 1",
            (owner,),
        ).fetchone()
        return json.loads(row[0]) if row else None
    row = db.execute(
        "select record from events where owner=? and (? is null or json_extract(record,'$.kind')=?) order by rowid desc limit 1",
        (owner, kind, kind),
    ).fetchone()
    return json.loads(row[0]) if row else None


def get_event(db, owner, key):
    row = db.execute(
        "select record from events where owner=? and id=?", (owner, key)
    ).fetchone()
    return json.loads(row[0]) if row else None


def normalize(value):
    return (
        value.lower()
        .replace("i̇", "i")
        .translate(str.maketrans("şğıçöü", "sgicou"))
        .strip(" .?!\n")
    )


SMS_TEACHER = (
    "Sen EşitAI'nin SMS ile ders veren 5. sınıf matematik öğretmenisin. Türkçe, sade yaz. "
    "Cevabın tek satır ve en fazla 300 karakter olsun. Markdown ve emoji kullanma. "
    "Kişisel bilgi isteme, tıbbi teşhis koyma. Ders dışı sorularda kibarca kesirlere dön."
)
LEVELS = ["temel", "pekiştirme", "ileri"]
NAMES = {"parts": "pay ve payda", "equal": "denk kesirler", "compare": "kesirleri karşılaştırma"}
HELP = "Kesirler için PAYDA, DENK, KARŞILAŞTIR veya SORU yaz. Yanıt için A, B ya da C gönder. Otomatik SMS için DUR yaz."


def model_lesson(prompt, fallback):
    text = llm.ask(SMS_TEACHER, prompt, max_tokens=600)
    return llm.one_line(text, 300) if text else fallback


def access_reply(topic, command, level, sequence, message=""):
    """Provider boundary for İzzet. No phone number or student identity is passed."""
    if "soru" in command or "test" in command:
        pos = sequence % len(QUESTIONS[topic])
        prompt, options, _, _ = QUESTIONS[topic][pos]
        return {"kind": "quiz", "text": prompt, "options": options, "variant": pos}
    if any(
        word in command
        for word in (
            "anlat",
            "kesir",
            "pay",
            "denk",
            "karsilastir",
            "tekrar",
            "ornek",
            "anlamadim",
            "farkli",
        )
    ):
        action = (
            "alternate"
            if any(word in command for word in ("ornek", "anlamadim", "farkli"))
            else "explain"
        )
        sample = CONTENT[topic][action][level]
        return {
            "kind": "lesson",
            "text": model_lesson(
                f"Konu: {NAMES[topic]}. Düzey: {LEVELS[level]}. Öğrencinin mesajı: {message or command}. "
                f"Doğruluğu kontrol edilmiş anlatım: {sample} Buna sadık kalarak "
                + ("başka bir örnekle " if action == "alternate" else "")
                + "kısaca anlat.",
                sample,
            ),
        }
    # Free questions go to the model; commands keep working without it.
    if llm.enabled() and len(command) > 3:
        return {
            "kind": "lesson",
            "text": model_lesson(
                f"Konu: {NAMES[topic]}. Düzey: {LEVELS[level]}. Öğrencinin sorusu: {message or command}. "
                "Kısaca yanıtla, sonunda SORU yazarak test isteyebileceğini söyle.",
                HELP,
            ),
        }
    return {"kind": "lesson", "text": HELP}


def exchange(db, owner, key, prompt, channel, topic=None):
    existing = get_event(db, owner, key)
    if existing:
        return existing
    previous = latest(db, owner)
    topic = topic or (previous["topic"] if previous else "parts")
    command = normalize(prompt)
    if "karsilastir" in command:
        topic = "compare"
    elif "denk" in command:
        topic = "equal"
    elif "pay" in command:
        topic = "parts"
    answer = re.fullmatch(r"(?:yanit ([a-z0-9_-]{8,40}) )?([abc123])", command)
    if answer:
        q = get_event(db, owner, answer[1]) if answer[1] else latest(db, owner, "quiz")
        if not q or q["kind"] != "quiz" or "variant" not in q:
            result = {"kind": "lesson", "text": "Önce SORU yazarak bir soru iste."}
        else:
            topic = q["topic"]
            prior = db.execute(
                "select record from events where owner=? and json_extract(record,'$.link')=?",
                (owner, q["id"]),
            ).fetchone()
            if prior:
                return json.loads(prior[0])
            _, options, correct, hint = QUESTIONS[topic][q["variant"]]
            choice = "abc123".index(answer[2]) % 3
            passed = choice == correct
            result = {
                "kind": "ok" if passed else "retry",
                "link": q["id"],
                "choice": choice,
                "text": (
                    "Doğru! " if passed else "Doğru cevap " + options[correct] + ". "
                )
                + hint,
            }
    else:
        count, success = db.execute(
            """select count(*),coalesce(sum(json_extract(record,'$.kind')='ok'),0)
            from events where owner=? and json_extract(record,'$.topic')=?
            and json_extract(record,'$.kind') in ('ok','retry')""",
            (owner, topic),
        ).fetchone()
        level = (
            0 if count < 2 or success * 2 < count else (2 if success == count else 1)
        )
        result = access_reply(topic, command, level, count, prompt.strip()[:500])
    row = dict(
        id=key, topic=topic, channel=channel, time=int(time.time() * 1000), **result
    )
    db.execute(
        "insert into events values(?,?,?,?)",
        (owner, key, row["time"], json.dumps(row, ensure_ascii=False)),
    )
    return row


def enqueue(db, owner, kind, due, topic, job_id, body=None, sim=None):
    if blocked(db, owner, kind):
        return False
    count = db.execute(
        "select count(*) from jobs where owner=? and kind=? and created>?",
        (owner, kind, int(time.time()) - 86400),
    ).fetchone()[0]
    if count >= (25 if kind == "sms" else 3):
        return False
    db.execute(
        "insert into jobs values(?,?,?,?,?,'pending',?,?,null,?)",
        (job_id, owner, kind, due, topic, sim, body, int(time.time())),
    )
    return True


class Input(BaseModel):
    id: str = Field(pattern=r"^[a-z0-9_-]{8,40}$")
    text: str = Field(min_length=1, max_length=180)
    topic: Literal["parts", "equal", "compare"] = "parts"
    simulate: bool = False


class Schedule(BaseModel):
    id: str = Field(pattern=r"^[a-z0-9_-]{8,40}$")
    kind: Literal["sms", "call"]
    topic: Literal["parts", "equal", "compare"]
    due: int
    studentConsent: bool
    guardianConsent: bool


@router.post("/v1/access/plan")
def schedule(data: Schedule, owner: str = Depends(student)):
    p = pilot(owner)
    if not (
        data.studentConsent
        and data.guardianConsent
        and consent(p, data.kind)
        and outbound_enabled(data.kind)
    ):
        raise HTTPException(403, "Doğrulanmış hat ve iki onay gerekli.")
    if not time.time() < data.due <= time.time() + 30 * 86400:
        raise HTTPException(422, "Geçersiz tarih.")
    job_id = "plan-" + hashlib.sha256((owner + ":" + data.id).encode()).hexdigest()[:24]
    with transaction() as db:
        existing = db.execute(
            "select 1 from jobs where id=? and owner=?", (job_id, owner)
        ).fetchone()
        if not existing and not enqueue(
            db, owner, data.kind, data.due, data.topic, job_id
        ):
            raise HTTPException(409, "Planlama sınırı veya durdurma tercihi.")
    return {"scheduled": True}


@router.post("/v1/access/stop/{kind}")
def disable(kind: Literal["sms", "call"], owner: str = Depends(student)):
    with transaction() as db:
        stop(db, owner, kind)
    return {"stopped": True}


@router.post("/v1/access/sync")
def sync(
    items: list[Input],
    owner: str = Depends(student),
    grade: int | None = Query(default=None, ge=1, le=12),
):
    if len(items) > 30:
        raise HTTPException(413)
    p = pilot(owner)
    with transaction() as db:
        # A student who syncs has the app, so SMS replies can carry signed cards.
        db.execute(
            """insert into profiles(owner,grade,app) values(?,?,1)
            on conflict(owner) do update set app=1,grade=coalesce(excluded.grade,grade)""",
            (owner, grade),
        )
        receipts = {}
        for item in items:
            result = exchange(
                db,
                owner,
                item.id,
                item.text,
                "demo" if item.simulate else "web",
                item.topic,
            )
            if item.simulate:
                receipts[item.id] = wire(db, owner, result)
        events = [
            json.loads(x[0])
            for x in db.execute(
                "select record from events where owner=? order by rowid desc limit 80",
                (owner,),
            )
        ]
        plans = [
            dict(r)
            for r in db.execute(
                "select kind,due,state from jobs where owner=? and body is null order by due desc limit 10",
                (owner,),
            )
        ]
        return {
            "events": events[::-1],
            "receipts": receipts,
            "plans": plans,
            "publicKey": base64.b64encode(
                signer(db).public_key().public_bytes_raw()
            ).decode(),
            "number": os.getenv("GATEWAY_NUMBER")
            if consent(p, "sms") and enabled("sms") and not blocked(db, owner, "sms")
            else None,
            "allowed": [
                k
                for k in ("sms", "call")
                if outbound_enabled(k) and consent(p, k) and not blocked(db, owner, k)
            ],
        }
