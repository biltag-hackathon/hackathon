"""OpenAI uyumlu sohbet istemcisi.

Aynı istemci; yerelde Ollama (http://localhost:11434/v1), Colab'da vLLM
veya başka bir OpenAI uyumlu sunucu ile çalışır. Adres ve model ortam
değişkenleriyle verilir:

    ESITAI_LLM_URL    örn. http://localhost:11434/v1
    ESITAI_LLM_MODEL  örn. gemma4:e4b
    ESITAI_LLM_KEY    gerekiyorsa API anahtarı
"""

from __future__ import annotations

import os
from typing import Protocol

import httpx


class LLM(Protocol):
    def sohbet(self, mesajlar: list[dict[str, str]], azami_token: int = 400) -> str: ...


class OpenAIUyumluLLM:
    def __init__(self, temel_url: str, model: str, anahtar: str | None = None, zaman_asimi: float = 60) -> None:
        self.model = model
        basliklar = {"Authorization": f"Bearer {anahtar}"} if anahtar else {}
        self._istemci = httpx.Client(base_url=temel_url.rstrip("/"), headers=basliklar, timeout=zaman_asimi)

    def sohbet(self, mesajlar: list[dict[str, str]], azami_token: int = 400) -> str:
        yanit = self._istemci.post(
            "/chat/completions",
            json={"model": self.model, "messages": mesajlar, "max_tokens": azami_token, "temperature": 0.3},
        )
        yanit.raise_for_status()
        return yanit.json()["choices"][0]["message"]["content"].strip()


def ortamdan_llm() -> OpenAIUyumluLLM | None:
    """Ortam değişkenleri tanımlı değilse None döner; sistem LLM'siz modda çalışır."""
    url = os.environ.get("ESITAI_LLM_URL")
    model = os.environ.get("ESITAI_LLM_MODEL")
    if not url or not model:
        return None
    return OpenAIUyumluLLM(url, model, os.environ.get("ESITAI_LLM_KEY"))
