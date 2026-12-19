"""RAG servisi: büyük modelin (uygulama ve web asistanı) bağlamını hazırlar ve cevap üretir.

Kanal ayrımı (İzzet ile anlaşma): SMS ve telefondaki bütün cevapları İzzet'in
E4B modeli yazar. Bu servis SMS ve ses için cevap üretmez; yalnızca öğretmen
ödev yüklediğinde `sms_ozet` ve `sesli_ozet` özetlerini bir kez hazırlar.
Bağlam paketi (`baglam`) iki asistan için de kullanılabilir.
"""

from __future__ import annotations

import logging
import re
from collections import defaultdict
from dataclasses import dataclass, field
from datetime import date

from .arama import Sonuc, ara, belge_ara, en_iyi_odevler, soru_ara
from .depo import YARDIM_DUZEYLERI, Belge, Depo, Odev, OgretmenSorusu
from .embedding import Embedder
from .llm import LLM
from .metin import kisalt, kucult, parcala, sade_metin
from .veri import BilgiHaritasi

log = logging.getLogger(__name__)

# bge-m3 ile ölçüldü: yanılgıyı doğrudan dile getiren sorular 0,85-0,88, diğerleri en fazla 0,57 aldı.
DOGRUDAN_YANILGI_ESIGI = 0.7
# Öğretmen sorusu eşleştirme eşikleri (bge-m3 ile ölçüldü). Öğrenci "soru" ya da "ödev" demeden
# genel bir şey sorarsa ("kesir nedir", 0,68) ödev sorusuna bağlanmasın diye eşik yüksek tutulur;
# "pizza sorusu", "ana fikir sorusunda takıldım" gibi açık başvurular 0,49-0,72 aldı.
SORU_ESLESME_ESIGI = 0.8
SORU_ANILINCA_ESIK = 0.45
_SORU_ANILDI = re.compile(r"\b(soru|ödev|odev)")

SMS_OZET_SINIRI = 160
SESLI_OZET_SINIRI = 400

SISTEM = (
    "Sen EşitAI'nin kişiselleştirilmiş eğitim asistanısın. Öğrenciyle Türkçe konuşursun. "
    "Bilgiyi yalnızca aşağıdaki kaynaklardan al: öğretmenin konu anlatımı ve soruları, kazanım, "
    "konu anlatımı, çözümlü örnekler, yaygın hatalar ve öğretmenin ödevleri. "
    "Öğretmenin konu anlatımı varsa önce onu izle; diğer kaynaklarla çelişirse öğretmenin yöntemini kullan. "
    "Kaynaklarda olmayan bir şeyi uydurma; "
    "emin değilsen bunu söyle ve öğretmenine sormasını öner.\n"
    "Selamlaşma ve kendini tanıtma yapma, doğrudan konuya gir. "
    "Öğrencinin seviyesine uygun, kısa paragraflarla ve adım adım anlat. "
    "Öğrencinin ilgi alanı verildiyse örneklerini o alandan seç. "
    "Yaygın hatalar listesindeki yanılgılara düşmemesi için onu nazikçe uyar."
)

ODEV_KURALI = (
    "Öğretmenin sorularında her sorunun yanında yazan yardım kuralına kesinlikle uy. "
    "Kural yazmayan ödev sorularının cevabını doğrudan verme; ipucu ver ya da "
    "çözümlü örneklerdekine benzer bir örnek üzerinden anlat."
)

# Öğretmenin seçtiği yardım düzeyine göre modele verilen talimat.
YARDIM_KURALLARI = {
    "cevap": "Öğretmen bu sorunun cevabını ve çözümünü anlatmana izin verdi. Çözüm yöntemini adım adım anlat.",
    "ipucu": (
        "Öğretmen bu soru için yalnızca ipucu verilmesini istiyor. Cevabı ve son sonucu ASLA söyleme. "
        "Çözüm yöntemindeki adımları öğrenciye kendisi yapsın diye sorularla yönlendir. "
        "Kontrol cevabı yalnızca öğrencinin cevabını denetlemen içindir; öğrenci doğru cevabı kendisi "
        "yazarsa doğru olduğunu söyleyebilirsin."
    ),
    "yok": (
        "Öğretmen bu soruyu öğrencinin kendi başına çözmesini istiyor. Bu soruyla ilgili ipucu, çözüm "
        "ya da cevap verme. Öğrenciyi kendi denemeye teşvik et; isterse öğretmenin konu anlatımına bakabilir."
    ),
}

