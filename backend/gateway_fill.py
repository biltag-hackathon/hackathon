"""Fill the SMS gateway fields of backend/.env.channels interactively. Values are never printed."""

import re
from getpass import getpass
from pathlib import Path

path = Path(__file__).with_name(".env.channels")
raw = path.read_bytes()
try:
    text = raw.decode("utf-8")
except UnicodeDecodeError:
    # Older channels:init runs on Windows wrote the system code page.
    text = raw.decode("cp1254")
fields = [
    ("GATEWAY_USER", "Username", input),
    ("GATEWAY_PASSWORD", "Password", getpass),
    ("GATEWAY_DEVICE", "Device ID", input),
    ("GATEWAY_SIGNING_KEY", "Signing Key (Settings > Webhooks)", getpass),
    ("GATEWAY_NUMBER", "SIM numarası (+905...)", input),
    ("GEMINI_API_KEY", "Gemini API anahtarı (yalnızca ekip denemesi)", getpass),
]
for key, label, ask in fields:
    value = ask(label + " > ").strip()
    if not value:
        print(key, "boş bırakıldı, değiştirilmedi")
        continue
    if key == "GATEWAY_NUMBER" and not re.fullmatch(r"\+905\d{9}", value):
        raise SystemExit("Numara +905XXXXXXXXX biçiminde olmalı. Hiçbir şey kaydedilmedi.")
    line = f"{key}={value}"
    pattern = re.compile(rf"^{key}=.*$", re.M)
    text = pattern.sub(lambda _: line, text) if pattern.search(text) else text + line + "\n"
path.write_text(text, encoding="utf-8")
print("Kaydedildi:", path.name)
