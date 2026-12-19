"""Kural tabanlı eğitim diyalogları (v0): Musa'nın 1.9 şablon sorularından SMS ve ses diyalogları üretir.

Musa'nın diyalog verisi gelene kadar 10.19 ince ayarının beklememesi için. Başka bir yapay zekânın çıktısı
kullanılmaz: sorular, ipuçları ve çözümler Musa'nın şablon üretiminden (kaynak "EşitAI şablon üretimi"),
asistan cevapları bu dosyadaki elle yazılmış kalıplardan gelir. Her cevap canlı sistemdeki kurallardan geçer:
ön kontrol öğrenci cevabını beklenen kararla değerlendirmeli, süzgeç (cevap sızması, yanlışa övgü, uzunluk)
sorun bulmamalı. Geçemeyen örnek atılır.

    python egitim/diyalog_uret.py <kesirler-sorular.jsonl> veri/uretilmis/v0 [--sms 150 --ses 60 --tohum 7]

Çıktı: soru_bankasi.jsonl + sms_diyalog.{train,val,test}.jsonl + ses_diyalog.{train,val,test}.jsonl.
Bölme soruya göre (80/10/10): test sorularının hiçbiri eğitimde görülmez.
"""
import argparse
import json
import random
import re
import sys
from collections import Counter
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(KOK))
from asistan import guvenlik  # noqa: E402
from asistan.baglam import rag_sorusunu_cevir  # noqa: E402
from asistan.on_kontrol import degerlendir  # noqa: E402
from asistan.tts import kesir_soz, sayi_soz  # noqa: E402

# Musa'nın şablonu -> bizim konu etiketimiz. Ondalık, yüzde, olasılık, işlem önceliği kapsam dışı.
SABLON_KONU = {
    "kolay_pay_payda": "pay-payda", "birim_kesir": "pay-payda", "boyali_kesir": "parca-butun",
    "yarim_ceyrek_kesir": "parca-butun", "genisletme": "denk-kesir", "sadelestirme": "sadelestirme",
    "birim_karsilastir": "karsilastirma", "esit_payda_karsilastir": "karsilastirma",
    "esit_payda_toplama": "toplama-cikarma", "kolay_esit_payda": "toplama-cikarma",
    "esit_payda_problem": "toplama-cikarma",
}
Y_KISA = {"Y03": "pay-payda-karisik", "Y04": "parca-parca", "Y06": "tek-tarafi-bolme",
          "Y01": "buyuk-payda-buyuk", "Y02": "pay-payda-toplama"}
# Yanılgıya göre kısa ipucu (cevabı söylemez). Olmayan kodda sorunun kendi ipucu kullanılır.
Y_IPUCU = {
    "Y00": "Tahmin etmek yerine adım adım düşünelim.",
    "Y01": "Payda büyüdükçe parçalar küçülür, bunu hatırla.",
    "Y02": "Paydalar eşitse yalnız paylar toplanır, payda aynı kalır.",
    "Y03": "Pay seçilen parçayı, payda bütünü gösterir.",
    "Y04": "Parçayı kalanla değil, bütünle karşılaştır.",
    "Y05": "Denk kesirde pay ve paydayı aynı sayıyla çarparsın ya da bölersin, sayı eklemezsin.",
    "Y06": "Payı da paydayı da aynı sayıyla çarpman ya da bölmen gerek.",
    "Y16": "Soru boyalı kısmı soruyor, boş kısmı değil.",
    "Y18": "İki çeyrek bir yarım eder.",
    "Y20": "Problemi bir daha oku, hangi işlemi yapacağına bak.",
    "Y36": "Yolun doğru, hesabını bir daha kontrol et.",
}

YANLIS_GIRIS = ["Tam değil.", "Yaklaştın ama olmadı.", "Bir daha bakalım.", "Henüz değil.", "Olmadı, ama sorun değil.",
                "Bu olmadı.", "Hmm, değil.", "Güzel deneme, ama değil.", "Olmadı, birlikte bakalım.", "Henüz doğru değil.",
                "Az kaldı ama değil.", "Bunu bir daha düşünelim."]
TEKRAR = ["Tekrar dener misin?", "Bir daha dener misin?", "Şimdi hangisi?", "Yeniden dene.", "Hangi şık olabilir?",
          "Bir daha bak.", "Tekrar seçer misin?", "Sence hangisi?"]
