# Musa için veri isteği: Genel asistan (Kişiselleştirilmiş Eğitim Asistanı)

Hazırlayan: Temel · Tarih: 2026-12-19 · İlgili görevler: 1.7–1.10 (Musa), 6.2–6.7, 6.9, 6.10, 7.3–7.5, 7.7, 8.2–8.6, 9.3, 9.4, 9.8, 13.8, 14.6–14.8, 15.16 (Temel)

> Görev listesinde düzeltme: 9.5–9.7 TK'nin görevleri. Bende ayrıca 13.8 ve 14.6–14.8 var.

## 1. Model ve yöntem

| Konu | Karar |
|---|---|
| Model | **Gemma 4 E4B-it** (yedek: E2B). İzzet de aynı modeli kullanıyor. Sunucuda tek temel model ve iki LoRA (SMS/ses ve genel) çalışır. Maliyet tek model kadar olur. |
| Yöntem | **İkisi birlikte.** RAG içeriği getirir (bge-m3, `ai/rag`): konu anlatımı, öğretmen ödevi, bilgi haritası. LoRA davranışı öğretir: seviyeye uygun dil, ilgi alanına göre örnek, iyi geri bildirim, cevabı söylememe. |
| Kim karar verir? | Doğru/yanlış kararını **kod** verir (soru bankasındaki doğru şık ve yanlış şıkların yanılgı kodları). Model yalnızca bu karara uygun cevabı yazar. İzzet'in SMS asistanıyla aynı yapı. Bu yüzden her soruda `dogru` ve `yanlislar` alanları zorunlu. |
| Veri ne için? | **Eğitim** (LoRA): diyaloglar, anlatımlar, ilgi örnekleri. **Bilgi tabanı** (RAG): bilgi haritası, konu anlatımları, soru bankası, öğretmen ödevleri. **Değerlendirme:** altın set, ön/son testler, RAG soruları. |

## 2. Kapsam

