"""Bridge to İzzet's SMS assistant (sms-telefon-asistani) for plain SMS from basic phones.

Off unless ESITAI_SMS_ASISTANI_URL is set; then behaviour without it is unchanged.

Only plain SMS goes through it: messages without the app's "EAI <id> <topic> <text>" frame come
from phones without the EşitAI app, which cannot read the signed EAI1 cards. For those the
assistant answers in plain Turkish (GSM-7, one SMS each), decides right/wrong in code, gives
hints by misconception and keeps the lesson in its own session. App SMS keeps the existing cards.

The assistant receives the account id (opaque), never the phone number.

    ESITAI_SMS_ASISTANI_URL           e.g. http://127.0.0.1:8000 (its /asistan/sms endpoint)
    ESITAI_IC_ANAHTAR                 shared key, sent as X-Esitai-Anahtar if set
    ESITAI_SMS_ASISTANI_ZAMAN_ASIMI   seconds, default 25 (the gateway webhook waits 30)
"""

import logging
import os

import httpx

log = logging.getLogger("esitai.izzet")


def enabled():
    return bool(os.getenv("ESITAI_SMS_ASISTANI_URL"))


def reply(owner, message, message_id, grade=None):
    """Returns (texts, decision). texts is [] when the assistant cannot be reached; the caller then
    falls back to its own reply."""
    url = os.environ["ESITAI_SMS_ASISTANI_URL"].rstrip("/") + "/asistan/sms"
    headers = {}
    if os.getenv("ESITAI_IC_ANAHTAR"):
        headers["X-Esitai-Anahtar"] = os.environ["ESITAI_IC_ANAHTAR"]
    body = {"gonderen": owner, "metin": message, "mesaj_id": message_id}
    if grade:
        body["ogrenci"] = {"sinif_duzeyi": grade}
    try:
        r = httpx.post(url, json=body, headers=headers,
                       timeout=float(os.getenv("ESITAI_SMS_ASISTANI_ZAMAN_ASIMI", "25")))
        r.raise_for_status()
        data = r.json()
        texts = [t for t in data.get("mesajlar", []) if isinstance(t, str) and t.strip()]
        return texts, data.get("karar", "")
    except (httpx.HTTPError, ValueError) as e:
        log.warning("SMS assistant unreachable, falling back: %s", e)
        return [], ""
