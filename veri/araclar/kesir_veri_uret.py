"""EşitAI 1.9 | Kesirler pilot veri kümesini üretir.

İki kaynağı birleştirir:
  1. Matematik.ai MEB Maarif kümesindeki, bilgi haritasındaki kazanımlara ait sorular
     (https://huggingface.co/datasets/zontroy/matematik-ai-qa-tr-meb-maarif).
  2. Şablonla üretilen sorular. Her yanlış seçenek bir kavram yanılgısından türetilir.
     Tüm cevaplar Python Fraction ile hesaplanır ve kontrol edilir.

Kullanım (hackathon klasöründen):
    python3 veri/araclar/kesir_veri_uret.py            # Matematik.ai dahil
    python3 veri/araclar/kesir_veri_uret.py --cevrimdisi  # yalnızca şablon soruları
    python3 veri/araclar/kesir_veri_uret.py --adet 50     # şablon başına soru sayısı

Çıktılar veri/1.9/ klasörüne yazılır.
"""

import argparse
import hashlib
import json
import math
import random
import re
import tempfile
import time
import urllib.parse
import urllib.request
from fractions import Fraction
from pathlib import Path as _P
import sys as _sys

_sys.path.insert(0, str(_P(__file__).resolve().parent))
from cevap_kontrol import deger_oku, duzle, kesir_soz  # noqa: E402
from pathlib import Path

KOK = Path(__file__).resolve().parents[1]
CIKTI = KOK / "1.9"
HARITA = KOK / "7.1-7.2-kesirler-bilgi-haritasi.json"
MAI = "zontroy/matematik-ai-qa-tr-meb-maarif"
SURUM = "0.3"

# Matematik.ai'de 6. sınıfın iki bölüm kodu programla yer değiştirmiş (19 Aralık 2026'da kontrol edildi):
# mat-6-1-7 soruları uzunluk birimleri (programda MAT.6.1.8), mat-6-1-8 soruları kesir ve yüzde problemleri (MAT.6.1.7).
MAI_KOD_DUZELTME = {"mat-6-1-7": "MAT.6.1.8", "mat-6-1-8": "MAT.6.1.7"}


def mai_kod(bolum: str) -> str:
    return MAI_KOD_DUZELTME.get(bolum, "MAT." + bolum[4:].replace("-", "."))

# ---------------------------------------------------------------- yanılgılar

YANILGILAR = {
    "Y01": "Birim kesirlerde paydası büyük olan kesrin daha büyük olduğunu düşünür.",
    "Y02": "Kesirlerle toplama veya çıkarmada payları ve paydaları ayrı ayrı toplar ya da çıkarır.",
    "Y03": "Pay ile paydanın yerini karıştırır; bütünü paya, parçayı paydaya yazar.",
    "Y04": "Parçayı bütünle değil, kalan parçayla karşılaştırır (parça-parça ilişkisi).",
    "Y05": "Denk kesir elde ederken pay ve paydaya aynı sayıyı ekler veya çıkarır.",
    "Y06": "Genişletme veya sadeleştirmeyi yalnızca paya ya da yalnızca paydaya uygular.",
    "Y07": "Bileşik kesri tam sayılı kesre çevirirken bölüm ile kalanı karıştırır.",
    "Y08": "Kesri ondalığa çevirirken pay ve paydayı virgülden sonra yan yana yazar.",
    "Y09": "Kesrin yüzdesini pay (veya payda) sayısıyla aynı sanır.",
    "Y10": "Ondalık gösterimlerde basamak sayısı fazla olanın daha büyük olduğunu düşünür.",
    "Y11": "Kesir ile ondalığı karşılaştırırken yalnızca rakamlara bakar.",
    "Y12": "Bir çokluğun kesir kadarını bulurken bölmek yerine çarpar veya çıkarır.",
    "Y13": "Tam sayılı kesri bileşik kesre çevirirken işlem sırasını karıştırır (tam kısmı paya ekler veya payla çarpar).",
    "Y14": "En büyük ortak bölen yerine ortak kat veya sayılardan birini verir.",
    "Y15": "Yüzde hesaplarken sayıyı yüzde değerine böler veya yüzdeyi çıkarır.",
    "Y16": "Boyalı kısım yerine boyanmamış kısmı kesirle yazar.",
    "Y17": "Bölme işlemindeki kalanı ondalık kısım olarak yazar.",
    "Y18": "Yarım ile çeyreğin ilişkisini ters kurar.",
    "Y19": "Çarpan ile katı karıştırır.",
    "Y20": "Problemde işlemi bir eksik veya bir fazla tekrarlar ya da çarpma yerine toplar.",
    "Y21": "Ondalık basamakların değerini ayırt edemez (onda birlik ve yüzde birlik basamakları karıştırır).",
    "Y22": "Tam sayılı kesri bileşik kesre çevirirken paydayı da tam kısımla çarpar.",
    "Y23": "Kesirlerle çarpmada paydayı değiştirmeden yalnızca payları çarpar.",
    "Y24": "Kesirlerle çarpma ve bölmede ters çevirmeyi yanlış yerde kullanır (bölüneni ters çevirir, hiç çevirmez ya da çarparken çevirir).",
    "Y25": "Çarpmanın sonucu her zaman büyüttüğünü, bölmenin her zaman küçülttüğünü düşünür (1'den küçük kesirlerde de).",
    "Y26": "Negatif rasyonel sayıları mutlak değerlerine göre karşılaştırır ya da sayı doğrusundaki yerlerini ters belirler.",
    "Y27": "Rasyonel sayılarla işlemde işaret kuralını yanlış uygular ya da işareti yok sayar.",
    "Y28": "Oranı çarpımsal değil toplamsal ilişkiyle kurar; iki nicelik arasındaki farka bakar.",
    "Y29": "Oranda veya orantıda nicelikleri ters sırada eşleştirir; birim oranı ters hesaplar.",
    "Y30": "Devirli ondalık gösterimde devreden kısmı göz ardı eder ya da kesre çevirirken 9 yerine 10'un kuvvetine böler.",
    "Y31": "İşlem önceliğine uymaz; işlemleri soldan sağa sırayla yapar.",
    "Y32": "Bölünebilme kuralında yalnızca son basamağa bakar (3 ve 9 için rakamlar toplamını kullanmaz, 4 için son iki basamağa bakmaz).",
    "Y33": "1'i ya da tek bileşik sayıları asal sanar; asal çarpanlara ayırmada asal olmayan çarpan yazar.",
    "Y34": "Rasyonel ile irrasyoneli ayırırken yalnızca görünüşe bakar (kökün içindeki her sayıyı irrasyonel, uzun veya devirli ondalığı irrasyonel sanır).",
    "Y35": "İstenen olayın olasılığı yerine tümleyeninin olasılığını verir ya da tümleyeni hesaplarken 1'den çıkarmayı unutur.",
    "Y36": "Yolu doğru kurar ama hesaplamada küçük bir hata yapar (bir eksik veya bir fazla sayar, basamak kaydırır).",
    "Y37": "Bir çokluğun a/b kadarını bulurken yalnızca 1/b kadarını bulur (paydaya böler, payla çarpmayı unutur).",
    "Y00": "Bir strateji kullanmadan tahmin eder; belirli bir yanılgıya bağlanamaz.",
}


