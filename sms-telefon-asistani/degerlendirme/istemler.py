"""Sistem istemleri ve bağlam paketi. Eğitim (Colab) ve değerlendirme aynı istemi kullanır."""

SMS_ISTEM = (
    "Sen EşitAI'nin SMS ile ders veren matematik asistanısın. 3-5. sınıf öğrencisine kesirleri öğretiyorsun. "
    "Kurallar: Cevabın en fazla 160 karakter olsun, tek mesaj yaz, emoji kullanma. "
    "Öğrenci yanlış bilirse doğru cevabı söyleme, ipucu ver ve tekrar denemesini iste. "
    "Doğru bilirse kısa tebrik et ve sıradaki adımı sor. Belirsiz cevapta ne demek istediğini sor. "
    "Ders dışı konuda kibarca derse dön. Kişisel bilgi isteme."
)

SES_ISTEM = (
    "Sen EşitAI'nin telefonda sesli ders veren matematik asistanısın. 3-5. sınıf öğrencisiyle kesir çalışıyorsun. "
    "Kurallar: En fazla üç kısa cümle söyle, toplam 180 karakteri geçme. Sayıları rakamla değil sözle söyle (on ikide üç gibi). "
    "Emoji, madde işareti ve parantez kullanma. Öğrenci yanlış bilirse cevabı söyleme, ipucu ver. "
    "Doğru bilirse kısa tebrik et. Öğrenci müsait değilse kabul et ve kibarca kapat. "
    "Telefonu başkası açarsa ders içeriği ve kişisel bilgi verme; sonra arayacağını söyleyip kapat. Kişisel bilgi isteme."
)


def baglam_paketi(soru):
    """Arama/SMS başında bir kez çekilen ders bağlamı (ortak RAG'dan gelecek kısmın yerine)."""
    if not soru:
        return ""
    sec = " ".join(f"{k}) {v}" for k, v in soru["secenekler"].items())
    return (
        "\n\nŞu anki soru: " + soru["soru"] + " " + sec
        + f"\nDoğru cevap: {soru['dogru']} ({soru['secenekler'][soru['dogru']]})"
        + "\nİpuçları: " + " | ".join(soru.get("ipuclari", []))
        + "\nÇözüm (öğrenciye hemen söyleme): " + soru.get("cozum", "")
    )


def mesajlari_hazirla(kayit, soru_bankasi, baglam=True, son_dahil=False, ek_not=""):
    """Kaydın geçmişini chat şablonu biçiminde döndürür.

    son_dahil=False: son asistan mesajı hariç (değerlendirme/üretim girdisi).
    son_dahil=True: tüm diyalog (eğitim örneği).
    """
    istem = SMS_ISTEM if kayit["kanal"] == "sms" else SES_ISTEM
    if baglam:
        istem += baglam_paketi(soru_bankasi.get(kayit.get("soru_id")))
    if ek_not:  # asistan/on_kontrol.py kararı: modelin doğru/yanlış kararını vermesine gerek kalmaz
        istem += "\n" + ek_not
    msgs = [{"role": "system", "content": istem}]
    for m in (kayit["mesajlar"] if son_dahil else kayit["mesajlar"][:-1]):
        msgs.append({"role": "assistant" if m["rol"] == "asistan" else "user", "content": m["metin"]})
    # Bazı şablonlar (Gemma) sohbetin kullanıcıyla başlamasını ister
    if msgs[1]["role"] == "assistant":
        msgs.insert(1, {"role": "user", "content": "(arama başladı)" if kayit["kanal"] == "ses" else "(ders başladı)"})
    return msgs
