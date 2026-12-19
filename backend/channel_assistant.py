"""Bridge to the team's local SMS and telephone dialogue engines, without a second public webhook."""

import os
import sys
import time
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path
from threading import Lock


def selected():
    return os.getenv("ACCESS_ASSISTANT") == "izzet"


def context(pilot):
    # Only these optional learning attributes may leave the pilot registry.
    return {
        key: pilot[key]
        for key in ("sinif_id", "sinif_duzeyi", "ilgi_alani")
        if pilot.get(key)
    } or None


@lru_cache(maxsize=1)
def engines():
    directory = str(Path(__file__).resolve().parents[1] / "sms-telefon-asistani")
    if directory not in sys.path:
        sys.path.insert(0, directory)
    from asistan.sms_asistani import SmsAsistani
    from asistan.telefon_asistani import TelefonAsistani

    return SmsAsistani(), TelefonAsistani()


def sms_reply(pilot, prompt, message_id):
    sms, _ = engines()
    response = sms.isle(pilot["number"], prompt, message_id, context(pilot))
    return " ".join(" ".join(response.mesajlar).split())


@dataclass(frozen=True)
class VoiceTurn:
    start: bool
    answer: str


# The pilot runs in one process. Serialize callbacks for the same call, including
# retries, while allowing unrelated calls and the SMS worker to proceed.
_call_locks = [Lock() for _ in range(64)]


def call_lock(sid):
    return _call_locks[hash(sid) % len(_call_locks)]


def voice_reply(pilot, sid, turn):
    _, phone = engines()
    for key, session in list(phone.aramalar.items()):
        if time.time() - session.baslangic > 660:
            phone.aramalar.pop(key, None)
    if turn.start:
        phone.basla(sid, ogrenci=context(pilot))
        # Readiness was already confirmed before PIN entry.
        answer = "evet"
    else:
        if sid not in phone.aramalar:
            return "Oturum sona erdi. Yeniden arayabilirsin.", True
        answer = {"1": "A", "2": "B", "3": "C", "4": "ipucu", "5": "tekrar et"}.get(
            turn.answer, turn.answer
        )
    spoken = answer.strip().lower().strip(".,!?")
    answer = {
        "bir": "A",
        "iki": "B",
        "üç": "C",
        "dört": "ipucu",
        "beş": "tekrar et",
    }.get(spoken, answer)
    reply = phone.isle(sid, answer)
    text = " ".join(reply.mesajlar)
    if reply.kapat:
        phone.bitir(sid)
        return text, True
    question = phone.aramalar[sid].soru
    if question:
        if reply.karar == "belirsiz":
            text = "Hangi seçeneği seçtin?"
        keys = {"A": "bir", "B": "iki", "C": "üç"}
        choices = [keys[k] for k in question["secenekler"] if k in keys]
        if choices:
            digits = " veya ".join(filter(None, [", ".join(choices[:-1]), choices[-1]]))
            text += f" Yanıtını söyle ya da {digits} tuşla. İpucu dört, tekrar beş."
    return text, False