OZET_ISTEMI = (
    "Aşağıdaki ödevin iki kısa sürümünü yaz. Cevapları verme.\n"
    "SMS: tek satır, en fazla {sms} karakter, ders, konu, soru sayısı ve son gün.\n"
    "SESLI: telefonda okunacak en fazla 2 kısa cümle.\n"
    "Biçim tam olarak şöyle olsun:\nSMS: ...\nSESLI: ...\n\n"
    "Ders: {ders}\nBaşlık: {baslik}\nSon gün: {son}\n\n{metin}"
)


def _tarih_yazisi(gun: date | None) -> str:
    return gun.strftime("%d.%m") if gun else "belirtilmedi"


def _normal(metin: str) -> str:
    """Cevap sızıntısı karşılaştırması için: küçük harf, işaret çevresindeki boşluklar silinir ("1 / 4" -> "1/4")."""
    metin = re.sub(r"\s*([/,.:=+*-])\s*", r"\1", kucult(sade_metin(metin)))
    return re.sub(r"\s+", " ", metin).strip()


def cevap_sizdi_mi(cevap: str, gizli: str, ogrenci_sorusu: str = "") -> bool:
    """Gizli cevap modelin cevabında geçiyor mu? Öğrenci aynı cevabı kendisi yazdıysa sızıntı sayılmaz
    ("cevap 1/4 mü?" sorusuna "evet, 1/4" demek serbesttir)."""
    g = _normal(gizli)
    if not g:
        return False
    sinir = r"(?<![0-9a-zçğıöşü])" + re.escape(g) + r"(?![0-9a-zçğıöşü])"
    if re.search(sinir, _normal(ogrenci_sorusu)):
        return False
    return re.search(sinir, _normal(cevap)) is not None


@dataclass
class KazanimBilgisi:
    kod: str
    baslik: str
    sinif: int | None
    on_kosullar: list[tuple[str, str]]  # (kod, başlık)


@dataclass
class Baglam:
    """Bir öğrenci sorusu için modele verilecek bilgi paketi."""

    kazanimlar: list[KazanimBilgisi] = field(default_factory=list)
    anlatimlar: list[Belge] = field(default_factory=list)
    ornek_sorular: list[Belge] = field(default_factory=list)
    yanilgilar: list[Belge] = field(default_factory=list)
    odevler: list[Sonuc] = field(default_factory=list)
    ogretmen_konulari: list[Sonuc] = field(default_factory=list)
    ogretmen_sorulari: list[OgretmenSorusu] = field(default_factory=list)
    # Bağlamdaki ödevlerin eşleşmemiş sorularının gizli cevapları: öğrenci "soru" demeden soruyu
    # aynen yazarsa da cevap sızmasın. Kısa cevaplar ("1") yanlış alarm vereceği için alınmaz.
    odev_gizli_cevaplari: list[str] = field(default_factory=list)

    @property
    def bos(self) -> bool:
        return not (self.kazanimlar or self.anlatimlar or self.ornek_sorular or self.odevler
                    or self.ogretmen_konulari or self.ogretmen_sorulari)

    @property
    def gizli_cevaplar(self) -> list[str]:
        """Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan sorular).
        SMS ve telefon tarafındaki güvenlik süzgeci de bunları kullanabilir."""
        eslesen = [s.cevap for s in self.ogretmen_sorulari if s.cevap and s.yardim != "cevap"]
        return eslesen + [c for c in self.odev_gizli_cevaplari if c not in eslesen]

    def metin(self) -> str:
        bolumler = []
        if self.ogretmen_konulari:
            bolumler.append("## Öğretmenin konu anlatımı\n" + "\n\n".join(
                f"[{s.parca.odev.ders} | {s.parca.odev.baslik}]\n{s.parca.metin}" for s in self.ogretmen_konulari
            ))
        if self.ogretmen_sorulari:
            bolumler.append("## Öğretmenin sorusu\n" + "\n\n".join(_soru_metni(s) for s in self.ogretmen_sorulari))
        if self.kazanimlar:
            satirlar = []
            for k in self.kazanimlar:
                satir = f"- {k.kod} ({k.sinif}. sınıf): {k.baslik}"
                if k.on_kosullar:
                    satir += "\n  Ön koşullar: " + "; ".join(f"{kod} {b}" for kod, b in k.on_kosullar)
                satirlar.append(satir)
            bolumler.append("## Kazanımlar\n" + "\n".join(satirlar))
        if self.anlatimlar:
            bolumler.append("## Konu anlatımı\n" + "\n\n".join(a.metin for a in self.anlatimlar))
        if self.ornek_sorular:
            ornekler = []
            for s in self.ornek_sorular:
                m = s.meta
                secenekler = " ".join(f"{h}) {v}" for h, v in m.get("secenekler", {}).items())
                ornek = f"Soru: {m.get('soru')} {secenekler}\nDoğru: {m.get('dogru')}\nÇözüm: {m.get('cozum')}"
                hatalar = [f"{y['secenek']}: {y['aciklama']}" for y in m.get("yanlislar", []) if y.get("aciklama")]
                if hatalar:
                    ornek += "\nYanlış seçeneklerin nedeni: " + "; ".join(hatalar)
                ornekler.append(ornek)
            bolumler.append("## Çözümlü örnekler\n" + "\n\n".join(ornekler))
        if self.yanilgilar:
            bolumler.append("## Yaygın hatalar\n" + "\n".join(f"- {y.metin}" for y in self.yanilgilar))
        if self.odevler:
            odevler = "\n\n".join(
                f"[Ödev {s.parca.odev.odev_id} | {s.parca.odev.ders} | {s.parca.odev.baslik} | "
                f"son gün {_tarih_yazisi(s.parca.odev.son_tarih)}]\n"
                f"Yardım kuralı: {YARDIM_KURALLARI[s.parca.odev.yardim]}\n{s.parca.metin}"
                for s in self.odevler
            )
            bolumler.append("## Öğretmenin ödevleri\n" + odevler)
        return "\n\n".join(bolumler)


