"""Telefon sesi yardımcıları (yalnızca numpy): G.711 μ-law, yeniden örnekleme, WAV, konuşma bölütleme.

Twilio Media Streams sesi 8 kHz, mono, μ-law ve 20 ms'lik (160 bayt) parçalar hâlinde taşır.
Whisper 16 kHz float32 ister; TTS 48 kHz üretir.
"""
import io
import wave

import numpy as np

TEL_HZ = 8000
STT_HZ = 16000
CERCEVE = 160  # 20 ms @ 8 kHz

_MU = 255.0


def mulaw_coz(veri: bytes) -> np.ndarray:
    """μ-law baytları -> float32 [-1, 1]."""
    u = ~np.frombuffer(veri, dtype=np.uint8)
    isaret = (u & 0x80) != 0
    us = (u & 0x70) >> 4
    ma = u & 0x0F
    ornek = ((ma.astype(np.int32) << 3) + 0x84) << us
    ornek = ornek - 0x84
    ornek = np.where(isaret, -ornek, ornek)
    return (ornek / 32768.0).astype(np.float32)


def mulaw_kodla(ses: np.ndarray) -> bytes:
    """float32 [-1, 1] -> μ-law baytları (G.711)."""
    x = np.clip(ses, -1, 1) * 32767
    isaret = np.where(x < 0, 0x80, 0).astype(np.uint8)
    x = np.minimum(np.abs(x).astype(np.int32) + 0x84, 32635)
    us = np.floor(np.log2(np.maximum(x, 1))).astype(np.int32) - 7
    us = np.clip(us, 0, 7)
    ma = (x >> (us + 3)) & 0x0F
    return (~(isaret | (us << 4).astype(np.uint8) | ma.astype(np.uint8))).astype(np.uint8).tobytes()


def yeniden_ornekle(ses: np.ndarray, kaynak: int, hedef: int) -> np.ndarray:
    """Konuşma için yeterli basit yeniden örnekleme (aşağı örneklemede kutu süzgeç ile örtüşme azaltılır)."""
    if kaynak == hedef or len(ses) == 0:
        return ses.astype(np.float32)
    if hedef < kaynak:
        k = int(round(kaynak / hedef))
        if k > 1:
            ses = np.convolve(ses, np.ones(k) / k, mode="same")
    n = int(round(len(ses) * hedef / kaynak))
    x = np.linspace(0, len(ses) - 1, n)
    return np.interp(x, np.arange(len(ses)), ses).astype(np.float32)


def wav_oku(yol_ya_da_bayt) -> tuple[np.ndarray, int]:
    kaynak = io.BytesIO(yol_ya_da_bayt) if isinstance(yol_ya_da_bayt, (bytes, bytearray)) else yol_ya_da_bayt
    with wave.open(kaynak) as w:
        hz, kanal, gen = w.getframerate(), w.getnchannels(), w.getsampwidth()
        ham = w.readframes(w.getnframes())
    tip = {1: np.int8, 2: np.int16, 4: np.int32}[gen]
    x = np.frombuffer(ham, dtype=tip).astype(np.float32) / float(np.iinfo(tip).max)
    if kanal > 1:
        x = x.reshape(-1, kanal).mean(axis=1)
    return x, hz


def wav_yaz(ses: np.ndarray, hz: int) -> bytes:
    b = io.BytesIO()
    with wave.open(b, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(hz)
        w.writeframes((np.clip(ses, -1, 1) * 32767).astype(np.int16).tobytes())
    return b.getvalue()


class Bolutleyici:
    """Enerji tabanlı konuşma bölütleme (VAD). 20 ms'lik çerçevelerle beslenir, bitmiş konuşmayı döndürür.

    Konuşma: eşik üstünde art arda `baslangic` çerçeve. Bitiş: `sessizlik_ms` sessizlik ya da `en_uzun_sn`.
    Gürültü tabanı ilk çerçevelerden ve sessiz anlardan uyarlanır. Silero VAD sonradan bu arayüzle takılabilir.
    """

    def __init__(self, hz=TEL_HZ, sessizlik_ms=700, en_uzun_sn=20.0, baslangic=3, en_kisa_ms=250):
        self.hz, self.cer_ms = hz, 20
        self.sessiz_cer = sessizlik_ms // self.cer_ms
        self.en_uzun = int(en_uzun_sn * 1000 / self.cer_ms)
        self.en_kisa = en_kisa_ms // self.cer_ms
        self.baslangic = baslangic
        self.taban = 0.003
        self.sifirla()

    def sifirla(self):
        self.tampon, self.onceki, self.konusuyor = [], [], False
        self.sessiz, self.ust = 0, 0

    def besle(self, cerceve: np.ndarray):
        """Konuşma bittiyse tüm konuşmayı (float32) döndürür, yoksa None."""
        enerji = float(np.sqrt(np.mean(cerceve ** 2) + 1e-12))
        esik = max(0.01, self.taban * 3.0)
        ses_var = enerji > esik
        if not self.konusuyor:
            self.onceki.append(cerceve)
            del self.onceki[:-10]  # baştaki 200 ms'yi kaçırma
            self.ust = self.ust + 1 if ses_var else 0
            if not ses_var:
                self.taban = 0.95 * self.taban + 0.05 * enerji
            if self.ust >= self.baslangic:
                self.konusuyor, self.tampon, self.sessiz = True, list(self.onceki), 0
            return None
        self.tampon.append(cerceve)
        self.sessiz = 0 if ses_var else self.sessiz + 1
        if self.sessiz >= self.sessiz_cer or len(self.tampon) >= self.en_uzun:
            konusma = np.concatenate(self.tampon)
            yeterli = len(self.tampon) - self.sessiz >= self.en_kisa
            self.sifirla()
            return konusma if yeterli else None
        return None
