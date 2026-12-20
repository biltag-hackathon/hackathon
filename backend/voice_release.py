"""Stage a voice-only build or refresh the consented team's encrypted data."""

import argparse
import json
import os
import shutil
import sqlite3
import time
from pathlib import Path

import psycopg

ROOT = Path(__file__).resolve().parents[1]
PRIVATE = Path.home() / ".config/esitai/voice-cloud"


def stage(dest):
    dest = dest.resolve()
    dest.mkdir(exist_ok=True, parents=True)
    if any(f.name not in {".gitignore", ".vercel"} for f in dest.iterdir()):
        raise ValueError("Use a clean staging directory")
    files = [
        "packages/shared/src/explanations.json",
        "veri/1.9/kesirler-anlatimlar.jsonl",
        "sms-telefon-asistani/veri/uretilmis/v1/soru_bankasi.jsonl",
        "sms-telefon-asistani/degerlendirme/istemler.py",
    ]
    files.extend(
        "backend/" + name + ".py"
        for name in (
            "access",
            "llm",
            "channels",
            "channel_assistant",
            "voice_gateway",
            "team_calls",
            "voice_store",
            "voice_tutor",
            "trial_gemini",
        )
    )
    files.extend(
        "sms-telefon-asistani/asistan/" + name + ".py"
        for name in (
            "__init__",
            "baglam",
            "guvenlik",
            "model_istemci",
            "on_kontrol",
            "oturum",
            "sms_asistani",
            "telefon_asistani",
            "yanilgi",
        )
    )
    for name in files:
        out = dest / name
        out.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / name, out)
    shutil.copyfile(ROOT / "backend/voice_entry.py", dest / "app.py")
    shutil.copyfile(PRIVATE / "supabase.crt", dest / "supabase.crt")
    (dest / "requirements.txt").write_text(
        "certifi\ncryptography>=44,<52\nfastapi>=0.115,<1\nhttpx>=0.27,<1\n"
        "psycopg[binary]>=3.2,<4\ntwilio>=9.4,<10\n"
    )
    (dest / ".python-version").write_text("3.12\n")
    (dest / "vercel.json").write_text(
        json.dumps({"framework": "fastapi", "regions": ["fra1"]})
    )
    (dest / ".vercelignore").write_text(".env*\n**/.env*\n**/__pycache__\n*.sqlite*\n")


def settings():
    import team_calls

    return team_calls.read_private("voice-cloud/settings.json")


def runtime():
    import trial_gemini

    s = settings()
    gemini = trial_gemini.settings()
    return {
        "ESITAI_VOICE_DSN": (
            f"postgresql://esitai_voice_app.{s['ref']}:{s['password']}@{s['host']}:6543/postgres?sslmode=verify-full"
        ),
        "ESITAI_VOICE_KEY": s["key"],
        "ESITAI_VOICE_SIGNING_KEY": s["sign"],
        "ESITAI_RELAY_TOKEN": s["relay"],
        "VOICE_GEMINI_KEY": gemini["GEMINI_API_KEY"],
        "VOICE_GEMINI_MODEL": gemini.get("GEMINI_MODEL") or "gemini-3.5-flash-lite",
        **{
            k: os.environ[k]
            for k in ("TWILIO_FROM", "TWILIO_ACCOUNT_SID", "TWILIO_AUTH_TOKEN")
        },
    }


def snapshot():
    from channels import valid_pin
    from team_calls import read_private, roster, team_homework

    if os.getenv("ESITAI_VOICE_DSN"):
        raise ValueError("Run the export from the local pilot")
    hashes = read_private("arama-ekibi.json")
    data = {
        "pilots": [],
        "arama-ekibi.json": {},
        "test-ogrencileri.json": [],
        "homework": {},
    }
    for _, pilot, row in roster():
        owner = pilot["owner"]
        if not valid_pin(pilot["pin"], row["aramaPIN"]):
            raise ValueError("Invalid PIN mapping")
        assignment = team_homework(owner)
        if "kontrol edemiyorum" in assignment:
            raise ValueError("Cannot read local assignments")
        data["homework"][owner] = assignment
        data["arama-ekibi.json"][owner] = hashes[owner]
        data["test-ogrencileri.json"].append(
            {k: row[k] for k in ("id", "ad", "telefonSonDort", "aramaPIN")}
        )
        data["pilots"].append(
            {
                k: pilot[k]
                for k in (
                    "owner",
                    "number",
                    "verified",
                    "call",
                    "studentConsent",
                    "adultTrialConsent",
                    "pin",
                    "sinif_duzeyi",
                    "ilgi_alani",
                )
            }
        )
    if len(data["homework"]) != 4 or len(data["pilots"]) != 4:
        raise ValueError("Expected the four approved team lines")
    return data


def sync():
    from voice_store import seal, unseal

    s = settings()
    data = snapshot()
    os.environ["ESITAI_VOICE_KEY"] = s["key"]
    dbfile = Path(__file__).with_name("access.sqlite")
    with sqlite3.connect(dbfile.as_uri() + "?mode=ro", uri=True) as db:
        recent = db.execute(
            "select id,owner,kind,due,topic,state,remote,created from jobs where kind='call' and created>?",
            (int(time.time()) - 86400,),
        ).fetchall()
        disabled = db.execute(
            "select owner,kind from blocked where kind='call'"
        ).fetchall()
    with psycopg.connect(
        host=s["host"],
        port=6543,
        user="postgres." + s["ref"],
        dbname="postgres",
        password=(PRIVATE / "admin.pass").read_text().strip(),
        prepare_threshold=None,
        sslmode="verify-full",
        sslrootcert=str(PRIVATE / "supabase.crt"),
        connect_timeout=8,
    ) as conn:
        conn.execute("set local search_path=pg_catalog,esitai_voice")
        conn.execute("select pg_advisory_xact_lock(42968013)")
        conn.execute(
            "insert into registry values(1,%s) on conflict(id) do update set sealed=excluded.sealed",
            (seal(data),),
        )
        for item in recent:
            if item[1] in data["homework"]:
                conn.execute(
                    "insert into jobs(id,owner,kind,due,topic,state,remote,created) values(%s,%s,%s,%s,%s,%s,%s,%s) on conflict do nothing",
                    item,
                )
        for item in disabled:
            if item[0] in data["homework"]:
                conn.execute(
                    "insert into blocked values(%s,%s) on conflict do nothing", item
                )
        if (
            unseal(conn.execute("select sealed from registry where id=1").fetchone()[0])
            != data
        ):
            raise RuntimeError("Snapshot verification failed")
    print("Encrypted team snapshot verified:", len(data["homework"]), "profiles")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    commands = parser.add_subparsers(dest="action", required=True)
    commands.add_parser("stage").add_argument("directory", type=Path)
    commands.add_parser("sync")
    args = parser.parse_args()
    stage(args.directory) if args.action == "stage" else sync()