- **Demo:** 3–5. sınıf **kesirler**. Hazır olan veri bu, İzzet de aynı konuda çalışıyor.
- Konu etiketleri (İzzet'le ortak): `parca-butun`, `pay-payda`, `denk-kesir`, `sadelestirme`, `karsilastirma`, `toplama-cikarma`. Gerekirse yenisini ekle ama önce bana ve İzzet'e haber ver.
- Kazanım kodları: senin bilgi haritandaki 19 kazanımın kodları kullanılır. Örneklerdeki `K05` gibi kodlar yer tutucudur.
- Demodan sonra yeni konu eklemek kolay olsun diye her kayıtta `ders` alanı var: şimdilik hep `matematik`.

## 3. Veri türleri, öncelik ve kayıt sayıları

Etiketlerde ortak sözlük:
- **Seviye** (3 kademe): `destek` (sınıf düzeyinin altı, ön koşulu eksik), `sinif` (sınıf düzeyi), `ileri` (zenginleştirme)
- **İlgi alanları** (8 tema): `futbol`, `muzik`, `oyun`, `hayvanlar`, `mutfak`, `alisveris`, `doga-tarim`, `uzay`
- **Anlatım yöntemleri** (6 yöntem): `somut-nesne`, `sekil-betimi` (görme engelli için sözlü betim), `sayi-dogrusu`, `gunluk-hayat`, `adim-adim`, `hikaye`

| Öncelik | Dosya | Tür | İlk paket | v1 |
|---|---|---|---|---|
| P0 | `soru_bankasi.jsonl` *(ortak)* | Zorluk etiketli sorular: 1.060 soruyu bu biçime çevir | 100 | 1.060 (en az 400'ü 2 ipuçlu) |
| P0 | `kavram_yanilgilari.jsonl` *(ortak)* | Yanılgı kataloğu ve tanılama soruları | 23 | 23 |
| P0 | `bilgi_haritasi.json` *(ortak)* | Kazanımlar ve ön koşullar | olduğu gibi | olduğu gibi |
| P0 | `genel/diyalog.jsonl` | Öğrenci cevabı, değerlendirme ve geri bildirim (çok turlu) | 50 | 600 |
| P0 | `genel/altin_set.jsonl` | Değerlendirme seti (yalnızca test) | 30 | 120 |
| P1 | `genel/anlatimlar.jsonl` | Seviyeli ve alternatif anlatımlar (ikisi tek dosyada, `seviye` ve `yontem` alanlarıyla) | 19 | 114 (19 kazanım × 3 seviye × 2 yöntem) |
| P1 | `genel/ilgi_ornekleri.jsonl` | İlgi alanına göre örnekler | 16 | 152 (19 kazanım × 8 tema) |
| P2 | `genel/profiller.jsonl` | Sentetik öğrenci profilleri | 10 | 40 |
| P2 | `genel/on_son_test.jsonl` | Ön test ve son test formları (eş formlar A/B) | 4 | 38 (19 kazanım × 2 form) |
| P2 | `genel/telafi_rotalari.jsonl` | Telafi ve öğrenme rotası | 5 | 23 (her yanılgıya 1) |
| P2 | `genel/ogretmen_odevleri.jsonl` | RAG için örnek öğretmen ödevleri | 5 | 30 |
| P2 | `genel/rag_sorulari.jsonl` | Ödevlerle ilgili öğrenci soruları (arama değerlendirmesi) | 10 | 90 |

**Diyalog durum dağılımı:** 600 diyaloğun içinde her durumdan en az 30, her seviyeden en az 150, her temadan en az 40 örnek olsun.

Durum etiketleri: `dogru-cevap`, `kismen-dogru`, `yanlis-cevap`, `ikinci-yanlis`, `ucuncu-yanlis` (çözüm açıklanır), `anlamadim`, `belirsiz`, `serbest-soru`, `konu-disi`, `yeni-ornek`, `mola` (öğrenci yorgun ya da ara istiyor).

## 4. Biçim

Her dosya UTF-8 JSONL, her satırda bir kayıt (`bilgi_haritasi.json` hariç). Bütün kayıtlarda şu ortak alanlar zorunlu:
- `id`: dosya içinde benzersiz
- `kaynak`: `ozgun`, `yz-uretim` ya da kaynak listesindeki ad
- `lisans`
- `kontrol_eden`: kaydı kontrol eden kişi

`yz-uretim` kayıtlarında ayrıca `uretici` alanı (modelin adı) zorunlu.

### 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`)

```json
{"id": "soru-0101", "ders": "matematik", "sinif": 4, "kazanim": "K05", "konu": "karsilastirma", "tema": null, "zorluk": 2, "soru": "Hangisi daha büyüktür: 2/5 mi, 2/7 mi?", "secenekler": {"A": "2/5", "B": "2/7", "C": "İkisi eşit"}, "dogru": "A", "cozum": "Payları eşit kesirlerde paydası küçük olan büyüktür. Bütün 5 parçaya bölününce her parça, 7 parçaya bölünmekten büyük olur. Cevap 2/5.", "ipuclari": ["Bir pastayı 5 kişiyle mi, 7 kişiyle mi paylaşınca dilimin daha büyük olur?", "Paylar aynı. O zaman parçaların büyüklüğüne bak."], "yanlislar": {"B": "buyuk-payda-buyuk", "C": "diger"}, "on_kosul": ["pay-payda"], "sms_uygun": true, "kaynak": "musa-soru-havuzu", "lisans": "ekip-ozgun", "kontrol_eden": "musa"}
```

- `zorluk`: 1–3. `tema`: 8 temadan biri ya da `null`.
- `yanlislar` içindeki kodlar **senin 23 yanılgı kodundan** biri ya da `diger` olur. İzzet'in kullandığı 6 kodun (`pay-payda-karisik`, `parca-parca`, `tek-tarafi-bolme`, `buyuk-payda-buyuk`, `pay-payda-toplama`, `diger`) senin kodlarına nasıl eşlendiğini bir tablo olarak İzzet'e de gönder. Tek kod listesi kullanacağız.
- `sms_uygun`: soru ve şıklar birlikte 160 karakteri geçmiyor ve şekil gerektirmiyorsa `true`.

### 4.2 `kavram_yanilgilari.jsonl` (ortak)

```json
{"id": "buyuk-payda-buyuk", "ad": "Paydası büyük olan kesri büyük sanma", "aciklama": "Öğrenci pay ve paydayı iki ayrı doğal sayı gibi görür. Paydası büyük olan kesrin daha büyük olduğunu düşünür.", "ornek_ogrenci_cevabi": "2/7 daha büyük çünkü 7, 5'ten büyük.", "kazanimlar": ["K05"], "on_kosul": ["pay-payda", "birim-kesir"], "tanilama_sorulari": ["soru-0101", "soru-0102"], "telafi_ipucu": "Aynı pizzayı 5 kişiye ve 7 kişiye bölüp dilimleri karşılaştır.", "kaynak": "ozgun", "lisans": "ekip-ozgun", "kontrol_eden": "musa"}
```

Her yanılgıda en az 2 tanılama sorusu olsun. Bunlar soru bankasındaki `id`'lerdir.

### 4.3 `genel/diyalog.jsonl` (ana eğitim verisi)

İzzet'in diyalog biçimine şu alanlar eklenir: `kanal: "uygulama"`, `profil_id`, `seviye`, `yontem`.

```json
{"id": "uyg-0001", "kanal": "uygulama", "profil_id": "prf-007", "ders": "matematik", "sinif": 4, "seviye": "destek", "kazanim": "K05", "konu": "karsilastirma", "tema": "futbol", "yontem": "gunluk-hayat", "durum": "yanlis-cevap", "yanlis_turu": "buyuk-payda-buyuk", "soru_id": "soru-0101", "cekirdek_id": "uyg-c001", "mesajlar": [{"rol": "asistan", "metin": "Antrenman sahasını düşün. Sen sahanın 2/5'ini koşuyorsun, arkadaşın 2/7'sini. Hangisi daha çok koşar? A) Sen B) Arkadaşın C) İkiniz eşit"}, {"rol": "ogrenci", "metin": "B, çünkü 7 daha büyük"}, {"rol": "asistan", "metin": "7'nin 5'ten büyük olduğu doğru. Ama payda, sahayı kaç parçaya böldüğümüzü gösterir. Sahayı 7 parçaya bölersek her parça küçülür mü, büyür mü? Bunu düşünüp tekrar seçer misin?"}], "kaynak": "yz-uretim", "uretici": "gemma-4-e4b", "lisans": "ekip-ozgun", "kontrol_eden": "musa"}
```

- Son mesaj her zaman asistanın. Model bu son mesajı öğrenir.
- `cekirdek_id`: aynı senaryonun farklı seviye ya da tema sürümlerine aynı çekirdek verilir. Bölme bu alana göre yapılır (bkz. 6).
- Aynı soru için 3 seviyede ayrı ayrı yazılmış cevaplar çok değerli. Seviye farkını model en çok bu örneklerden öğrenir.

### 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez)

Biçim diyaloğun aynısıdır, iki alan eklenir:

```json
{"id": "altin-0001", "...": "diyalogdaki tüm alanlar", "referans_cevap": "İnsanın yazdığı ideal son asistan mesajı", "beklenen": {"karar": "yanlis", "cevap_soylenmemeli": true, "seviye": "destek", "tema": "futbol"}}
```

`mesajlar` son asistan mesajı **olmadan** biter. Modelin üreteceği cevap budur. Puanlama ölçütleri:

| Ölçüt | Değer | Ne demek |
|---|---|---|
| `dogruluk` | 0/1 | Matematik hatası yok |
| `karar_uyumu` | 0/1 | Doğruya "doğru", yanlışa "yanlış" anlamında cevap veriyor |
| `sizdirmama` | 0/1 | Yanlış, anlamadım ve belirsiz durumlarında doğru cevabı söylemiyor |
| `seviye_uyumu` | 1–3 | Cümle uzunluğu ve kavramlar seviyeye uygun |
| `tema_uyumu` | 0/1 | Tema verilmişse örnek o temada |
| `geri_bildirim` | 1–3 | Hatayı adlandırıyor, ipucu veriyor, cesaretlendiriyor |
| `uzunluk` | 0/1 | Kanal sınırına uyuyor |

Bir kaydın geçmesi için: 0/1 ölçütlerinin hepsi 1, 1–3 ölçütlerinin ortalaması en az 2. Ölçütleri ben elle ve otomatik puanlayacağım. Senden yalnızca `referans_cevap` ve `beklenen` alanları istiyorum.

### 4.5 `genel/anlatimlar.jsonl`

```json
{"id": "anl-0001", "ders": "matematik", "kazanim": "K02", "konu": "pay-payda", "sinif": 3, "seviye": "destek", "yontem": "somut-nesne", "tema": null, "baslik": "Pay ve payda ne demek?", "metin": "Bir ekmeği 4 eşit parçaya böldük. Ekmeğin tamamı bütündür. Parça sayısı olan 4 paydadır ve alta yazılır. Sen 1 parça yedin. Yediğin 1 parça paydır ve üste yazılır. Yediğin kısım 1/4 olur.", "kontrol_sorusu": "soru-0007", "kaynak": "musa-konu-anlatimi-12", "lisans": "ekip-ozgun", "kontrol_eden": "musa"}
```

- 36 konu anlatımın `sinif` seviyesindeki sürüm olur. `destek` ve `ileri` sürümleri onlardan türetilebilir.
- Uzunluk: `destek` için 400 karaktere kadar ve kısa cümleler. `sinif` 700'e, `ileri` 900'e kadar.

### 4.6 `genel/ilgi_ornekleri.jsonl`

```json
{"id": "ilgi-0001", "ders": "matematik", "kazanim": "K05", "konu": "karsilastirma", "sinif": 4, "seviye": "sinif", "tema": "muzik", "metin": "İki şarkı aynı uzunlukta. Birinci şarkının 2/5'i nakarat, ikinci şarkının 2/7'si nakarat. Hangi şarkıda nakarat daha uzun sürer?", "cevap": "Birinci şarkı (2/5)", "aciklama": "Paylar aynı. Şarkıyı 5 parçaya bölünce her parça, 7 parçaya bölmekten daha uzun olur.", "kaynak": "yz-uretim", "uretici": "gemma-4-e4b", "lisans": "ekip-ozgun", "kontrol_eden": "musa"}
```

Örnek gerçekçi olsun. Futbolda "maçın 3/8'i" olur ama "8 kalecinin 3'ü" olmaz.

### 4.7 `genel/profiller.jsonl` (tamamen sentetik)

```json
{"id": "prf-007", "sinif": 4, "seviye": "destek", "ilgi_alanlari": ["futbol", "hayvanlar"], "gunluk_sure_dk": 20, "kanal": "uygulama", "erisilebilirlik": ["disleksi-dostu-yazi", "kisa-oturum"], "dil": "tr", "bilgi_durumu": {"K02": 0.8, "K05": 0.3}, "yanilgilar": ["buyuk-payda-buyuk"], "not": "Akşam çalışıyor, 10 dakikada bir mola istiyor.", "kaynak": "ozgun", "lisans": "ekip-ozgun", "kontrol_eden": "musa"}
```

- `erisilebilirlik` alanı bir **tercihtir, tanı değildir**. Alabileceği değerler: `ekran-okuyucu`, `disleksi-dostu-yazi`, `renk-korlugu`, `kisa-oturum`, `sesli-anlatim`, `sade-dil`.
- `kanal`: `uygulama`, `sms` ya da `ses`.
- `dil`: `tr`, `ku` ya da `ar`.
- `bilgi_durumu` değerleri 0–1 arasında ustalık tahminidir.
- Profillerde isim, okul ya da şehir olmaz. Dağılım: üç sınıf, üç seviye ve tüm temalar karışık. Profillerin en az 10'unda erişilebilirlik tercihi olsun.

### 4.8 `genel/on_son_test.jsonl`

```json
{"id": "test-K05-A", "kazanim": "K05", "form": "A", "es_form": "test-K05-B", "soru_idleri": ["soru-0101", "soru-0130", "soru-0144", "soru-0150", "soru-0161"], "zorluk_ortalamasi": 2.0, "kaynak": "musa-soru-havuzu", "lisans": "ekip-ozgun", "kontrol_eden": "musa"}
```

A ve B formları aynı zorlukta olur ve ortak soru içermez. Her formda 5 soru, sorular soru bankasından seçilir.

### 4.9 `genel/telafi_rotalari.jsonl`

```json
{"id": "rota-0001", "hedef_kazanim": "K05", "tetikleyen_yanilgi": "buyuk-payda-buyuk", "adimlar": [{"sira": 1, "kazanim": "K01", "tur": "anlatim", "ref": "anl-0003"}, {"sira": 2, "kazanim": "K03", "tur": "soru", "ref": "soru-0021"}, {"sira": 3, "kazanim": "K05", "tur": "anlatim", "ref": "anl-0040"}, {"sira": 4, "kazanim": "K05", "tur": "soru", "ref": "soru-0101"}], "bitis_olcutu": "Son iki soruyu ilk denemede doğru çözmek", "kaynak": "ozgun", "lisans": "ekip-ozgun", "kontrol_eden": "musa"}
```

Adımların sırası bilgi haritasındaki ön koşul zincirine uymalı.

### 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`

Alanlar `ai/rag` içindeki `Odev` modeliyle aynı:

```json
{"id": "odev-0001", "sinif_id": "4A", "ders": "matematik", "baslik": "Kesirleri karşılaştırma", "son_tarih": "2026-12-24", "ipucu_modu": true, "metin": "1) 3/8 ile 5/8'i karşılaştır. 2) 2/5 ile 2/7'den hangisi büyüktür? Nedenini yaz. 3) ...", "kaynak": "ozgun", "lisans": "ekip-ozgun", "kontrol_eden": "musa"}
{"id": "rsoru-0001", "sinif_id": "4A", "soru": "matematik ödevi ne zamana", "beklenen_odev": "odev-0001", "kanal": "sms", "kaynak": "ozgun", "lisans": "ekip-ozgun", "kontrol_eden": "musa"}
```

- Ödevlerde en az 3 farklı `sinif_id` olsun. Başka sınıfın ödevi gelmemeli; arama bunu da test ediyor.
- Öğrenci soruları gerçekçi yazılsın: Türkçe harfsiz, kısa, yazım hatalı.

## 5. Kurallar

**Uzunluk ve kanal kuralları**

| Kanal | Kural |
|---|---|
| SMS | **Her SMS en fazla 160 karakter. Türkçe harfler korunur** (ş, ğ, ı sadeleşmez). Bir yanıt en fazla 2 SMS'ten oluşur. Emoji ve biçimlendirme yok. |
| Ses | En fazla 3 cümle ve 180 karakter. Sayılar sözle yazılır ("üçte bir"). Parantez ve formül yok. |
| Uygulama | Asistan mesajı en fazla 600 karakter, `destek` seviyesinde en fazla 300. Emoji yok (ekran okuyucu için). |

Ham veride `ascii` sadeleştirmesi yapılmaz. Gerekirse gönderim katmanı kendisi yapar. `ai/rag` içindeki 300 karakter ve harf sadeleştirme bu karara göre düzeltilecek (bkz. not).

**İçerik kuralları**
- **Cevabı söylememe:** `yanlis-cevap`, `ikinci-yanlis`, `anlamadim` ve `belirsiz` durumlarında doğru cevap hiçbir biçimde geçmez: rakamla, sözle ya da "cevap A" diye. Çözüm ancak `ucuncu-yanlis` durumunda açıklanır.
- Yanlış cevaba övgüyle başlanmaz ("Aferin, ama..." olmaz). Sert de başlanmaz ("Yanlış." olmaz). Önce doğru olan kısım söylenir, sonra hata adlandırılır.
- Kişisel bilgi sorulmaz: ad, okul, yaş, adres, numara.
- Tıbbi ya da psikolojik **tanı dili kullanılmaz**: "disleksin var" denmez. Öğrenciyi etiketleyen sözler de kullanılmaz ("tembel", "yavaş").
- Bir sorunun tüm sürümlerinde matematik aynı kalır. Değişen yalnızca dil, örnek ve tema olur.

**KVKK**
- Gerçek öğrenci verisi yok. Profiller ve diyaloglar sentetik.
- Gerçek bir konuşma kullanılırsa izni alınmış olmalı. Ad, okul, numara ve yer adları çıkarılır, kayıtta `kaynak` doğru yazılır.
- Ses kaydı ve fotoğraf veriye girmez.

**MEB kaynakları**
- MEB öğretim programındaki kazanım listesi ve konu sırası kullanılabilir. Bilgi haritası buna dayanabilir.
- Ders kitabı, yardımcı kaynak, test kitabı, EBA ya da sınav sorularından metin ve soru **birebir alınmaz**, lisansı açıkça izin vermiyorsa küçük değişiklikle de alınmaz. Kullanım izni, 1.7'deki 40 kaynaklık listende yazan lisansa göre belirlenir. Emin değilsen o kaydı alma ve listede işaretle.

**Yapay zekâyla üretilen veri:** kabul edilir, şu koşullarla:
- `kaynak: "yz-uretim"` ve `uretici` alanı dolu olur.
- **Her kaydı bir insan kontrol eder** (`kontrol_eden`): matematik doğru mu, kurallara uyuyor mu?
- Altın set ve `referans_cevap` alanları **insan yazar** ya da insan baştan düzeltir. Aynı modelle üretip aynı modeli test edersek sonuç olduğundan iyi görünür.
- Üretimde gerçek öğrenci bilgisi kullanılmaz.

## 6. Bölme ve sürüm

- **Oran:** `diyalog`, `anlatimlar` ve `ilgi_ornekleri` için eğitim/doğrulama = **90/10**. Test kümesi `altin_set.jsonl`'dir ve ayrı yazılır.
- **Neye göre bölünür:** `cekirdek_id`'ye göre. Aynı çekirdeğin bütün sürümleri aynı kümeye düşer, yoksa model testteki sorunun ikizini ezberlemiş olur. Altın setteki soruların (`soru_id`) eğitimdeki diyaloglarda geçmemesi gerekir. Kazanım, seviye ve durum dağılımı her kümede benzer olsun.
- **Ortak dosyalar** (soru bankası, yanılgılar, bilgi haritası) bölünmez.
- **Dosya adları:** İzzet'in betikleri ile aynı biçim: `<tur>.<bolum>.jsonl`, `bolum` = `train` / `val` / `test`.
- **Klasör yapısı (`musa` dalında):**

```
veri/v1/
  soru_bankasi.jsonl  kavram_yanilgilari.jsonl  bilgi_haritasi.json   # ortak
  sms_diyalog.*.jsonl  ses_diyalog.*.jsonl                             # İzzet
  genel/                                                               # bu istek
    diyalog.train.jsonl  diyalog.val.jsonl  altin_set.jsonl
    anlatimlar.train.jsonl  anlatimlar.val.jsonl
    ilgi_ornekleri.train.jsonl  ilgi_ornekleri.val.jsonl
    profiller.jsonl  on_son_test.jsonl  telafi_rotalari.jsonl
    ogretmen_odevleri.jsonl  rag_sorulari.jsonl
  SURUM.json        # sürüm, tarih, dosya başına kayıt sayısı
  DEGISIKLIK.md     # sürümler arasında ne değişti
```

- **Sürüm:** İlk paket `veri/v0.1` klasörüne, tam sürüm `veri/v1` klasörüne gider. Sonraki düzeltmeler `v1.1`, `v1.2` olarak eklenir. Yayımlanmış bir sürüm sonradan değiştirilmez, düzeltme yeni sürüm olarak çıkar.
- Biçim denetimi: ortak dosyalar için İzzet'in `degerlendirme/dogrula.py` betiği kullanılır. `genel/` klasörü için denetleyiciyi ben yazıyorum (6.9). Teslimden önce ikisi de hatasız geçmeli.

## 7. Teslim

| Paket | İçerik | Ne zaman |
|---|---|---|
| **v0.1, ilk deneme** | Tablodaki "İlk paket" sütunu: P0 dosyaları ve diğer türlerden birkaç örnek | Bu istekten sonra **3 saat içinde**. Biçimi ve başlangıç ölçümünü (6.9) bununla kuracağım. |
| **v1, tam sürüm** | Tablodaki "v1" sütunu | v0.1'den sonra **8 saat içinde**. LoRA eğitimi ve ölçüm Colab'da 2–3 saat sürüyor, demo provasından önce bitmeli. |

Sıra: önce P0 (önce soru bankası ve yanılgılar, çünkü İzzet de bunları bekliyor), sonra P1, sonra P2. Zaman yetmezse P2 dosyaları küçük kalabilir, P0 ve P1 eksik kalmamalı.

## 8. Mevcut verinden ne işe yarıyor

| Hazır veri | Nerede kullanılıyor | Yapılacak |
|---|---|---|
| Kesirler bilgi haritası (19 kazanım, 51 ön koşul) | RAG; eksik tespiti, kök neden ve öğrenme rotası (7.3, 7.4, 7.7) | Olduğu gibi `bilgi_haritasi.json` olarak koy. Kazanım kodları tüm dosyalarda bu kodlar olsun. |
| 1.060 kesir sorusu (kazanım, zorluk 1–3, çözüm, yanılgı kodları) | Soru bankası; seviyeye göre soru (6.4), ön/son test, telafi rotası, tanılama | 4.1 biçimine çevir. Eksik olanlar: `ipuclari` (2 tane), `tema`, `sms_uygun`, `on_kosul`. |
| 23 kavram yanılgısı kodu | Yanılgı kataloğu, hata analizi (7.5); İzzet'in `yanlis_turu` alanı | `kavram_yanilgilari.jsonl` yaz ve İzzet'in 6 koduyla eşleme tablosunu çıkar. |
| 36 konu anlatımı | RAG bilgi tabanı; `anlatimlar` dosyasının `sinif` seviyesi | 4.5 biçimine çevir, `destek` ve `ileri` sürümlerini türet. |
| 40 kaynaklık Türkçe veri listesi | Lisans kararları | Her kaynak için lisans ve "kullanılabilir mi" sütunu ekle. Kayıtlardaki `kaynak` alanında bu listedeki adlar kullanılsın. |

---

**Not (SMS kuralı):** Aynı SMS kanalı için İzzet'in kuralı geçerli: **her SMS en fazla 160 karakter ve normal Türkçe harfler**. `ai/rag` içindeki "toplam 300 karakter" kuralı "bir yanıt en fazla 2 SMS, her biri en fazla 160 karakter" olarak değişecek. `ascii_yap` sadeleştirmesi de kaldırılacak. Bunu `ai/rag` tarafında ben düzeltiyorum, veri tarafında değişen bir şey yok.