def _soru_metni(s: OgretmenSorusu) -> str:
    """Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve çözüm hiç girmez."""
    satirlar = [f"[{s.odev.odev_id} | {s.odev.ders} | {s.odev.baslik} | {s.sira}. soru]", f"Soru: {s.soru}",
                f"Yardım kuralı: {YARDIM_KURALLARI[s.yardim]}"]
    if s.yardim == "cevap":
        satirlar += [f"Cevap: {s.cevap}" if s.cevap else "", f"Çözüm yöntemi: {s.cozum}" if s.cozum else ""]
    elif s.yardim == "ipucu":
        satirlar += [f"Öğretmenin ipucu: {s.ipucu}" if s.ipucu else "",
                     f"Çözüm yöntemi (son sonucu söylemeden yönlendir): {s.cozum}" if s.cozum else "",
                     f"Kontrol cevabı (ASLA söyleme): {s.cevap}" if s.cevap else ""]
    return "\n".join(x for x in satirlar if x)


@dataclass
class Cevap:
    metin: str
    baglam: Baglam
    llm_kullanildi: bool = False


class RagServisi:
    def __init__(
        self,
        depo: Depo,
        embedder: Embedder,
        llm: LLM | None = None,
        harita: BilgiHaritasi | None = None,
    ) -> None:
        self.depo = depo
        self.embedder = embedder
        self.llm = llm
        self.harita = harita or BilgiHaritasi()

    # --- Öğretmen tarafı -------------------------------------------------

    def kaynak_ekle(
        self,
        *,
        sinif_id: str,
        ders: str,
        baslik: str,
        metin: str = "",
        tur: str = "odev",
        sorular: list[dict] | None = None,
        yardim: str = "ipucu",
        son_tarih: date | None = None,
    ) -> Odev:
        """Öğretmenin kaynağı: ödev ya da özel konu anlatımı (başlık + metin) ve isteğe bağlı sorular.

        Her soru: {"soru": ..., "cevap": ..., "cozum": ..., "ipucu": ..., "yardim": "cevap|ipucu|yok"}.
        Sorunun `yardim` alanı boşsa kaynağın `yardim` değeri kullanılır.
        """
        sorular = [dict(s) for s in (sorular or [])]
        for i, s in enumerate(sorular, start=1):
            s["soru"] = (s.get("soru") or "").strip()
            if not s["soru"]:
                raise ValueError(f"{i}. sorunun metni boş")
            for alan in ("cevap", "cozum", "ipucu", "yardim"):
                s[alan] = (s.get(alan) or "").strip() or None
            if (s["yardim"] or yardim) not in YARDIM_DUZEYLERI:
                raise ValueError(f"{i}. sorunun yardım düzeyi {YARDIM_DUZEYLERI} olmalı")
        # Cevaplar metne girmez: arama parçalarında yalnızca soru metinleri bulunur.
        metin = (metin or "").strip()
        soru_listesi = "\n".join(f"{i}. {s['soru']}" for i, s in enumerate(sorular, start=1))
        tam_metin = "\n\n".join(x for x in (metin, soru_listesi) if x)
        parcalar = parcala(tam_metin)
        if not parcalar:
            raise ValueError("Kaynak metni ve sorular boş")
        # Başlık ve ders her parçanın başına eklenir, böylece "matematik ödevim" gibi
        # sorular ödev içinde bu kelimeler geçmese de doğru parçayı bulur.
        vektorler = self.embedder.kodla([f"{ders} - {baslik}\n{p}" for p in parcalar])
        soru_vektorleri = (
            self.embedder.kodla([f"{ders} - {baslik}\n{i}. soru: {s['soru']}" for i, s in enumerate(sorular, start=1)])
            if sorular else None
        )
        sms_ozet, sesli_ozet = self._ozetler(ders, baslik, son_tarih, tam_metin, tur=tur, soru_sayisi=len(sorular))
        return self.depo.odev_ekle(
            sinif_id=sinif_id,
            ders=ders,
            baslik=baslik,
            son_tarih=son_tarih,
            sms_ozet=sms_ozet,
            sesli_ozet=sesli_ozet,
            parcalar=parcalar,
            vektorler=vektorler,
            tur=tur,
            yardim=yardim,
            sorular=sorular,
            soru_vektorleri=soru_vektorleri,
        )

    def odev_ekle(self, *, sinif_id: str, ders: str, baslik: str, metin: str,
                  son_tarih: date | None = None, yardim: str = "ipucu", sorular: list[dict] | None = None) -> Odev:
        return self.kaynak_ekle(sinif_id=sinif_id, ders=ders, baslik=baslik, metin=metin, tur="odev",
                                sorular=sorular, yardim=yardim, son_tarih=son_tarih)

    def _ozetler(self, ders: str, baslik: str, son: date | None, metin: str,
                 tur: str = "odev", soru_sayisi: int = 0) -> tuple[str, str]:
        """SMS ve sesli özetler ödev yüklenirken bir kez hazırlanır. GSM-7 çevirisi ve
        son karakter sınırı İzzet'in gönderim katmanında uygulanır."""
        if tur == "konu":
            sms = f"{ders}: öğretmenin yeni konu anlattı: {baslik}."
            sesli = f"{ders} dersinde öğretmenin yeni bir konu anlatımı paylaştı: {baslik}."
        else:
            adet = f" {soru_sayisi} soru." if soru_sayisi else ""
            sms = f"{ders} ödevi: {baslik}.{adet} Son gün {_tarih_yazisi(son)}."
            sesli = f"{ders} dersinden yeni bir ödevin var: {baslik}.{adet} Son gün {_tarih_yazisi(son)}."
        if self.llm is not None and tur == "odev":
            try:
                yanit = self.llm.sohbet(
                    [{"role": "user", "content": OZET_ISTEMI.format(
                        sms=SMS_OZET_SINIRI, ders=ders, baslik=baslik, son=_tarih_yazisi(son), metin=metin[:3000]
                    )}],
                    azami_token=200,
                )
                for satir in yanit.splitlines():
                    satir = sade_metin(satir)  # "**SMS:** ..." gibi biçimlendirmeleri temizle
                    if satir.upper().startswith("SMS:"):
                        sms = satir[4:].strip() or sms
                    elif satir.upper().startswith(("SESLI:", "SESLİ:")):
                        sesli = satir.split(":", 1)[1].strip() or sesli
            except Exception:  # LLM yoksa ya da hata verirse şablon özet kullanılır
                log.exception("Özet üretilemedi, şablon kullanılıyor")
        return kisalt(sms, SMS_OZET_SINIRI), kisalt(sesli, SESLI_OZET_SINIRI)

    # --- Öğrenci tarafı --------------------------------------------------

    def ara(self, sinif_id: str, soru: str, k: int = 4, sadece_aktif: bool = True) -> list[Sonuc]:
        return ara(self.depo, self.embedder, sinif_id, soru, k=k, sadece_aktif=sadece_aktif)

    def baglam(
        self,
        soru: str,
        *,
        ogrenci_sinifi: int | None = None,
        ilgi_alani: str | None = None,
        sinif_id: str | None = None,
        ornek_sayisi: int = 2,
    ) -> Baglam:
        """Öğrencinin sorusu için kazanım, ön koşul, anlatım, çözümlü örnek, yanılgı ve ödevleri toplar.

        `ogrenci_sinifi` (örn. 5) verilirse üst sınıfların içeriği gelmez.
        `sinif_id` (örn. "5A") verilirse yalnızca o sınıfın ödevleri eklenir.
        """
        sonuc = Baglam()
        soru_vektoru = self.embedder.kodla([soru])[0]
        adaylar = belge_ara(
            self.depo, self.embedder, soru, azami_sinif=ogrenci_sinifi,
            turler=("kazanim", "anlatim", "soru"), k=15, soru_vektoru=soru_vektoru,
        )

        # En ilgili 1-2 kazanımı, en iyi sonuçların puanlarını kazanım başına toplayarak seç.
        kazanim_puani: dict[str, float] = defaultdict(float)
        for s in adaylar[:8]:
            if s.belge.kazanim:
                kazanim_puani[s.belge.kazanim] += s.puan
        sirali = sorted(kazanim_puani, key=kazanim_puani.get, reverse=True)
        ana = sirali[:1] + [k for k in sirali[1:2] if kazanim_puani[k] >= 0.6 * kazanim_puani[sirali[0]]]

        for kod in ana:
            dugum = self.harita.dugumler.get(kod, {})
            sonuc.kazanimlar.append(KazanimBilgisi(
                kod=kod,
                baslik=dugum.get("baslik", kod),
                sinif=dugum.get("sinif"),
                on_kosullar=[(o, self.harita.baslik(o)) for o in self.harita.on_kosullar(kod, derinlik=1)],
            ))

        sonuc.anlatimlar = self._anlatim_sec(ana, ilgi_alani)
        sonuc.ornek_sorular = [
            s.belge for s in adaylar if s.belge.tur == "soru" and (not ana or s.belge.kazanim in ana)
        ][:ornek_sayisi]

        # Yanılgılar iki yoldan gelir: soru bir yanılgıyı doğrudan dile getiriyorsa
        # ("paydası büyük olan daha mı büyük?") aramadan, yoksa örnek soruların yanlış seçeneklerinden.
        dogrudan = [
            s.belge for s in belge_ara(self.depo, self.embedder, soru, turler=("yanilgi",), k=2,
                                       soru_vektoru=soru_vektoru)
            if s.puan >= DOGRUDAN_YANILGI_ESIGI
        ]
        kodlar = tuple(sorted({
            y["kod"] for s in sonuc.ornek_sorular for y in s.meta.get("yanlislar", []) if y.get("kod")
        }))
        dolayli, _ = self.depo.belgeler(idler=tuple(f"yanilgi:{k}" for k in kodlar)) if kodlar else ([], None)
        gorulen = {y.belge_id for y in dogrudan}
        sonuc.yanilgilar = dogrudan + [y for y in dolayli if y.belge_id not in gorulen]

        if sinif_id:
            ogretmen = [s for s in self.ara(sinif_id, soru, k=4) if s.puan >= 0.3]
            sonuc.ogretmen_konulari = [s for s in ogretmen if s.parca.odev.tur == "konu"][:2]
            sonuc.odevler = [s for s in ogretmen if s.parca.odev.tur != "konu"][:3]
            eslesen = soru_ara(self.depo, self.embedder, sinif_id, soru, k=1,
                               oncelikli_odevler=en_iyi_odevler(ogretmen), soru_vektoru=soru_vektoru)
            esik = SORU_ANILINCA_ESIK if _SORU_ANILDI.search(kucult(soru)) else SORU_ESLESME_ESIGI
            sonuc.ogretmen_sorulari = [s.soru for s in eslesen if s.puan >= esik]
            for odev_id in {s.parca.odev.odev_id for s in sonuc.odevler}:
                sorular, _ = self.depo.sorular(sinif_id, odev_id=odev_id)
                sonuc.odev_gizli_cevaplari += [
                    s.cevap for s in sorular
                    if s.cevap and s.yardim != "cevap" and len(_normal(s.cevap)) >= 3
                ]
        return sonuc

    def _anlatim_sec(self, kazanimlar: list[str], ilgi_alani: str | None) -> list[Belge]:
        """Her kazanım için bir anlatım: önce öğrencinin ilgi alanına uygun olan, yoksa standart."""
        if not kazanimlar:
            return []
        anlatimlar, _ = self.depo.belgeler(turler=("anlatim",), kazanimlar=tuple(kazanimlar))
        secilen = []
        for kod in kazanimlar:
            adaylar = [a for a in anlatimlar if a.kazanim == kod]
            uygun = [a for a in adaylar if ilgi_alani and a.meta.get("ilgi_alani") == ilgi_alani]
            standart = [a for a in adaylar if a.meta.get("bicim") == "standart"]
            if uygun or standart or adaylar:
                secilen.append((uygun or standart or adaylar)[0])
        return secilen

    def cevapla(
        self,
        soru: str,
        *,
        ogrenci_sinifi: int | None = None,
        ilgi_alani: str | None = None,
        sinif_id: str | None = None,
    ) -> Cevap:
        baglam = self.baglam(soru, ogrenci_sinifi=ogrenci_sinifi, ilgi_alani=ilgi_alani, sinif_id=sinif_id)
        if baglam.bos:
            return Cevap("Bu konuda elimde bir kaynak bulamadım. Öğretmenine sorabilirsin.", baglam)
        if self.llm is None:
            return Cevap(self._llmsiz_cevap(baglam), baglam)

        profil = []
        if ogrenci_sinifi:
            profil.append(f"{ogrenci_sinifi}. sınıf")
        if ilgi_alani:
            profil.append(f"ilgi alanı: {ilgi_alani}")
        sistem = SISTEM + (f"\n{ODEV_KURALI}" if baglam.odevler or baglam.ogretmen_sorulari else "")
        kullanici = f"Kaynaklar:\n{baglam.metin()}\n\n"
        if profil:
            kullanici += f"Öğrenci: {', '.join(profil)}\n"
        kullanici += f"Öğrencinin sorusu: {soru}"
        try:
            metin = self.llm.sohbet(
                [{"role": "system", "content": sistem}, {"role": "user", "content": kullanici}],
                azami_token=700,
            )
        except Exception:
            log.exception("LLM cevap veremedi, kaynaklardan hazır cevap dönülüyor")
            return Cevap(self._llmsiz_cevap(baglam), baglam)
        if any(cevap_sizdi_mi(metin, g, soru) for g in baglam.gizli_cevaplar):
            log.warning("Model öğretmenin gizlediği cevabı yazdı; cevap atıldı, hazır yönlendirme dönülüyor")
            return Cevap(self._llmsiz_cevap(baglam), baglam)
        return Cevap(metin, baglam, llm_kullanildi=True)

    @staticmethod
    def _llmsiz_cevap(baglam: Baglam) -> str:
        """Model yokken (ya da cevap sızdırdığında): öğretmenin kuralına uygun hazır cevap."""
        if baglam.ogretmen_sorulari:
            s = baglam.ogretmen_sorulari[0]
            if s.yardim == "cevap":
                return "\n".join(x for x in (f"{s.sira}. soru: {s.soru}", f"Cevap: {s.cevap}" if s.cevap else "",
                                              f"Çözüm: {s.cozum}" if s.cozum else "") if x)
            if s.yardim == "ipucu":
                ipucu = s.ipucu or "Soruyu adım adım düşün; konu anlatımındaki örneklere bak."
                return f"Öğretmenin bu sorunun cevabını söylememi istemiyor. İpucu: {ipucu}"
            return "Öğretmenin bu soruyu kendi başına çözmeni istiyor. Konu anlatımına bakıp tekrar dene, yapabilirsin!"
        parcalar = []
        if baglam.ogretmen_konulari:
            parcalar.append(baglam.ogretmen_konulari[0].parca.metin)
        if baglam.odevler:
            odev = baglam.odevler[0].parca.odev
            parcalar.append(f"{odev.sesli_ozet}\n\n{baglam.odevler[0].parca.metin}")
        if baglam.anlatimlar:
            parcalar.append(baglam.anlatimlar[0].metin)
        elif baglam.kazanimlar:
            parcalar.append(f"Bu soru şu konuyla ilgili: {baglam.kazanimlar[0].baslik}.")
        return "\n\n".join(parcalar)

