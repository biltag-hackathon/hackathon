"""Yanılgı (yanlış türü) kodları: SMS/telefon asistanının kısa adları ↔ Musa'nın 1.9 kodları (Y00–Y22).

Kaynak: musa dalı `veri/1.9/yanilgilar.json`. Musa'nın `veri/v1/soru_bankasi.jsonl` dosyası kısa adları
(`pay-payda-karisik` ...) kullanır; Temel'in RAG'ı ve bilgi haritası Y kodlarını kullanır. Öğrenme kaydına
ikisi birlikte yazılır, böylece kök neden analizi (Temel, 7.3–7.5) aynı kodla çalışır.

`diger` tek bir Y koduna karşılık gelmez: Y00 ("belirli bir yanılgıya bağlanamaz") yazılır. v1'de 51 seçenek
`diger` işaretli; bunların Y05, Y12, Y16 gibi özgül kodlarla işaretlenmesi Musa'yla birlikte yapılacak.
"""

KISA_AD_Y_KODU = {
    "pay-payda-karisik": "Y03",
    "parca-parca": "Y04",
    "tek-tarafi-bolme": "Y06",
    "buyuk-payda-buyuk": "Y01",
    "pay-payda-toplama": "Y02",
    "diger": "Y00",
}
Y_KODU_KISA_AD = {v: k for k, v in KISA_AD_Y_KODU.items() if v != "Y00"}

# Modelin istemine giden kısa açıklamalar (1.9'dan, SMS istemine sığacak kadar kısaltıldı)
ACIKLAMA = {
    "Y00": "belirli bir yanılgıya bağlanamıyor",
    "Y01": "paydası büyük olan birim kesrin büyük olduğunu sanıyor",
    "Y02": "payları ve paydaları ayrı ayrı topluyor",
    "Y03": "pay ile paydanın yerini karıştırıyor",
    "Y04": "parçayı bütünle değil kalan parçayla karşılaştırıyor",
    "Y05": "denk kesirde pay ve paydaya aynı sayıyı ekliyor/çıkarıyor",
    "Y06": "sadeleştirmeyi yalnızca paya ya da paydaya uyguluyor",
    "Y12": "bir çokluğun kesir kadarını bulurken bölmek yerine çarpıyor ya da çıkarıyor",
    "Y16": "istenen kısım yerine kalan kısmı kesirle yazıyor",
    "Y18": "yarım ile çeyreğin ilişkisini ters kuruyor",
}


def y_kodu(tur):
    """Kısa ad ya da Y kodu -> Y kodu (bilinmiyorsa None)."""
    if not tur:
        return None
    if tur.startswith("Y") and tur[1:].isdigit():
        return tur
    return KISA_AD_Y_KODU.get(tur)


def aciklama(tur):
    """Model notunda gösterilecek metin: 'pay-payda-karisik: pay ile paydanın yerini karıştırıyor (Y03)'."""
    k = y_kodu(tur)
    if not k:
        return tur or ""
    kisa = Y_KODU_KISA_AD.get(k, tur if not tur.startswith("Y") else "")
    a = ACIKLAMA.get(k, "")
    return f"{kisa + ': ' if kisa else ''}{a} ({k})".strip()
