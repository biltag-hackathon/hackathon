"""Bridge to the team's local SMS and telephone dialogue engines, without a second public webhook."""

import os
import re
import sys
import time
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path
from threading import Lock

import trial_gemini
from access import normalize
from voice_tutor import LISTEN, WELCOME, Reply, Tutor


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
    waiting: bool = False


# The pilot runs in one process. Serialize callbacks for the same call, including
# retries, while allowing unrelated calls and the SMS worker to proceed.
_call_locks = [Lock() for _ in range(64)]


def call_lock(sid):
    return _call_locks[hash(sid) % len(_call_locks)]


def voice_reply(pilot, sid, turn, *, adult_demo=False, homework_lookup=None):
    _, phone = engines()
    for key, session in list(phone.aramalar.items()):
        if time.time() - session.baslangic > 660:
            phone.aramalar.pop(key, None)
    if turn.start:
        phone.basla(sid, ogrenci=context(pilot))
        phone.aramalar[sid].tutor = Tutor(pilot)
        return Reply(trial_gemini.PROMPT if adult_demo else WELCOME)
    session = phone.aramalar.get(sid)
    if not session:
        return Reply("Oturum sona erdi. Yeniden arayabilirsin.", True)
    tutor = session.tutor
    if turn.waiting:
        return tutor.resolve() if tutor.future else Reply(LISTEN)
    command = normalize(turn.answer)
    # Account-specific requests never enter a model prompt or the SMS queue.
    if re.search(r"\b(odev\w*|verilen gorev\w*|atanan calisma\w*)\b", command):
        if homework_lookup is not None:
            return Reply(homework_lookup(pilot["owner"]))
        return Reply(
            " ".join(session.odevler) or "Ödev kayıtlarına şu an erişemiyorum."
        )
    if command in (
        "6",
        "alti",
        "soru soracagim",
        "sorum var",
        "soru sormak istiyorum",
        "bir sorum var",
    ):
        tutor.asking = True
        return Reply(LISTEN)
    if command in ("7", "yedi", "devam", "devamini oku", "devamini anlat"):
        return tutor.more()
    if tutor.asking and command in ("5", "bes", "tekrar", "tekrar et", "tekrarla"):
        return Reply(tutor.last or LISTEN)
    quiz = command in (
        "test",
        "test coz",
        "test cozelim",
        "teste don",
        "teste gec",
        "soru sor",
        "bana soru sor",
        "soru cozmek istiyorum",
    ) or (tutor.asking and command in ("1", "bir"))
    if quiz:
        tutor.asking = False
        tutor.code = None
        tutor.rest.clear()
        answer = "tekrar et" if session.soru else "evet"
    elif tutor.asking or re.search(
        r"\b(nedir|neden|niye|nasil|ne demek|anlat\w*|acikla\w*|anlamadim|anlamiyorum|ogrenmek|ornek|merak)\b",
        command,
    ):
        tutor.asking = True
        return tutor.explain(
            phone.model,
            turn.answer,
            (session.soru or {}).get("konu"),
            adult_demo=adult_demo,
        )
    else:
        answer = {"1": "A", "2": "B", "3": "C", "4": "ipucu", "5": "tekrar et"}.get(
            command, turn.answer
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
        return Reply(text, True)
    question = phone.aramalar[sid].soru
    if question:
        if reply.karar == "belirsiz":
            text = "Hangi seçeneği seçtin?"
        keys = {"A": "bir", "B": "iki", "C": "üç"}
        choices = [keys[k] for k in question["secenekler"] if k in keys]
        if choices:
            digits = " veya ".join(filter(None, [", ".join(choices[:-1]), choices[-1]]))
            text += f" Yanıtını söyle ya da {digits} tuşla."
            if reply.karar == "basla":
                text += " İpucu dört, tekrar beş. Soru sormak için altı."
    return Reply(text)
