"""OpenAI uyumlu sohbet istemcisi.

Aynı istemci; yerelde Ollama (http://localhost:11434/v1), Colab'da vLLM
veya başka bir OpenAI uyumlu sunucu ile çalışır. Adres ve model ortam
değişkenleriyle verilir:

    ESITAI_LLM_URL    örn. http://localhost:11434/v1
    ESITAI_LLM_MODEL  örn. gemma4:e4b
    ESITAI_LLM_KEY    gerekiyorsa API anahtarı

Gemini (varsayılan): ESITAI_LLM_URL verilmemişse GEMINI_API_KEY ile Gemini'nin OpenAI
uyumlu ucuna bağlanır. GEMINI_MODEL (varsayılan gemini-3.5-flash-lite) ve
GEMINI_REASONING (varsayılan "minimal"; Gemini 3+ düşünmeyi kapatamaz) kullanılabilir.
Ayarlar depo kökündeki .env dosyasından da okunur.
"""

from __future__ import annotations

import os
from typing import Protocol

import httpx


GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/openai"
GEMINI_MODEL = "gemini-3.5-flash-lite"


def _env_dosyasi():
    """Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri önceliklidir).
    pytest altında okunmaz; testler ağa çıkmaz."""
    import sys
    from pathlib import Path
    if "pytest" in sys.modules:
        return
    yol = Path(__file__).resolve().parents[3] / ".env"
    if not yol.exists():
        return
    for satir in yol.read_text(encoding="utf-8").splitlines():
        satir = satir.strip()
        if satir and not satir.startswith("#") and "=" in satir:
            a, d = satir.split("=", 1)
            os.environ.setdefault(a.strip(), d.strip().strip('"').strip("'"))


_env_dosyasi()


class LLM(Protocol):
    def sohbet(self, mesajlar: list[dict[str, str]], azami_token: int = 400) -> str: ...


class OpenAIUyumluLLM:
    def __init__(
        self,
        temel_url: str,
        model: str,
        anahtar: str | None = None,
        zaman_asimi: float = 60,
        dusunme: str | None = "none",
    ) -> None:
        """`dusunme`: reasoning_effort değeri. Gemma 4 gibi düşünen modeller varsayılan olarak
        token bütçesini düşünmeye harcar ve boş cevap döndürür; "none" bunu kapatır.
        Sunucu bu alanı tanımıyorsa None verin."""
        self.model = model
        self.dusunme = dusunme
        basliklar = {"Authorization": f"Bearer {anahtar}"} if anahtar else {}
        self._istemci = httpx.Client(base_url=temel_url.rstrip("/"), headers=basliklar, timeout=zaman_asimi)

    def sohbet(self, mesajlar: list[dict[str, str]], azami_token: int = 400) -> str:
        govde = {"model": self.model, "messages": mesajlar, "max_tokens": azami_token, "temperature": 0.3}
        if self.dusunme:
            govde["reasoning_effort"] = self.dusunme
        yanit = self._istemci.post("/chat/completions", json=govde)
        yanit.raise_for_status()
        metin = (yanit.json()["choices"][0]["message"].get("content") or "").strip()
        if not metin:
            raise ValueError("Model boş cevap döndürdü")
        return metin


def ortamdan_llm() -> OpenAIUyumluLLM | None:
    """Ortam değişkenleri tanımlı değilse None döner; sistem LLM'siz modda çalışır.

    İsteğe bağlı: ESITAI_LLM_TIMEOUT (sn, varsayılan 60), ESITAI_LLM_DUSUNME
    (reasoning_effort, varsayılan "none"; boş bırakılırsa alan gönderilmez).
    """
    url = os.environ.get("ESITAI_LLM_URL")
    model = os.environ.get("ESITAI_LLM_MODEL")
    if not url and os.environ.get("GEMINI_API_KEY"):
        return OpenAIUyumluLLM(
            GEMINI_URL,
            os.environ.get("GEMINI_MODEL") or GEMINI_MODEL,
            os.environ["GEMINI_API_KEY"],
            zaman_asimi=float(os.environ.get("ESITAI_LLM_TIMEOUT", "60")),
            dusunme=os.environ.get("GEMINI_REASONING", "minimal") or None,
        )
    if not url or not model:
        return None
    return OpenAIUyumluLLM(
        url,
        model,
        os.environ.get("ESITAI_LLM_KEY"),
        zaman_asimi=float(os.environ.get("ESITAI_LLM_TIMEOUT", "60")),
        dusunme=os.environ.get("ESITAI_LLM_DUSUNME", "none") or None,
    )
