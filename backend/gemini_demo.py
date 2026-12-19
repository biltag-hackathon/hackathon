"""Run a developer-only Gemini check with fixed examples and no telephony or user data."""

import os
import time

import certifi


def main():
    if not os.getenv("GEMINI_API_KEY"):
        raise SystemExit("backend/.env.gemini içinde GEMINI_API_KEY gerekli.")

    # urllib may have no system roots on macOS. Keep TLS checks enabled and
    # respect a developer-supplied certificate bundle.
    os.environ.setdefault("SSL_CERT_FILE", certifi.where())

    import channel_assistant
    import llm
    from main import TeachingRequest, teach

    # Only exercise the bundled examples and Google's endpoint in this process.
    for name in (
        "GEMINI_URL",
        "ESITAI_MODEL_URL",
        "ESITAI_LLM_URL",
        "ESITAI_GGUF",
        "ESITAI_RAG_URL",
        "ESITAI_SORU_BANKASI",
        "ESITAI_OGRENCI_ESLEME",
    ):
        os.environ.pop(name, None)
    sms, phone = channel_assistant.engines()
    if not (sms.model.gemini and phone.model.gemini):
        raise SystemExit("Gemini istemcileri etkinleşmedi.")
    print("Gemini modeli", os.getenv("GEMINI_MODEL") or llm.DEFAULT_MODEL)
    start = time.monotonic()
    reply = teach(TeachingRequest(topic="parts", action="explain", level=0))
    if reply.source != "model":
        raise SystemExit(
            "Genel asistan hazır yanıta döndü. Anahtarı ve kotayı kontrol edin."
        )
    print("Genel asistan · Gemini", round(time.monotonic() - start, 2), "sn")

    sms.isle("demo-0000", "BASLA", "m1")
    text = sms.isle("demo-0000", "A", "m2")
    phone.basla("demo")
    phone.isle("demo", "evet")
    voice = phone.isle("demo", "A")
    phone.bitir("demo")
    for name, result in (("SMS", text), ("Telefon", voice)):
        source = "Gemini" if result.model_kullanildi else "Yedek yanıt"
        duration = (
            f"{result.model_sure:.2f} sn" if result.model_sure is not None else ""
        )
        print(name, "·", source, duration, result.yedek_nedeni or "")
    if not (text.model_kullanildi and voice.model_kullanildi):
        raise SystemExit("En az bir kanal yedek yanıt kullandı.")


if __name__ == "__main__":
    main()