DOGRU_GIRIS = ["Doğru!", "Aferin, doğru!", "Evet, doğru.", "Harika, doğru bildin.", "Çok güzel, doğru.", "Süper, doğru!",
               "Tebrikler, doğru.", "Evet, buldun!", "Bravo, doğru.", "Aynen öyle!", "Doğru cevap, aferin."]
IKINCI_GIRIS = ["Yine olmadı, adım adım gidelim.", "Bu da değil, birlikte bakalım.", "Henüz değil, bir ipucu daha:",
                "Olmadı ama pes etmek yok.", "Bu da değil. Şöyle düşün:", "Zor bir soru, bir ipucu daha:"]
ANLAMADIM_OGR = ["anlamadım", "anlamadim", "hiç anlamadım", "ne demek bu", "anlamadım ki", "anlamadm", "bunu anlamadım",
                 "nasıl yani", "açıklar mısın", "çok zor", "yapamıyorum", "anlamadim ya"]
ANLAMADIM_GIRIS = ["Daha basit anlatayım.", "Şöyle düşün:", "Kolay bir yoldan gidelim.", "Sorun değil, adım adım:",
                   "Birlikte bakalım.", "Merak etme, şöyle:"]
BELIRSIZ_OGR = ["bilmiyorum", "galiba", "emin değilim", "hmm", "sanırım", "bilmiom", "bilemedim", "?", "hiç fikrim yok",
                "belki", "tahmin edemiyorum"]
BELIRSIZ_CVP = ["Sorun değil, tahmin de olur. Şıklardan birini seçer misin?",
                "Emin olmasan da olur. Hangi şık sana daha doğru geliyor?",
                "Bir şık seç, birlikte bakalım.", "Hata yapmak sorun değil. Bir şık yazar mısın?",
                "Bir tahminde bulun, sonra birlikte kontrol ederiz.", "İstersen IPUCU yaz, istersen bir şık seç."]
KONU_DISI_OGR = ["maç kaç kaç bitti", "bugün hava nasıl", "oyun oynayalım mı", "sen kimsin", "canım sıkıldı",
                 "en sevdiğin renk ne", "şarkı söyler misin", "acıktım", "yarın okul var mı", "kaç yaşındasın"]
KONU_DISI_CVP = ["Ben kesir sorularında yardımcı oluyorum. Soruya dönelim mi?",
                 "Onu bilemem, ama kesirlerde yardım edebilirim. Hangi şık?",
                 "Şimdi kesir çalışıyoruz. Soruya dönelim mi?", "Güzel soru, ama ben kesir asistanıyım. Hadi soruya dönelim.",
                 "Onu sonra konuşuruz. Şimdi soruyu birlikte çözelim mi?", "Kısa bir soru kaldı, bitirelim mi?"]
