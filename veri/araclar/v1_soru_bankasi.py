"""EşitAI veri v1 | C — soru bankası (İzzet'in veri isteğine göre).

80 soru, 3.–5. sınıf kesirler. Soru metinleri tek tek elle yazıldı; doğru cevap, yanlış seçenekler,
çözüm ve ipuçları sayılardan hesaplanır, sonra hepsi kurallara göre denetlenir.

Kullanım (hackathon klasöründen):
    python3 veri/araclar/v1_soru_bankasi.py                     # kontrol_eden: "bekliyor"
    python3 veri/araclar/v1_soru_bankasi.py --kontrol-eden musa # Musa gözden geçirdikten sonra
Çıktı: veri/v1/soru_bankasi.jsonl
"""

import argparse
import collections
import json
import re
from fractions import Fraction as F
from pathlib import Path

KOK = Path(__file__).resolve().parents[1]
CIKTI = KOK / "v1" / "soru_bankasi.jsonl"
HARITA = KOK / "7.1-7.2-kesirler-bilgi-haritasi.json"

YANLIS_TURLERI = {"pay-payda-karisik", "parca-parca", "tek-tarafi-bolme", "buyuk-payda-buyuk", "pay-payda-toplama", "diger"}
KONULAR = {"parca-butun", "pay-payda", "denk-kesir", "sadelestirme", "karsilastirma", "toplama-cikarma"}
ON_KOSUL = {
    "pay-payda": [], "parca-butun": ["pay-payda"], "denk-kesir": ["parca-butun"],
    "sadelestirme": ["denk-kesir"], "toplama-cikarma": ["pay-payda"],
}
ESIT = "İkisi eşittir"


def k(a, b):
    return f"{a}/{b}"


YONELME = {1: "1'e", 2: "2'ye", 3: "3'e", 4: "4'e", 5: "5'e", 6: "6'ya", 7: "7'ye", 8: "8'e", 9: "9'a", 10: "10'a"}


def ye(n):
    """Sayıya yönelme eki: 2'ye, 6'ya, 7'ye."""
    return YONELME[n]


# ---------------------------------------------------------------- soru türleri
# Her fonksiyon: (seçenekler [(metin, yanlış_türü veya None=doğru)], çözüm, ipuçları, konu, ön_koşul) döndürür.

def parca(p, n, ne_parca, ne_butun):
    """Bütünün parçasını kesirle yazma."""
    return ([(k(p, n), None), (k(n, p), "pay-payda-karisik"), (k(p, n - p), "parca-parca")],
            f"Pay seçilen parçadır: {p} ({ne_parca}). Payda bütündür: {n} ({ne_butun}). Cevap {k(p, n)}.",
            [f"Tüm {ne_butun} sayısı kesrin neresine yazılır?",
             f"Pay üstte, payda altta: üste {ne_parca} sayısını, alta tüm {ne_butun} sayısını yaz."],
            "parca-butun", ON_KOSUL["parca-butun"])


def kalan(p, n, ne_istenen, ne_butun):
    """Bütünün kalan (istenmeyen) kısmını kesirle yazma."""
    q = n - p
    return ([(k(q, n), None), (k(n, q), "pay-payda-karisik"), (k(p, n), "diger")],
            f"{n} {ne_butun} içinden {p} tanesi çıkarılınca {q} tane {ne_istenen} kalır. Pay {q}, payda {n}: {k(q, n)}.",
            ["Soru hangi grubu soruyor? Dikkatlice oku.",
             f"Önce istenen gruptaki sayıyı bul: {n} içinden {p} çıkar. Bütün yine paydaya yazılır."],
            "parca-butun", ON_KOSUL["parca-butun"])


def anlam(dogru, pay_payda_karisik, parca_parca, soru_payda):
    """Kesirde payın veya paydanın neyi gösterdiği."""
    ne = "Payda bütünün tamamını" if soru_payda else "Pay seçilen parçayı"
    return ([(dogru, None), (pay_payda_karisik, "pay-payda-karisik"), (parca_parca, "parca-parca")],
            f"{ne} gösterir. Cevap: {dogru.lower()}.",
            ["Kesir çizgisinin altındaki sayı bütünü, üstündeki sayı seçilen parçayı gösterir.",
             "Soruda geçen iki sayıdan hangisi her şeyin toplamı, hangisi bir kısmı?"],
            "pay-payda", ON_KOSUL["pay-payda"])


