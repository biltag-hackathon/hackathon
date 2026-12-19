"""RAG servisi: ödev ekleme, arama ve kanala göre cevap üretme.

Genel asistan (uygulama, Temel) ile erişim asistanı (SMS ve telefon, İzzet)
aynı servisi kullanır. Böylece öğretmenin yüklediği ödev üç kanalda da
aynı anda görünür.
"""

from __future__ import annotations

import logging
from dataclasses import dataclass, field
from datetime import date
from enum import Enum

from .arama import Sonuc, ara, en_iyi_odevler
from .depo import Depo, Odev
from .embedding import Embedder
from .llm import LLM
from .metin import ascii_yap, kisalt, parcala, sade_metin

log = logging.getLogger(__name__)

SMS_SINIRI = 160  # GSM-7 tek SMS
SMS_CEVAP_SINIRI = 300  # en fazla 2 SMS
SESLI_SINIRI = 400


class Kanal(str, Enum):
    UYGULAMA = "uygulama"
    SMS = "sms"
    SESLI = "sesli"


SISTEM = (
    "Sen EşitAI'nin eğitim asistanısın. Öğrenciyle Türkçe konuşursun. "
    "Yalnızca aşağıda verilen ödev ve ders kaynaklarına dayanarak cevap ver. "
    "Kaynaklarda cevap yoksa bunu açıkça söyle ve öğretmenine sormasını öner. "
    "Bilgi uydurma."
)

KANAL_KURALI = {
    Kanal.UYGULAMA: "Öğrencinin seviyesine uygun, adım adım ve kısa örneklerle anlat.",
    Kanal.SMS: (
        f"Cevap SMS ile gidecek: en fazla 2 kısa cümle, toplam {SMS_CEVAP_SINIRI} karakteri geçme. "
        "Liste, tablo, emoji ve biçimlendirme kullanma."
    ),
    Kanal.SESLI: (
        "Cevap telefonda sesli okunacak: en fazla 3 kısa cümle. "
        "Liste, tablo, formül, parantez ve kısaltma kullanma."
    ),
}

IPUCU_KURALI = (
    "Bu ödev ipucu modunda: soruların cevabını doğrudan verme. "
    "Öğrencinin düşünmesini sağlayacak bir ipucu veya benzer bir örnek ver."
)

OZET_ISTEMI = (
    "Aşağıdaki ödevin iki kısa sürümünü yaz. Cevapları verme.\n"
    "SMS: tek satır, en fazla {sms} karakter, ders, konu, soru sayısı ve son gün.\n"
    "SESLI: telefonda okunacak en fazla 2 kısa cümle.\n"
    "Biçim tam olarak şöyle olsun:\nSMS: ...\nSESLI: ...\n\n"
    "Ders: {ders}\nBaşlık: {baslik}\nSon gün: {son}\n\n{metin}"
)


@dataclass
class Cevap:
    metin: str
    kanal: Kanal
    kaynaklar: list[Sonuc] = field(default_factory=list)
    llm_kullanildi: bool = False


def _tarih_yazisi(gun: date | None) -> str:
    return gun.strftime("%d.%m") if gun else "belirtilmedi"


