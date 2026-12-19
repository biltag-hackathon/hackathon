"""Gemini API client (OpenAI-compatible endpoint) for the app's assistants.

Settings come from the environment or the repository's `.env` file:

    GEMINI_API_KEY        required; without it every caller keeps its ready-made text
    GEMINI_MODEL          default gemini-3.5-flash-lite
    GEMINI_REASONING      reasoning_effort, default "minimal" (Gemini 3+ cannot turn
                          thinking off; "none" only works on 2.5 models)
    GEMINI_TIMEOUT        seconds, default 20

The student's message is sent to Google; names, phone numbers and account ids are not.
"""

from __future__ import annotations

import logging
import os
import sys
from pathlib import Path

import httpx

GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/openai"
DEFAULT_MODEL = "gemini-3.5-flash-lite"
log = logging.getLogger("esitai.llm")


def load_env() -> None:
    """Read KEY=value lines from the repo-root .env without overriding real env vars.
    Skipped under pytest so tests never reach the network."""
    if "pytest" in sys.modules:
        return
    path = Path(__file__).resolve().parents[1] / ".env"
    if not path.exists():
        return
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            key, value = line.split("=", 1)
            os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


load_env()


def enabled() -> bool:
    return bool(os.environ.get("GEMINI_API_KEY"))


def ask(system: str, user: str, max_tokens: int = 800) -> str | None:
    """One chat turn. Returns None on any failure so callers fall back to samples."""
    key = os.environ.get("GEMINI_API_KEY")
    if not key:
        return None
    body = {
        "model": os.environ.get("GEMINI_MODEL") or DEFAULT_MODEL,
        "messages": [
            {"role": "system", "content": system},
            {"role": "user", "content": user},
        ],
        # Thinking tokens may count against this limit, so keep headroom.
        "max_tokens": max_tokens,
        "temperature": 0.4,
    }
    effort = os.environ.get("GEMINI_REASONING", "minimal")
    if effort:
        body["reasoning_effort"] = effort
    try:
        response = httpx.post(
            (os.environ.get("GEMINI_URL") or GEMINI_URL).rstrip("/")
            + "/chat/completions",
            json=body,
            headers={"Authorization": "Bearer " + key},
            timeout=float(os.environ.get("GEMINI_TIMEOUT", "20")),
        )
        response.raise_for_status()
        text = (response.json()["choices"][0]["message"].get("content") or "").strip()
    except (httpx.HTTPError, KeyError, IndexError, ValueError) as error:
        log.warning("Gemini yanıt vermedi: %s", type(error).__name__)
        return None
    return text or None


def one_line(text: str, limit: int) -> str:
    """SMS cards keep the message on one line; cut at a sentence end when possible."""
    flat = " ".join(text.replace("*", "").split())
    if len(flat) <= limit:
        return flat
    cut = flat[:limit]
    end = max(cut.rfind(". "), cut.rfind("? "), cut.rfind("! "))
    return cut[: end + 1] if end > limit // 2 else cut[: limit - 1].rstrip() + "…"
