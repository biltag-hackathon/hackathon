"""Local pilot configuration. Never print credentials, phone numbers or PINs."""

import argparse
import json
import os
import re
import secrets
import tempfile
from getpass import getpass
from pathlib import Path
from urllib.parse import urlsplit
from uuid import UUID

from access import consent, enabled, pilot

SETTINGS = Path(__file__).with_name(".env.channels")
BANK = (
    Path(__file__).resolve().parents[1]
    / "sms-telefon-asistani/veri/uretilmis/v1/soru_bankasi.jsonl"
)


def init():
    pilots = Path.home() / ".config" / "esitai" / "pilots.json"
    pilots.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    if not pilots.exists():
        with os.fdopen(
            os.open(pilots, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), "w", encoding="utf-8"
        ) as f:
            f.write("[]\n")
    if not SETTINGS.exists():
        template = f"""# EşitAI • Yerel kanal kurulumu. Anahtarları bu dosyada tutun.
# Gelen deneme aramaları ayrıca TWILIO_TRIAL_INBOUND ile açılabilir.
ACCESS_LIVE=0
ACCESS_ASSISTANT=izzet
ACCESS_PILOTS='{pilots}'
PUBLIC_BASE_URL=

# Twilio Voice
TWILIO_TRIAL=1
TWILIO_TRIAL_INBOUND=0
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_FROM=

# SMS Gateway for Android
GATEWAY_USER=
GATEWAY_PASSWORD=
GATEWAY_DEVICE=
GATEWAY_NUMBER=
GATEWAY_SIM=1
GATEWAY_SIGNING_KEY=

# Yalnızca yerel sunucudaki asistanlar için
ESITAI_NUMARA_TUZU={secrets.token_hex(32)}
# 3-5. sınıf, 336 soruluk kesir bankası (İzzet'in v1 verisi)
ESITAI_SORU_BANKASI='{BANK}'
ESITAI_MODEL_ZAMAN_ASIMI=5
ESITAI_RAG_ZAMAN_ASIMI=2
"""
        with os.fdopen(
            os.open(SETTINGS, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), "w", encoding="utf-8"
        ) as f:
            f.write(template)
    print("Kanal ayarları", SETTINGS)
    print("Pilot listesi", pilots)
    print(
        "Mevcut bilgiler korunur. Hazırlığı kontrol etmek için npm run channels:check çalıştırın."
    )


def add_pilot():
    from channels import pin_hash

    path = Path(os.environ["ACCESS_PILOTS"])
    lines = json.loads(path.read_text())
    if not isinstance(lines, list) or not all(isinstance(p, dict) for p in lines):
        raise SystemExit("Pilot listesi geçersiz.")
    owner = input("Supabase öğrenci UUID’si > ").strip()
    try:
        owner = str(UUID(owner))
    except ValueError:
        raise SystemExit("Öğrenci kimliği geçersiz.")
    number = getpass("Doğrulanmış öğrenci hattı (+905...) > ").strip()
    if not re.fullmatch(r"\+905[0-9]{9}", number):
        raise SystemExit("Geçersiz GSM numarası.")
    if any(p.get("owner") == owner or p.get("number") == number for p in lines):
        raise SystemExit("Numara veya öğrenci zaten kayıtlı. Kayıt değiştirilmedi.")
    mode = input("İzin verilen kanallar (sms, call, ikisi) > ").strip()
    if mode not in ("sms", "call", "ikisi"):
        raise SystemExit("Kanal seçilmedi.")
    entry = {
        "owner": owner,
        "number": number,
        "sms": mode != "call",
        "call": mode != "sms",
    }
    for key, question in [
        ("verified", "Bu hattın doğrulaması tamamlandı mı?"),
        ("studentConsent", "Öğrenci seçilen kanallara onay verdi mi?"),
        ("guardianConsent", "Veli seçilen kanallara onay verdi mi?"),
    ]:
        if input(question + " (evet/hayır) > ").strip().lower() != "evet":
            raise SystemExit("Kayıt yapılmadı.")
        entry[key] = True
    if entry["call"]:
        value = getpass("Öğrenci PIN’i (4 rakam) > ")
        if not re.fullmatch(r"[0-9]{4}", value) or value != getpass("PIN tekrarı > "):
            raise SystemExit("PIN doğrulanamadı. Kayıt yapılmadı.")
        entry["pin"] = pin_hash(value)
    with tempfile.NamedTemporaryFile("w", dir=path.parent, delete=False) as temp:
        json.dump([*lines, entry], temp, indent=2)
    os.replace(temp.name, path)
    print("Pilot kaydedildi. Arama veya SMS gönderilmedi.")


def check():
    def field(name):
        return os.getenv(name, "").strip()

    public = field("PUBLIC_BASE_URL").rstrip("/")
    url = urlsplit(public)
    valid_url = (
        url.scheme == "https"
        and url.hostname
        and not url.username
        and not url.password
        and not url.path
        and not url.query
        and not url.fragment
    )
    print("Genel gönderim", "açık" if field("ACCESS_LIVE") == "1" else "kapalı")
    print("Twilio gelen arama", "açık" if enabled("call") else "kapalı")
    print(
        "Ders akışı",
        "İzzet" if field("ACCESS_ASSISTANT") == "izzet" else "temel kartlar",
    )
    if not valid_url:
        print("PUBLIC_BASE_URL için herkese açık HTTPS kök adresi gerekiyor.")
    try:
        path = Path(field("ACCESS_PILOTS"))
        lines = json.loads(path.read_text())
        if not isinstance(lines, list) or not all(isinstance(p, dict) for p in lines):
            raise ValueError()
        if path.stat().st_mode & 0o077:
            print("Pilot dosyasının izinlerini 0600 olarak ayarlayın.")
        active = [
            p
            for p in lines
            if p.get("owner")
            and p.get("number")
            and pilot(owner=p["owner"]) == p
            and pilot(number=p["number"]) == p
        ]
    except (OSError, ValueError, TypeError, KeyError):
        print("ACCESS_PILOTS boş veya geçersiz.")
        active = []
    for title, channel, route, required in [
        (
            "Twilio",
            "call",
            "/webhooks/voice",
            {
                "TWILIO_ACCOUNT_SID": r"AC[0-9a-fA-F]{32}",
                "TWILIO_AUTH_TOKEN": r".+",
                "TWILIO_FROM": r"\+[1-9][0-9]{6,14}",
            },
        ),
        (
            "Android SMS",
            "sms",
            "/webhooks/sms",
            {
                "GATEWAY_USER": r".+",
                "GATEWAY_PASSWORD": r".+",
                "GATEWAY_DEVICE": r".+",
                "GATEWAY_NUMBER": r"\+90[0-9]{10}",
                "GATEWAY_SIM": r"[1-9][0-9]?",
                "GATEWAY_SIGNING_KEY": r".+",
            },
        ),
    ]:
        missing = [
            k for k, pattern in required.items() if not re.fullmatch(pattern, field(k))
        ]
        print(title, "· POST", public + route if valid_url else route)
        print("Eksik veya hatalı alanlar", ", ".join(missing) if missing else "yok")
        print("Onaylı pilot sayısı", sum(bool(consent(p, channel)) for p in active))
    print("Bu kontrol yereldir. Sağlayıcıya istek gönderilmedi.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("command", choices=["init", "check", "pilot"])
    args = parser.parse_args()
    if args.command == "init":
        init()
    elif args.command == "pilot":
        add_pilot()
    else:
        check()
