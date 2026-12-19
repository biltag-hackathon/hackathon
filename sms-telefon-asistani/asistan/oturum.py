"""SMS oturumları. Telefon numarası saklanmaz; yalnızca anahtarlı özeti (HMAC) tutulur.

Şimdilik bellek içi. Sunucu yeniden başlayınca oturumlar sıfırlanır; kalıcı depo (Supabase) TK'nin
ortak bağlam paketiyle bağlanacak. Arayüz küçük tutuldu: al(), kaydet().
"""
import hashlib
import hmac
import os
import threading
import time
from collections import OrderedDict
from dataclasses import dataclass, field

TUZ = os.environ.get("ESITAI_NUMARA_TUZU", "gelistirme-tuzu-degistir").encode()


def numara_ozeti(numara):
    rakam = "".join(ch for ch in str(numara) if ch.isdigit())[-10:]  # +90 / 0 farkını yok say
    return hmac.new(TUZ, rakam.encode(), hashlib.sha256).hexdigest()[:24]


@dataclass
class Oturum:
    anahtar: str
    soru_id: str | None = None
    deneme: int = 0
    cozulen: list = field(default_factory=list)
    gecmis: list = field(default_factory=list)          # [{"rol": "asistan"|"ogrenci", "metin": ...}]
    islenen: "OrderedDict[str, list]" = field(default_factory=OrderedDict)  # mesaj_id -> gönderilen yanıt
    aktif: bool = True
    plan: list = field(default_factory=list)            # oturum başında bir kez hazırlanan soru planı
    ogrenci: dict | None = None                         # {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (TK'den)
    yanilgilar: list = field(default_factory=list)      # öğrenme kaydı: [{"soru_id", "yanilgi": "Y03"}]
    son: float = field(default_factory=time.time)

    def ekle(self, rol, metin, en_fazla=8):
        self.gecmis.append({"rol": rol, "metin": metin})
        del self.gecmis[:-en_fazla]

    def islendi(self, mesaj_id, yanit, en_fazla=50):
        if mesaj_id:
            self.islenen[mesaj_id] = yanit
            while len(self.islenen) > en_fazla:
                self.islenen.popitem(last=False)


class BellekDeposu:
    def __init__(self, omur_sn=7 * 24 * 3600):
        self._d, self._kilit, self.omur = {}, threading.RLock(), omur_sn

    def kilit(self):
        return self._kilit

    def al(self, anahtar):
        with self._kilit:
            o = self._d.get(anahtar)
            if o is None or time.time() - o.son > self.omur:
                o = self._d[anahtar] = Oturum(anahtar)
            return o

    def kaydet(self, oturum):
        with self._kilit:
            oturum.son = time.time()
            self._d[oturum.anahtar] = oturum