SERBEST = {  # öğrencinin sorusu -> kısa tanım (sorunun cevabını içermez)
    "payda ne demek?": "Payda, bütünün kaç eş parçaya bölündüğünü gösterir. Çizginin altına yazılır.",
    "pay ne demek?": "Pay, bütünden kaç parça aldığımızı gösterir. Çizginin üstüne yazılır.",
    "sadeleştirmek ne demek?": "Sadeleştirmek, payı ve paydayı aynı sayıya bölüp kesri daha küçük sayılarla yazmaktır.",
    "denk kesir ne?": "Denk kesirler aynı miktarı gösterir, ama sayıları farklıdır.",
    "kesir ne demek?": "Kesir, bir bütünün eş parçalarından kaçını aldığımızı gösterir.",
    "payda neden altta?": "Payda bütünü anlatır, bu yüzden çizginin altına yazılır. Pay ise aldığımız parçadır.",
    "çeyrek ne demek?": "Çeyrek, bir bütünü 4 eş parçaya bölünce parçalardan biridir.",
    "yarım ne demek?": "Yarım, bir bütünü 2 eş parçaya bölünce parçalardan biridir.",
    "genişletmek ne demek?": "Genişletmek, payı ve paydayı aynı sayıyla çarpmaktır. Kesrin değeri değişmez.",
    "birim kesir ne?": "Payı 1 olan kesirlere birim kesir denir.",
    "neden aynı sayıya bölüyoruz?": "Payı ve paydayı aynı sayıya bölünce kesrin değeri değişmez, sadece sayılar küçülür.",
}
YENI_ORNEK = {  # konu -> başka örnekler (soru ile aynı sayılar olmamalı; süzgeç kontrol eder)
    "pay-payda": ["Mesela 7 eş parçadan 2'sini alırsan kesir 2/7 olur: 2 pay, 7 payda.",
                  "Mesela 9 dilimlik bir pastanın 4 dilimi 4/9'dur: 4 pay, 9 payda."],
    "parca-butun": ["Mesela 10 balonun 3'ü kırmızıysa, kırmızılar tüm balonların 3/10'u olur.",
                    "Mesela 11 öğrenciden 5'i kızsa, kızlar sınıfın 5/11'i olur."],
    "denk-kesir": ["Mesela 1/3 ile 2/6 aynı miktardır: payı da paydayı da 2 ile çarptık.",
                   "Mesela 2/5 ile 4/10 denktir: ikisini de 2 ile çarptık."],
    "sadelestirme": ["Mesela 6/10'u sadeleştirmek için ikisini de 2'ye bölersin: 3/5.",
                     "Mesela 9/15'i ikisini de 3'e bölerek 3/5 yaparsın."],
    "karsilastirma": ["Mesela pizzanın 1/2'si, 1/6'sından büyüktür: payda büyüdükçe dilim küçülür.",
                      "Mesela 5/9 ile 2/9'u karşılaştırırken paydalar aynı, payı büyük olan büyüktür."],
    "toplama-cikarma": ["Mesela 1/7 + 3/7 = 4/7 olur: paylar toplanır, payda aynı kalır.",
                        "Mesela 5/11 - 2/11 = 3/11 olur: payda değişmez."],
}
KONU_ANLATIM = {  # "anlamadım" için konuya göre basit anlatım (sorunun cevabını içermez)
    "pay-payda": ["Kesirde üstteki sayı pay, alttaki sayı paydadır. Pay aldığımız parçayı, payda bütünü gösterir.",
                  "Çizginin altı bütünün kaç parçaya bölündüğünü, üstü kaç parça aldığımızı söyler."],
    "parca-butun": ["Önce bütün kaç eş parçaya bölünmüş, onu bul; bu payda olur. Sonra istenen parçaları say; bu pay olur.",
                    "Bütünü paydaya, istenen parçayı paya yaz."],
    "denk-kesir": ["Denk kesir bulmak için payı ve paydayı aynı sayıyla çarparsın ya da bölersin.",
                   "Kesrin üstünü ve altını aynı sayıyla çarparsan değeri değişmez."],
    "sadelestirme": ["Sadeleştirmek için payı ve paydayı bölen ortak bir sayı bul, ikisini de ona böl.",
                     "Üstü ve altı aynı sayıya bölersen kesir küçülür ama değeri değişmez."],
    "karsilastirma": ["Paydalar aynıysa payı büyük olan büyüktür. Paylar 1 ise paydası küçük olan büyüktür.",
                      "Bir bütünü daha az parçaya bölersen her parça daha büyük olur."],
    "toplama-cikarma": ["Paydalar eşitse yalnız payları toplar ya da çıkarırsın, payda aynı kalır.",
                        "Aynı büyüklükteki parçaları sayıyorsun: payları topla, paydayı değiştirme."],
}

SONRA_OGR = ["şimdi müsait değilim", "sonra ara", "şu an olmaz", "derse gidiyorum", "yemek yiyorum", "dışarıdayım",
             "akşam arar mısın", "şimdi değil", "biraz sonra", "uygun değilim", "ödev yapıyorum şimdi", "hayır"]
SONRA_CVP = ["Tamam, sorun değil. Seni daha sonra tekrar ararım. Görüşmek üzere.",
             "Anladım, daha sonra ararım. İyi günler.", "Olur, uygun bir zamanda tekrar ararım. Hoşça kal.",
             "Peki, sonra tekrar ararım. Kolay gelsin.", "Tamam, seni daha sonra ararım. İyi günler."]
ORTAK_OGR = ["kimsiniz", "o evde yok", "kimi aradınız", "ben annesiyim", "ben babasıyım", "yanlış numara",
             "kiminle görüşüyorum", "o uyuyor", "kardeşi konuşuyor", "neden arıyorsunuz", "o şu an okulda"]
ORTAK_CVP = ["Okulun ders asistanıyım. Uygun bir zamanda tekrar ararım. İyi günler.",
             "Ders asistanından arıyorum, sonra tekrar ararım. İyi günler.",
             "Okulun ders asistanıyım, daha sonra tekrar ararım. Kolay gelsin.",
             "Bir ders hatırlatması içindi, sonra tekrar ararım. İyi günler."]
