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


def _alcak_geciren(kesim, taps_yari=48, beta=8.0):
    """Kaiser pencereli sinc alçak geçiren FIR. kesim: Nyquist'e oranla (0-1)."""
    n = np.arange(-taps_yari, taps_yari + 1)
    h = kesim * np.sinc(kesim * n) * np.kaiser(len(n), beta)
    return (h / h.sum()).astype(np.float32)


def yeniden_ornekle(ses: np.ndarray, kaynak: int, hedef: int) -> np.ndarray:
    """Örtüşmesiz (anti-aliasing) yeniden örnekleme: L katı ara örnek, FIR süzgeç, M katı seyreltme.

    Önceki basit doğrusal yöntem 48→8 kHz'de 4-24 kHz'i ses bandına katlıyordu (SNR ~10 dB, hışırtı).
    Bu yöntemle aynı ölçüm ~40 dB'in üstündedir.
    """
    ses = np.asarray(ses, dtype=np.float32)
    if kaynak == hedef or len(ses) == 0:
        return ses
    g = np.gcd(kaynak, hedef)
    L, M = hedef // g, kaynak // g
    if L > 12 or M > 12:  # beklenmeyen oranlar: önce süz, sonra doğrusal ara değer
        k = _alcak_geciren(min(1.0, hedef / kaynak) * 0.9)
        x = np.convolve(ses, k, mode="same")
        n = int(round(len(x) * hedef / kaynak))
        return np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x).astype(np.float32)
    h = _alcak_geciren(0.92 / max(L, M), taps_yari=24 * max(L, M)) * L
    if L > 1:
        u = np.zeros(len(ses) * L, dtype=np.float32)
        u[::L] = ses
    else:
        u = ses
    y = np.convolve(u, h, mode="same")[::M]
    return y.astype(np.float32)


class AkisSeyreltici:
    """Akış hâlinde gelen parçalar için durumlu tam sayı oranlı aşağı örnekleme (ör. 48→8 kHz, M=6).

    Her parçayı ayrı ayrı süzmek parça sınırlarında tık sesi yapar; bu sınıf süzgeç geçmişini taşır.
    """

    def __init__(self, kaynak, hedef):
        assert kaynak % hedef == 0, "yalnızca tam sayı oranlı aşağı örnekleme"
        self.M = kaynak // hedef
        self.h = _alcak_geciren(0.92 / self.M, taps_yari=24 * self.M)
        self.tampon = np.zeros(len(self.h) // 2, dtype=np.float32)  # gecikmeyi dengelemek için baş dolgu

    def besle(self, x, son=False):
        b = np.concatenate([self.tampon, np.asarray(x, dtype=np.float32)])
        if son:
            b = np.concatenate([b, np.zeros(len(self.h) // 2, dtype=np.float32)])
        if len(b) < len(self.h):
            self.tampon = b
            return np.zeros(0, dtype=np.float32)
        y = np.convolve(b, self.h, mode="valid")[:: self.M]
        tuketilen = len(y) * self.M
        self.tampon = b[tuketilen:]
        return y.astype(np.float32)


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
