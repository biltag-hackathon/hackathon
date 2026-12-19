"""OpenAI uyumlu sohbet uç noktası istemcisi (vLLM, llama.cpp llama-server, Ollama).

Ortam değişkenleri:
  ESITAI_MODEL_URL   ör. http://localhost:8080/v1  (boşsa model kapalı: yalnızca yedek cevaplar)
  ESITAI_MODEL_ADI   ör. esitai-sms-ses-e4b-lora-v1
  ESITAI_MODEL_ZAMAN_ASIMI  saniye (varsayılan 15)
  ESITAI_MODEL_DUSUNME  reasoning_effort değeri (varsayılan "none"; boş bırakılırsa gönderilmez).
      Gemma 4 vLLM/Ollama'da varsayılan olarak düşünme moduna girip kısa token bütçesini düşünmeye
      harcayabiliyor ve boş cevap dönüyor; "none" bunu kapatır.
"""
import json
import os
import time
import urllib.error
import urllib.request


class ModelHatasi(Exception):
    pass


class OpenAIIstemci:
    def __init__(self, url=None, model=None, zaman_asimi=None, max_token=96, sicaklik=0.3):
        self.url = (url if url is not None else os.environ.get("ESITAI_MODEL_URL", "")).rstrip("/")
        self.model = model or os.environ.get("ESITAI_MODEL_ADI", "esitai")
        self.zaman_asimi = float(zaman_asimi or os.environ.get("ESITAI_MODEL_ZAMAN_ASIMI", 15))
        self.max_token, self.sicaklik = max_token, sicaklik
        self.dusunme = os.environ.get("ESITAI_MODEL_DUSUNME", "none") or None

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
        istek = urllib.request.Request(self.url + "/chat/completions", govde, {"Content-Type": "application/json"})
        t0 = time.time()
        try:
            with urllib.request.urlopen(istek, timeout=self.zaman_asimi) as y:
                veri = json.load(y)
        except (urllib.error.URLError, TimeoutError, OSError, ValueError) as e:
            raise ModelHatasi(str(e)) from e
        metin = (veri["choices"][0]["message"].get("content") or "").strip()
        if not metin:
            raise ModelHatasi("model boş cevap döndürdü")
        return metin, time.time() - t0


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