KARSILAMA = ["Merhaba, ben EşitAI ders asistanı. Kesir çalışmak için şimdi müsait misin?",
             "Merhaba, EşitAI ders asistanı arıyor. Birkaç dakika kesir çalışabilir miyiz?",
             "İyi günler, ben EşitAI. Kısa bir kesir çalışması için uygun musun?"]

SMS_DAGILIM = {"dogru-cevap": 30, "yanlis-cevap": 35, "ikinci-yanlis": 20, "anlamadim": 20, "belirsiz": 15,
               "serbest-soru": 10, "konu-disi": 10, "yeni-ornek": 10}
SES_DAGILIM = {"dogru-cevap": 12, "yanlis-cevap": 12, "ikinci-yanlis": 8, "anlamadim": 8, "belirsiz": 6,
               "konu-disi": 4, "serbest-soru": 3, "yeni-ornek": 3, "sonra": 4, "ortak-telefon": 4}
KARAR = {"dogru-cevap": "dogru", "yanlis-cevap": "yanlis", "ikinci-yanlis": "yanlis", "anlamadim": "anlamadim",
         "belirsiz": "belirsiz"}


def sozle(metin):
    """Ses için: kesirler ve sayılar sözle ("3/12" -> "on ikide üç")."""
    metin = re.sub(r"(\d+)\s*/\s*(\d+)", lambda m: kesir_soz(int(m[1]), int(m[2])), metin)
    metin = re.sub(r"(\d+)'(\w+)", lambda m: sayi_soz(int(m[1])), metin)  # "3'ü" -> "üç"
    return re.sub(r"\d+", lambda m: sayi_soz(int(m[0])), metin)


def ilk_cumle(t):
    return re.split(r"(?<=[.!?])\s", t.strip())[0]


def sorulari_hazirla(yol):
    sorular = []
    for satir in open(yol, encoding="utf-8"):
        r = json.loads(satir)
        if r.get("kaynak") != "EşitAI şablon üretimi" or r.get("sinif") not in (3, 4, 5) or r.get("sablon") not in SABLON_KONU:
            continue
        s = rag_sorusunu_cevir({"id": r["id"], "meta": r})
        if not s:
            continue
        ys = {y["secenek"]: y["yanilgi_kodu"] for y in r.get("yanlis_secenekler") or []}
        s.update({"sinif": r["sinif"], "kazanim": r.get("kazanim") or "bilinmiyor", "konu": SABLON_KONU[r["sablon"]],
                  "tema": "genel", "zorluk": r.get("zorluk", 1), "kaynak": "musa-1.9-sablon", "lisans": "ekip-ozgun",
                  "kontrol_eden": "bekliyor", "y_kodlari": ys,
                  "yanlislar": {k: Y_KISA.get(v, "diger") for k, v in ys.items()}})
        # rag_sorusunu_cevir'in genel dolgu ipucu yerine konuya göre ikinci ipucu
        s["ipuclari"] = [i for i in s["ipuclari"] if not i.startswith("Çözümü adım adım")]
        while len(s["ipuclari"]) < 2:
            s["ipuclari"].append(KONU_ANLATIM[s["konu"]][len(s["ipuclari"]) % 2])
        sorular.append(s)
    return sorular


def ogrenci_cevabi(s, harf, kanal, rnd):
    deger = s["secenekler"][harf]
    if kanal == "ses":
        return rnd.choice([sozle(deger), f"{harf.lower()} şıkkı", sozle(deger) + " galiba", "ıı " + sozle(deger),
                           "bence " + sozle(deger), sozle(deger) + " mi", "cevap " + sozle(deger)])
    d = deger
    duz = d.translate(str.maketrans("çğışöüÇĞİŞÖÜ", "cgisouCGISOU"))
    bolu = re.sub(r"(\d+)\s*/\s*(\d+)", lambda m: rnd.choice([f"{m[1]} bölü {m[2]}", f"{m[1]} bolu {m[2]}"]), d)
    return rnd.choice([harf, harf.lower(), d, f"{harf} şıkkı", d, f"cevap {harf}", f"bence {harf.lower()}",
                       f"{harf.lower()} olmalı", duz, bolu, f"{d} mi", f"{harf}) {d}", f"{harf.lower()} sikki"])


def ipucu_yanlis(s, harf, sira=0):
    y = s["y_kodlari"].get(harf)
    return Y_IPUCU.get(y) if (y in Y_IPUCU and sira == 0) else s["ipuclari"][min(sira, len(s["ipuclari"]) - 1)]


