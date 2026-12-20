"""Experiment for PIN-verified calls from the private adult team dialer only."""

import os
import re
from pathlib import Path

import certifi
import httpx

PROMPT = "Google Gemini ile konuşuyorsun. Kişisel bilgi paylaşma. Dersle ilgili ne sormak istersin?"


def available():
    return (
        os.getenv("ESITAI_ADULT_DEMO") == "1"
        and os.getenv("ESITAI_TEAM_CALLS") == "1"
        and os.getenv("TWILIO_TRIAL") == "1"
        and os.getenv("ACCESS_LIVE") != "1"
    )


def settings():
    if os.getenv("ESITAI_VOICE_DSN"):
        return {
            "GEMINI_API_KEY": os.environ["VOICE_GEMINI_KEY"],
            "GEMINI_MODEL": os.getenv("VOICE_GEMINI_MODEL"),
        }
    # Never load these credentials into the general API, quiz or SMS environment.
    path = Path(__file__).with_name(".env.gemini")
    if path.is_symlink() or path.stat().st_mode & 0o077:
        raise PermissionError("private demo settings required")
    settings = {}
    for line in path.read_text().splitlines():
        key, sep, value = line.partition("=")
        if sep and key.strip() in {"GEMINI_API_KEY", "GEMINI_MODEL"}:
            settings[key.strip()] = value.strip().strip("'\"")
    return settings


class AdultDemo:
    def uret(self, messages):
        import ssl

        if not available():
            raise PermissionError("adult demo disabled")
        config = settings()
        model = config.get("GEMINI_MODEL") or "gemini-3.5-flash-lite"
        if not re.fullmatch(r"gemini-[\w.-]+", model):
            raise ValueError("invalid demo model")
        with httpx.Client(
            verify=ssl.create_default_context(cafile=certifi.where()),
            timeout=httpx.Timeout(5, connect=1.5),
            trust_env=False,
        ) as client:
            res = client.post(
                "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions",
                headers={"Authorization": "Bearer " + config["GEMINI_API_KEY"]},
                json={
                    "model": model,
                    "messages": messages,
                    "max_tokens": 512,
                    "temperature": 0.25,
                    "reasoning_effort": "minimal",
                },
            )
            res.raise_for_status()
            return res.json()["choices"][0]["message"][
                "content"
            ], res.elapsed.total_seconds()