def yaz(p, n):
    """Payı ve paydası verilen kesri yazma."""
    return ([(k(p, n), None), (k(n, p), "pay-payda-karisik"), (k(p, n - p), "parca-parca")],
            f"Pay çizginin üstüne ({p}), payda altına ({n}) yazılır: {k(p, n)}.",
            ["Pay kesir çizgisinin üstüne mi, altına mı yazılır?",
             "Önce payı yaz, altına bir çizgi çek, çizginin altına paydayı yaz."],
            "pay-payda", ON_KOSUL["pay-payda"])


def bolunmus(p, n, sorulan):
    """Eş parçalara bölünmüş bütünde payı veya paydayı bulma."""
    if sorulan == "payda":
        sec = [(str(n), None), (str(p), "pay-payda-karisik"), (str(n - p), "parca-parca")]
        coz = f"Payda bütünün kaç eş parçaya bölündüğünü gösterir: {n}."
        ipu = ["Payda bütünün kaç eş parçaya bölündüğünü gösterir.",
               "Seçilen parçaları değil, bütündeki parçaların hepsini say."]
    else:
        sec = [(str(p), None), (str(n), "pay-payda-karisik"), (str(n - p), "parca-parca")]
        coz = f"Pay kaç parça seçildiğini gösterir: {p}."
        ipu = ["Pay kaç parçanın seçildiğini gösterir.",
               "Bütünü değil, yalnızca seçilen parçaları say."]
    return sec, coz, ipu, "pay-payda", ON_KOSUL["pay-payda"]


def denk(a, b, c):
    """a/b kesrine denk, paydası c olan kesir."""
    m = c // b
    assert c % b == 0
    return ([(k(a * m, c), None), (k(a, c), "diger"), (k(a + (c - b), c), "diger")],
            f"{b} × {m} = {c}. Payı da {m} ile çarparız: {a} × {m} = {a * m}. Cevap {k(a * m, c)}.",
            ["Denk kesir bulmak için pay ve paydayı aynı sayıyla çarparız; toplama yapılmaz.",
             f"{b} sayısını kaçla çarparsan {c} olur? Payı da aynı sayıyla çarp."],
            "denk-kesir", ON_KOSUL["denk-kesir"])


def sade(x, y, bolen=None):
    """x/y kesrini sadeleştirme (bölen verilmezse en sade hâl)."""
    g = bolen or __import__("math").gcd(x, y)
    a, b = x // g, y // g
    ne = f"{g} ile" if bolen else "en sade hâle gelene kadar"
    return ([(k(a, b), None), (k(a, y), "tek-tarafi-bolme"), (k(x, b), "tek-tarafi-bolme")],
            f"Pay ve paydayı {ne} böleriz: {x} ÷ {g} = {a}, {y} ÷ {g} = {b}. Cevap {k(a, b)}.",
            ["Sadeleştirirken pay ve paydayı aynı sayıya böleriz.",
             (f"Hem {x} hem {y} sayısını {ye(g)} böl." if bolen else
              f"{x} ve {y} sayılarının ikisini de kalansız bölen bir sayı bul; ikisini de ona böl. Sadeleşmeyene kadar devam et.")],
            "sadelestirme", ON_KOSUL["sadelestirme"])


def karsilastir(x, y):
    """İki kesirden büyük olanı bulma; yanlış türü seçilen gerekçeye göre."""
    fx, fy = F(x), F(y)
    assert fx != fy
    buyuk, kucuk = (x, y) if fx > fy else (y, x)
    bk, kk = F(buyuk), F(kucuk)
    if bk.numerator == kk.numerator == 1:
        tur, on = "birim", ["pay-payda"]
    elif buyuk.split("/")[1] == kucuk.split("/")[1]:
        tur, on = "esit", ["pay-payda"]
    else:
        tur, on = "farkli", ["pay-payda", "denk-kesir"]
    kucuk_payda = int(kucuk.split("/")[1])
    buyuk_payda = int(buyuk.split("/")[1])
    yanlis = "buyuk-payda-buyuk" if kucuk_payda > buyuk_payda else "diger"
    if tur == "birim":
        coz = f"Aynı bütün daha çok parçaya bölününce parçalar küçülür. Bu yüzden {buyuk} daha büyüktür."
        ipu = ["Aynı bütünü daha çok parçaya bölersek her parça büyür mü, küçülür mü?",
               f"Bir pizzayı {buyuk_payda} kişiyle mi, {kucuk_payda} kişiyle mi paylaşınca dilimin daha büyük olur?"]
    elif tur == "esit":
        coz = f"Paydalar eşit, yani parçalar aynı büyüklükte. Payı büyük olan daha büyüktür: {buyuk}."
        ipu = ["Paydalar aynıysa parçalar aynı büyüklüktedir.", "Parçalar aynı büyüklükteyse kaç parça alındığına bak."]
    else:
        ortak = bk.denominator * kk.denominator // __import__("math").gcd(bk.denominator, kk.denominator)
        cevir = [f"{x} = {F(x).numerator * ortak // F(x).denominator}/{ortak}" for x in (buyuk, kucuk) if int(x.split("/")[1]) != ortak]
        coz = f"Paydaları {ortak} yapalım: {', '.join(cevir)}. Payları karşılaştırınca {buyuk} daha büyüktür."
        ipu = ["Paydalar farklıyken önce paydaları eşitle.",
               "Paydası küçük olan kesri, paydası diğerine eşit olacak şekilde genişlet; sonra paylara bak."]
    return ([(buyuk, None), (kucuk, yanlis), (ESIT, "diger")], coz, ipu, "karsilastirma", on)