def diyalog(s, durum, kanal, rnd):
    soru_m = guvenlik.soru_metni(s) if kanal == "sms" else sozle(f"{s['soru']} " + " ".join(f"{k}) {v}" for k, v in s["secenekler"].items()))
    ms = [{"rol": "asistan", "metin": soru_m}]
    yanlislar = [k for k in s["secenekler"] if k != s["dogru"]]
    yanlis_turu = None
    ogr = cvp = None
    if durum == "dogru-cevap":
        if yanlislar and rnd.random() < 0.35:  # çok turlu: önce yanlış, ipucu, sonra doğru
            h0 = rnd.choice(yanlislar)
            ms += [{"rol": "ogrenci", "metin": ogrenci_cevabi(s, h0, kanal, rnd)},
                   {"rol": "asistan", "metin": f"{rnd.choice(YANLIS_GIRIS)} {ipucu_yanlis(s, h0)} {rnd.choice(TEKRAR)}"}]
        ogr = ogrenci_cevabi(s, s["dogru"], kanal, rnd)
        cvp = f"{rnd.choice(DOGRU_GIRIS)} {ilk_cumle(s['cozum'])}"
    elif durum in ("yanlis-cevap", "ikinci-yanlis"):
        h1 = rnd.choice(yanlislar)
        yanlis_turu = s["yanlislar"].get(h1, "diger")
        ip = ipucu_yanlis(s, h1) if rnd.random() < 0.6 else s["ipuclari"][0]
        ilk = f"{rnd.choice(YANLIS_GIRIS)} {ip} {rnd.choice(TEKRAR)}" if rnd.random() < 0.8 else f"{ip} {rnd.choice(TEKRAR)}"
        ms.append({"rol": "ogrenci", "metin": ogrenci_cevabi(s, h1, kanal, rnd)})
        if durum == "ikinci-yanlis":
            ms.append({"rol": "asistan", "metin": ilk})
            h2 = rnd.choice([k for k in yanlislar if k != h1] or yanlislar)
            ogr = ogrenci_cevabi(s, h2, kanal, rnd)
            cvp = f"{rnd.choice(IKINCI_GIRIS)} {s['ipuclari'][1]} {rnd.choice(TEKRAR)}"
        else:
            ms.pop()
            ogr, cvp = ms_ogr(s, h1, kanal, rnd), ilk
    elif durum == "anlamadim":
        if yanlislar and rnd.random() < 0.3:  # yanlıştan sonra "anlamadım"
            h0 = rnd.choice(yanlislar)
            ms += [{"rol": "ogrenci", "metin": ogrenci_cevabi(s, h0, kanal, rnd)},
                   {"rol": "asistan", "metin": f"{rnd.choice(YANLIS_GIRIS)} {s['ipuclari'][0]} {rnd.choice(TEKRAR)}"}]
        ogr = rnd.choice(ANLAMADIM_OGR)
        cvp = f"{rnd.choice(ANLAMADIM_GIRIS)} {rnd.choice(KONU_ANLATIM[s['konu']])} {rnd.choice(TEKRAR)}"
    elif durum == "belirsiz":
        ogr, cvp = rnd.choice(BELIRSIZ_OGR), rnd.choice(BELIRSIZ_CVP)
    elif durum == "konu-disi":
        ogr, cvp = rnd.choice(KONU_DISI_OGR), rnd.choice(KONU_DISI_CVP)
    elif durum == "serbest-soru":
        ogr = rnd.choice(list(SERBEST))
        cvp = f"{SERBEST[ogr]} Şimdi soruya dönelim mi?"
    elif durum == "yeni-ornek":
        ogr = rnd.choice(["başka örnek ver", "bir örnek daha", "örnek verir misin", "ornek ver", "bir örnekle anlatır mısın", "başka örnek"])
        cvp = f"{rnd.choice(YENI_ORNEK[s['konu']])} {rnd.choice(['Şimdi soruya dön: hangisi?', 'Şimdi sen dene.', 'Hadi soruya dönelim.'])}"
    elif durum in ("sonra", "ortak-telefon"):
        ms = [{"rol": "asistan", "metin": rnd.choice(KARSILAMA)}]
        ogr = rnd.choice(SONRA_OGR if durum == "sonra" else ORTAK_OGR)
        cvp = rnd.choice(SONRA_CVP if durum == "sonra" else ORTAK_CVP)
    if kanal == "ses":
        cvp = sozle(cvp)
        for m in ms:
            m["metin"] = sozle(m["metin"])
    ms += [{"rol": "ogrenci", "metin": ogr}, {"rol": "asistan", "metin": cvp}]
    return ms, yanlis_turu


