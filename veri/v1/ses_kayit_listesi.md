# D — ses kayıtları için okuma listesi (isteğe bağlı)

Bu kayıtlar konuşmayı metne çevirmenin doğruluğunu ölçmek için kullanılır (10.4); eğitimde kullanılmaz.

**Kurallar (İzzet'in veri isteğinden):**
- Yalnızca ekip üyelerinin kendi sesi ve yazılı onayıyla. Çocuk sesi kaydedilmez.
- WAV, mono, 16 kHz; her kayıt 1–10 saniye.
- Konuşan kişinin adı yazılmaz; `ekip-1`, `ekip-2` gibi kod kullanılır.
- Mümkünse birkaçı telefondan ve biraz gürültülü ortamda.

**Kayıttan sonra:** Dosyaları `veri/v1/ses/` klasörüne `k001.wav`, `k002.wav` … diye koyun ve aşağıdaki tabloya göre `veri/v1/ses_kayitlari.jsonl` dosyasına her kayıt için bir satır yazın:

```json
{"dosya": "ses/k001.wav", "metin": "üç bölü on iki", "beklenen": "3/12", "ortam": "telefon-gurultulu", "konusan": "ekip-1"}
```

`ortam` için: `sessiz`, `telefon`, `telefon-gurultulu`.

| Dosya | Okunacak metin | beklenen |
|---|---|---|
| k001 | A | A |
| k002 | B şıkkı | B |
| k003 | cevap C | C |
| k004 | üç bölü on iki | 3/12 |
| k005 | on ikide üç | 3/12 |
| k006 | dörtte bir | 1/4 |
| k007 | bir bölü dört | 1/4 |
| k008 | sekizde beş | 5/8 |
| k009 | üçte iki mi | 2/3 |
| k010 | onda yedi | 7/10 |
| k011 | ikide bir yani yarım | 1/2 |
| k012 | dokuzda dört | 4/9 |
| k013 | anlamadım | anlamadim |
| k014 | bir daha söyler misin | tekrar |
| k015 | bilmiyorum | bilmiyorum |
| k016 | başka örnek ver | yeni-ornek |
| k017 | şimdi müsait değilim sonra ara | sonra |
| k018 | kesir ne demek | serbest-soru |
| k019 | paydayı da üçe böldüm | aciklama |
| k020 | sanırım on beşte dört | 4/15 |
