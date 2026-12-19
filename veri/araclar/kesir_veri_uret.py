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
import json
import math
import random
import re
import tempfile
import time
import urllib.parse
import urllib.request
from fractions import Fraction
from pathlib import Path

KOK = Path(__file__).resolve().parents[1]
CIKTI = KOK / "1.9"
HARITA = KOK / "7.1-7.2-kesirler-bilgi-haritasi.json"
MAI = "zontroy/matematik-ai-qa-tr-meb-maarif"
SURUM = "0.1"

# Matematik.ai'de 6. sınıfın iki bölüm kodu programla yer değiştirmiş (19 Aralık 2026'da kontrol edildi):
# mat-6-1-7 soruları uzunluk birimleri (programda MAT.6.1.8), mat-6-1-8 soruları kesir ve yüzde problemleri (MAT.6.1.7).
MAI_KOD_DUZELTME = {"mat-6-1-7": "MAT.6.1.8", "mat-6-1-8": "MAT.6.1.7"}


def mai_kod(bolum: str) -> str:
    return MAI_KOD_DUZELTME.get(bolum, "MAT." + bolum[4:].replace("-", "."))

# ---------------------------------------------------------------- yanılgılar

YANILGILAR = {
    "Y01": "Birim kesirlerde paydası büyük olan kesrin daha büyük olduğunu düşünür.",
    "Y02": "Kesirleri toplarken payları ve paydaları ayrı ayrı toplar.",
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

    def kayit(self, kazanim, soru, sms, dogru, yanlislar, cozum, ipucu, zorluk, sablon):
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

    def hepsi(self, adet: int):
        sablonlar = [
            self.s_yarim_ceyrek, self.s_birim_kesir, self.s_boyali_kesir, self.s_birim_karsilastir,
            self.s_esit_payda_karsilastir, self.s_cokluk_kesri, self.s_esit_payda_toplama,
            lambda: self.s_esit_payda_toplama(problem=True), self.s_bilesik_tamli, self.s_tamli_bilesik,
            self.s_genisletme, self.s_sadelestirme, self.s_ondalik, self.s_yuzde_baglam,
            self.s_ondalik_karsilastir, self.s_kesir_ondalik_karsilastir, self.s_dogal_problem,
            self.s_carpan, self.s_ebob, self.s_basamak, self.s_kesir_bolme, self.s_yuzde_hesap,
            self.s_yarim_ceyrek_kesir, lambda: self.s_genisletme("MAT.5.1.3"),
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
        if m:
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
        for y in k["yanlis_secenekler"]:
            hata += y["cevap"] == c or (deger(c) is not None and deger(y["cevap"]) == deger(c))
    return hata


# ---------------------------------------------------------------- Matematik.ai


def latex_duz(s: str) -> str:
    if not s:
        return s
    s = re.sub(r"\\d?frac\{([^{}]+)\}\{([^{}]+)\}", r"\1/\2", s)
    s = s.replace("\\(", "").replace("\\)", "").replace("\\cdot", "·").replace("\\times", "×").replace("\\%", "%")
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
            "cozum": latex_duz(r["solution"]) or None,
            "yanlis_secenekler": [{"secenek": "ABCDE"[i], "cevap": latex_duz(re.sub(r"^[A-E]\)\s*", "", c)),
                                   "yanilgi_kodu": None, "yanilgi": None}
                                  for i, c in enumerate(r["choices"]) if i != dogru],
            "ipucu": None,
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

    CIKTI.mkdir(exist_ok=True)
    with (CIKTI / "kesirler-sorular.jsonl").open("w", encoding="utf-8") as f:
        for k in sablon + mai:
            f.write(json.dumps(k, ensure_ascii=False) + "\n")
    (CIKTI / "yanilgilar.json").write_text(json.dumps(YANILGILAR, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"şablon: {len(sablon)}, matematik.ai: {len(mai)}, toplam: {len(sablon) + len(mai)}")


if __name__ == "__main__":
    main()