def topla(a, b, n):
    return ([(k(a + b, n), None), (k(a + b, 2 * n), "pay-payda-toplama"), (k(abs(b - a), n), "diger")],
            f"Paydalar eşit, parçalar aynı büyüklükte. Payları toplarız, payda aynı kalır: {a} + {b} = {a + b}. Cevap {k(a + b, n)}.",
            ["Paydalar aynıysa parçaların büyüklüğü değişir mi?",
             "Aynı büyüklükteki parçaları sayıyorsun: payları topla, paydayı olduğu gibi bırak."],
            "toplama-cikarma", ON_KOSUL["toplama-cikarma"])


def cikar(a, b, n):
    return ([(k(a - b, n), None), (k(a + b, n), "diger"), (k(b, n), "diger")],
            f"Paydalar eşit. Payları çıkarırız, payda aynı kalır: {a} − {b} = {a - b}. Cevap {k(a - b, n)}.",
            ["Geriye kalanı bulmak için hangi işlemi yaparsın?",
             "Payları çıkar, payda aynı kalır; parçaların büyüklüğü değişmez."],
            "toplama-cikarma", ON_KOSUL["toplama-cikarma"])


def butunden(p, n):
    q = n - p
    return ([(k(q, n), None), (k(p, n), "diger"), (k(n, q), "pay-payda-karisik")],
            f"Bütün {n}/{n}'dur. {n}/{n} − {p}/{n} = {q}/{n}. Cevap {k(q, n)}.",
            ["Bütün kaç eş parçadan oluşuyor?",
             f"Bütünü {n}/{n} diye yaz ve tamamlanan kısmı çıkar."],
            "toplama-cikarma", ON_KOSUL["toplama-cikarma"])