def _son_sozcuk(n: int) -> str:
    birler = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"]
    onlar = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"]
    if n == 0:
        return "sıfır"
    if n % 10:
        return birler[n % 10]
    if n % 100:
        return onlar[(n // 10) % 10]
    if n % 1000:
        return "yüz"
    return "bin"


def ek(n: int, tur: str) -> str:
    """Sayıya kesme işaretli ek: tur='iyelik' (5'i, 20'si) veya 'ilgi' (5'in, 20'nin)."""
    s = _son_sozcuk(n)
    unlu = [c for c in s if c in "aeıioöuü"][-1]
    u = {"a": "ı", "ı": "ı", "e": "i", "i": "i", "o": "u", "u": "u", "ö": "ü", "ü": "ü"}[unlu]
    sesli_biter = s[-1] in "aeıioöuü"
    if tur == "iyelik":
        return f"{n}'{'s' if sesli_biter else ''}{u}"
    return f"{n}'{'n' if sesli_biter else ''}{u}n"

# ---------------------------------------------------------------- yardımcılar


def ascii_sms(s: str) -> str:
    """SMS için Türkçe karakterleri sadeleştirir (GSM-7, 160 karakter)."""
    s = s.translate(str.maketrans("çğıöşüÇĞİÖŞÜâÂ", "cgiosuCGIOSUaA"))
    assert len(s) <= 160, s
    return s


def deger(s: str):
    """Cevap metninin sayısal değeri (kesir, tam sayılı kesir, ondalık, yüzde, toplam). Bilinmiyorsa None."""
    s = s.strip()
    if s.startswith("-"):
        v = deger(s[1:])
        return -v if v is not None else None
    m = re.fullmatch(r"(\d+) tam (\d+)/(\d+)", s)
    if m:
        w, a, b = map(int, m.groups())
        return Fraction(w * b + a, b)
    m = re.fullmatch(r"(\d+)/(\d+) \+ (\d+)/(\d+)", s)
    if m and int(m[2]) and int(m[4]):
        return Fraction(int(m[1]), int(m[2])) + Fraction(int(m[3]), int(m[4]))
    m = re.fullmatch(r"(\d+)/(\d+)", s)
    if m and int(m[2]):
        return Fraction(int(m[1]), int(m[2]))
    m = re.fullmatch(r"%(\d+)", s)
    if m:
        return Fraction(int(m[1]), 100)
    m = re.fullmatch(r"(\d+),(\d+)", s)
    if m:
        return Fraction(int(m[1] + m[2]), 10 ** len(m[2]))
    if re.fullmatch(r"\d+", s):
        return Fraction(int(s))
    return None


def kesir(f: Fraction) -> str:
    return f"{f.numerator}/{f.denominator}" if f.denominator != 1 else str(f.numerator)


def ham(p: int, q: int) -> str:
    """Sadeleştirmeden yaz."""
    return f"{p}/{q}"


def ondalik(f: Fraction, basamak: int = 3) -> str:
    """Sonlu ondalık gösterim, Türkçe virgülle."""
    s = f"{float(f):.{basamak}f}".rstrip("0").rstrip(".")
    return s.replace(".", ",")


def yuzde(f: Fraction) -> str:
    v = f * 100
    return f"%{kesir(v) if v.denominator != 1 else v.numerator}"


def tamli(p: int, q: int) -> str:
    w, r = divmod(p, q)
    return f"{w} tam {r}/{q}" if r else str(w)


def devirli(f: Fraction, kisa: bool = False) -> str:
    """Devirli ondalık gösterim: devreden kısım tekrarlanıp '...' ile biter (2/3 -> 0,666...).
    kisa=True: devreden kısım bir kez yazılır ve kesilir (2/3 -> 0,6); devreden kısmı göz ardı etme yanılgısı için."""
    isaret = "-" if f < 0 else ""
    f = abs(f)
    tam, kalan, q = f.numerator // f.denominator, f.numerator % f.denominator, f.denominator
    basamak, gorulen = [], {}
    while kalan and kalan not in gorulen:
        gorulen[kalan] = len(basamak)
        kalan *= 10
        basamak.append(str(kalan // q))
        kalan %= q
    if not kalan:
        return isaret + (f"{tam},{''.join(basamak)}" if basamak else str(tam))
    i = gorulen[kalan]
    sabit, devir = "".join(basamak[:i]), "".join(basamak[i:])
    if kisa:
        return f"{isaret}{tam},{sabit}{devir}"
    return f"{isaret}{tam},{sabit}{devir * (3 if len(devir) == 1 else 2)}..."


def dolgu_secenek(dogru: str, mevcut, rnd: random.Random):
    """Doğru cevaba yakın, küçük bir hesap hatasıyla elde edilen bir yanlış seçenek üretir (Y36).
    Doğru cevapla ya da mevcut seçeneklerle aynı değerde olan aday kullanılmaz."""
    adaylar = []
    m = re.fullmatch(r"(-?)(\d+)/(\d+)", dogru)
    m_tam = re.fullmatch(r"(\d+) tam (\d+)/(\d+)", dogru)
    m_ara = re.fullmatch(r"(-?\d+) ile (-?\d+)", dogru)
    m_yuzde = re.fullmatch(r"%(\d+)", dogru)
    m_ond = re.fullmatch(r"(-?\d+),(\d+)", dogru)
    m_liste = re.fullmatch(r"\d+(, \d+)+", dogru)
    m_islem = re.fullmatch(r"(\d+) ([×÷+]) (\d+/\d+)", dogru)
    if m:
        i, a, b = m.group(1), int(m.group(2)), int(m.group(3))
        adaylar = [f"{i}{a + 1}/{b}", f"{i}{a}/{b + 1}", f"{i}{a - 1}/{b}" if a > 1 else None, f"{i}{a}/{b - 1}" if b > 2 else None]
    elif m_tam:
        w, a, b = map(int, m_tam.groups())
        adaylar = [f"{w + 1} tam {a}/{b}", f"{w - 1} tam {a}/{b}" if w > 1 else None, f"{w} tam {a + 1}/{b}" if a + 1 < b else None]
    elif m_ara:
        x, y = map(int, m_ara.groups())
        adaylar = [f"{x + d} ile {y + d}" for d in (1, -1, 2, -2)]
    elif m_yuzde:
        p = int(m_yuzde.group(1))
        adaylar = [f"%{p + 5}", f"%{p - 5}" if p > 5 else None, f"%{p * 10}" if p * 10 <= 100 else None]
    elif m_ond:
        ond = m_ond.group(2)
        v = Fraction(int(m_ond.group(1)) * 10 ** len(ond) + (-1 if m_ond.group(1).startswith("-") else 1) * int(ond), 10 ** len(ond))
        adim = Fraction(1, 10 ** len(ond))
        adaylar = [ondalik(v + adim, len(ond)), ondalik(v - adim, len(ond)), ondalik(v * 10, len(ond))]
    elif m_liste:
        L = [int(t) for t in dogru.split(", ")]
        adaylar = [", ".join(map(str, L[:-1])), ", ".join(map(str, sorted(set(L + [L[-1] * 2]))))]
    elif m_islem:
        n, op, f = m_islem.groups()
        adaylar = [f"{n} {o} {f}" for o in "×÷+" if o != op] + [f"{n} - {f}"]
    elif re.fullmatch(r"-?\d+", dogru):
        n = int(dogru)
        adaylar = [str(n + 1), str(n - 1), str(n + 10), str(n * 2)]
    elif re.fullmatch(r"\d+,\d+\.\.\.", dogru):
        tam, d = dogru[:-3].split(",")
        adaylar = [f"{tam},{d[-1] * 4}...", f"{tam},{d[:-1]}{(int(d[-1]) + 1) % 10}...", f"{int(tam) + 1},{d}..."]
    elif dogru.startswith("√"):
        n = int(dogru[1:])
        adaylar = [f"√{k * k}" for k in range(2, 11)]
    elif " < " in dogru:
        L = dogru.split(" < ")
        adaylar = [" < ".join([L[0], L[2], L[1]]), " < ".join([L[2], L[0], L[1]])]
    elif dogru.startswith("(") and " ve " in dogru:
        adaylar = []
    rnd.shuffle(adaylar)
    dv = deger(dogru)
    for c in adaylar:
        if not c or c == dogru or c in mevcut:
            continue
        cv = deger(c)
        if dv is not None and cv is not None and (cv == dv or cv < 0 <= dv or any(deger(x) == cv for x in mevcut)):
            continue
        return c
    return None


def sonlu_mu(q: int) -> bool:
    while q % 2 == 0:
        q //= 2
    while q % 5 == 0:
        q //= 5
    return q == 1


class Uretici:
    def __init__(self, harita: dict, seed: int = 19):
        self.rnd = random.Random(seed)
        self.dugum = {d["id"]: d for d in harita["dugumler"]}
        self.on_kosul = {}
        for k in harita["kenarlar"]:
            self.on_kosul.setdefault(k["konu"], []).append(k["on_kosul"])
        self.sayac = 0
        self.gorulen = set()

    def kayit(self, kazanim, soru, sms, dogru, yanlislar, cozum, ipucu, zorluk, sablon, dolgu=True):
        """yanlislar: [(cevap, yanılgı_kodu)]. Tekrar ve çakışma varsa None döner."""
        temiz = []
        dv = deger(dogru)
        for c, y in yanlislar:
            ayni_deger = dv is not None and deger(c) == dv  # 0,1 ile 0,10 gibi
            if c != dogru and not ayni_deger and c not in [t[0] for t in temiz]:
                temiz.append((c, y))
        if len(temiz) < 2 or soru in self.gorulen:
            return None
        self.gorulen.add(soru)
        sms = ascii_sms(sms)
        secenekler = [dogru] + [c for c, _ in temiz]
        self.rnd.shuffle(secenekler)
        if len(temiz) == 2 and dolgu:
            # 0.3: dördüncü şık. Ana rastgelelik dizisini bozmamak için sorudan türetilen ayrı bir tohum kullanılır,
            # böylece 0.1 ve 0.2 sorularının kendisi değişmez.
            ek_rnd = random.Random(int(hashlib.sha256(soru.encode()).hexdigest()[:12], 16))
            dolgu = dolgu_secenek(dogru, [c for c, _ in temiz], ek_rnd)
            if dolgu:
                temiz.append((dolgu, "Y36"))
                secenekler.insert(ek_rnd.randint(0, 3), dolgu)
        harfler = "ABCD"
        self.sayac += 1
        d = self.dugum[kazanim]
        return {
            "id": f"esitai-kesir-{self.sayac:04d}",
            "kazanim": kazanim,
            "sinif": d["sinif"],
            "tur": "soru",
            "bicim": "coktan_secmeli",
            "soru": soru,
            "soru_sms": sms,
            "secenekler": [f"{harfler[i]}) {s}" for i, s in enumerate(secenekler)],
            "dogru_secenek": harfler[secenekler.index(dogru)],
            "dogru_cevap": dogru,
            "cozum": cozum,
            "yanlis_secenekler": [
                {"secenek": harfler[secenekler.index(c)], "cevap": c, "yanilgi_kodu": y, "yanilgi": YANILGILAR[y]}
                for c, y in temiz
            ],
            "ipucu": ipucu,
            "on_kosul": self.on_kosul.get(kazanim, []),
            "zorluk": zorluk,
            "gorsel_gerekli": False,
            "kaynak": "EşitAI şablon üretimi",
            "kaynak_url": None,
            "sablon": sablon,
            "kontrol": "Cevap ve yanlış seçenekler Python Fraction ile hesaplandı.",
            "surum": SURUM,
        }

    # ------------------------------------------------------------ şablonlar

    def s_yarim_ceyrek(self):
        nesne = self.rnd.choice(["pizza", "ekmek", "pasta", "karpuz", "elma"])
        n = self.rnd.choice([1, 2, 3, 4, 5, 6])
        soru = f"{n if n > 1 else 'Bir'} bütün {nesne} kaç çeyrek eder?"
        return self.kayit(
            "MAT.2.1.7", soru, soru, str(4 * n),
            [(str(2 * n), "Y18"), (str(n), "Y18"), (str(4 + n), "Y12")],
            f"Bir bütün 4 çeyrektir. {n} bütünde {n} × 4 = {4 * n} çeyrek vardır.",
            "Bir bütünü önce iki yarıma, sonra her yarımı iki parçaya ayır.", 1, "yarim_ceyrek")

    def s_yarim_ceyrek_kesir(self):
        secim = self.rnd.choice([
            ("yarısı", "1/2", [("2/1", "Y03"), ("1/4", "Y18")]),
            ("çeyreği", "1/4", [("4/1", "Y03"), ("1/2", "Y18")]),
            ("üç çeyreği", "3/4", [("4/3", "Y03"), ("1/3", "Y04")]),
            ("iki çeyreği", "2/4", [("4/2", "Y03"), ("1/4", "Y18")]),
            ("tamamı", "4/4", [("1/4", "Y18"), ("0/4", "Y16")]),
        ])
        nesne = self.rnd.choice(["pizzanın", "ekmeğin", "pastanın", "karpuzun", "elmanın", "çikolatanın"])
        soru = f"Bir {nesne} {secim[0]} kesirle nasıl gösterilir?"
        return self.kayit("MAT.3.1.9", soru, soru, secim[1], secim[2],
                          f"Bütün 4 çeyrekten oluşur. {secim[0].capitalize()} {secim[1]} ile gösterilir.",
                          "Bütünü eş parçalara ayırıp kaç parça aldığını düşün.", 1, "yarim_ceyrek_kesir")

    def s_boyali_kesir(self, kazanim="MAT.3.1.11"):
        n = self.rnd.randint(3, 12)
        k = self.rnd.randint(1, n - 1)
        nesne = self.rnd.choice(["kare", "daire", "kâğıt şerit", "dikdörtgen"])
        soru = f"Bir {nesne} {n} eş parçaya bölünmüş ve {k} parçası boyanmıştır. Boyalı kısmı gösteren kesir hangisidir?"
        sms = f"{n} es parcanin {k} tanesi boyali. Boyali kisim hangi kesir?"
        return self.kayit(
            kazanim, soru, sms, ham(k, n),
            [(ham(n, k), "Y03"), (ham(k, n - k), "Y04"), (ham(n - k, n), "Y16")],
            f"Bütün {n} eş parçadır, bu yüzden payda {n} olur. Boyalı {k} parça paya yazılır: {k}/{n}.",
            "Payda bütünün kaç eş parçaya bölündüğünü, pay kaç parçanın alındığını gösterir.", 2, "boyali_kesir")

    def s_birim_kesir(self):
        n = self.rnd.randint(2, 12)
        soru = f"Bir bütün {n} eş parçaya bölündüğünde parçalardan biri hangi kesirle gösterilir?"
        return self.kayit(
            "MAT.3.1.10", soru, f"Butun {n} es parcaya bolundu. 1 parca hangi kesir?", ham(1, n),
            [(ham(n, 1), "Y03"), (ham(1, n - 1), "Y04")],
            f"Bütün {n} eş parçadır. Bir parça birim kesirdir: 1/{n}.",
            "Birim kesrin payı her zaman 1'dir.", 1, "birim_kesir")

    def s_birim_karsilastir(self):
        a, b = self.rnd.sample(range(2, 21), 2)
        buyuk = 1 / min(a, b)
        soru = f"1/{a} ile 1/{b} kesirlerinden hangisi daha büyüktür?"
        dogru = f"1/{min(a, b)}"
        return self.kayit(
            "MAT.4.1.8", soru, f"1/{a} mi buyuk 1/{b} mi?", dogru,
            [(f"1/{max(a, b)}", "Y01"), ("İkisi eşittir", "Y00")],
            f"Aynı bütünü {min(a, b)} parçaya bölünce parçalar, {max(a, b)} parçaya bölmekten daha büyük olur. Bu yüzden 1/{min(a, b)} daha büyüktür.",
            "Bir pizzayı 2 kişiyle mi, 8 kişiyle mi paylaşınca daha büyük dilim alırsın?", 2, "birim_karsilastir")

    def s_esit_payda_karsilastir(self):
        n = self.rnd.randint(4, 15)
        a, b = self.rnd.sample(range(1, n), 2)
        soru = f"{a}/{n} ile {b}/{n} kesirlerinden hangisi daha büyüktür?"
        return self.kayit(
            "MAT.4.1.9", soru, f"{a}/{n} mi buyuk {b}/{n} mi?", f"{max(a, b)}/{n}",
            [(f"{min(a, b)}/{n}", "Y00"), ("İkisi eşittir", "Y00")],
            f"Paydalar eşit olduğu için parçalar aynı büyüklüktedir. Payı büyük olan, yani {max(a, b)}/{n} daha büyüktür.",
            "Paydalar aynıysa yalnızca kaç parça alındığına bak.", 2, "esit_payda_karsilastir")

    def s_cokluk_kesri(self):
        k = self.rnd.choice([2, 3, 4, 5, 6, 8, 10])
        n = k * self.rnd.randint(2, 12)
        nesne = self.rnd.choice(["öğrencinin", "bilyenin", "kitabın", "fidanın", "elmanın"])
        soru = f"{n} {nesne} 1/{k} kadarı kaçtır?"
        return self.kayit(
            "MAT.4.1.10", soru, f"{n} {nesne} 1/{k} kadari kac?", str(n // k),
            [(str(n * k), "Y12"), (str(n - k), "Y12")],
            f"{n} sayısını {k} eş parçaya böleriz: {n} ÷ {k} = {n // k}.",
            "1/{k} demek bütünü {k} eş parçaya bölüp birini almak demektir.".format(k=k), 2, "cokluk_kesri")

    def s_esit_payda_toplama(self, problem=False):
        n = self.rnd.randint(5, 16)
        a = self.rnd.randint(1, n - 2)
        b = self.rnd.randint(1, n - a - 1)
        dogru = ham(a + b, n)
        yanlis = [(ham(a + b, 2 * n), "Y02"), (ham(a * b, n), "Y02"), (ham(a + b, n * n), "Y02")]
        if problem:
            ad1, ad2 = self.rnd.sample(["Ali", "Ayşe", "Elif", "Mert", "Zeynep", "Can", "Deniz", "Ece"], 2)
            soru = f"{ad1} pastanın {a}/{n} kadarını, {ad2} {b}/{n} kadarını yedi. İkisi birlikte pastanın ne kadarını yedi?"
            sms = f"{ad1} pastanin {a}/{n}, {ad2} {b}/{n} kismini yedi. Toplam ne kadar?"
            return self.kayit("MAT.4.1.12", soru, sms, dogru, yanlis,
                              f"Paydalar eşit: {a}/{n} + {b}/{n} = {a + b}/{n}. Payda değişmez, çünkü parçaların büyüklüğü aynıdır.",
                              "Aynı büyüklükteki parçaları sayıyorsun; parça büyüklüğü değişir mi?", 3, "esit_payda_problem")
        soru = f"{a}/{n} + {b}/{n} işleminin sonucu nedir?"
        return self.kayit("MAT.4.1.11", soru, f"{a}/{n} + {b}/{n} = ?", dogru, yanlis,
                          f"Paydalar eşit olduğunda paylar toplanır, payda aynı kalır: {a + b}/{n}.",
                          "1/{n}'lik parçalardan önce {a}, sonra {b} tane alırsan toplam kaç tane olur?".format(n=n, a=a, b=b), 2, "esit_payda_toplama")

    def s_bilesik_tamli(self, kazanim="MAT.4.1.6"):
        q = self.rnd.randint(2, 9)
        w = self.rnd.randint(1, 4)
        r = self.rnd.randint(1, q - 1)
        p = w * q + r
        soru = f"{p}/{q} bileşik kesrinin tam sayılı kesir olarak gösterimi nedir?"
        yanlis = [(f"{r} tam {w}/{q}", "Y07"), (f"{w} tam {r}/{p}", "Y07"), (f"{w} tam {q}/{r}" if r != q else f"{w + 1} tam {r}/{q}", "Y03")]
        return self.kayit(kazanim, soru, f"{p}/{q} kesrini tam sayili yaz.", f"{w} tam {r}/{q}", yanlis,
                          f"{p} ÷ {q} = {w}, kalan {r}. Bölüm tam kısım, kalan pay olur, payda aynı kalır: {w} tam {r}/{q}.",
                          f"{q}/{q} bir bütündür. {p}/{q} içinde kaç tane bütün var?", 3, "bilesik_tamli")

    def s_tamli_bilesik(self):
        q = self.rnd.randint(2, 9)
        w = self.rnd.randint(1, 5)
        r = self.rnd.randint(1, q - 1)
        soru = f"{w} tam {r}/{q} kesrinin bileşik kesir olarak gösterimi nedir?"
        return self.kayit("MAT.4.1.6", soru, f"{w} tam {r}/{q} = ?/{q}", ham(w * q + r, q),
                          [(ham(w + r, q), "Y13"), (ham(w * r + q, q), "Y13"), (ham(w * q + r, w * q), "Y22")],
                          f"{w} bütün {w} × {q} = {w * q} tane 1/{q}'tür. Üstüne {r} tane eklenir: ({w * q} + {r})/{q} = {w * q + r}/{q}.",
                          f"Bir bütünde kaç tane 1/{q} var?", 3, "tamli_bilesik")

    def s_genisletme(self, kazanim="MAT.4.1.7"):
        b = self.rnd.randint(2, 12)
        a = self.rnd.randint(1, b - 1)
        k = self.rnd.randint(2, 9)
        soru = f"{a}/{b} kesrini {k} ile genişletirsek hangi kesri elde ederiz?"
        return self.kayit(kazanim, soru, f"{a}/{b} kesrini {k} ile genislet.", ham(a * k, b * k),
                          [(ham(a * k, b), "Y06"), (ham(a + k, b + k), "Y05"), (ham(a, b * k), "Y06")],
                          f"Pay ve payda aynı sayıyla çarpılır: ({a} × {k})/({b} × {k}) = {a * k}/{b * k}.",
                          "Genişletmede kesrin değeri değişmez; pay ve paydaya aynı işlemi yaparsın.", 2, "genisletme")

    def s_sadelestirme(self):
        b = self.rnd.randint(2, 12)
        a = self.rnd.randint(1, b - 1)
        while math.gcd(a, b) != 1:
            a = self.rnd.randint(1, b - 1)
        k = self.rnd.randint(2, 9)
        soru = f"{a * k}/{b * k} kesrini {k} ile sadeleştirirsek hangi kesri elde ederiz?"
        return self.kayit("MAT.5.1.3", soru, f"{a * k}/{b * k} kesrini {k} ile sadelestir.", ham(a, b),
                          [(ham(a * k - k, b * k - k), "Y05"), (ham(a, b * k), "Y06"), (ham(a * k, b), "Y06")],
                          f"Pay ve payda aynı sayıya bölünür: ({a * k} ÷ {k})/({b * k} ÷ {k}) = {a}/{b}.",
                          "Sadeleştirmede pay ve paydayı aynı sayıya bölersin; çıkarma yapmazsın.", 3, "sadelestirme")

    def s_ondalik(self):
        q = self.rnd.choice([2, 4, 5, 10, 20, 25, 50, 100])
        p = self.rnd.randint(1, q - 1)
        f = Fraction(p, q)
        soru = f"{p}/{q} kesrinin ondalık gösterimi nedir?"
        yanlis = [(f"0,{p}{q}", "Y08"), (f"0,{q}", "Y08"), (f"{p},{q}", "Y08")]
        if q != 10 and q != 100:
            g = 100 // q if 100 % q == 0 else None
            yol = f"Paydayı 100 yaparız: {p}/{q} = {p * g}/100 = {ondalik(f)}." if g else f"{p} ÷ {q} = {ondalik(f)}."
        else:
            yol = f"Paydası {q} olan kesir doğrudan ondalık yazılır: {ondalik(f)}."
        return self.kayit("MAT.5.1.3", soru, f"{p}/{q} ondalik olarak nasil yazilir?", ondalik(f), yanlis, yol,
                          "Paydayı 10 veya 100 yapacak bir genişletme dene.", 3, "kesir_ondalik")

    def s_yuzde_baglam(self):
        sablonlar = [
            ("{n} şutun {k} tanesi gol oldu. Gol olan şutlar tüm şutların yüzde kaçıdır?", "{n} sutun {k} tanesi gol. Yuzde kac?"),
            ("Sınıftaki {n} öğrencinin {k} tanesi futbol oynuyor. Futbol oynayanlar sınıfın yüzde kaçıdır?", "{n} ogrencinin {k} tanesi futbol oynuyor. Yuzde kac?"),
            ("{n} soruluk testte {k} soruyu doğru yaptın. Doğru cevaplar testin yüzde kaçıdır?", "{n} sorunun {k} tanesi dogru. Yuzde kac?"),
        ]
        n = self.rnd.choice([4, 5, 10, 20, 25, 50])
        k = self.rnd.randint(1, n - 1)
        f = Fraction(k, n)
        s, sms = self.rnd.choice(sablonlar)
        g = 100 // n
        ucuncu = (yuzde(Fraction(k, n - k)), "Y04") if (k * 100) % (n - k) == 0 and n - k != k else (f"%{100 - k * g}", "Y16")
        return self.kayit("MAT.5.1.3", s.format(n=n, k=k), sms.format(n=n, k=k), yuzde(f),
                          [(f"%{k}", "Y09"), (f"%{n}", "Y09"), ucuncu],
                          f"Parça {k}, bütün {n}: {k}/{n}. Paydayı 100 yapmak için {g} ile genişletiriz: {k * g}/100 = {yuzde(f)}.",
                          "Yüzde, bütünü 100 eş parçaya bölünce kaç parça alındığını gösterir.", 3, "yuzde_baglam")

    def s_ondalik_karsilastir(self):
        a = self.rnd.randint(1, 9)
        b2 = self.rnd.randint(10, 99)
        if b2 % 10 == 0 or b2 // 10 >= a:
            return None  # yalnızca 0,3 > 0,25 türü: basamak sayısı yanılgısını hedefler
        x, y = Fraction(a, 10), Fraction(b2, 100)
        sx, sy = ondalik(x), ondalik(y)
        dogru = sx if x > y else sy
        yanlis_cevap = sy if x > y else sx
        kod = "Y10" if x > y else "Y11"
        return self.kayit("MAT.5.1.4", f"{sx} ile {sy} sayılarından hangisi daha büyüktür?", f"{sx} mu buyuk {sy} mu?", dogru,
                          [(yanlis_cevap, kod), ("İkisi eşittir", "Y00")],
                          f"İkisini de yüzde birlik yazalım: {sx} = {a * 10}/100, {sy} = {b2}/100. {max(a * 10, b2)}/100 daha büyük olduğu için {dogru} daha büyüktür.",
                          "Basamak sayısını eşitle: 0,3 = 0,30.", 3, "ondalik_karsilastir")

    def s_kesir_ondalik_karsilastir(self):
        q = self.rnd.choice([2, 4, 5, 20, 25])
        p = self.rnd.randint(1, q - 1)
        d = Fraction(self.rnd.randint(1, 9), 10)
        f = Fraction(p, q)
        if f == d:
            return None
        dogru = ham(p, q) if f > d else ondalik(d)
        yanlis = ondalik(d) if f > d else ham(p, q)
        return self.kayit("MAT.5.1.4", f"{p}/{q} ile {ondalik(d)} sayılarından hangisi daha büyüktür?", f"{p}/{q} mu buyuk {ondalik(d)} mu?", dogru,
                          [(yanlis, "Y11"), ("İkisi eşittir", "Y00")],
                          f"{p}/{q} = {ondalik(f)}. {ondalik(f)} ile {ondalik(d)} karşılaştırılır; {dogru} daha büyüktür.",
                          "Kesri ondalık gösterime çevir veya 0, 1/2 ve 1'e yakınlığına bak.", 3, "kesir_ondalik_karsilastir")

    def s_dogal_problem(self):
        a = self.rnd.randint(12, 250)
        g = self.rnd.randint(3, 12)
        nesne = self.rnd.choice(["defter", "ekmek", "fidan", "kitap", "simit"])
        yer = {"defter": "kırtasiye", "ekmek": "fırın", "fidan": "fidanlık", "kitap": "kitapçı", "simit": "simitçi"}[nesne]
        return self.kayit("MAT.5.1.2", f"Bir {yer} günde {a} {nesne} satıyor. {g} günde kaç {nesne} satar?", f"Gunde {a} {nesne}, {g} gunde kac?", str(a * g),
                          [(str(a + g), "Y20"), (str(a * (g - 1)), "Y20"), (str(a * g + a), "Y20")],
                          f"Her gün aynı sayıda satıldığı için çarparız: {a} × {g} = {a * g}.",
                          "Her gün aynı miktar eklenirse hangi işlem kısa yoldur?", 2, "dogal_problem")

    def s_carpan(self):
        n = self.rnd.choice([12, 16, 18, 20, 24, 28, 30, 36])
        bolen = [d for d in range(1, n + 1) if n % d == 0]
        katlar = [n * i for i in range(1, 4)]
        olmayan = self.rnd.choice([d for d in range(2, n) if n % d])
        return self.kayit("MAT.6.1.1", f"Aşağıdakilerden hangisi {n} sayısının bir çarpanıdır?", f"Hangisi {ek(n, 'ilgi')} carpani?", str(self.rnd.choice(bolen[1:-1])),
                          [(str(katlar[1]), "Y19"), (str(olmayan), "Y00")],
                          f"{n} sayısının çarpanları: {', '.join(map(str, bolen))}.",
                          f"{n} sayısını kalansız bölen sayıları ara.", 2, "carpan")

    def s_ebob(self):
        g = self.rnd.randint(2, 9)
        a, b = self.rnd.sample(range(2, 10), 2)
        while math.gcd(a, b) != 1:
            a, b = self.rnd.sample(range(2, 10), 2)
        x, y = a * g, b * g
        ekok = x * y // math.gcd(x, y)
        return self.kayit("MAT.6.1.4", f"{x} ile {y} sayılarının en büyük ortak böleni kaçtır?", f"{x} ve {ek(y, 'ilgi')} EBOB'u kac?", str(g),
                          [(str(ekok), "Y14"), (str(min(x, y)), "Y14"), (str(x * y), "Y14")],
                          f"{x} = {a} × {g}, {y} = {b} × {g}. {a} ile {b} aralarında asal olduğundan en büyük ortak bölen {g}'dir.",
                          "İki sayıyı da kalansız bölen en büyük sayıyı ara.", 3, "ebob")

    def s_basamak(self):
        a, b = self.rnd.sample(range(1, 10), 2)  # a = b olursa yer değiştirmiş seçenek doğru cevaba eşit olur
        s = f"0,{a}{b}"
        return self.kayit("MAT.6.1.5", f"{s} sayısını paydası 10 ve 100 olan kesirlerin toplamı olarak yazınız.", f"{s} = ?/10 + ?/100",
                          f"{a}/10 + {b}/100", [(f"{a}/100 + {b}/10", "Y21"), (f"{a}{b}/10", "Y21"), (f"{a}/10 + {b}/10", "Y21")],
                          f"Onda birler basamağında {a}, yüzde birler basamağında {b} var: {s} = {a}/10 + {b}/100.",
                          "Virgülden sonraki ilk basamak onda birler, ikincisi yüzde birlerdir.", 3, "basamak")

    def s_kesir_bolme(self):
        q = self.rnd.choice([4, 8, 16, 20, 25, 40])
        p = self.rnd.randint(1, q - 1)
        f = Fraction(p, q)
        if f.denominator == 1:
            return None
        return self.kayit("MAT.6.1.6", f"{p}/{q} kesrinin ondalık gösterimini bölme işlemiyle bulunuz.", f"{p} / {q} = ? (ondalik)",
                          ondalik(f, 4), [(f"0,{p}{q}", "Y08"), (f"0,{p}", "Y17")],
                          f"Kesir çizgisi bölme anlamına gelir: {p} ÷ {q} = {ondalik(f, 4)}.",
                          "Kesir, payın paydaya bölümüdür.", 3, "kesir_bolme")

    def s_yuzde_hesap(self):
        n = self.rnd.choice([40, 60, 80, 120, 150, 200, 240, 300, 400, 500])
        p = self.rnd.choice([5, 10, 15, 20, 25, 30, 40, 50, 75])
        sonuc = Fraction(n * p, 100)
        if sonuc.denominator != 1:
            return None
        return self.kayit("MAT.6.1.7", f"{n} TL'nin %{ek(p, 'iyelik')} kaç TL'dir?", f"{n} TL'nin %{ek(p, 'iyelik')} kac TL?", str(sonuc.numerator),
                          [(str(n - p), "Y15"), (ondalik(Fraction(n, p), 2), "Y15"), (str(n * p), "Y15")],
                          f"%{p} = {p}/100. {n} × {p}/100 = {sonuc.numerator} TL.",
                          "%10'u bulmak için 10'a böl, sonra gerekiyorsa katlarını al.", 3, "yuzde_hesap")

    # ------------------------------------------------------------ 0.2: 6.–8. sınıf ve ön koşullar

    def _liste(self, ogeler):
        """Seçenekleri soru gövdesinde karışık sırayla yazar: 'a, b ve c'."""
        L = list(ogeler)
        self.rnd.shuffle(L)
        return ", ".join(L[:-1]) + " ve " + L[-1]

    def _iki_kesir(self, en_cok=12):
        b, d = self.rnd.sample(range(2, en_cok + 1), 2)
        a, c = self.rnd.randint(1, b - 1), self.rnd.randint(1, d - 1)
        return a, b, c, d

    def s_farkli_payda(self, islem="+", problem=False):
        a, b, c, d = self._iki_kesir()
        x, y = Fraction(a, b), Fraction(c, d)
        if islem == "-" and x <= y:
            return None
        if problem and x + y >= 1:
            return None
        l = b * d // math.gcd(b, d)
        if l > 60:
            return None
        sonuc = x + y if islem == "+" else x - y
        dogru = kesir(sonuc)
        p1, p2 = a * l // b, c * l // d
        if islem == "+":
            yanlis = [(ham(a + c, b + d), "Y02"), (ham(a + c, l), "Y06"), (ham(a + c, b * d), "Y06")]
            ara = f"{p1}/{l} + {p2}/{l} = {p1 + p2}/{l}"
        else:
            yanlis = [(ham(a - c, l), "Y06"), (ham(a + c, l), "Y02")]
            if a > c and b != d:
                yanlis.insert(0, (ham(a - c, abs(b - d)), "Y02"))
            ara = f"{p1}/{l} - {p2}/{l} = {p1 - p2}/{l}"
        sade = "" if ara.endswith(f"= {dogru}") else f" = {dogru}"
        cozum = f"Paydaları farklı olduğu için önce ortak paydada eşitleriz. Ortak payda {l} olur: {', '.join(f'{u}/{v} = {w}/{l}' for u, v, w in ((a, b, p1), (c, d, p2)) if v != l) or 'paydalar zaten eşit'}. {ara}{sade}."
        ipucu = "Paydalar farklıysa önce paydaları eşitle; paylara da aynı genişletmeyi uygula."
        if problem:
            ad1, ad2 = self.rnd.sample(["Ali", "Ayşe", "Elif", "Mert", "Zeynep", "Can", "Deniz", "Ece"], 2)
            soru = f"{ad1} bahçenin {a}/{b} kadarını, {ad2} {c}/{d} kadarını sürdü. İkisi birlikte bahçenin ne kadarını sürdü?"
            sms = f"{ad1} bahcenin {a}/{b}, {ad2} {c}/{d} kismini surdu. Toplam ne kadar?"
            return self.kayit("MAT.6.1.7", soru, sms, dogru, yanlis, cozum, ipucu, 3, "farkli_payda_problem")
        soru = f"{a}/{b} {islem} {c}/{d} işleminin sonucu nedir?"
        return self.kayit("MAT.6.1.7", soru, f"{a}/{b} {islem} {c}/{d} = ?", dogru, yanlis, cozum, ipucu, 3,
                          "farkli_payda_toplama" if islem == "+" else "farkli_payda_cikarma")

    def s_kesir_carpma(self):
        a, b, c, d = self._iki_kesir(9)
        dogru = kesir(Fraction(a * c, b * d))
        yanlis = [(ham(a * c, b), "Y23"), (ham(a + c, b + d), "Y02"), (kesir(Fraction(a * d, b * c)), "Y24")]
        sade = "" if dogru == ham(a * c, b * d) else f" = {dogru}"
        return self.kayit("MAT.6.1.7", f"{a}/{b} × {c}/{d} işleminin sonucu nedir?", f"{a}/{b} x {c}/{d} = ?", dogru, yanlis,
                          f"Paylar kendi arasında, paydalar kendi arasında çarpılır: ({a} × {c})/({b} × {d}) = {a * c}/{b * d}{sade}.",
                          "Çarpmada payda eşitlemene gerek yok; paydaları da çarpmayı unutma.", 3, "kesir_carpma")

    def s_kesirle_bolme(self):
        a, b, c, d = self._iki_kesir(9)
        dogru = kesir(Fraction(a * d, b * c))
        yanlis = [(kesir(Fraction(b * c, a * d)), "Y24"), (kesir(Fraction(a * c, b * d)), "Y24")]
        sade = "" if dogru == ham(a * d, b * c) else f" = {dogru}"
        return self.kayit("MAT.6.1.7", f"{a}/{b} ÷ {c}/{d} işleminin sonucu nedir?", f"{a}/{b} : {c}/{d} = ?", dogru, yanlis,
                          f"Bölen kesir ters çevrilip çarpılır: {a}/{b} × {d}/{c} = {a * d}/{b * c}{sade}.",
                          "Bölmede ilk kesir aynı kalır; ikinci kesri ters çevirip çarparsın.", 3, "kesirle_bolme")

    def s_carpma_buyutur(self):
        n = self.rnd.choice([12, 18, 20, 24, 30, 36, 40, 48, 60])
        q = self.rnd.choice([2, 3, 4, 5, 6])
        p = self.rnd.randint(1, q - 1)
        if math.gcd(p, q) != 1:
            return None
        dogru = f"{n} × {p}/{q}"
        yanlis = [(f"{n} × {kesir(Fraction(q, p))}", "Y25"), (f"{n} ÷ {p}/{q}", "Y25"), (f"{n} + {p}/{q}", "Y00")]
        govde = self._liste([dogru] + [y[0] for y in yanlis])
        return self.kayit("MAT.6.1.7", f"{govde} işlemlerinden hangisinin sonucu {n} sayısından küçüktür?",
                          f"{govde.replace('×', 'x').replace('÷', ':')}: hangisi {n} sayisindan kucuk?", dogru,
                          yanlis,
                          f"1'den küçük bir kesirle çarpınca sonuç küçülür: {n} × {p}/{q} = {kesir(Fraction(n * p, q))}. 1'den küçük bir kesre bölmek ise sonucu büyütür.",
                          "Bir sayının yarısını almak bir çarpma işlemidir. Sonuç büyür mü, küçülür mü?", 3, "carpma_buyutur")

    def s_ondalik_toplama(self):
        A, B, C = self.rnd.randint(1, 9), self.rnd.randint(1, 9), self.rnd.randint(0, 5)
        D = self.rnd.randint(11, 99)
        if D % 10 == 0:
            return None
        x, y = A + Fraction(B, 10), C + Fraction(D, 100)
        sx, sy = ondalik(x, 2), ondalik(y, 2)
        dogru = ondalik(x + y, 2)
        hizasiz = Fraction(10 * A + B + 100 * C + D, 100)  # virgüller yerine son basamaklar hizalanır
        yanyana = A + C + Fraction(B + D, 100)  # ondalık kısımlar ayrı ayrı toplanıp yan yana yazılır
        yanlis = [(ondalik(hizasiz, 2), "Y21"), (ondalik(yanyana, 2), "Y21")]
        soru = f"Bir koşucu önce {sx} km, sonra {sy} km koştu. Toplam kaç km koştu?"
        return self.kayit("MAT.6.1.7", soru, f"Once {sx} km, sonra {sy} km kostu. Toplam kac km?", dogru, yanlis,
                          f"Virgüller alt alta gelecek şekilde yazılır: {ondalik(x, 2)} = {A},{B}0. {A},{B}0 + {sy} = {dogru}.",
                          "Toplarken virgülleri alt alta hizala; eksik basamağa 0 yazabilirsin.", 3, "ondalik_toplama")

    def s_ondalik_carpma(self):
        A, B, C = self.rnd.randint(1, 9), self.rnd.randint(1, 9), self.rnd.randint(2, 9)
        x, y = A + Fraction(B, 10), Fraction(C, 10)
        dogru = ondalik(x * y, 3)
        tam = (10 * A + B) * C
        yanlis = [(ondalik(Fraction(tam, 10), 3), "Y21"), (ondalik(Fraction(tam, 1000), 3), "Y21"), (str(tam), "Y21")]
        return self.kayit("MAT.6.1.7", f"{ondalik(x)} × {ondalik(y)} işleminin sonucu kaçtır?", f"{ondalik(x)} x {ondalik(y)} = ?", dogru, yanlis,
                          f"Virgülleri yok sayıp çarparız: {10 * A + B} × {C} = {tam}. Çarpanlarda toplam 2 ondalık basamak var, sonuçta da 2 basamak ayrılır: {dogru}.",
                          "Çarpanlardaki ondalık basamakları say; sonuçta da o kadar basamak ayır.", 3, "ondalik_carpma")

    def s_bolunebilme(self):
        k = self.rnd.choice([3, 4, 9])
        bas = self.rnd.randint(10, 99)
        dogru_n = next(n for n in range(bas * 10, bas * 10 + 200) if n % k == 0 and n % 10 != 0)
        if k == 4:
            tuzak = next(n for n in range(bas * 10 + 4, bas * 10 + 400, 10) if n % 4)  # 4 ile biter ama bölünmez
            cozum = f"4 ile bölünebilmek için son iki basamağa bakılır. {dogru_n} sayısının son iki basamağı {dogru_n % 100} ve {dogru_n % 100} sayısı 4 ile tam bölünür."
            ipucu = "4 ile bölünebilme için son iki basamağın oluşturduğu sayıya bak."
        else:
            tuzak = next(n for n in range(bas * 10 + k, bas * 10 + 400, 10) if n % k)  # k ile biter ama bölünmez
            rt = sum(map(int, str(dogru_n)))
            cozum = f"{k} ile bölünebilmek için rakamlar toplamına bakılır. {dogru_n} sayısının rakamları toplamı {rt} ve {rt} sayısı {k} ile tam bölünür."
            ipucu = "3 ve 9 ile bölünebilmede sayının son rakamına değil, rakamlarının toplamına bakılır."
        diger = next(n for n in range(dogru_n + 1, dogru_n + 50) if n % k and n != tuzak)
        diger2 = next(n for n in range(dogru_n - 1, dogru_n - 50, -1) if n % k and n not in (tuzak, diger))
        govde = self._liste(map(str, [dogru_n, tuzak, diger, diger2]))
        return self.kayit("MAT.6.1.2", f"{govde} sayılarından hangisi {k} ile tam bölünür?", f"{govde}: hangisi {k} ile tam bolunur?", str(dogru_n),
                          [(str(tuzak), "Y32"), (str(diger), "Y00"), (str(diger2), "Y00")], cozum, ipucu, 2, "bolunebilme", dolgu=False)

    def s_asal(self):
        asal = self.rnd.choice([11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97])
        tek_bilesik = self.rnd.sample([9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 51, 57, 63, 69, 77, 81, 87, 91], 2)
        govde = self._liste(map(str, [asal, 1] + tek_bilesik))
        return self.kayit("MAT.6.1.3", f"{govde} sayılarından hangisi asal sayıdır?", f"{govde}: hangisi asal?", str(asal),
                          [("1", "Y33"), (str(tek_bilesik[0]), "Y33"), (str(tek_bilesik[1]), "Y33")],
                          f"Asal sayı yalnızca 1'e ve kendisine bölünür. {asal} sayısının başka böleni yoktur. 1 asal değildir; {tek_bilesik[0]} ve {tek_bilesik[1]} başka sayılara da bölünür.",
                          "Sayıyı 2, 3, 5, 7 gibi küçük asal sayılara bölmeyi dene.", 2, "asal")

    def s_asal_carpan(self):
        n = self.rnd.choice([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 50, 54, 56, 60, 63, 66, 70, 72, 84, 90, 98])
        asallar = sorted({p for p in range(2, n + 1) if n % p == 0 and all(p % i for i in range(2, int(p ** 0.5) + 1))})
        bilesik = next(d for d in range(4, n) if n % d == 0 and d not in asallar)
        dogru = ", ".join(map(str, asallar))
        yanlis = [(", ".join(map(str, sorted(asallar + [bilesik]))), "Y33"), (", ".join(map(str, [1] + asallar)), "Y33")]
        ayrisim = []
        m = n
        for p in asallar:
            while m % p == 0:
                ayrisim.append(str(p))
                m //= p
        return self.kayit("MAT.6.1.3", f"{n} sayısının asal çarpanları nelerdir?", f"{n} sayisinin asal carpanlari?", dogru, yanlis,
                          f"{n} = {' × '.join(ayrisim)}. Farklı asal çarpanlar: {dogru}. {bilesik} asal olmadığı için asal çarpan değildir.",
                          "Sayıyı en küçük asal sayıdan başlayarak bölmeye devam et.", 3, "asal_carpan")

    def s_islem_onceligi(self):
        a, b, c = self.rnd.randint(2, 30), self.rnd.randint(2, 9), self.rnd.randint(2, 9)
        dogru = a + b * c
        return self.kayit("MAT.5.2.2", f"{a} + {b} × {c} işleminin sonucu kaçtır?", f"{a} + {b} x {c} = ?", str(dogru),
                          [(str((a + b) * c), "Y31"), (str(a * b + c), "Y00")],
                          f"Çarpma, toplamadan önce yapılır: {b} × {c} = {b * c}, sonra {a} + {b * c} = {dogru}.",
                          "Parantez yoksa önce çarpma ve bölme, sonra toplama ve çıkarma yapılır.", 2, "islem_onceligi")

    def _negatif_kesir(self, en_cok=9):
        q = self.rnd.randint(2, en_cok)
        p = self.rnd.randint(1, 2 * q)
        f = Fraction(-p, q)
        return None if f.denominator == 1 else f

    def s_sayi_dogrusu(self):
        f = self._negatif_kesir()
        if f is None:
            return None
        alt = math.floor(f)
        dogru = f"{alt} ile {alt + 1}"
        yanlis = [(f"{-(alt + 1)} ile {-alt}", "Y27"), (f"{alt - 1} ile {alt}", "Y26")]
        return self.kayit("MAT.7.1.1", f"{kesir(f)} sayısı sayı doğrusunda hangi iki tam sayı arasındadır?", f"{kesir(f)} hangi iki tam sayi arasinda?",
                          dogru, yanlis,
                          f"{kesir(f)} = {devirli(f)}. Bu sayı {alt} ile {alt + 1} arasındadır; negatif sayılar sıfırın solundadır.",
                          "Önce sayının pozitif mi negatif mi olduğuna, sonra tam kısmına bak.", 2, "sayi_dogrusu")

    def s_mutlak(self):
        f = self._negatif_kesir()
        if f is None:
            return None
        return self.kayit("MAT.7.1.1", f"|{kesir(f)}| ifadesinin değeri nedir?", f"|{kesir(f)}| = ?", kesir(-f),
                          [(kesir(f), "Y27"), (kesir(Fraction(-f.denominator, f.numerator)), "Y03")],
                          f"Mutlak değer, sayının sıfıra uzaklığıdır ve negatif olmaz: |{kesir(f)}| = {kesir(-f)}.",
                          "Mutlak değer bir uzaklıktır; uzaklık negatif olabilir mi?", 2, "mutlak")

    def s_devirli(self):
        q = self.rnd.choice([3, 6, 9, 11, 12, 15])
        p = self.rnd.randint(1, q - 1)
        f = Fraction(p, q)
        if math.gcd(p, q) != 1 or sonlu_mu(q):
            return None
        dogru = devirli(f)
        kisa = devirli(f, kisa=True)
        yanlis = [(f"0,{p}{q}", "Y08"), (kisa, "Y30"), (ondalik(Fraction(q, p), 2) if sonlu_mu(p) else f"0,{q}{p}", "Y03" if sonlu_mu(p) else "Y08")]
        return self.kayit("MAT.7.1.2", f"{p}/{q} kesrinin devirli ondalık gösterimi nedir?", f"{p}/{q} devirli ondalik olarak nasil yazilir?", dogru, yanlis,
                          f"{p} ÷ {q} bölmesinde kalanlar tekrar ettiği için basamaklar da tekrar eder: {dogru}",
                          "Bölmeyi sürdür; aynı kalan tekrar gelirse aynı basamaklar da tekrar gelir.", 3, "devirli")

    def s_devirli_kesir(self):
        if self.rnd.random() < 0.5:
            a = self.rnd.randint(1, 8)
            gos, f = f"0,{str(a) * 3}...", Fraction(a, 9)
            yanlis = [(ham(a, 10), "Y30"), (ham(a * 11, 100), "Y30"), (ham(9, a), "Y03")]
            yol = f"Devreden basamak 1 tane olduğu için devreden kısım 9'a bölünür: {a}/9"
        else:
            ab = self.rnd.randint(10, 98)
            if ab % 11 == 0:
                return None
            gos, f = f"0,{str(ab) * 3}...", Fraction(ab, 99)
            yanlis = [(ham(ab, 100), "Y30"), (ham(ab, 90), "Y30"), (ham(99, ab), "Y03")]
            yol = f"Devreden basamak 2 tane olduğu için devreden kısım 99'a bölünür: {ab}/99"
        dogru = kesir(f)
        yol += "." if yol.endswith(dogru) else f" = {dogru}."
        return self.kayit("MAT.7.1.2", f"{gos} sayısının kesir gösterimi nedir?", f"{gos} kesir olarak nedir?", dogru, yanlis, yol,
                          "Devreden basamak sayısı kadar 9 yazılan paydayı düşün.", 3, "devirli_kesir")

    def s_rasyonel_karsilastir(self):
        x, y = self._negatif_kesir(), self._negatif_kesir()
        if x is None or y is None or x == y or (x.denominator == y.denominator):
            return None
        buyuk, kucuk = max(x, y), min(x, y)
        return self.kayit("MAT.7.1.3", f"{kesir(x)} ile {kesir(y)} sayılarından hangisi daha büyüktür?", f"{kesir(x)} mi buyuk {kesir(y)} mi?",
                          kesir(buyuk), [(kesir(kucuk), "Y26"), ("İkisi eşittir", "Y00")],
                          f"{kesir(x)} = {devirli(x)}, {kesir(y)} = {devirli(y)}. Negatif sayılarda sıfıra daha yakın olan daha büyüktür: {kesir(buyuk)}.",
                          "Negatif sayılarda mutlak değeri küçük olan, sayı doğrusunda daha sağdadır.", 3, "rasyonel_karsilastir")

    def s_rasyonel_siralama(self):
        x, y = self._negatif_kesir(), self._negatif_kesir()
        z = Fraction(self.rnd.randint(1, 5), self.rnd.randint(2, 7))
        if x is None or y is None or x == y or z.denominator == 1:
            return None
        k = sorted([x, y, z])
        yaz = lambda L: " < ".join(kesir(v) for v in L)
        return self.kayit("MAT.7.1.3", f"{kesir(x)}, {kesir(y)} ve {kesir(z)} sayılarının küçükten büyüğe sıralanışı hangisidir?",
                          f"{kesir(x)}, {kesir(y)}, {kesir(z)} kucukten buyuge?", yaz(k),
                          [(yaz([k[1], k[0], k[2]]), "Y26"), (yaz([k[2], k[1], k[0]]), "Y00")],
                          f"Ondalık olarak: {', '.join(f'{kesir(v)} = {devirli(v)}' for v in k)}. En küçük en soldaki negatif sayıdır.",
                          "Önce negatifleri ve pozitifleri ayır; negatiflerde mutlak değeri büyük olan daha küçüktür.", 3, "rasyonel_siralama")

    def s_rasyonel_toplama(self):
        x = self._negatif_kesir(6)
        c, d = self.rnd.randint(1, 5), self.rnd.randint(2, 6)
        if x is None or Fraction(c, d).denominator == 1:
            return None
        y = Fraction(c, d)
        dogru = kesir(x + y)
        yanlis = [(kesir(-(abs(x) + y)), "Y27"), (kesir(abs(x) + y), "Y27"), (ham(x.numerator + c, x.denominator + d) if x.numerator + c else "0", "Y02")]
        return self.kayit("MAT.7.1.4", f"({kesir(x)}) + {kesir(y)} işleminin sonucu nedir?", f"({kesir(x)}) + {kesir(y)} = ?", dogru, yanlis,
                          f"Paydaları eşitleyip işaretleri dikkate alarak toplarız: ({kesir(x)}) + {kesir(y)} = {dogru}.",
                          "Farklı işaretli iki sayıyı toplarken mutlak değeri büyük olanın işaretini alırsın.", 3, "rasyonel_toplama")

    def s_rasyonel_carpma(self):
        x = self._negatif_kesir(6)
        y = self._negatif_kesir(6) if self.rnd.random() < 0.5 else Fraction(self.rnd.randint(1, 5), self.rnd.randint(2, 6))
        if x is None or y is None or y.denominator == 1:
            return None
        dogru = kesir(x * y)
        yanlis = [(kesir(-(x * y)), "Y27"), (kesir(Fraction(x.numerator * y.numerator, x.denominator)), "Y23")]
        isaret = "pozitif" if x * y > 0 else "negatif"
        return self.kayit("MAT.7.1.4", f"({kesir(x)}) × ({kesir(y)}) işleminin sonucu nedir?", f"({kesir(x)}) x ({kesir(y)}) = ?", dogru, yanlis,
                          f"Paylar ve paydalar çarpılır; işaretler {'aynı' if isaret == 'pozitif' else 'farklı'} olduğu için sonuç {isaret} olur: {dogru}.",
                          "Çarpmada aynı işaretler pozitif, farklı işaretler negatif sonuç verir.", 3, "rasyonel_carpma")

    def s_sicaklik(self):
        t0 = -(self.rnd.randint(1, 9) + Fraction(self.rnd.randint(1, 9), 10))
        artis = self.rnd.randint(1, 12) + Fraction(self.rnd.choice([0, 5]), 10)
        son = t0 + artis
        if son == 0:
            return None
        dogru = ondalik(son, 1)
        yanlis = [(ondalik(t0 - artis, 1), "Y27"), (ondalik(-t0 + artis, 1), "Y27")]
        soru = f"Hava sıcaklığı sabah {ondalik(t0, 1)} °C idi. Öğlene kadar {ondalik(artis, 1)} °C arttı. Öğlen sıcaklık kaç °C oldu?"
        sms = f"Sabah {ondalik(t0, 1)} derece, {ondalik(artis, 1)} derece artti. Oglen kac derece?"
        return self.kayit("MAT.7.1.4", soru, sms, dogru, yanlis,
                          f"Artış toplama demektir: {ondalik(t0, 1)} + {ondalik(artis, 1)} = {dogru}.",
                          "Sayı doğrusunda sabahki sıcaklıktan başlayıp sağa doğru ilerle.", 3, "sicaklik")

    def s_rasyonel_oncelik(self):
        a, b, c, d, e, f = 1, self.rnd.randint(2, 6), 1, self.rnd.randint(2, 6), self.rnd.randint(1, 3), self.rnd.randint(2, 6)
        x, y, z = Fraction(a, b), Fraction(c, d), Fraction(e, f)
        if z.denominator == 1:
            return None
        dogru = kesir(x + y * z)
        return self.kayit("MAT.7.1.4", f"{kesir(x)} + {kesir(y)} × {kesir(z)} işleminin sonucu nedir?", f"{kesir(x)} + {kesir(y)} x {kesir(z)} = ?", dogru,
                          [(kesir((x + y) * z), "Y31"), (kesir(x * y + z), "Y00")],
                          f"Önce çarpma yapılır: {kesir(y)} × {kesir(z)} = {kesir(y * z)}. Sonra toplama: {kesir(x)} + {kesir(y * z)} = {dogru}.",
                          "Kesirlerde de işlem önceliği aynıdır: önce çarpma ve bölme.", 3, "rasyonel_oncelik")

    def s_oran(self):
        m, n = self.rnd.sample(range(1, 7), 2)
        if math.gcd(m, n) != 1:
            return None
        g = self.rnd.randint(2, 6)
        a, b = m * g, n * g
        dogru = kesir(Fraction(a, b))
        return self.kayit("MAT.7.1.5", f"Bir sınıfta {a} kız ve {b} erkek öğrenci vardır. Kız öğrenci sayısının erkek öğrenci sayısına oranı kaçtır?",
                          f"{a} kiz, {b} erkek. Kizlarin erkeklere orani?", dogru,
                          [(kesir(Fraction(b, a)), "Y29"), (str(abs(b - a)), "Y28"), (kesir(Fraction(a, a + b)), "Y04")],
                          f"Oran çarpımsal bir karşılaştırmadır: {a}/{b}. Pay ve paydayı {g} ile sadeleştiririz: {dogru}.",
                          "Oranda sıralama önemlidir: önce söylenen pay, sonra söylenen paydadır.", 3, "oran")

    def s_birim_oran(self):
        k = self.rnd.randint(2, 6)
        u = self.rnd.randint(8, 60)
        T = k * u
        urun = self.rnd.choice([("kg elma", "kg elma"), ("kg domates", "kg domates"), ("litre süt", "litre sut"), ("paket peynir", "paket peynir")])
        return self.kayit("MAT.7.1.5", f"{k} {urun[0]} {T} TL ise 1 {urun[0]} kaç TL'dir?", f"{k} {urun[1]} {T} TL. 1 {urun[1]} kac TL?", str(u),
                          [(str(T * k), "Y29"), (str(T - k), "Y28")],
                          f"Birim fiyat için toplam fiyat miktara bölünür: {T} ÷ {k} = {u} TL.",
                          "1 tanesinin fiyatını bulmak için toplamı kaç eş parçaya bölmelisin?", 2, "birim_oran")

    def s_denk_oran(self):
        b = self.rnd.randint(2, 9)
        a = self.rnd.randint(1, b - 1)
        if math.gcd(a, b) != 1:
            return None
        k = self.rnd.randint(2, 5)
        return self.kayit("MAT.7.1.5", f"{a}/{b} oranına denk olan oran hangisidir?", f"{a}/{b} oranina denk oran hangisi?", ham(a * k, b * k),
                          [(ham(a + k, b + k), "Y28"), (ham(b * k, a * k), "Y29"), (ham(a * k, b + k), "Y06")],
                          f"Denk oran, iki terimi aynı sayıyla çarparak bulunur: ({a} × {k})/({b} × {k}) = {a * k}/{b * k}.",
                          "Denk oranda iki terime de aynı sayıyla çarpma uygulanır, ekleme yapılmaz.", 2, "denk_oran")

    def s_oranti_sabiti(self):
        r = self.rnd.randint(2, 9)
        t1, t2 = sorted(self.rnd.sample(range(2, 9), 2))
        p1, p2 = r * t1, r * t2
        return self.kayit("MAT.7.1.6", f"Bir yazıcı {t1} dakikada {p1} sayfa, {t2} dakikada {p2} sayfa basıyor. Sayfa sayısı süre ile orantılı olduğuna göre yazıcı 1 dakikada kaç sayfa basar?",
                          f"{t1} dakikada {p1}, {t2} dakikada {p2} sayfa. 1 dakikada kac sayfa?", str(r),
                          [(str(p1 - t1), "Y28"), (ham(t1, p1), "Y29")],
                          f"Orantılı durumlarda oran sabittir: {p1}/{t1} = {p2}/{t2} = {r}. Yazıcı dakikada {r} sayfa basar.",
                          "İki durum için sayfa sayısının süreye oranını hesapla; aynı mı?", 2, "oranti_sabiti")

    def s_orantili_mi(self):
        a, k = self.rnd.randint(2, 6), self.rnd.randint(8, 30)
        b = self.rnd.randint(a + 1, a + 6)
        fark = a * k - a
        urun = self.rnd.choice([("kg elma", "kg elma"), ("kg un", "kg un"), ("litre süt", "litre sut"), ("metre kumaş", "metre kumas")])
        return self.kayit("MAT.7.1.6", f"{a} {urun[0]} {a * k} TL'dir. Fiyat miktar ile orantılı olduğuna göre {b} {urun[0]} kaç TL'dir?",
                          f"{a} {urun[1]} {a * k} TL. Fiyat orantili ise {b} {urun[1]} kac TL?", str(b * k),
                          [(str(b + fark), "Y28"), (str(a * k + b), "Y20")],
                          f"Orantılı durumda fiyatın miktara oranı sabittir: {a * k}/{a} = {k} TL. {b} × {k} = {b * k} TL. Aradaki farkı ({fark}) korumak oranı korumaz.",
                          "Farka değil, fiyatın miktara bölümüne bak; bu bölüm sabit kalmalı.", 3, "orantili_mi")

    def s_dogru_oranti(self):
        k, m = self.rnd.sample(range(2, 10), 2)
        u = self.rnd.randint(3, 25)
        T = k * u
        return self.kayit("MAT.7.1.7", f"{k} kalem {T} TL ise {m} kalem kaç TL'dir?", f"{k} kalem {T} TL. {m} kalem kac TL?", str(m * u),
                          [(str(T + (m - k)), "Y28"), (str(T * m), "Y20")],
                          f"Önce 1 kalemin fiyatı bulunur: {T} ÷ {k} = {u} TL. Sonra {m} kalem: {m} × {u} = {m * u} TL.",
                          "Önce 1 tanesinin fiyatını bul, sonra istenen sayıyla çarp.", 3, "dogru_oranti")

    def s_tarif(self):
        e = self.rnd.randint(2, 4)
        K = e * self.rnd.randint(2, 6)
        n = K * self.rnd.randint(2, 4) // 2
        dogru = Fraction(e * n, K)
        if dogru.denominator != 1 or n == K:
            return None
        return self.kayit("MAT.7.1.7", f"Bir tarifte {e} yumurta ile {K} kurabiye yapılıyor. Aynı tarifle {n} kurabiye için kaç yumurta gerekir?",
                          f"{e} yumurta ile {K} kurabiye. {n} kurabiye icin kac yumurta?", str(dogru.numerator),
                          [(str(e + (n - K)), "Y28"), (kesir(Fraction(K * n, e)), "Y29")],
                          f"Kurabiye sayısı ile yumurta sayısı doğru orantılıdır. {n}/{K} = {kesir(Fraction(n, K))} katı kurabiye için {e} × {kesir(Fraction(n, K))} = {dogru.numerator} yumurta gerekir.",
                          "Kurabiye sayısı kaç katına çıktı? Yumurta da aynı katına çıkar.", 3, "tarif")

    def s_olasilik(self):
        r, m = self.rnd.randint(1, 9), self.rnd.randint(1, 9)
        if r == m:
            return None
        n = r + m
        renk = self.rnd.choice([("kırmızı", "mavi", "kirmizi", "mavi"), ("sarı", "yeşil", "sari", "yesil"), ("beyaz", "siyah", "beyaz", "siyah")])
        return self.kayit("MAT.5.6.1", f"Bir torbada {r} {renk[0]} ve {m} {renk[1]} top vardır. Torbadan rastgele çekilen bir topun {renk[0]} olma olasılığı kaçtır?",
                          f"Torbada {r} {renk[2]}, {m} {renk[3]} top. {renk[2].capitalize()} cekme olasiligi?", ham(r, n),
                          [(ham(r, m), "Y04"), (ham(n, r), "Y03"), (ham(m, n), "Y35")],
                          f"Olasılık = istenen durum sayısı / tüm durum sayısı. Tüm toplar {r} + {m} = {n}, {renk[0]} toplar {r}: {r}/{n}.",
                          "Paydaya yalnızca diğer renkleri değil, torbadaki bütün topları yaz.", 2, "olasilik")

    def s_tumleyen(self):
        b = self.rnd.randint(3, 12)
        a = self.rnd.randint(1, b - 1)
        if 2 * a == b:
            return None
        return self.kayit("MAT.7.7.1", f"Bir olayın olma olasılığı {a}/{b} ise olmama olasılığı kaçtır?", f"Olma olasiligi {a}/{b}. Olmama olasiligi?", ham(b - a, b),
                          [(ham(a, b), "Y35"), (ham(b, a), "Y03"), (ham(b - a, a), "Y04")],
                          f"Bir olayın olma ve olmama olasılıklarının toplamı 1'dir: 1 - {a}/{b} = {b}/{b} - {a}/{b} = {b - a}/{b}.",
                          "Olma ve olmama olasılıklarını topladığında ne elde etmelisin?", 2, "tumleyen")

    def s_irrasyonel(self):
        n = self.rnd.choice([2, 3, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20])
        kare = self.rnd.choice([4, 9, 16, 25, 36, 49, 64, 81, 100])
        ab = self.rnd.randint(10, 98)
        tuzaklar = [(f"√{kare}", "Y34"), (f"0,{str(ab) * 3}...", "Y34"), (self.rnd.choice(["22/7", "3,14"]), "Y34")]
        govde = self._liste([f"√{n}"] + [t[0] for t in tuzaklar])
        return self.kayit("MAT.8.1.3", f"{govde} sayılarından hangisi irrasyoneldir?", f"{govde.replace('√', 'kok')}: hangisi irrasyonel?", f"√{n}", tuzaklar,
                          f"{n} bir tam kare olmadığı için √{n} iki tam sayının oranı olarak yazılamaz; irrasyoneldir. √{kare} = {int(kare ** 0.5)}, devirli ondalıklar ve kesirler ise rasyoneldir.",
                          "Kökün içindeki sayı tam kare mi? Devirli ondalık kesre çevrilebilir mi?", 3, "irrasyonel")

    # ------------------------------------------------------------ 0.3: kolay (zorluk 1) şablonlar

    def k_yarim(self):
        n = self.rnd.choice([2, 4, 6, 8, 10, 12, 14, 16, 18, 20])
        nesne, ek1, ek2 = self.rnd.choice([("elma", "nın", "dır"), ("ceviz", "in", "dir"), ("bilye", "nin", "dir"), ("kalem", "in", "dir"), ("yumurta", "nın", "dır")])
        return self.kayit("MAT.2.1.7", f"{n} {nesne}{ek1} yarısı kaç {nesne}{ek2}?",
                          f"{n} {ascii_sms(nesne)} yarisi kac?", str(n // 2), [(str(n * 2), "Y20"), (str(n - 2), "Y12")],
                          f"Yarısı, iki eş parçadan biridir: {n} ÷ 2 = {n // 2}.", "İki eş gruba ayırıp bir grubu say.", 1, "kolay_yarim")

    def k_pay_payda(self):
        b = self.rnd.randint(2, 12)
        a = self.rnd.randint(1, b - 1)
        sor_pay = self.rnd.random() < 0.5
        ne = "payı" if sor_pay else "paydası"
        dogru, ters = (a, b) if sor_pay else (b, a)
        return self.kayit("MAT.3.1.11", f"{a}/{b} kesrinin {ne} kaçtır?", f"{a}/{b} kesrinin {ascii_sms(ne)} kac?", str(dogru),
                          [(str(ters), "Y03"), (str(a + b), "Y00")],
                          f"Kesir çizgisinin üstündeki sayı pay, altındaki sayı paydadır. {a}/{b} kesrinin {ne} {dogru}.",
                          "Pay üstte, payda altta yazılır.", 1, "kolay_pay_payda")

    def k_esit_payda(self):
        b = self.rnd.randint(3, 9)
        a, c = self.rnd.randint(1, b - 2), 1
        if a + c >= b:
            return None
        return self.kayit("MAT.4.1.11", f"{a}/{b} + {c}/{b} kaçtır?", f"{a}/{b} + {c}/{b} = ?", ham(a + c, b),
                          [(ham(a + c, 2 * b), "Y02"), (ham(a * c, b), "Y00")],
                          f"Paydalar eşit, paylar toplanır: {a} + {c} = {a + c}. Sonuç {a + c}/{b}.",
                          "Payda aynı kalır, yalnızca payları topla.", 1, "kolay_esit_payda")

    def k_cokluk(self):
        q = self.rnd.choice([2, 3, 4, 5])
        n = q * self.rnd.randint(2, 6)
        return self.kayit("MAT.4.1.10", f"{n} sayısının 1/{q}'i kaçtır?".replace("1/2'i", "1/2'si").replace("1/3'i", "1/3'ü").replace("1/4'i", "1/4'ü"),
                          f"{n} sayisinin 1/{q} kadari kac?", str(n // q), [(str(n * q), "Y20"), (str(n - q), "Y12")],
                          f"1/{q} kadarını bulmak için {q} eş parçaya böleriz: {n} ÷ {q} = {n // q}.",
                          f"{n} tane nesneyi {q} eş gruba ayırdığını düşün.", 1, "kolay_cokluk")

    def k_onda(self):
        a = self.rnd.randint(1, 9)
        return self.kayit("MAT.5.1.3", f"{a}/10 kesrinin ondalık gösterimi nedir?", f"{a}/10 ondalik olarak?", f"0,{a}",
                          [(f"0,0{a}", "Y21"), (f"{a},10", "Y08")],
                          f"Paydası 10 olan kesirde pay onda birler basamağına yazılır: {a}/10 = 0,{a}.",
                          "Paydası 10 ise virgülden sonra bir basamak olur.", 1, "kolay_onda")

    def k_yuzde_kesir(self):
        p, f = self.rnd.choice([(50, "1/2"), (25, "1/4"), (75, "3/4"), (10, "1/10"), (20, "1/5"), (100, "1")])
        return self.kayit("MAT.5.1.3", f"%{p} hangi kesre eşittir?", f"%{p} hangi kesre esit?", f,
                          [(ham(1, p) if p != 100 else "1/100", "Y09"), (ham(p, 10), "Y21")],
                          f"%{p} = {p}/100. Sadeleştirince {f} olur.",
                          "Yüzde, paydası 100 olan bir kesirdir.", 1, "kolay_yuzde_kesir")

    def k_bolunebilme(self):
        k = self.rnd.choice([2, 5, 10])
        n = self.rnd.randint(10, 99) * 10 + (self.rnd.choice([0, 2, 4, 6, 8]) if k == 2 else (self.rnd.choice([0, 5]) if k == 5 else 0))
        yanlis = []
        for son in [1, 3, 7, 9]:
            m = n - n % 10 + son
            yanlis.append(str(m))
        yanlis = yanlis[:3]
        govde = self._liste([str(n)] + yanlis)
        return self.kayit("MAT.6.1.2", f"{govde} sayılarından hangisi {k} ile tam bölünür?", f"{govde}: hangisi {k} ile bolunur?", str(n),
                          [(y, "Y32") for y in yanlis],
                          f"{k} ile bölünebilme için son basamağa bakılır. {n} sayısının son basamağı {n % 10}.",
                          f"{k} ile bölünen sayıların son basamağı ne olabilir?", 1, "kolay_bolunebilme", dolgu=False)

    def k_islem_onceligi(self):
        a, b, c = self.rnd.randint(1, 9), self.rnd.randint(2, 5), self.rnd.randint(2, 5)
        return self.kayit("MAT.5.2.2", f"{a} + {b} × {c} kaçtır?", f"{a} + {b} x {c} = ?", str(a + b * c),
                          [(str((a + b) * c), "Y31"), (str(a * b + c), "Y31")],
                          f"Önce çarpma: {b} × {c} = {b * c}. Sonra {a} + {b * c} = {a + b * c}.",
                          "Önce çarpmayı yap.", 1, "kolay_islem_onceligi")

    def k_olasilik(self):
        n = self.rnd.randint(2, 9)
        renk = self.rnd.choice(["mavi", "kırmızı", "sarı"])
        kesin = self.rnd.random() < 0.5
        istenen = renk if kesin else "yeşil"
        return self.kayit("MAT.5.6.1", f"Torbada yalnızca {n} {renk} top var. Torbadan {istenen} top çekme olasılığı kaçtır?",
                          f"Torbada sadece {n} {ascii_sms(renk)} top var. {ascii_sms(istenen).capitalize()} cekme olasiligi?", "1" if kesin else "0",
                          [("0" if kesin else "1", "Y35"), ("1/2", "Y00"), (ham(1, n), "Y04")],
                          "Bütün toplar aynı renkte olduğu için bu olay kesindir: olasılık 1." if kesin else "Torbada yeşil top yok, bu olay imkânsızdır: olasılık 0.",
                          "Olay kesin mi, imkânsız mı, yoksa ikisinin arasında mı?", 1, "kolay_olasilik")

    def k_ondalik_toplama(self):
        a, b = self.rnd.randint(1, 8), self.rnd.randint(1, 8)
        if a + b >= 10:
            return None
        return self.kayit("MAT.6.1.7", f"0,{a} + 0,{b} kaçtır?", f"0,{a} + 0,{b} = ?", f"0,{a + b}",
                          [(f"0,{a}{b}", "Y21"), (f"0,0{a + b}", "Y21")],
                          f"Onda birler toplanır: {a} + {b} = {a + b}. Sonuç 0,{a + b}.",
                          "Virgülleri alt alta yaz ve topla.", 1, "kolay_ondalik_toplama")

    def k_dogal_kesir_carpma(self):
        b = self.rnd.randint(3, 9)
        n = self.rnd.randint(2, b - 1)
        return self.kayit("MAT.6.1.7", f"{n} × 1/{b} kaçtır?", f"{n} x 1/{b} = ?", ham(n, b),
                          [(ham(1, n * b), "Y23"), (ham(n, n * b), "Y23")],
                          f"{n} tane 1/{b} toplanır: 1/{b} + ... + 1/{b} = {n}/{b}.",
                          "Doğal sayıyla çarpınca payı çarparsın, payda aynı kalır.", 1, "kolay_dogal_kesir_carpma")

    def k_negatif(self):
        a, b = self.rnd.sample(range(1, 10), 2)
        return self.kayit("MAT.7.1.3", f"-{a} ile -{b} sayılarından hangisi daha büyüktür?", f"-{a} mi buyuk -{b} mi?", f"-{min(a, b)}",
                          [(f"-{max(a, b)}", "Y26"), ("İkisi eşittir", "Y00")],
                          f"Negatif sayılarda sıfıra yakın olan büyüktür: -{min(a, b)} > -{max(a, b)}.",
                          "Sıcaklığı düşün: -2 derece mi daha soğuk, -8 derece mi?", 1, "kolay_negatif")

    def k_mutlak(self):
        a = self.rnd.randint(1, 20)
        return self.kayit("MAT.7.1.1", f"|-{a}| kaçtır?", f"|-{a}| = ?", str(a), [(f"-{a}", "Y27"), ("0", "Y00")],
                          f"Mutlak değer sıfıra uzaklıktır: -{a} sıfırdan {a} birim uzaktadır.", "Uzaklık negatif olmaz.", 1, "kolay_mutlak")

    def k_oran(self):
        a, b = self.rnd.sample(range(1, 10), 2)
        if math.gcd(a, b) != 1 or b == 1:
            return None
        return self.kayit("MAT.7.1.5", f"Bir kutuda {a} kırmızı ve {b} mavi kalem var. Kırmızı kalemlerin mavi kalemlere oranı kaçtır?",
                          f"{a} kirmizi, {b} mavi kalem. Kirmizi/mavi orani?", ham(a, b), [(ham(b, a), "Y29"), (ham(a, a + b), "Y04")],
                          f"Oran, önce söylenenin sonra söylenene bölümüdür: {a}/{b}.", "Kırmızı paya, mavi paydaya yazılır.", 1, "kolay_oran")

    def k_birim_fiyat(self):
        u, n = self.rnd.randint(2, 15), self.rnd.randint(2, 5)
        return self.kayit("MAT.7.1.7", f"1 defter {u} TL ise {n} defter kaç TL'dir?", f"1 defter {u} TL. {n} defter kac TL?", str(u * n),
                          [(str(u + n), "Y28"), (str(u * (n - 1)), "Y20")],
                          f"Her defter {u} TL: {n} × {u} = {u * n} TL.", "Defter sayısı kaç katına çıktı?", 1, "kolay_birim_fiyat")

    def hepsi(self, adet: int):
        sablonlar = [
            self.s_yarim_ceyrek, self.s_birim_kesir, self.s_boyali_kesir, self.s_birim_karsilastir,
            self.s_esit_payda_karsilastir, self.s_cokluk_kesri, self.s_esit_payda_toplama,
            lambda: self.s_esit_payda_toplama(problem=True), self.s_bilesik_tamli, self.s_tamli_bilesik,
            self.s_genisletme, self.s_sadelestirme, self.s_ondalik, self.s_yuzde_baglam,
            self.s_ondalik_karsilastir, self.s_kesir_ondalik_karsilastir, self.s_dogal_problem,
            self.s_carpan, self.s_ebob, self.s_basamak, self.s_kesir_bolme, self.s_yuzde_hesap,
            self.s_yarim_ceyrek_kesir, lambda: self.s_genisletme("MAT.5.1.3"),
            # 0.2: önceki şablonların ürettiği sorular değişmesin diye yeniler sona eklendi
            self.s_farkli_payda, lambda: self.s_farkli_payda("-"), lambda: self.s_farkli_payda(problem=True),
            self.s_kesir_carpma, self.s_kesirle_bolme, self.s_carpma_buyutur, self.s_ondalik_toplama, self.s_ondalik_carpma,
            self.s_bolunebilme, self.s_asal, self.s_asal_carpan, self.s_islem_onceligi,
            self.s_sayi_dogrusu, self.s_mutlak, self.s_devirli, self.s_devirli_kesir, self.s_rasyonel_karsilastir,
            self.s_rasyonel_siralama, self.s_rasyonel_toplama, self.s_rasyonel_carpma, self.s_sicaklik, self.s_rasyonel_oncelik,
            self.s_oran, self.s_birim_oran, self.s_denk_oran, self.s_oranti_sabiti, self.s_orantili_mi,
            self.s_dogru_oranti, self.s_tarif, self.s_olasilik, self.s_tumleyen, self.s_irrasyonel,
            # 0.3: kolay (zorluk 1) şablonlar
            self.k_yarim, self.k_pay_payda, self.k_esit_payda, self.k_cokluk, self.k_onda, self.k_yuzde_kesir,
            self.k_bolunebilme, self.k_islem_onceligi, self.k_olasilik, self.k_ondalik_toplama, self.k_dogal_kesir_carpma,
            self.k_negatif, self.k_mutlak, self.k_oran, self.k_birim_fiyat,
        ]
        out = []
        for s in sablonlar:
            n, deneme = 0, 0
            while n < adet and deneme < adet * 30:
                deneme += 1
                k = s()
                if k:
                    out.append(k)
                    n += 1
        return out


# ---------------------------------------------------------------- doğrulama


def dogrula(kayitlar):
    """Şablon sorularında cevapları bağımsız olarak yeniden hesaplar."""
    hata = 0
    for k in kayitlar:
        s, c = k["soru"], k["dogru_cevap"]
        m = re.match(r"(\d+)/(\d+) \+ (\d+)/(\d+) işlemi", s)
        if m and m.group(2) == m.group(4):
            a, n, b, _ = map(int, m.groups())
            hata += Fraction(*map(int, c.split("/"))) != Fraction(a + b, n)
        m = re.match(r"(\d+) TL'nin %(\d+)'", s)
        if m:
            hata += int(c) != int(m.group(1)) * int(m.group(2)) // 100
        m = re.match(r"(\d+)/(\d+) kesrinin ondalık", s)
        if m:
            hata += abs(float(c.replace(",", ".")) - int(m.group(1)) / int(m.group(2))) > 1e-9
        m = re.match(r"(\d+)/(\d+) bileşik kesrinin", s)
        if m:
            p, q = map(int, m.groups())
            w, r = c.split(" tam ")[0], c.split(" tam ")[1].split("/")[0]
            hata += int(w) * q + int(r) != p
        m = re.match(r"(\d+) ile (\d+) sayılarının en büyük ortak", s)
        if m:
            hata += int(c) != math.gcd(int(m.group(1)), int(m.group(2)))
        hata += dogrula_02(k)
        for y in k["yanlis_secenekler"]:
            hata += y["cevap"] == c or (deger(c) is not None and deger(y["cevap"]) == deger(c))
    return hata


def _fr(t: str) -> Fraction:
    """'-3/4', '5/6', '2' biçimlerini Fraction'a çevirir (dogrula_02 için, deger()'den bağımsız)."""
    t = t.strip().strip("()")
    if "/" in t:
        p, q = t.split("/")
        return Fraction(int(p), int(q))
    return Fraction(t.replace(",", "."))


def dogrula_02(k) -> int:
    """0.2 şablonlarının cevaplarını soru metninden yeniden hesaplar. Hatalı kayıt için 1 döner."""
    s, c, sab = k["soru"], k["dogru_cevap"], k["sablon"]
    K = r"\(?(-?\d+(?:/\d+)?)\)?"
    if sab in ("farkli_payda_toplama", "farkli_payda_cikarma", "kesir_carpma", "kesirle_bolme", "rasyonel_toplama", "rasyonel_carpma"):
        m = re.match(K + r" ([+\-×÷]) " + K + " işlemi", s)
        x, op, y = _fr(m.group(1)), m.group(2), _fr(m.group(3))
        return _fr(c) != {"+": x + y, "-": x - y, "×": x * y, "÷": x / y}[op]
    if sab == "farkli_payda_problem":
        a, b = re.findall(r"(\d+/\d+) kadarını", s)[0], re.findall(r"(\d+/\d+) kadarını", s)[1] if s.count("kadarını") > 1 else re.search(r" (\d+/\d+) kadarını sürdü\. İkisi", s).group(1)
        return _fr(c) != _fr(a) + _fr(b)
    if sab == "rasyonel_oncelik":
        x, y, z = (_fr(t) for t in re.match(r"(\d+/\d+) \+ (\d+/\d+) × (\d+/\d+)", s).groups())
        return _fr(c) != x + y * z
    if sab == "islem_onceligi":
        a, b, cc = map(int, re.match(r"(\d+) \+ (\d+) × (\d+)", s).groups())
        return int(c) != a + b * cc
    if sab == "carpma_buyutur":
        n = int(re.search(r"sonucu (\d+) sayısından", s).group(1))
        sec = [c] + [y["cevap"] for y in k["yanlis_secenekler"]]
        hesap = lambda e: (lambda m: {"×": int(m[1]) * _fr(m[3]), "÷": int(m[1]) / _fr(m[3]), "+": int(m[1]) + _fr(m[3])}[m[2]])(re.match(r"(\d+) ([×÷+]) (\d+(?:/\d+)?)", e))
        return not (hesap(c) < n and all(hesap(e) >= n for e in sec[1:]))
    if sab in ("ondalik_toplama",):
        a, b = re.search(r"önce ([\d,]+) km, sonra ([\d,]+) km", s).groups()
        return _fr(c) != _fr(a) + _fr(b)
    if sab == "ondalik_carpma":
        a, b = re.match(r"([\d,]+) × ([\d,]+)", s).groups()
        return _fr(c) != _fr(a) * _fr(b)
    if sab == "bolunebilme":
        kk = int(re.search(r"hangisi (\d+) ile", s).group(1))
        return int(c) % kk != 0 or any(int(y["cevap"]) % kk == 0 for y in k["yanlis_secenekler"])
    if sab == "asal":
        asal = lambda n: n > 1 and all(n % i for i in range(2, int(n ** 0.5) + 1))
        return not asal(int(c)) or any(asal(int(y["cevap"])) for y in k["yanlis_secenekler"])
    if sab == "asal_carpan":
        n = int(re.match(r"(\d+) sayısının", s).group(1))
        L = [int(t) for t in c.split(", ")]
        asal = lambda v: v > 1 and all(v % i for i in range(2, int(v ** 0.5) + 1))
        m = n
        for p in L:
            while m % p == 0:
                m //= p
        return m != 1 or not all(asal(p) for p in L)
    if sab == "sayi_dogrusu":
        f = _fr(re.match(r"(-?\d+/\d+) sayısı", s).group(1))
        lo, hi = map(int, re.match(r"(-?\d+) ile (-?\d+)", c).groups())
        return not (lo < f < hi and hi - lo == 1)
    if sab == "mutlak":
        return _fr(c) != abs(_fr(re.match(r"\|(-?\d+/\d+)\|", s).group(1)))
    if sab == "devirli":
        f = _fr(re.match(r"(\d+/\d+) kesrinin", s).group(1))
        return c != devirli(f) or not c.endswith("...")
    if sab == "devirli_kesir":
        g = re.match(r"0,(\d+)\.\.\.", s).group(1)
        d = len(set([g[i:i + 2] for i in range(0, len(g) - 1, 2)])) == 1 and len(set(g)) > 1 and 2 or 1
        devir = g[:d]
        return _fr(c) != Fraction(int(devir), 10 ** d - 1)
    if sab == "rasyonel_karsilastir":
        x, y = (_fr(t) for t in re.match(r"(-?\d+/\d+) ile (-?\d+/\d+)", s).groups())
        return _fr(c) != max(x, y)
    if sab == "rasyonel_siralama":
        L = [_fr(t) for t in re.match(r"(-?\d+/\d+), (-?\d+/\d+) ve (-?\d+/\d+)", s).groups()]
        return [_fr(t) for t in c.split(" < ")] != sorted(L)
    if sab == "sicaklik":
        t0, ar = re.search(r"sabah (-[\d,]+) °C idi\. Öğlene kadar ([\d,]+) °C", s).groups()
        return _fr(c) != _fr(t0) + _fr(ar)
    if sab == "oran":
        a, b = map(int, re.search(r"(\d+) kız ve (\d+) erkek", s).groups())
        return _fr(c) != Fraction(a, b)
    if sab == "birim_oran":
        n, T = map(int, re.match(r"(\d+) .*? (\d+) TL ise", s).groups())
        return int(c) * n != T
    if sab == "denk_oran":
        a = _fr(re.match(r"(\d+/\d+) oranına", s).group(1))
        return _fr(c) != a or any(_fr(y["cevap"]) == a for y in k["yanlis_secenekler"])
    if sab == "oranti_sabiti":
        t1, p1, t2, p2 = map(int, re.search(r"(\d+) dakikada (\d+) sayfa, (\d+) dakikada (\d+) sayfa", s).groups())
        return Fraction(p1, t1) != Fraction(p2, t2) or int(c) != Fraction(p1, t1)
    if sab == "orantili_mi":
        a, T, b = map(int, re.match(r"(\d+) .*? (\d+) TL'dir\. .*? (\d+) ", s).groups())
        return Fraction(int(c), b) != Fraction(T, a)
    if sab == "dogru_oranti":
        k1, T, m = map(int, re.match(r"(\d+) kalem (\d+) TL ise (\d+) kalem", s).groups())
        return Fraction(int(c), m) != Fraction(T, k1)
    if sab == "tarif":
        e, K_, n = map(int, re.match(r"Bir tarifte (\d+) yumurta ile (\d+) kurabiye.*? (\d+) kurabiye için", s).groups())
        return Fraction(int(c), n) != Fraction(e, K_)
    if sab == "olasilik":
        r, m = map(int, re.search(r"(\d+) \w+ ve (\d+) \w+ top", s).groups())
        return _fr(c) != Fraction(r, r + m)
    if sab == "tumleyen":
        return _fr(c) != 1 - _fr(re.search(r"olasılığı (\d+/\d+) ise", s).group(1))
    if sab == "irrasyonel":
        n = int(c[1:])
        kok_tam = lambda v: int(v ** 0.5) ** 2 == v
        diger = [y["cevap"] for y in k["yanlis_secenekler"]]
        return kok_tam(n) or not all(d.startswith("0,") or "/" in d or d == "3,14" or (d.startswith("√") and kok_tam(int(d[1:]))) for d in diger)
    return 0


# ---------------------------------------------------------------- Matematik.ai ipuçları

# Matematik.ai sorularında ipucu yok. Öğrenci takıldığında verilecek, cevabı söylemeyen kazanım düzeyinde yönlendirme.
KAZANIM_IPUCU = {
    "MAT.2.1.7": "Bir bütün iki yarım, dört çeyrek eder. Bütünü önce ikiye, sonra dörde böldüğünü düşün.",
    "MAT.3.1.9": "Alttaki sayı bütünün kaç eş parçaya bölündüğünü, üstteki sayı kaç parça alındığını gösterir.",
    "MAT.3.1.10": "Birim kesirde pay 1'dir; payda bütünün kaç eş parçaya bölündüğünü söyler.",
    "MAT.3.1.11": "Pay alınan parça sayısı, payda bütündeki eş parça sayısıdır. Parçalar eş mi, kontrol et.",
    "MAT.4.1.6": "Pay paydadan büyükse kesir bir bütünden büyüktür. Payı paydaya bölünce bölüm tam kısım, kalan yeni paydır.",
    "MAT.4.1.7": "Denk kesir için pay ve paydayı aynı sayıyla çarp ya da aynı sayıya böl; sayı eklemek denk kesir vermez.",
    "MAT.4.1.8": "Birim kesirlerde payda büyüdükçe parçalar küçülür.",
    "MAT.4.1.9": "Paydalar eşitse parçalar aynı büyüklüktedir; payı büyük olan kesir büyüktür.",
    "MAT.4.1.10": "Bir çokluğun 1/b kadarı için b eş gruba böl; a/b kadarı için bir grubu a ile çarp.",
    "MAT.4.1.11": "Paydalar eşitse payda aynı kalır, yalnızca paylar toplanır ya da çıkarılır.",
    "MAT.4.1.12": "Önce bütünün ne olduğunu belirle. Paydası eşit kesirleri toplarken payda değişmez.",
    "MAT.5.1.2": "Problemde verilenleri ve isteneni ayrı ayrı yaz. Hangi işlemin gerektiğine karar verip adım adım ilerle.",
    "MAT.5.1.3": "Kesri paydası 10 ya da 100 olacak biçimde genişlet; böylece ondalık ve yüzde gösterimine geçebilirsin.",
    "MAT.5.1.4": "Karşılaştırmak için hepsini aynı gösterime çevir: hepsini ondalık ya da hepsini paydası eşit kesir yap.",
    "MAT.5.2.2": "Önce parantez, sonra çarpma ve bölme, en son toplama ve çıkarma yapılır.",
    "MAT.5.6.1": "Olasılık 0 ile 1 arasındadır. İstenen durum sayısını tüm durum sayısına böl.",
    "MAT.6.1.1": "Bir sayının çarpanları onu tam böler; katları ise o sayının doğal sayılarla çarpımıdır.",
    "MAT.6.1.2": "2, 5 ve 10 için son basamağa, 4 için son iki basamağa, 3 ve 9 için rakamlar toplamına bak.",
    "MAT.6.1.3": "Asal sayı yalnızca 1'e ve kendisine bölünür. Sayıyı en küçük asaldan başlayarak bölmeye devam et.",
    "MAT.6.1.4": "Ortak bölen iki sayıyı da böler; ortak kat iki sayının da katıdır. Hangisinin sorulduğuna dikkat et.",
    "MAT.6.1.5": "Virgülden sonraki ilk basamak onda birler, ikinci basamak yüzde birler basamağıdır.",
    "MAT.6.1.6": "Kesir çizgisi bölme demektir: a/b = a ÷ b.",
    "MAT.6.1.7": "Toplama ve çıkarmada paydaları eşitle; çarpmada pay ve paydaları çarp; bölmede ikinci kesri ters çevirip çarp.",
    "MAT.7.1.1": "Rasyonel sayılar a/b biçiminde yazılabilir. Sayı doğrusunda negatifler sıfırın solundadır.",
    "MAT.7.1.2": "Payı paydaya böl. Kalanlar tekrar ediyorsa basamaklar da tekrar eder; bu devirli ondalıktır.",
    "MAT.7.1.3": "Sayı doğrusunda sağdaki sayı büyüktür. Negatiflerde sıfıra yakın olan daha büyüktür.",
    "MAT.7.1.4": "İşaret kurallarını ve işlem önceliğini birlikte uygula. Farklı işaretlileri toplarken büyük mutlak değerin işaretini al.",
    "MAT.7.1.5": "Oran çarpımsal bir karşılaştırmadır. Hangi niceliğin paya yazılacağına dikkat et; farka bakma.",
    "MAT.7.1.6": "İki nicelik orantılıysa bölümleri her durumda aynıdır. Bu sabiti bul.",
    "MAT.7.1.7": "Önce birim değeri (1 tanesini) bul, sonra istenen miktarla çarp.",
    "MAT.7.7.1": "Bir olayın olma ve olmama olasılıklarının toplamı 1'dir.",
    "MAT.8.1.3": "a/b biçiminde yazılabilen sayılar rasyoneldir. Kökün içindeki sayı tam kare değilse kök irrasyoneldir.",
}


# ---------------------------------------------------------------- Matematik.ai yanlış şık etiketleme

def _sayilar(metin: str):
    """Metindeki kesir, ondalık ve tam sayıları Fraction olarak döner."""
    out = []
    for m in re.finditer(r"(?<![\d,/])(-?\d+)\s*/\s*(\d+)|(-?\d+,\d+)|(?<![\d,/])(-?\d+)(?![\d,/])", metin.replace("−", "-")):
        try:
            if m.group(1):
                out.append(Fraction(int(m.group(1)), int(m.group(2))))
            elif m.group(3):
                out.append(Fraction(m.group(3).replace(",", ".")))
            else:
                out.append(Fraction(int(m.group(4))))
        except (ValueError, ZeroDivisionError):
            pass
    return out


def mai_yanilgi(kazanim: str, soru: str, dogru: str, yanlis: str):
    """Matematik.ai yanlış şıkkı için kurala dayalı yanılgı kodu. (kod, yöntem) döner; bulunamazsa (None, neden)."""
    dv, yv = deger_oku(dogru)[0], deger_oku(yanlis)[0]
    if dv is None or yv is None:
        return None, "kavramsal_ifade" if len(yanlis) > 25 else "sayisal_olmayan"
    if yv == dv:
        return None, "esit_deger"
    olasilik = kazanim in ("MAT.5.6.1", "MAT.7.7.1")
    if dv != 0 and yv == 1 / dv:
        return "Y03", "kural:ters"
    if yv == -dv:
        return "Y27", "kural:isaret"
    if 0 < dv < 1 and yv == 1 - dv:
        return ("Y35" if olasilik else "Y16"), "kural:tumleyen"
    if dv != 0 and yv / dv in (10, 100, 1000, Fraction(1, 10), Fraction(1, 100), Fraction(1, 1000)):
        return "Y21", "kural:basamak"
    sayilar = _sayilar(soru)
    kesirler = [x for x in sayilar if x.denominator != 1 and x > 0]
    tamlar = [x for x in sayilar if x.denominator == 1 and x > 1]
    for i, x in enumerate(kesirler):
        for z in kesirler[i + 1:]:
            if yv == Fraction(x.numerator + z.numerator, x.denominator + z.denominator):
                return "Y02", "kural:pay_payda_toplama"
    # "n sayısının a/b'si" kalıbı
    for f in kesirler:
        for n in tamlar:
            if dv == n * f:
                if f.numerator != 1 and yv == n / f.denominator:
                    return "Y37", "kural:yalniz_birim_kesir"
                if yv == n * f.denominator / f.numerator:
                    return "Y03", "kural:kesri_ters_kullanma"
                if yv in (n * f.denominator, n * f.numerator, n - f.numerator, n + f.numerator):
                    return "Y12", "kural:bolme_yerine_carpma"
    # yüzde kalıbı
    yuzdeler = [Fraction(int(m), 100) for m in re.findall(r"%\s*(\d+)", soru)]
    for p in yuzdeler:
        for n in tamlar:
            if dv == n * p and yv in (n * p * 100, n / (p * 100), n - p * 100, n * (1 - p)):
                return "Y15", "kural:yuzde_hesap"
    if dv.denominator == 1 and yv.denominator == 1 and dv >= 3 and abs(yv - dv) == 1 and not olasilik:
        return "Y36", "kural:bir_eksik_fazla"
    return None, "kodlanmadi_sayisal"


# ---------------------------------------------------------------- açık uçlu

# Seçeneksiz sorulunca anlamı değişen şablonlar: cevap bir işlem (carpma_buyutur) ya da
# birden çok doğru cevap var (denk_oran: 1/2'ye denk her oran doğru olur).
ACIK_DISI_SABLON = {"carpma_buyutur", "denk_oran"}


def cevap_bicimi(soru: str, dogru: str) -> str:
    """Açık uçlu sorulduğunda hangi cevap biçiminin kabul edileceği (cevap_kontrol.esdeger_mi'nin bicim değeri)."""
    s = soru.lower()
    if deger_oku(dogru)[0] is None:
        return "metin"
    if ("paydası" in s and "denk" in s) or "genişlet" in s:
        return "metin"  # belirli bir paydayla yazılması isteniyor
    if "bileşik kesir olarak" in s:
        return "bilesik"
    if "en sade" in s or "sadeleştir" in s:
        return "sade"
    if "tam sayılı kesir" in s:
        return "tamli"
    if re.search(r"ondalık (gösterim|olarak|sayı)", s) or "devirli" in s and "kesir gösterimi" not in s:
        return "ondalik"
    if re.search(r"yüzde kaç|yüzde olarak|yüzdesi", s):
        return "yuzde"
    if re.search(r"kesir gösterimi|hangi kesre|kesirle (nasıl|ifade|yaz)|kesir olarak|bileşik kesir olarak", s):
        return "kesir"
    return "serbest"


def kabul_listesi(dogru: str, bicim: str):
    v, _ = deger_oku(dogru)
    L = [dogru]
    if v is None or bicim == "metin":
        return L
    sade = f"{v.numerator}/{v.denominator}" if v.denominator != 1 else str(v.numerator)
    ond = None
    q = v.denominator
    while q % 2 == 0:
        q //= 2
    while q % 5 == 0:
        q //= 5
    if q == 1:
        ond = ondalik(v, 6)
    else:
        ond = devirli(v)
    if bicim in ("serbest", "kesir", "sade"):
        L.append(sade)
    ondalik_cevap = bool(re.fullmatch(r"-?\d+,\d+", dogru))
    if bicim in ("serbest", "ondalik") and ond:
        L += [ond, ond.replace(",", ".")]
    if bicim in ("serbest", "tamli") and abs(v) > 1 and v.denominator != 1 and not ondalik_cevap:
        L.append(tamli(v.numerator, v.denominator) if v > 0 else "-" + tamli(-v.numerator, v.denominator))
    if bicim == "yuzde":
        L.append(f"yüzde {ondalik(v * 100, 2)}")
    if bicim in ("serbest", "kesir", "sade", "tamli") and v.denominator != 1 and not ondalik_cevap:
        L.append(kesir_soz(v))
    out = []
    for x in L:
        if x and x not in out:
            out.append(x)
    return out


def acik_uclu_ekle(k):
    """Kayda açık uçlu kullanım alanlarını ekler (seçenekler gösterilmeden sorulduğunda)."""
    soru, dogru = k["soru"], k["dogru_cevap"]
    v, _ = deger_oku(dogru)
    if k["id"].startswith("mai"):
        uygun = v is not None and not k.get("gorsel_gerekli") and not re.search(r"hangi|aşağıdaki|seçenek|ifadelerden", soru.lower())
    else:
        uygun = k.get("sablon") not in ACIK_DISI_SABLON and "aşağıdaki" not in soru.lower()
    bicim = cevap_bicimi(soru, dogru)
    k["acik_uclu_uygun"] = uygun
    k["cevap_bicimi"] = bicim if uygun else None
    k["cevap_degeri"] = (f"{v.numerator}/{v.denominator}" if v is not None and v.denominator != 1 else (str(v.numerator) if v is not None else None))
    k["kabul_edilen_cevaplar"] = kabul_listesi(dogru, bicim) if uygun else []
    k["metin_kanali_uygun"] = not k.get("gorsel_gerekli")  # görselli sorular SMS ve telefonda sorulamaz
    return k


# ---------------------------------------------------------------- Matematik.ai


def latex_duz(s: str) -> str:
    if not s:
        return s
    s = s.replace("{,}", ",").replace("\\;", " ").replace("\\,", " ").replace("\\!", "").replace("\\ ", " ")
    s = re.sub(r"\\(?:text|mathbf|mathrm)\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\overline\{([^{}]+)\}", lambda m: "".join(ch + "\u0305" for ch in m.group(1)), s)  # devirli: 0,3̅
    s = re.sub(r"\\d?frac\{([^{}]+)\}\{([^{}]+)\}", r"\1/\2", s)
    s = s.replace("\\(", "").replace("\\)", "").replace("\\cdot", "·").replace("\\times", "×").replace("\\%", "%")
    for k, v in {"\\div": "÷", "\\le": "≤", "\\ge": "≥", "\\square": "□", "\\blacksquare": "■", "\\triangle": "△",
                 "\\Delta": "Δ", "\\left": "", "\\right": ""}.items():
        s = re.sub(re.escape(k) + r"(?![a-zA-Z])", v, s)
    s = re.sub(r"\^\{([0-9]+)\}|\^([0-9])", lambda m: "".join("⁰¹²³⁴⁵⁶⁷⁸⁹"[int(d)] for d in (m.group(1) or m.group(2))), s)
    return re.sub(r"\s+", " ", s).strip()


def mai_cek(kodlar, onbellek: Path):
    if onbellek.exists():
        return [json.loads(l) for l in onbellek.open(encoding="utf-8")]
    bolum = {"mat-" + k[4:].replace(".", "-"): k for k in kodlar} | {b: k for b, k in MAI_KOD_DUZELTME.items() if k in kodlar}
    satirlar, off = [], 0
    while True:
        u = (f"https://datasets-server.huggingface.co/rows?dataset={urllib.parse.quote(MAI)}"
             f"&config=lesson-1-matematik&split=train&offset={off}&length=100")
        sayfa = None
        for t in range(8):
            try:
                sayfa = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "esitai-veri"}), timeout=90))
                break
            except Exception:
                time.sleep(5 + 5 * t)
        rows = (sayfa or {}).get("rows", [])
        satirlar += [r["row"] for r in rows if r["row"].get("section") in bolum]
        if sayfa is not None and len(rows) < 100:
            break
        off += 100
        time.sleep(0.5)
    onbellek.parent.mkdir(parents=True, exist_ok=True)
    with onbellek.open("w", encoding="utf-8") as f:
        for r in satirlar:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    return satirlar


# Kaynakta yazılı çözümü olmayan (checks: no_written_solution) 138 Matematik.ai sorusu için ekip çözümleri.
# Her biri yazılırken soru yeniden çözüldü; kaynaktaki doğru şıkla çelişen olmadı.
EK_COZUM_DOSYA = Path(__file__).resolve().parents[1] / "1.9" / "mai-ek-cozumler.json"
EK_COZUM = json.loads(EK_COZUM_DOSYA.read_text(encoding="utf-8")) if EK_COZUM_DOSYA.exists() else {}


def mai_donustur(satirlar, uretici: Uretici):
    out = []
    for r in satirlar:
        kod = mai_kod(r["section"])
        if kod not in uretici.dugum:
            continue
        dogru = r["correct_indices"][0]
        out.append({
            "id": f"mai-{r['id'][4:]}",
            "kazanim": kod,
            "sinif": r["grade"],
            "tur": "soru",
            "bicim": "coktan_secmeli",
            "soru": latex_duz(r["question"]),
            "soru_sms": None,
            "secenekler": [latex_duz(c) for c in r["choices"]],
            "dogru_secenek": "ABCDE"[dogru],
            "dogru_cevap": latex_duz(re.sub(r"^[A-E]\)\s*", "", r["choices"][dogru])),
            "cozum": latex_duz(r["solution"]) or EK_COZUM.get(r["id"]),
            "cozum_kaynagi": "Matematik.ai" if latex_duz(r["solution"]) else ("EşitAI ekip yazımı, yapay zekâ destekli" if r["id"] in EK_COZUM else None),
            "yanlis_secenekler": [{"secenek": "ABCDE"[i], "cevap": latex_duz(re.sub(r"^[A-E]\)\s*", "", c)),
                                   "yanilgi_kodu": None, "yanilgi": None}
                                  for i, c in enumerate(r["choices"]) if i != dogru],
            "ipucu": KAZANIM_IPUCU.get(kod),
            "ipucu_turu": "kazanim_duzeyi",
            "on_kosul": uretici.on_kosul.get(kod, []),
            "zorluk": r["difficulty"],
            "gorsel_gerekli": bool(r["media_urls"]),
            "gorsel_url": r["media_urls"] or None,
            "kaynak": "Matematik.ai MEB Maarif kümesi",
            "kaynak_url": r["source_url"],
            "kontrol": f"Kaynakta inceleme durumu: {r['review_status']}.",
            "surum": SURUM,
        })
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--adet", type=int, default=30, help="şablon başına soru sayısı")
    ap.add_argument("--cevrimdisi", action="store_true", help="Matematik.ai sorularını çekme")
    ap.add_argument("--onbellek", default=str(Path(tempfile.gettempdir()) / "esitai-mai-kesir.jsonl"))
    a = ap.parse_args()

    harita = json.loads(HARITA.read_text(encoding="utf-8"))
    u = Uretici(harita)
    sablon = u.hepsi(a.adet)
    hata = dogrula(sablon)
    if hata:
        raise SystemExit(f"Doğrulama hatası: {hata}")

    mai = [] if a.cevrimdisi else mai_donustur(mai_cek(u.dugum.keys(), Path(a.onbellek)), u)
    mai = [k for k in mai if k["soru"] not in u.gorulen and not u.gorulen.add(k["soru"])]

    for k in mai:
        for y in k["yanlis_secenekler"]:
            kod, yontem = mai_yanilgi(k["kazanim"], k["soru"], k["dogru_cevap"], y["cevap"])
            y["yanilgi_kodu"], y["yanilgi"] = kod, (YANILGILAR[kod] if kod else None)
            y["etiket_yontemi"] = yontem
    for k in sablon + mai:
        acik_uclu_ekle(k)
    CIKTI.mkdir(exist_ok=True)
    import tanilama_ve_ayrim  # tanılama testlerini yazar ve her kayda `ayrim` ekler
    tanilama_ve_ayrim.uygula(sablon + mai, harita, SURUM)
    with (CIKTI / "kesirler-sorular.jsonl").open("w", encoding="utf-8") as f:
        for k in sablon + mai:
            f.write(json.dumps(k, ensure_ascii=False) + "\n")
    (CIKTI / "yanilgilar.json").write_text(json.dumps(YANILGILAR, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"şablon: {len(sablon)}, matematik.ai: {len(mai)}, toplam: {len(sablon) + len(mai)}")


if __name__ == "__main__":
    main()