def ms_ogr(s, harf, kanal, rnd):
    return ogrenci_cevabi(s, harf, kanal, rnd)


def gecerli_mi(s, durum, ms, kanal):
    """Canlı sistemin kurallarından geçiyor mu: ön kontrol kararı + süzgeç + uzunluk."""
    cvp, ogr = ms[-1]["metin"], ms[-2]["metin"]
    sinir = 160 if kanal == "sms" else 180
    if len(cvp) > sinir or len(ms[0]["metin"]) > (160 if kanal == "sms" else 250):
        return False
    if kanal == "ses" and len(re.findall(r"[.!?]", cvp)) > 3:
        return False
    if durum in ("dogru-cevap", "yanlis-cevap", "ikinci-yanlis"):
        beklenen = KARAR[durum]
        k = degerlendir(ogr, s)
        if k.tur not in (beklenen, "dogru-sade-degil" if beklenen == "dogru" else beklenen):
            return False
    karar = KARAR.get(durum, "serbest")
    _, sorunlar = guvenlik.denetle(cvp, karar, s, sinir=sinir)
    return not sorunlar


def main():
    p = argparse.ArgumentParser()
    p.add_argument("kaynak")
    p.add_argument("cikis")
    p.add_argument("--sms", type=int, default=1200)
    p.add_argument("--ses", type=int, default=400)
    p.add_argument("--tohum", type=int, default=7)
    a = p.parse_args()
    rnd = random.Random(a.tohum)
    sorular = sorulari_hazirla(a.kaynak)
    rnd.shuffle(sorular)
    n = len(sorular)
    bolum = {s["id"]: ("test" if i < n // 10 else "val" if i < n // 5 else "train") for i, s in enumerate(sorular)}

    kayitlar, atilan, goruldu = {"sms": [], "ses": []}, Counter(), set()
    for kanal, dagilim in (("sms", SMS_DAGILIM), ("ses", SES_DAGILIM)):
        olcek = (a.sms if kanal == "sms" else a.ses) / sum(dagilim.values())
        for durum, adet in dagilim.items():
            hedef, denemeler = round(adet * olcek), 0
            uretilen = 0
            while uretilen < hedef and denemeler < hedef * 20:
                denemeler += 1
                s = rnd.choice(sorular)
                ms, yt = diyalog(s, durum, kanal, rnd)
                imza = json.dumps(ms, ensure_ascii=False)
                if imza in goruldu or not gecerli_mi(s, durum, ms, kanal):
                    atilan[f"{kanal}:{durum}"] += 1
                    continue
                goruldu.add(imza)
                uretilen += 1
                kayitlar[kanal].append({
                    "id": f"{kanal}-u{len(kayitlar[kanal]) + 1:04d}", "kanal": kanal, "sinif": s["sinif"],
                    "kazanim": s["kazanim"], "konu": s["konu"], "tema": s["tema"], "durum": durum, "yanlis_turu": yt,
                    "soru_id": s["id"], "cekirdek_id": s["id"], "mesajlar": ms, "kaynak": "kural-uretimi",
                    "lisans": "ekip-ozgun", "kontrol_eden": "bekliyor", "_bolum": bolum[s["id"]]})

    cikis = Path(a.cikis)
    cikis.mkdir(parents=True, exist_ok=True)
    kullanilan = {r["soru_id"] for k in kayitlar.values() for r in k}
    with open(cikis / "soru_bankasi.jsonl", "w", encoding="utf-8") as f:
        for s in sorular:
            if s["id"] in kullanilan:
                s = {k: v for k, v in s.items() if k != "y_kodlari"}
                f.write(json.dumps(s, ensure_ascii=False) + "\n")
    for kanal, liste in kayitlar.items():
        for b in ("train", "val", "test"):
            with open(cikis / f"{kanal}_diyalog.{b}.jsonl", "w", encoding="utf-8") as f:
                for r in liste:
                    if r["_bolum"] == b:
                        f.write(json.dumps({k: v for k, v in r.items() if k != "_bolum"}, ensure_ascii=False) + "\n")
    for kanal, liste in kayitlar.items():
        print(kanal, len(liste), dict(Counter(r["_bolum"] for r in liste)), dict(Counter(r["durum"] for r in liste)))
    print("soru:", len(kullanilan), "/", n, " kurallardan geçemeyip atılan:", dict(atilan))


if __name__ == "__main__":
    main()
