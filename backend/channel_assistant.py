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
from voice_tutor import LISTEN, MORE, WELCOME, Reply, Tutor


def selected():
    return os.getenv("ACCESS_ASSISTANT") == "izzet"


def context(pilot, grade=None):
    # Only these optional learning attributes may leave the pilot registry.
    found = {
        key: pilot[key]
        for key in ("sinif_id", "sinif_duzeyi", "ilgi_alani")
        if pilot.get(key)
    }
    # The grade the student chose in the app fills in a missing registry grade.
    if grade and not found.get("sinif_duzeyi"):
        found["sinif_duzeyi"] = grade
    return found or None


@lru_cache(maxsize=1)
def engines():
    directory = str(Path(__file__).resolve().parents[1] / "sms-telefon-asistani")
    if directory not in sys.path:
        sys.path.insert(0, directory)
    from asistan.sms_asistani import SmsAsistani
    from asistan.telefon_asistani import TelefonAsistani

    return SmsAsistani(), TelefonAsistani()


def sms_reply(pilot, prompt, message_id):
    return sms_turn(pilot, prompt, message_id).text


@dataclass
class SmsTurn:
    """One assistant turn, with the learning record the app and teacher need."""

    messages: list
    verdict: str
    answered: dict | None = None
    asked: dict | None = None

    @property
    def text(self):
        return " ".join(" ".join(self.messages).split())


# Verdicts that close one attempt at the current question.
ATTEMPT = ("dogru", "yanlis", "cozum")


def question(sms, session, qid):
    from asistan import guvenlik

    s = next((x for x in session.plan if x["id"] == qid), None) or sms.sorular.get(qid)
    if not s:
        return None
    text = s["soru"] if len(s["soru"]) <= 140 or not s.get("soru_sms") else s["soru_sms"]
    return {
        "id": s["id"],
        "skill": s.get("konu"),
        "grade": s.get("sinif"),
        "text": guvenlik.sms_metni(text),
        "options": [guvenlik.sms_metni(str(v)) for v in s["secenekler"].values()],
        # Exactly what the student received, to separate it from the feedback.
        "message": guvenlik.sms_metni(guvenlik.soru_metni(s)),
    }


def sms_turn(pilot, prompt, message_id, grade=None):
    sms, _ = engines()
    from asistan.oturum import numara_ozeti
    from asistan.yanilgi import y_kodu

    key = numara_ozeti(pilot["number"])
    with sms.depo.kilit():
        session = sms.depo.al(key)
        before, attempts, mistakes = (
            session.soru_id,
            session.deneme,
            len(session.yanilgilar),
        )
        response = sms.isle(
            pilot["number"], prompt, message_id, context(pilot, grade)
        )
        session = sms.depo.al(key)
        turn = SmsTurn(list(response.mesajlar), response.karar)
        if response.yinelenen:
            return turn
        if before and response.karar in ATTEMPT:
            info = question(sms, session, before)
            if info:
                new = session.yanilgilar[mistakes:]
                turn.answered = {
                    **info,
                    "verdict": "dogru" if response.karar == "dogru" else "yanlis",
                    "attempt": attempts + 1,
                    "solved": response.karar == "cozum",
                    "misconception": y_kodu(new[-1]["yanilgi"]) if new else None,
                }
        if session.soru_id and (
            session.soru_id != before or response.karar in ("basla", "komut:basla")
        ):
            turn.asked = question(sms, session, session.soru_id)
        return turn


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


def voice_command(value):
    # Only map whole utterances, so a question containing a keyword stays a question.
    command = " ".join(re.sub(r"[,;:!?.]", " ", normalize(value)).split())
    command = re.sub(r"^(?:lutfen |rica etsem )| lutfen$", "", command)
    if re.fullmatch(
        r"(?:bana )?(?:bir )?ip ?ucu(?: ver| istiyorum| iste| verir misin| verebilir misin)?",
        command,
    ):
        return "4"
    if re.fullmatch(
        r"(?:(?:soruyu|odevi|aciklamayi) )?(?:tekrar(?:la| et| eder misin|lar misin| soyle| oku| anlat)?|bir daha (?:oku|soyle|anlat|soyler misin))",
        command,
    ):
        return "5"
    if re.fullmatch(
        r"(?:bir )?(?:soru sor(?:acagim|mak istiyorum|abilir miyim)?|sorum var|soru sorma)",
        command,
    ):
        return "6"
    if re.fullmatch(
        r"(?:(?:aciklama|anlatim|cevap|cevab|soru)(?:nin|in|nun|un)? )?devam(?:i|ini)?(?: et| oku| anlat| dinle| dinlemek istiyorum| eder misin| anlatir misin)?",
        command,
    ):
        return "7"
    return command


def voice_reply(pilot, sid, turn, *, adult_demo=False, homework_lookup=None):
    _, phone = engines()
    if os.getenv("ESITAI_VOICE_DSN"):
        from voice_store import conversation

        with conversation(phone, sid, pilot, Tutor) as isolated:
            return _reply(isolated, pilot, sid, turn, adult_demo, homework_lookup)
    return _reply(phone, pilot, sid, turn, adult_demo, homework_lookup)


def _reply(phone, pilot, sid, turn, adult_demo, homework_lookup):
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
    command = voice_command(turn.answer)
    if command in ("7", "yedi"):
        if tutor.homework:
            if len(tutor.homework) == 1:
                return Reply("Ödevin sonuna geldik. Başka neyi merak ediyorsun?")
            tutor.homework.pop(0)
            return tutor.homework_page()
        return tutor.more()
    if command in ("5", "bes") and tutor.homework:
        return tutor.homework_page()
    if command in ("4", "dort") and tutor.homework:
        return Reply(tutor.homework_hint or "Bu ödev için bir ipucu eklenmemiş.")
    # Account-specific requests never enter a model prompt or the SMS queue.
    if re.search(r"\b(odev\w*|verilen gorev\w*|atanan calisma\w*)\b", command):
        if homework_lookup is not None:
            return tutor.read_homework(homework_lookup(pilot["owner"]))
        return tutor.read_homework(
            " ".join(session.odevler) or "Ödev kayıtlarına şu an erişemiyorum."
        )
    tutor.homework.clear()
    tutor.homework_hint = ""
    if command in ("6", "alti"):
        tutor.asking = True
        return Reply(LISTEN)
    if tutor.asking and command in ("5", "bes"):
        return Reply((tutor.last or LISTEN) + (MORE if tutor.rest else ""))
    if command in ("4", "dort"):
        if not session.soru:
            return Reply("İpucu almak için önce ödevini sor veya teste geç.")
        tutor.asking = False
    quiz = command in (
        "test",
        "test coz",
        "test cozelim",
        "teste don",
        "teste gec",
        "bana soru sor",
        "bana bir soru sor",
        "soru cozmek istiyorum",
    ) or (tutor.asking and command in ("1", "bir"))
    if quiz:
        tutor.asking = False
        tutor.code = None
        tutor.last = ""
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
                text += " İpucu, tekrar veya soru sor diyebilirsin."
    return Reply(text)
