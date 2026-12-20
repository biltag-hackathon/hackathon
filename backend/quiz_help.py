"""AI helper for in-app tests, limited by the teacher's rule for the student's class.

The teacher picks per class (Supabase `classrooms.quiz_help`, `quiz_hints`):
    yok   - no help during tests
    ipucu - hints only; before the student answers, the answer is never given
    cevap - hints may walk through the whole solution
The rule is read with the student's own token, so the client cannot choose it.

Context comes from the RAG service (`POST /rag/baglam`, ESITAI_RAG_URL); the text is
written by the model (Gemini now, Gemma later through the same OpenAI-compatible client).
Without a model or RAG the helper still answers from the topic's own text.
"""

from __future__ import annotations

import logging
import os
import re
import unicodedata
from difflib import SequenceMatcher
from typing import Literal

import httpx
from fastapi import APIRouter, Depends, Header, HTTPException
from pydantic import BaseModel, ConfigDict, Field

import llm
from access import local_auth, student

log = logging.getLogger("esitai.quiz_help")
router = APIRouter()

Help = Literal["yok", "ipucu", "cevap"]
LETTERS = "ABCD"


class Policy(BaseModel):
    help: Help
    hints: int = Field(ge=1, le=3)
    source: Literal["class", "default"]


class HelpRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    subject: str = Field(min_length=1, max_length=40)
    topic: str = Field(min_length=1, max_length=80)
    grade: int = Field(ge=1, le=12)
    intro: str = Field(default="", max_length=600)
    question: str = Field(min_length=1, max_length=300)
    options: list[str] = Field(min_length=2, max_length=4)
    correct: int = Field(ge=0, le=3)
    why: str = Field(default="", max_length=400)
    # Index of the student's answer; None while the question is still open.
    chosen: int | None = Field(default=None, ge=0, le=3)
    # Hints already shown for this question, so the next one goes a step further.
    previous: list[str] = Field(default_factory=list, max_length=3)


class HelpResponse(BaseModel):
    allowed: bool
    help: Help
    hints: int
    remaining: int
    source: Literal["model", "sample", "rule"]
    text: str


def policy(authorization: str, owner: str) -> Policy:
    url, key = local_auth()
    try:
        with httpx.Client(
            base_url=url,
            headers={"apikey": key, "Authorization": authorization},
            timeout=5,
        ) as client:
            r = client.post("/rest/v1/rpc/my_quiz_help", json={"expected_user": owner})
            r.raise_for_status()
            return Policy(**r.json())
    except (httpx.HTTPError, ValueError, TypeError) as e:
        raise HTTPException(503, "Öğretmenin yardım ayarı okunamadı.") from e


def rag_context(question: str, grade: int) -> str:
    """Kazanım, anlatım, çözümlü örnek and common mistakes for the question, if RAG is up."""
    base = os.environ.get("ESITAI_RAG_URL", "").rstrip("/")
    if not base:
        return ""
    try:
        r = httpx.post(
            base + "/rag/baglam",
            json={"soru": question, "ogrenci_sinifi": grade},
            timeout=float(os.environ.get("ESITAI_RAG_ZAMAN_ASIMI", "6")),
        )
        r.raise_for_status()
        return (r.json().get("metin") or "")[:3000]
    except (httpx.HTTPError, ValueError) as e:
        log.warning("RAG bağlamı alınamadı: %s", type(e).__name__)
        return ""


def plain(text: str) -> str:
    text = unicodedata.normalize("NFKD", text.lower().replace("ı", "i"))
    text = "".join(c for c in text if not unicodedata.combining(c))
    text = re.sub(r"\s*([/,.:=+*-])\s*", r"\1", text)
    return re.sub(r"\s+", " ", text).strip()


def leaks(text: str, data: HelpRequest) -> bool:
    """Does a hint give away the right option (its text or its letter)?"""
    t = plain(text)
    answer = plain(data.options[data.correct]).strip(" .!?")
    letter = LETTERS[data.correct].lower()
    if re.search(
        rf"(dogru|cevap|yanit|secenek|sik)[a-z]*\W{{0,3}}({letter}\b|{letter}\))|\b{letter}\)|\b{letter} sikk",
        t,
    ):
        return True
    if not answer:
        return False
    others = [plain(o).strip(" .!?") for i, o in enumerate(data.options) if i != data.correct]
    alone = rf"(?<![0-9a-z]){re.escape(answer)}(?![0-9a-z])"
    if len(answer) >= 3:
        if any(answer in o for o in others):
            return False
        return re.search(alone, t) is not None
    # Short answers ("C", "8"): a leak when the hint names them on their own and the
    # question does not, e.g. "B harfinden sonra C gelir" for "B'den sonra hangi harf?".
    if any(re.search(alone, o) for o in others) or re.search(alone, plain(data.question)):
        return False
    return re.search(alone, t) is not None


def repeats(text: str, previous: list[str]) -> bool:
    """Is the new hint (almost) the same as one already shown?"""
    t = plain(text)
    return any(SequenceMatcher(None, t, plain(p)).ratio() > 0.8 for p in previous)


RULES = {
    "ipucu": (
        "Öğretmen yalnızca ipucu verilmesini istiyor. Doğru seçeneği, harfini ya da sonucu ASLA söyleme, "
        "seçenekleri tek tek doğru/yanlış diye işaretleme. Öğrencinin kendi bulacağı bir sonraki adımı göster."
    ),
    "cevap": (
        "Öğretmen bu testte çözümü adım adım anlatmana izin veriyor. İlk ipuçlarında yine öğrenciyi "
        "düşündür; son ipucunda çözümü adım adım gösterebilirsin."
    ),
}
SYSTEM = (
    "Sen EşitAI'nin test yardımcısısın. {grade}. sınıf bir öğrenciyle Türkçe, sıcak ve sade konuşursun. "
    "Bilgiyi önce verilen kaynaklardan al; kaynak konuyla ilgisizse yalnızca sorudan yararlan, uydurma. "
    "Selamlaşma yapma, doğrudan soruya gir. Kaynaklardan ya da özetlerden söz etme; öğrenci onları görmüyor, bilgiyi kendi cümlenle ver. Markdown, emoji ve başlık kullanma. En fazla 3 kısa cümle yaz. {rule}"
)