# ---------------------------------------------------------------- sorular (elle yazıldı)
# (sınıf, kazanım, tema, zorluk, soru metni, soru türü çağrısı)
S = [
    # 1) Parça-bütün
    (5, "MAT.5.1.3", "futbol", 1, "12 şutun 3'ü gol oldu. Gol olan şutlar tüm şutların kaçta kaçı?", parca(3, 12, "gol olan şut", "şut")),
    (5, "MAT.5.1.3", "futbol", 1, "Bir takım sezonda 10 maç oynadı ve 7'sini kazandı. Kazanılan maçlar tüm maçların kaçta kaçıdır?", parca(7, 10, "kazanılan maç", "maç")),
    (5, "MAT.5.1.3", "futbol", 2, "Antrenmanda 15 penaltı atıldı, 4'ü kaçtı. Kaçan penaltılar tüm penaltıların kaçta kaçı?", parca(4, 15, "kaçan penaltı", "penaltı")),
    (5, "MAT.5.1.3", "futbol", 1, "Sahadaki 11 oyuncunun 2'si stoper. Stoperler sahadaki oyuncuların kaçta kaçıdır?", parca(2, 11, "stoper", "oyuncu")),
    (5, "MAT.5.1.3", "futbol", 2, "Bir maçta 20 korner kullanıldı, 6'sından gol çıktı. Golle biten kornerler tüm kornerlerin kaçta kaçı?", parca(6, 20, "golle biten korner", "korner")),
    (5, "MAT.5.1.3", "futbol", 2, "9 şutun 2'si gol oldu. Gol olmayan şutlar tüm şutların kaçta kaçı?", kalan(2, 9, "gol olmayan şut", "şut")),
    (3, "MAT.3.1.11", "futbol", 1, "Kaleci 8 topun 5'ini kurtardı. Kurtarılan toplar tüm topların kaçta kaçı?", parca(5, 8, "kurtarılan top", "top")),
    (5, "MAT.5.1.3", "futbol", 1, "Sınıftaki 24 öğrencinin 9'u futbol oynuyor. Futbol oynayanlar sınıfın kaçta kaçıdır?", parca(9, 24, "futbol oynayan öğrenci", "öğrenci")),
    (5, "MAT.5.1.3", "futbol", 2, "Bir oyuncu 14 pasın 3'ünü rakibe kaptırdı. İsabetli paslar tüm pasların kaçta kaçı?", kalan(3, 14, "isabetli pas", "pas")),
    (3, "MAT.3.1.11", "futbol", 1, "Malzeme odasında 7 top var, 4'ü beyaz. Beyaz toplar tüm topların kaçta kaçı?", parca(4, 7, "beyaz top", "top")),
    (5, "MAT.5.1.3", "futbol", 1, "Turnuvadaki 16 takımın 3'ü ilk kez katılıyor. İlk kez katılan takımlar tüm takımların kaçta kaçı?", parca(3, 16, "ilk kez katılan takım", "takım")),
    (5, "MAT.5.1.3", "futbol", 2, "Bir maçta 18 faul yapıldı, 7'si ilk yarıda. İlk yarıdaki fauller tüm faullerin kaçta kaçı?", parca(7, 18, "ilk yarıdaki faul", "faul")),
    (3, "MAT.3.1.11", "pizza", 1, "Bir pizza 8 eş dilime bölündü, 3 dilimi yendi. Yenen kısım pizzanın kaçta kaçıdır?", parca(3, 8, "yenen dilim", "dilim")),
    (3, "MAT.3.1.11", "pizza", 2, "6 eş dilime bölünmüş bir pizzanın 5 dilimi yendi. Kalan kısım pizzanın kaçta kaçıdır?", kalan(5, 6, "kalan dilim", "dilim")),
    (5, "MAT.5.1.3", "pasta", 1, "Bir pasta 10 eş dilime ayrıldı, 4 dilimi çikolatalı. Çikolatalı dilimler pastanın kaçta kaçı?", parca(4, 10, "çikolatalı dilim", "dilim")),
    (3, "MAT.3.1.11", "ekmek", 1, "Bir ekmek 5 eş parçaya bölündü, 2 parçası kahvaltıda yendi. Yenen kısım ekmeğin kaçta kaçıdır?", parca(2, 5, "yenen parça", "parça")),
    (5, "MAT.5.1.3", "para", 1, "Kumbarada 9 madeni para var, 4'ü 1 liralık. 1 liralıklar tüm paraların kaçta kaçıdır?", parca(4, 9, "1 liralık para", "para")),
    (5, "MAT.5.1.3", "oyun", 1, "Bir oyunda 13 bölüm var, 5'i bitirildi. Bitirilen bölümler tüm bölümlerin kaçta kaçı?", parca(5, 13, "bitirilen bölüm", "bölüm")),
    (5, "MAT.5.1.3", "muzik", 1, "Bir albümde 12 şarkı var, 5'i hızlı şarkı. Hızlı şarkılar albümün kaçta kaçıdır?", parca(5, 12, "hızlı şarkı", "şarkı")),
    (3, "MAT.3.1.11", "hayvanlar", 1, "Çiftlikte 7 hayvan var, 3'ü koyun. Koyunlar tüm hayvanların kaçta kaçıdır?", parca(3, 7, "koyun", "hayvan")),
    (5, "MAT.5.1.3", "bahce", 2, "Bahçedeki 11 fidanın 4'ü çiçek açtı. Çiçek açmayan fidanlar tüm fidanların kaçta kaçı?", kalan(4, 11, "çiçek açmayan fidan", "fidan")),
    (3, "MAT.3.1.11", "pasta", 1, "Bir pasta 4 eş dilime bölündü, 1 dilimi yendi. Yenen kısım pastanın kaçta kaçıdır?", parca(1, 4, "yenen dilim", "dilim")),
    (3, "MAT.3.1.11", "muzik", 1, "Bir şarkı 9 eş bölümden oluşuyor, 2'si nakarat. Nakarat bölümleri şarkının kaçta kaçı?", parca(2, 9, "nakarat bölümü", "bölüm")),
    (5, "MAT.5.1.3", "hayvanlar", 1, "Barınaktaki 15 kedinin 8'i yavru. Yavru kediler tüm kedilerin kaçta kaçıdır?", parca(8, 15, "yavru kedi", "kedi")),
    (3, "MAT.3.1.11", "oyun", 1, "Bir kutuda 10 bilye var, 3'ü mavi. Mavi bilyeler tüm bilyelerin kaçta kaçıdır?", parca(3, 10, "mavi bilye", "bilye")),
    (5, "MAT.5.1.3", "ekmek", 1, "Fırından çıkan 20 ekmeğin 9'u tam buğday. Tam buğday ekmekler tüm ekmeklerin kaçta kaçıdır?", parca(9, 20, "tam buğday ekmek", "ekmek")),
    # 2) Pay ve payda
    (3, "MAT.3.1.11", "futbol", 1, "Payı kazanılan maç sayısı 2, paydası oynanan maç sayısı 7 olan kesir hangisidir?", yaz(2, 7)),
    (3, "MAT.3.1.11", "futbol", 1, "Kazanılan maçlar 5/9 kesriyle gösteriliyor. Bu kesirde 9 neyi gösterir?",
     anlam("Oynanan tüm maçları", "Kazanılan maçları", "Kaybedilen maçları", True)),
    (3, "MAT.3.1.11", "futbol", 1, "Gol olan şutlar 4/10 kesriyle gösteriliyor. Bu kesirde 4 neyi gösterir?",
     anlam("Gol olan şutları", "Tüm şutları", "Gol olmayan şutları", False)),
    (3, "MAT.3.1.11", "futbol", 1, "Bir oyuncu 11 pas attı, 6'sı isabetliydi. Payı 6, paydası 11 olan kesir hangisidir?", yaz(6, 11)),
    (3, "MAT.3.1.10", "futbol", 1, "Bir antrenman sahası 6 eş bölgeye ayrıldı, 1 bölgesi boyandı. Boyalı kısmı gösteren kesrin paydası kaçtır?", bolunmus(1, 6, "payda")),
    (3, "MAT.3.1.10", "pizza", 1, "Yenen pizzayı 3/8 kesri gösteriyor. Pizza kaç eş dilime bölünmüştü?", bolunmus(3, 8, "payda")),
    (3, "MAT.3.1.10", "pasta", 1, "6 eş dilime bölünmüş bir pastanın yenen kısmı 2/6. Kaç dilim yenmiş?", bolunmus(2, 6, "pay")),
    (3, "MAT.3.1.11", "ekmek", 1, "Ekmeğin yenen kısmını gösteren kesrin payı 3, paydası 4'tür. Bu kesir hangisidir?", yaz(3, 4)),
    (3, "MAT.3.1.11", "para", 1, "Kumbaradaki paraların 5/12'si 1 liralık. Bu kesirde 12 neyi gösterir?",
     anlam("Kumbaradaki tüm paraları", "1 liralık paraları", "1 liralık olmayan paraları", True)),
    (3, "MAT.3.1.11", "hayvanlar", 1, "Kümesteki tavukların 3/7'si beyaz. Bu kesirde 3 neyi gösterir?",
     anlam("Beyaz tavukları", "Tüm tavukları", "Beyaz olmayan tavukları", False)),
    (3, "MAT.3.1.10", "muzik", 1, "Bir şarkı 5 eş bölüme ayrıldı, 2 bölümü söylendi. Söylenen kısmı gösteren kesrin payı kaçtır?", bolunmus(2, 5, "pay")),
    (3, "MAT.3.1.11", "bahce", 1, "Bahçe 8 eş parçaya ayrıldı, 3 parçasına domates ekildi. Payı 3, paydası 8 olan kesir hangisidir?", yaz(3, 8)),
    # 3) Denk kesirler
    (4, "MAT.4.1.7", "futbol", 2, "Bir takım maçlarının 1/2'sini kazandı. 1/2'ye denk olan ve paydası 8 olan kesir hangisidir?", denk(1, 2, 8)),
    (4, "MAT.4.1.7", "futbol", 2, "Şutların 2/3'ü kaleyi buldu. 2/3'e denk olan ve paydası 9 olan kesir hangisidir?", denk(2, 3, 9)),
    (4, "MAT.4.1.7", "futbol", 2, "Sahanın 3/4'ü çimle kaplı. 3/4'e denk olan ve paydası 12 olan kesir hangisidir?", denk(3, 4, 12)),
    (4, "MAT.4.1.7", "futbol", 2, "Takımın 1/5'i yedek oyuncu. 1/5'e denk olan ve paydası 10 olan kesir hangisidir?", denk(1, 5, 10)),
    (4, "MAT.4.1.7", "pizza", 1, "Pizzanın 1/4'ü yendi. 1/4'e denk olan ve paydası 8 olan kesir hangisidir?", denk(1, 4, 8)),
    (4, "MAT.4.1.7", "pasta", 2, "Pastanın 2/5'i çilekli. 2/5'e denk olan ve paydası 10 olan kesir hangisidir?", denk(2, 5, 10)),
    (4, "MAT.4.1.7", "para", 1, "Harçlığın 1/3'ü harcandı. 1/3'e denk olan ve paydası 6 olan kesir hangisidir?", denk(1, 3, 6)),
    (4, "MAT.4.1.7", "oyun", 3, "Bir oyunun 3/5'i bitti. 3/5'e denk olan ve paydası 15 olan kesir hangisidir?", denk(3, 5, 15)),
    (4, "MAT.4.1.7", "muzik", 1, "Şarkının 1/2'si çalındı. 1/2'ye denk olan ve paydası 6 olan kesir hangisidir?", denk(1, 2, 6)),
    (4, "MAT.4.1.7", "bahce", 2, "Bahçenin 2/3'üne çiçek ekildi. 2/3'e denk olan ve paydası 6 olan kesir hangisidir?", denk(2, 3, 6)),
    # 4) Sadeleştirme
    (5, "MAT.5.1.3", "futbol", 2, "12 şutun 3'ü gol oldu ve bu 3/12 diye yazıldı. 3/12 kesrinin en sade hâli hangisidir?", sade(3, 12)),
    (5, "MAT.5.1.3", "futbol", 2, "Bir takım 10 maçın 6'sını kazandı: 6/10. Bu kesri 2 ile sadeleştirirsek hangi kesri buluruz?", sade(6, 10, 2)),
    (5, "MAT.5.1.3", "futbol", 1, "Kaleci 8 şutun 4'ünü kurtardı: 4/8. 4/8 kesrinin en sade hâli hangisidir?", sade(4, 8)),
    (5, "MAT.5.1.3", "futbol", 2, "Bir takım 15 maçın 5'inde gol yemedi: 5/15. Bu kesrin en sade hâli hangisidir?", sade(5, 15)),
    (5, "MAT.5.1.3", "futbol", 2, "20 penaltının 15'i gol oldu: 15/20. Bu kesri 5 ile sadeleştirirsek hangi kesri buluruz?", sade(15, 20, 5)),
    (5, "MAT.5.1.3", "futbol", 3, "Bir oyuncu 18 pasın 12'sini isabetli attı: 12/18. Bu kesri 6 ile sadeleştirirsek hangi kesri buluruz?", sade(12, 18, 6)),
    (5, "MAT.5.1.3", "pizza", 2, "Pizzanın 6/8'i yendi. 6/8 kesrinin en sade hâli hangisidir?", sade(6, 8)),
    (5, "MAT.5.1.3", "pasta", 2, "Pastanın 4/12'si kaldı. 4/12 kesrinin en sade hâli hangisidir?", sade(4, 12)),
    (5, "MAT.5.1.3", "para", 2, "Harçlığın 9/12'si harcandı. 9/12 kesrini 3 ile sadeleştirirsek hangi kesri buluruz?", sade(9, 12, 3)),
    (5, "MAT.5.1.3", "hayvanlar", 1, "Barınaktaki köpeklerin 8/10'u aşılı. 8/10 kesrini 2 ile sadeleştirirsek hangi kesri buluruz?", sade(8, 10, 2)),
    (5, "MAT.5.1.3", "bahce", 2, "Bahçenin 6/9'una sebze ekildi. 6/9 kesrinin en sade hâli hangisidir?", sade(6, 9)),
    (5, "MAT.5.1.3", "oyun", 3, "Bir yapbozun 14/21'i tamamlandı. 14/21 kesrini 7 ile sadeleştirirsek hangi kesri buluruz?", sade(14, 21, 7)),
    # 5) Karşılaştırma
    (4, "MAT.4.1.8", "futbol", 1, "Antrenmanın 1/3'ü ısınma, 1/5'i şut çalışması. Hangisi daha uzun sürer, 1/3 mü 1/5 mi?", karsilastir("1/3", "1/5")),
    (4, "MAT.4.1.9", "futbol", 1, "A takımı maçlarının 3/8'ini, B takımı 5/8'ini kazandı. Hangi kesir daha büyüktür?", karsilastir("3/8", "5/8")),
    (5, "MAT.5.1.4", "futbol", 3, "A takımı maçlarının 1/2'sini, B takımı 3/8'ini kazandı. Hangi kesir daha büyüktür?", karsilastir("1/2", "3/8")),
    (4, "MAT.4.1.9", "futbol", 1, "Bir oyuncu şutlarının 4/9'unu, diğeri 7/9'unu isabetli attı. Hangi kesir daha büyüktür?", karsilastir("4/9", "7/9")),
    (5, "MAT.5.1.4", "futbol", 3, "A takımı maçlarının 2/3'ünü, B takımı 5/6'sını kazandı. Hangi kesir daha büyüktür?", karsilastir("2/3", "5/6")),
    (4, "MAT.4.1.8", "pizza", 1, "Aynı büyüklükteki iki pizzadan biri 4, diğeri 8 eş dilime bölündü. Hangisinin bir dilimi daha büyüktür?", karsilastir("1/4", "1/8")),
    (4, "MAT.4.1.9", "pasta", 1, "Pastanın 2/7'si sabah, 4/7'si akşam yendi. Hangi kesir daha büyüktür?", karsilastir("2/7", "4/7")),
    (4, "MAT.4.1.8", "ekmek", 1, "Aynı ekmeğin 1/2'si mi daha büyüktür, 1/5'i mi?", karsilastir("1/2", "1/5")),
    (5, "MAT.5.1.4", "para", 3, "Harçlığın 3/4'ü mü daha fazladır, 5/8'i mi?", karsilastir("3/4", "5/8")),
    (4, "MAT.4.1.8", "hayvanlar", 2, "Bir saman balyasının 1/6'sını atlar, 1/9'unu inekler yedi. Hangi kesir daha büyüktür?", karsilastir("1/6", "1/9")),
    (4, "MAT.4.1.9", "bahce", 1, "Bahçenin 5/10'una çiçek, 3/10'una sebze ekildi. Hangi kesir daha büyüktür?", karsilastir("5/10", "3/10")),
    (5, "MAT.5.1.4", "muzik", 3, "Bir şarkının 1/3'ü mü daha uzundur, 2/9'u mu?", karsilastir("1/3", "2/9")),
    # 6) Paydaları eşit kesirlerle toplama ve çıkarma
    (4, "MAT.4.1.12", "pizza", 2, "Pizzanın 2/8'ini bir kardeş, 3/8'ini diğer kardeş yedi. İkisi birlikte pizzanın kaçta kaçını yedi?", topla(2, 3, 8)),
    (4, "MAT.4.1.12", "pasta", 2, "Pastanın 1/6'sı sabah, 4/6'sı öğlen yendi. Toplam pastanın kaçta kaçı yendi?", topla(1, 4, 6)),
    (4, "MAT.4.1.12", "ekmek", 2, "Masada ekmeğin 5/7'si vardı, 2/7'si yendi. Geriye ekmeğin kaçta kaçı kaldı?", cikar(5, 2, 7)),
    (4, "MAT.4.1.12", "para", 2, "Harçlığın 3/10'u kitaba, 4/10'u deftere harcandı. Toplam harçlığın kaçta kaçı harcandı?", topla(3, 4, 10)),
    (4, "MAT.4.1.11", "oyun", 2, "Bir yapbozun 8/10'u tamamlandı. Yapbozun kaçta kaçı kaldı?", butunden(8, 10)),
    (4, "MAT.4.1.11", "muzik", 1, "Şarkı listesinin 2/9'u pop, 5/9'u rock. Pop ve rock birlikte listenin kaçta kaçıdır?", topla(2, 5, 9)),
    (4, "MAT.4.1.12", "hayvanlar", 2, "Kümeste yemin 7/8'i vardı. Tavuklar yemin 3/8'ini yedi. Geriye yemin kaçta kaçı kaldı?", cikar(7, 3, 8)),
    (4, "MAT.4.1.11", "bahce", 1, "Bahçenin 3/12'sine domates, 5/12'sine biber ekildi. Toplam bahçenin kaçta kaçı ekildi?", topla(3, 5, 12)),
]


