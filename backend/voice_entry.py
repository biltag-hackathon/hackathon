"""Entrypoint for the isolated Vercel deployment built by voice_release.py."""

import json
import os
import sys
from pathlib import Path

root = Path(__file__).resolve().parent
sys.path.insert(0, str(root / "backend"))
settings = json.loads(os.environ["ESITAI_VOICE_CONFIG"])
for key in (
    "ESITAI_VOICE_DSN",
    "ESITAI_VOICE_KEY",
    "ESITAI_VOICE_SIGNING_KEY",
    "ESITAI_RELAY_TOKEN",
    "TWILIO_ACCOUNT_SID",
    "TWILIO_AUTH_TOKEN",
    "TWILIO_FROM",
    "VOICE_GEMINI_KEY",
    "VOICE_GEMINI_MODEL",
):
    if not settings.get(key):
        raise RuntimeError(f"Missing {key}")
    os.environ[key] = settings[key]

os.environ.update(
    ACCESS_LIVE="0",
    ACCESS_ASSISTANT="izzet",
    TWILIO_TRIAL="1",
    TWILIO_TRIAL_INBOUND="1",
    ESITAI_TEAM_CALLS="1",
    ESITAI_ADULT_DEMO="1",
    PUBLIC_BASE_URL="https://www.tahakaraca.com",
    ESITAI_SORU_BANKASI=str(
        root / "sms-telefon-asistani/veri/uretilmis/v1/soru_bankasi.jsonl"
    ),
    PGSSLROOTCERT=str(root / "supabase.crt"),
    PGSSLMODE="verify-full",
)
from voice_gateway import app  # noqa: F401