def sample(data: HelpRequest, policy: Policy, turn: int, explaining: bool) -> str:
    if explaining:
        right = data.options[data.correct]
        return f"Doğru yanıt: {right}. {data.why}".strip()
    if turn == 0:
        return f"Konuyu hatırla: {data.intro}".strip() if data.intro else "Soruyu yavaşça yeniden oku ve anahtar kelimenin altını çiz."
    if turn == policy.hints - 1 and policy.help == "cevap" and data.why:
        return f"Çözüm yolu: {data.why}"
    return (
        "Seçenekleri tek tek dene: soruya uymayanları ele, kalanı soruyla karşılaştır."
        if turn == 1
        else "Soruyu kendi cümlelerinle yeniden söyle; ne sorulduğunu bilince yanıt kolaylaşır."
    )


def write(data: HelpRequest, policy: Policy, turn: int, explaining: bool) -> tuple[str, str]:
    options = " ".join(f"{LETTERS[i]}) {o}" for i, o in enumerate(data.options))
    context = rag_context(f"{data.topic}: {data.question} {options}", data.grade)
    lines = [
        f"Ders: {data.subject}. Konu: {data.topic}.",
        f"Konu özeti: {data.intro}" if data.intro else "",
        f"Kaynaklar:\n{context}" if context else "",
        f"Soru: {data.question}",
        f"Seçenekler: {options}",
    ]
    if explaining:
        rule = "Öğrenci soruyu yanıtladı; artık doğru yanıtı açıklayabilirsin."
        chosen = data.options[data.chosen]
        lines += [
            f"Doğru yanıt: {LETTERS[data.correct]}) {data.options[data.correct]}",
            f"Kısa açıklama: {data.why}" if data.why else "",
            "Öğrenci doğru yanıtı seçti. Neden doğru olduğunu pekiştir."
            if data.chosen == data.correct
            else f"Öğrenci {LETTERS[data.chosen]}) {chosen} seçti. Bu seçimin neden yanlış olduğunu ve doğru düşünme yolunu anlat.",
        ]
    else:
        rule = RULES[policy.help]
        last = turn == policy.hints - 1
        solve = policy.help == "cevap" and last
        # The answer reaches the model only when it may be told: the last hint of a
        # "cevap" class. Earlier hints cannot leak what the model never saw.
        if solve:
            rule += (" Bu son ipucu: çözümü adım adım göster ve sonunda doğru yanıtı açıkça söyle.")
            lines.append(f"Doğru yanıt: {data.options[data.correct]}")
            if data.why:
                lines.append(f"Çözüm açıklaması: {data.why}")
        else:
            rule += " Bu ipucunda doğru yanıtı, harfini ya da sonucu söyleme."
        lines += [f"Önceki ipuçları: {' | '.join(data.previous)}" if data.previous else "",
                  f"Bu {turn + 1}. ipucu, toplam {policy.hints} ipucu hakkı var."
                  + ("" if solve else " Önceki ipuçlarını tekrar etme; yeni bir düşünme adımı ver.")]
    system = SYSTEM.format(grade=data.grade, rule=rule)
    prompt = "\n".join(x for x in lines if x)
    for attempt in range(2):
        text = llm.ask(system, prompt, max_tokens=600)
        if not text:
            return sample(data, policy, turn, explaining), "sample"
        text = llm.one_line(text, 500)
        if explaining:
            return text, "model"
        # Hints-only classes, and any hint before the last one, must not reveal the answer.
        if (policy.help == "ipucu" or turn < policy.hints - 1) and leaks(text, data):
            log.warning("Model cevabı ipucunda verdi; hazır ipucu kullanılıyor")
            return sample(data, policy, turn, explaining), "sample"
        if not repeats(text, data.previous):
            return text, "model"
        prompt += "\nYazdığın ipucu öncekinin aynısı oldu. Tamamen farklı, yeni bir adım yaz."
    log.warning("Model aynı ipucunu tekrarladı; hazır ipucu kullanılıyor")
    return sample(data, policy, turn, explaining), "sample"


@router.post("/v1/quiz/help", response_model=HelpResponse)
def quiz_help(
    data: HelpRequest,
    owner: str = Depends(student),
    authorization: str = Header(default=""),
):
    if data.correct >= len(data.options) or (
        data.chosen is not None and data.chosen >= len(data.options)
    ):
        raise HTTPException(422)
    rule = policy(authorization, owner)
    explaining = data.chosen is not None
    turn = len(data.previous)

    def refuse(text: str) -> HelpResponse:
        return HelpResponse(
            allowed=False, help=rule.help, hints=rule.hints,
            remaining=0 if rule.help == "yok" else max(rule.hints - turn, 0),
            source="rule", text=text,
        )

    if rule.help == "yok":
        return refuse("Öğretmenin bu testlerin yardımsız çözülmesini istiyor. Sen yaparsın!")
    if not explaining and turn >= rule.hints:
        return refuse("Bu soru için ipucu hakkın bitti. Şimdi kendi yanıtını seç.")
    text, source = write(data, rule, turn, explaining)
    return HelpResponse(
        allowed=True, help=rule.help, hints=rule.hints,
        remaining=rule.hints - turn if explaining else rule.hints - turn - 1,
        source=source, text=text,
    )