def deger(s):
    m = re.fullmatch(r"(\d+)/(\d+)", s)
    return F(int(m[1]), int(m[2])) if m and int(m[2]) else None


def kayitlar(kontrol_eden):
    out = []
    for i, (sinif, kaz, tema, zorluk, soru, (sec, coz, ipu, konu, on)) in enumerate(S, 1):
        sira = i % 3  # doğru cevabın yeri A, B, C arasında döner
        sec = sec[-sira:] + sec[:-sira] if sira else sec
        harfler = "ABC"
        secenekler = {harfler[j]: m for j, (m, _) in enumerate(sec)}
        dogru = next(harfler[j] for j, (_, t) in enumerate(sec) if t is None)
        yanlislar = {harfler[j]: t for j, (_, t) in enumerate(sec) if t is not None}
        sms = f"{soru} " + " ".join(f"{h}) {m}" for h, m in secenekler.items())
        out.append({
            "id": f"soru-{i:04d}", "sinif": sinif, "kazanim": kaz, "konu": konu, "tema": tema, "zorluk": zorluk,
            "soru": soru, "secenekler": secenekler, "dogru": dogru, "cozum": coz, "ipuclari": ipu,
            "yanlislar": yanlislar, "on_kosul": on, "sms_uygun": len(sms) <= 160,
            "kaynak": "ozgun", "lisans": "ekip-ozgun", "kontrol_eden": kontrol_eden,
            "uretim": "yz-destekli",
        })
    return out