class RagServisi:
    def __init__(self, depo: Depo, embedder: Embedder, llm: LLM | None = None) -> None:
        self.depo = depo
        self.embedder = embedder
        self.llm = llm

    # --- Öğretmen tarafı -------------------------------------------------

    def odev_ekle(
        self,
        *,
        sinif_id: str,
        ders: str,
        baslik: str,
        metin: str,
        son_tarih: date | None = None,
        ipucu_modu: bool = True,
    ) -> Odev:
        parcalar = parcala(metin)
        if not parcalar:
            raise ValueError("Ödev metni boş")
        # Başlık ve ders her parçanın başına eklenir, böylece "matematik ödevim" gibi
        # sorular ödev içinde bu kelimeler geçmese de doğru parçayı bulur.
        etiketli = [f"{ders} - {baslik}\n{p}" for p in parcalar]
        vektorler = self.embedder.kodla(etiketli)
        sms_ozet, sesli_ozet = self._ozetler(ders, baslik, son_tarih, metin)
        return self.depo.odev_ekle(
            sinif_id=sinif_id,
            ders=ders,
            baslik=baslik,
            son_tarih=son_tarih,
            ipucu_modu=ipucu_modu,
            sms_ozet=sms_ozet,
            sesli_ozet=sesli_ozet,
            parcalar=parcalar,
            vektorler=vektorler,
        )

    def _ozetler(self, ders: str, baslik: str, son: date | None, metin: str) -> tuple[str, str]:
        """SMS ve sesli özetler ödev yüklenirken bir kez hazırlanır; telefonda bekleme olmaz."""
        sablon_sms = f"{ders} odevi: {baslik}. Son gun {_tarih_yazisi(son)}."
        sablon_sesli = f"{ders} dersinden yeni bir ödevin var: {baslik}. Son gün {_tarih_yazisi(son)}."
        sms, sesli = sablon_sms, sablon_sesli
        if self.llm is not None:
            try:
                yanit = self.llm.sohbet(
                    [{"role": "user", "content": OZET_ISTEMI.format(
                        sms=SMS_SINIRI, ders=ders, baslik=baslik, son=_tarih_yazisi(son), metin=metin[:3000]
                    )}],
                    azami_token=200,
                )
                for satir in yanit.splitlines():
                    satir = sade_metin(satir)  # "**SMS:** ..." gibi biçimlendirmeleri temizle
                    if satir.upper().startswith("SMS:"):
                        sms = satir[4:].strip() or sms
                    elif satir.upper().startswith("SESLI:") or satir.upper().startswith("SESLİ:"):
                        sesli = satir.split(":", 1)[1].strip() or sesli
            except Exception:  # LLM yoksa ya da hata verirse şablon özet kullanılır
                log.exception("Özet üretilemedi, şablon kullanılıyor")
        return kisalt(ascii_yap(sms), SMS_SINIRI), kisalt(sesli, SESLI_SINIRI)

    # --- Öğrenci tarafı --------------------------------------------------

    def ara(self, sinif_id: str, soru: str, k: int = 4, sadece_aktif: bool = True) -> list[Sonuc]:
        return ara(self.depo, self.embedder, sinif_id, soru, k=k, sadece_aktif=sadece_aktif)

    def cevapla(self, sinif_id: str, soru: str, kanal: Kanal = Kanal.UYGULAMA, k: int = 4) -> Cevap:
        sonuclar = self.ara(sinif_id, soru, k=k)
        if not sonuclar:
            return self._sinirla(Cevap("Sınıfın için kayıtlı aktif bir ödev bulamadım. Öğretmenine sorabilirsin.", kanal))

        if self.llm is None:
            return self._sinirla(self._llmsiz_cevap(sonuclar, kanal))

        ipucu = any(s.parca.odev.ipucu_modu for s in sonuclar)
        kaynak_metni = "\n\n".join(
            f"[Ödev {s.parca.odev.odev_id} | {s.parca.odev.ders} | {s.parca.odev.baslik} | "
            f"son gün {_tarih_yazisi(s.parca.odev.son_tarih)}]\n{s.parca.metin}"
            for s in sonuclar
        )
        sistem = f"{SISTEM}\n{KANAL_KURALI[kanal]}" + (f"\n{IPUCU_KURALI}" if ipucu else "")
        try:
            metin = self.llm.sohbet(
                [
                    {"role": "system", "content": sistem},
                    {"role": "user", "content": f"Kaynaklar:\n{kaynak_metni}\n\nÖğrencinin sorusu: {soru}"},
                ],
                azami_token=150 if kanal != Kanal.UYGULAMA else 600,
            )
        except Exception:
            log.exception("LLM cevap veremedi, hazır özete dönülüyor")
            return self._sinirla(self._llmsiz_cevap(sonuclar, kanal))
        return self._sinirla(Cevap(metin, kanal, sonuclar, llm_kullanildi=True))

    def _llmsiz_cevap(self, sonuclar: list[Sonuc], kanal: Kanal) -> Cevap:
        """Model yokken veya kopunca: en ilgili ödevin hazır özetini döndürür."""
        odevler = {s.parca.odev.odev_id: s.parca.odev for s in sonuclar}
        odev = odevler[en_iyi_odevler(sonuclar)[0]]
        if kanal == Kanal.SMS:
            metin = odev.sms_ozet
        elif kanal == Kanal.SESLI:
            metin = odev.sesli_ozet
        else:
            metin = f"{odev.sesli_ozet}\n\n{sonuclar[0].parca.metin}"
        return Cevap(metin, kanal, sonuclar)

    @staticmethod
    def _sinirla(cevap: Cevap) -> Cevap:
        if cevap.kanal == Kanal.SMS:
            # Türkçe harfler SMS'i 70 karakterlik parçalara düşürür; sadeleştirip kısaltıyoruz.
            cevap.metin = kisalt(ascii_yap(sade_metin(cevap.metin)), SMS_CEVAP_SINIRI)
        elif cevap.kanal == Kanal.SESLI:
            cevap.metin = kisalt(sade_metin(cevap.metin), SESLI_SINIRI)
        return cevap
