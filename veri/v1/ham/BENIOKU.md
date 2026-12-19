# Ham diyalog dosyaları buraya

Diyaloglar geldiğinde bu klasöre şu adlarla konur:

- `sms_diyalog.jsonl` — A, SMS diyalogları (hedef 150)
- `ses_diyalog.jsonl` — B, sesli görüşme dökümleri (hedef 60)

Sonra hackathon klasöründen çalıştırın:

```bash
python3 veri/araclar/v1_hazirla.py
```

Araç her kaydı İzzet'in veri isteğine göre denetler. Hata yoksa kayıtları `cekirdek_id`'ye göre `veri/v1/` altında `.train`, `.val` ve `.test` dosyalarına ayırır ve `SURUM.md`'yi günceller.

**Her kayıtta olması gerekenler (özet):**

- `id`, `cekirdek_id`, `kanal` (`sms` / `ses`), `sinif` (3–5)
- `kazanim` (ör. `MAT.5.1.3`, emin değilse `bilinmiyor`)
- `konu`: `parca-butun`, `pay-payda`, `denk-kesir`, `sadelestirme`, `karsilastirma` veya `toplama-cikarma`
- `tema`
- `durum`: `dogru-cevap`, `yanlis-cevap`, `ikinci-yanlis`, `anlamadim`, `belirsiz`, `serbest-soru`, `konu-disi` veya `yeni-ornek`. Yalnızca seste ayrıca `sonra` ve `ortak-telefon`.
- `yanlis_turu`: yanlış cevapta `pay-payda-karisik`, `parca-parca`, `tek-tarafi-bolme`, `buyuk-payda-buyuk`, `pay-payda-toplama` veya `diger`; diğer durumlarda `null`
- `soru_id` (isteğe bağlı; `soru_bankasi.jsonl` içindeki bir id)
- `mesajlar`: `{"rol": "asistan" | "ogrenci", "metin": "..."}` listesi; son mesaj asistanın
- `kaynak` (`ozgun` / `sablon` / veri seti adı), `lisans`, `kontrol_eden`

**Araç neye bakar:**

- SMS asistan mesajı en fazla 160 karakter.
- Ses asistan mesajı en fazla 2 cümle ve rakamsız ("on ikide üç").
- Emoji ve kişisel veri izi olmamalı.
- Aynı diyalog iki kez geçmemeli.
- Her durumdan en az 10 örnek olmalı.

Şablonla çoğaltılan kayıtlar aynı `cekirdek_id`'yi taşımalı. Test kümesine yalnızca `ozgun` kayıtlar girer; test için seçilen çekirdeğin şablon kopyaları hiçbir kümeye konmaz.
