"""OpenAI uyumlu sohbet uç noktası istemcisi (vLLM, llama.cpp llama-server, Ollama).

Ortam değişkenleri:
    ESITAI_MODEL_URL   ör. http://localhost:8080/v1 (boşsa Gemini anahtarı kontrol edilir)
  ESITAI_MODEL_ADI   ör. esitai-sms-ses-e4b-lora-v1
  ESITAI_MODEL_ZAMAN_ASIMI  saniye (varsayılan 15)
  ESITAI_MODEL_DUSUNME  reasoning_effort değeri (varsayılan "none"; boş bırakılırsa gönderilmez).
      Gemma 4 vLLM/Ollama'da varsayılan olarak düşünme moduna girip kısa token bütçesini düşünmeye
      harcayabiliyor ve boş cevap dönüyor; "none" bunu kapatır.

Gemini (varsayılan): adres ve model verilmemişse GEMINI_API_KEY ile Gemini'nin OpenAI uyumlu
ucuna bağlanır. GEMINI_MODEL (varsayılan gemini-3.5-flash-lite), GEMINI_REASONING (varsayılan
"minimal"; Gemini 3 ve sonrasında düşünme kapatılamaz, "none" yalnızca 2.5'te çalışır).
Ayarlar depo kökündeki .env dosyasından da okunur. Gemma'ya dönmek için ESITAI_MODEL_URL verin.

Ortak istemci: ESITAI_MODEL_* boşsa Temel'in RAG servisindeki adlar (ESITAI_LLM_URL,
ESITAI_LLM_MODEL, ESITAI_LLM_TIMEOUT, ESITAI_LLM_DUSUNME) okunur; iki servis tek
model sunucusunu aynı ayarlarla kullanabilir.
"""
import json
import os
import time
import urllib.error
import urllib.request


def _ortam(ad, varsayilan=None):
    """ESITAI_MODEL_<ad> yoksa ESITAI_LLM_<ad karşılığı> (Temel'in adları)."""
    karsilik = {"URL": "URL", "ADI": "MODEL", "ZAMAN_ASIMI": "TIMEOUT", "DUSUNME": "DUSUNME"}[ad]
    for anahtar in (f"ESITAI_MODEL_{ad}", f"ESITAI_LLM_{karsilik}"):
        if anahtar in os.environ:
            return os.environ[anahtar]
    return varsayilan


GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/openai"
GEMINI_MODEL = "gemini-3.5-flash-lite"


def _env_dosyasi():
    """Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri önceliklidir).
    pytest altında okunmaz; testler ağa çıkmaz."""
    import sys
    from pathlib import Path
    if "pytest" in sys.modules:
        return
    yol = Path(__file__).resolve().parents[2] / ".env"
    if not yol.exists():
        return
    for satir in yol.read_text(encoding="utf-8").splitlines():
        satir = satir.strip()
        if satir and not satir.startswith("#") and "=" in satir:
            a, d = satir.split("=", 1)
            os.environ.setdefault(a.strip(), d.strip().strip('"').strip("'"))


_env_dosyasi()


class ModelHatasi(Exception):
    pass


def _ortam_anahtar():
    return os.environ.get("ESITAI_MODEL_ANAHTAR") or os.environ.get("ESITAI_LLM_KEY")


class OpenAIIstemci:
    def __init__(self, url=None, model=None, zaman_asimi=None, max_token=96, sicaklik=0.3):
        self.url = (url if url is not None else _ortam("URL", "")).rstrip("/")
        self.anahtar = _ortam_anahtar()
        self.gemini = not self.url and url is None and bool(os.environ.get("GEMINI_API_KEY"))
        if self.gemini:
            self.url = GEMINI_URL
            self.anahtar = os.environ["GEMINI_API_KEY"]
        self.model = model or (os.environ.get("GEMINI_MODEL") or GEMINI_MODEL if self.gemini else _ortam("ADI", "esitai"))
        self.zaman_asimi = float(zaman_asimi or _ortam("ZAMAN_ASIMI", 15))
        # Gemini'de düşünme tokenları da bu sınıra sayılabilir; SMS süzgeci metni zaten kısaltır.
        self.max_token, self.sicaklik = (max(max_token, 512) if self.gemini else max_token), sicaklik
        self.dusunme = (os.environ.get("GEMINI_REASONING", "minimal") if self.gemini
                        else _ortam("DUSUNME", "none")) or None

    @property
    def acik(self):
        return bool(self.url)

    def uret(self, mesajlar):
        if not self.acik:
            raise ModelHatasi("model kapalı")
        govde = {"model": self.model, "messages": mesajlar, "max_tokens": self.max_token,
                 "temperature": self.sicaklik}
        if self.dusunme:
            govde["reasoning_effort"] = self.dusunme
        govde = json.dumps(govde).encode()
        basliklar = {"Content-Type": "application/json"}
        if self.anahtar:
            basliklar["Authorization"] = "Bearer " + self.anahtar
        istek = urllib.request.Request(self.url + "/chat/completions", govde, basliklar)
        t0 = time.time()
        try:
            with urllib.request.urlopen(istek, timeout=self.zaman_asimi) as y:
                veri = json.load(y)
        except (urllib.error.URLError, TimeoutError, OSError, ValueError) as e:
            raise ModelHatasi(str(e)) from e
        try:
            metin = veri["choices"][0]["message"]["content"]
        except (KeyError, TypeError, IndexError) as e:
            raise ModelHatasi("model geçerli bir cevap döndürmedi") from e
        if not isinstance(metin, str) or not metin.strip():
            raise ModelHatasi("model boş cevap döndürdü")
        return metin.strip(), time.time() - t0


class YerelGGUF:
    """Sunucusuz deneme için: llama-cpp-python ile GGUF dosyasını süreç içinde çalıştırır (ESITAI_GGUF)."""

    def __init__(self, yol=None, thread=4, max_token=96, sicaklik=0.3):
        from llama_cpp import Llama
        self.llm = Llama(model_path=yol or os.environ["ESITAI_GGUF"], n_ctx=4096, n_threads=thread, verbose=False)
        self.max_token, self.sicaklik = max_token, sicaklik

    acik = True

    def uret(self, mesajlar):
        t0 = time.time()
        r = self.llm.create_chat_completion(messages=mesajlar, max_tokens=self.max_token, temperature=self.sicaklik)
        return r["choices"][0]["message"]["content"] or "", time.time() - t0


def varsayilan_model():
    if os.environ.get("ESITAI_GGUF"):
        return YerelGGUF()
    return OpenAIIstemci()
