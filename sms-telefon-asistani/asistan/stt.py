"""10.4 Konuşmayı metne çevirme: Whisper large-v3-turbo + faster-whisper (CTranslate2), kendi sunucumuzda.

Ortam değişkenleri:
  ESITAI_WHISPER   model adı ya da yerel klasör (varsayılan: deepdml/faster-whisper-large-v3-turbo-ct2)
  ESITAI_WHISPER_CIHAZ   cuda | cpu | auto (varsayılan auto)

Telefon sesi 8 kHz gelir; Whisper'a 16 kHz verilir. Alan sözcükleri (kesir, pay, payda, şık harfleri)
initial_prompt ile önceden verilir, böylece "on ikide üç" gibi ifadeler daha doğru yazılır.
"""
import os
import time
from dataclasses import dataclass

import numpy as np

from .ses_araclari import STT_HZ, yeniden_ornekle

VARSAYILAN = "deepdml/faster-whisper-large-v3-turbo-ct2"
ALAN_ISTEMI = ("Kesir dersi. Pay, payda, bölü. On ikide üç, dörtte bir, sekizde üç. A şıkkı, B şıkkı, C şıkkı. "
               "Anlamadım, tekrar eder misin, evet, hayır, müsait değilim.")


@dataclass
class Cozum:
    metin: str
    guven: float      # 0-1, ortalama sözcük olasılığına dayalı
    sure: float       # saniye
    ses_sn: float


class WhisperSTT:
    def __init__(self, model=None, cihaz=None, hesap=None):
        from faster_whisper import WhisperModel
        model = model or os.environ.get("ESITAI_WHISPER", VARSAYILAN)
        cihaz = cihaz or os.environ.get("ESITAI_WHISPER_CIHAZ", "auto")
        if cihaz == "auto":
            try:
                import ctranslate2
                cihaz = "cuda" if ctranslate2.get_cuda_device_count() > 0 else "cpu"
            except Exception:  # noqa: BLE001
                cihaz = "cpu"
        hesap = hesap or ("float16" if cihaz == "cuda" else "int8")
        self.model = WhisperModel(model, device=cihaz, compute_type=hesap)
        self.cihaz = cihaz

    def coz(self, ses: np.ndarray, hz: int) -> Cozum:
        x = yeniden_ornekle(ses, hz, STT_HZ)
        # Telefon sesi kısık gelebilir: tepe değeri ~0.9'a çek
        tepe = float(np.abs(x).max() or 1.0)
        x = (x * min(0.9 / tepe, 20.0)).astype(np.float32)
        t0 = time.time()
        bolutler, _ = self.model.transcribe(
            x, language="tr", task="transcribe", beam_size=1, best_of=1, temperature=0.0,
            initial_prompt=ALAN_ISTEMI, condition_on_previous_text=False, vad_filter=False,
            without_timestamps=True, word_timestamps=False,
        )
        bolutler = list(bolutler)
        metin = " ".join(b.text.strip() for b in bolutler).strip()
        if bolutler:
            guven = float(np.mean([np.exp(b.avg_logprob) * (1 - b.no_speech_prob) for b in bolutler]))
        else:
            guven = 0.0
        return Cozum(metin, round(guven, 3), time.time() - t0, len(x) / STT_HZ)
