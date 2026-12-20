"""Sample assistants. Account data and progress are handled by Supabase."""

import json
from pathlib import Path
from typing import Literal
from pydantic import BaseModel, ConfigDict, Field

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from materials import router as materials_router
from access import router as access_router
from channels import router as channels_router, webhooks
from paper import router as paper_router
from lab import router as lab_router
from tid import router as tid_router
from quiz_help import router as quiz_help_router
import llm

app = FastAPI(title="EşitAI yerel demo")
app.include_router(materials_router)
app.include_router(access_router)
app.include_router(channels_router)
app.include_router(webhooks)
app.include_router(paper_router)
app.include_router(lab_router)
app.include_router(tid_router)
app.include_router(quiz_help_router)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        f"http://{host}:{port}"
        for host in ("localhost", "127.0.0.1")
        for port in (3000, 3100)
    ],
    allow_methods=["POST", "GET"],
    allow_headers=["Content-Type", "Authorization"],
)


class ExampleRequest(BaseModel):
    topic: Literal["parts", "equal", "compare"]
    channel: Literal["app", "sms", "phone"]


@app.post("/demo/assistants/{assistant}")
def example(assistant: Literal["general", "access"], data: ExampleRequest):
    text = {
        "parts": "Pay seçilen parça sayısı, payda toplam eşit parça sayısıdır.",
        "equal": "1/2 ve 2/4 aynı miktarı gösterir.",
        "compare": "Paydalar eşitse payı büyük olan kesir daha büyüktür.",
    }
    return {
        "assistant": assistant,
        "channel": data.channel,
        "sample": True,
        "text": text[data.topic],
    }


EXPLANATIONS = json.loads(
    (
        Path(__file__).resolve().parents[1] / "packages/shared/src/explanations.json"
    ).read_text(encoding="utf-8")
)


class TeachingRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    topic: Literal["parts", "equal", "compare"]
    action: Literal["explain", "alternate"]
    level: int = Field(strict=True, ge=0, le=2)


class TeachingResponse(BaseModel):
    source: Literal["sample", "model"]
    text: str = Field(min_length=1, max_length=1200)


TOPIC_NAMES = {
    "parts": "pay ve payda",
    "equal": "denk kesirler",
    "compare": "kesirleri karşılaştırma",
}
LEVEL_NAMES = ["temel", "pekiştirme", "ileri"]
TEACHER = (
    "Sen EşitAI'nin 5. sınıf matematik öğretmenisin. Türkçe, sade ve sıcak yaz. "
    "Tıbbi teşhis koyma, kişisel bilgi isteme. Markdown, emoji ve başlık kullanma. "
    "En fazla 5 kısa cümle yaz."
)


def teach(data: TeachingRequest) -> TeachingResponse:
    """Gemini writes the explanation; the reviewed sample is the reference and fallback."""
    sample = EXPLANATIONS[data.topic][data.action][data.level]
    text = llm.ask(
        TEACHER,
        f"Konu: {TOPIC_NAMES[data.topic]}. Öğrenci düzeyi: {LEVEL_NAMES[data.level]}. "
        + (
            "Konuyu anlat."
            if data.action == "explain"
            else "Öğrenci ilk anlatımı anlamadı. Başka bir örnek ya da yöntemle anlat."
        )
        + f" Doğruluğu kontrol edilmiş örnek anlatım: {sample} "
        "Bu anlatımdaki bilgilerle çelişme, aynı cümleleri tekrarlama.",
    )
    if not text:
        return TeachingResponse(source="sample", text=sample)
    return TeachingResponse(source="model", text=llm.one_line(text, 1200))


@app.post("/v1/assistants/general")
def general(data: TeachingRequest) -> TeachingResponse:
    return teach(data)