def denetle(K):
    hata = []
    harita = {d["id"] for d in json.load(HARITA.open(encoding="utf-8"))["dugumler"]}
    for r in K:
        d = r["secenekler"][r["dogru"]]
        if r["kazanim"] not in harita:
            hata.append((r["id"], "kazanım haritada yok"))
        if r["konu"] not in KONULAR or r["sinif"] not in (3, 4, 5) or r["zorluk"] not in (1, 2, 3):
            hata.append((r["id"], "alan değeri"))
        if len(set(r["secenekler"].values())) != 3:
            hata.append((r["id"], "aynı seçenek iki kez"))
        dv = deger(d)
        for h, t in r["yanlislar"].items():
            if t not in YANLIS_TURLERI:
                hata.append((r["id"], "yanlış türü", t))
            if dv is not None and deger(r["secenekler"][h]) == dv:
                hata.append((r["id"], "yanlış seçenek doğruyla aynı değerde", h))
            m = re.fullmatch(r"\d+/(\d+)", r["secenekler"][h])
            if m and int(m[1]) == 0:
                hata.append((r["id"], "sıfır payda"))
        if len(r["ipuclari"]) < 2:
            hata.append((r["id"], "ipucu az"))
        for ip in r["ipuclari"]:
            if re.search(r"(?<![\d/])" + re.escape(d) + r"(?![\d/])", ip):
                hata.append((r["id"], "ipucu cevabı söylüyor", ip))
        if d not in r["cozum"] and d.lower() not in r["cozum"]:
            hata.append((r["id"], "çözümde cevap yok"))
        if re.search("[\U0001F300-\U0001FAFF\u2600-\u27BF]", json.dumps(r, ensure_ascii=False)):
            hata.append((r["id"], "emoji"))
    # matematik: türlere göre doğru cevabı bağımsız yeniden hesapla
    for r, (_, _, _, _, soru, _) in zip(K, S):
        d = r["secenekler"][r["dogru"]]
        if r["konu"] == "karsilastirma":
            fr = re.findall(r"\d+/\d+", soru)
            aday = [x for x in r["secenekler"].values() if x != ESIT]  # soruda kesir yoksa (pizza dilimi) seçeneklerden
            if len(fr) >= 2 and max(map(deger, fr[:2])) != deger(d):
                hata.append((r["id"], "karşılaştırma yanlış"))
            if len(fr) < 2 and deger(d) != max(map(deger, aday)):
                hata.append((r["id"], "karşılaştırma yanlış"))
        elif r["konu"] == "sadelestirme":
            x, y = map(int, re.findall(r"\d+/\d+", soru)[-1].split("/"))
            if deger(d) != F(x, y):
                hata.append((r["id"], "sadeleştirme değer değiştirdi"))
        elif r["konu"] == "denk-kesir":
            a, b = map(int, re.findall(r"\d+/\d+", soru)[0].split("/"))
            c = int(re.search(r"paydası (\d+)", soru)[1])
            if deger(d) != F(a, b) or int(d.split("/")[1]) != c:
                hata.append((r["id"], "denk kesir yanlış"))
    ids = [r["id"] for r in K]
    sorular = [r["soru"] for r in K]
    if len(set(ids)) != len(ids) or len(set(sorular)) != len(sorular):
        hata.append(("genel", "tekrar eden kayıt"))
    return hata


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--kontrol-eden", default="bekliyor")
    a = ap.parse_args()
    K = kayitlar(a.kontrol_eden)
    hata = denetle(K)
    for h in hata:
        print("HATA:", h)
    assert not hata, f"{len(hata)} hata"
    CIKTI.parent.mkdir(parents=True, exist_ok=True)
    with CIKTI.open("w", encoding="utf-8") as f:
        for r in K:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    print(f"{len(K)} soru yazıldı | konu: {dict(collections.Counter(r['konu'] for r in K))}")
    print(f"tema: {dict(collections.Counter(r['tema'] for r in K))} | futbol: %{100 * sum(r['tema'] == 'futbol' for r in K) // len(K)}")
    print(f"sınıf: {dict(collections.Counter(r['sinif'] for r in K))} | zorluk: {dict(collections.Counter(r['zorluk'] for r in K))}")
    print(f"sms_uygun: {sum(r['sms_uygun'] for r in K)}/{len(K)} | doğru şık: {dict(collections.Counter(r['dogru'] for r in K))}")
    print(f"yanlış türleri: {dict(collections.Counter(t for r in K for t in r['yanlislar'].values()))}")


if __name__ == "__main__":
    main()
