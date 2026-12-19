# Sunum demosu: çözülmüş testler ve beklenen sonuçlar

**Sorumlu:** Musa · **Sürüm:** 0.1 · **Tarih:** 19 Aralık 2026

Bu klasör, öğretmenin öğrenci kâğıtlarını yüklediği akışı sunumda canlı göstermek ve test etmek içindir. İçindekiler:
- 8 hayalî öğrenci,
- öğrencilerin çözdüğü ön test ve son test kâğıtları,
- sistemin bu kâğıtlardan çıkarması gereken doğru sonuçlar.

**Gerçek öğrenci yok.** Öğrenciler yalnızca kodla anılır (OGR-01 gibi). Bütün veri sentetiktir.

## Akış

1. Öğretmen EşitAI'nin hazırladığı tanılama testini ([1.9/tanilama-testleri.json](../1.9/tanilama-testleri.json)) yazdırır. Öğrenci ön test olarak A formunu çözer.
2. Öğretmen **öğrencinin cevapladığı kâğıdın** fotoğrafını yükler. Çözüm yüklemesine gerek yok; cevap anahtarı test dosyasında var.
3. Sistem cevapları okur. Emin olmadığı cevapları öğretmene sorar, sonra puanlar.
4. Sistem kazanım durumunu, ön koşul eksiklerini ve yanılgıları gösterir. Öğrencinin kanalına ve ilgi alanına göre çalışma önerir.
5. Çalışmadan sonra öğrenci B formunu çözer ve ilerleme gösterilir.

## Dosyalar

| Dosya | İçerik | Kim kullanır |
|---|---|---|
| [ogrenciler.json](ogrenciler.json) | 8 öğrencinin sınıfı, ilgi alanı, cihazı, kanalı ve cevap yazma biçimi | Öğretmen paneli |
| [cozulmus-testler.json](cozulmus-testler.json) | 16 kâğıt (her öğrenciye ön ve son test). Her cevapta kâğıtta okunan ifade, okuma güveni, beklenen işlem ve öğretmen onayından sonraki cevap. | Kâğıt okuma servisinin vermesi gereken çıktı |
| [beklenen-sonuclar.json](beklenen-sonuclar.json) | Her kâğıdın doğru sayısı, kazanım durumları, ön koşul eksikleri, yanılgılar, önerilen çalışma ve ilerleme | Sistemin sonucunu karşılaştırmak için |
| [../araclar/tanilama_puanla.py](../araclar/tanilama_puanla.py) | Puanlama kurallarının örnek uygulaması | Panel ya da sunucu bu kuralları kendi dilinde yazabilir |
| [../araclar/demo_uret.py](../araclar/demo_uret.py) | Bu klasörü yeniden üreten araç | — |

## Öğrenciler

| Kod | Sınıf | Cihaz ve kanal | Profil | Ön test → son test | Gösterdiği durum |
|---|---:|---|---|---|---|
| OGR-01 | 3 | Cihaz yok, basılı kitapçık | Pay ile paydayı karıştırıyor (Y03) | 5/10 → 10/10 | Sözle yazılmış cevabı ("yedide bir") doğru sayma, yanılgının tamamen giderilmesi |
| OGR-02 | 4 | Tuşlu telefon, SMS | Payları ve paydaları ayrı topluyor (Y02) | 9/17 → 14/17 | Okunaksız el yazısını öğretmene sorma, SMS biçiminde anlatım önerme |
| OGR-03 | 5 | Akıllı telefon, internet yok | Genişletmeyi yalnızca paya uyguluyor (Y06) | 7/12 → 9/12 | Silinip düzeltilmiş şıkkı öğretmene sorma, ön koşul eksiğini bulma |
| OGR-04 | 5 | Akıllı telefon, internet yok | Konuyu kavramış | 12/12 → 12/12 | Hepsi doğruysa ileri seviye önerme |
| OGR-05 | 6 | Yalnızca telefon hattı, sesli görüşme | Ondalık basamakları karıştırıyor (Y21), denk kesirde eksik (Y06) | 3/12 → 8/12 | Kısmi ilerleme: denk kesir yanılgısı gidiyor, basamak yanılgısı sürüyor; sistem çalışmaya devam önermeli |
| OGR-06 | 7 | Akıllı telefon, internet yok | Oranı farka bakarak kuruyor (Y28), işaret hatası (Y27) | 3/11 → 10/11 | İki yerleşik yanılgı ve ikisine de öneri |
| OGR-07 | 4 | Cihaz yok, basılı kitapçık | Genel olarak zorlanıyor, ön koşullar eksik | 6/17 → 10/17 | Boş soru, iki şık işaretleme; önce alt sınıf konularına dönme önerisi |
| OGR-08 | 8 | Akıllı telefon, internet yok | Kökün içindeki her sayıyı irrasyonel sanıyor (Y34) | 4/11 → 10/11 | Yerleşik yanılgının son testte olası düzeye inmesi |

## Kâğıt okuma çıktısı

`cozulmus-testler.json` dosyasındaki her cevap şöyle görünür:

```json
{"no": 12, "soru_id": "esitai-kesir-1701", "yazim": "acik", "okunan": "3/8 ya da 3/18", "okuma_guveni": 0.45,
 "not": "El yazısı tam okunamadı; iki olasılık var.", "beklenen_islem": "ogretmene_sor",
 "ogretmen_onayi": "3/8", "son_cevap": "3/8"}
```

| Alan | Anlamı |
|---|---|
| `yazim` | `sik`: öğrenci şık işaretledi. `acik`: öğrenci cevabı kendisi yazdı. |
| `okunan` | Kâğıtta görülen ifade |
| `okuma_guveni` | 0–1 arası. **0,8'in altındaysa cevap öğretmene sorulur.** |
| `beklenen_islem` | `otomatik_puanla`, `ogretmene_sor` ya da `bos_say` |
| `ogretmen_onayi` | Öğretmenin onayladığı cevap. `gecersiz`: iki şık işaretlenmiş, yanlış sayılır. |
| `son_cevap` | Puanlanan cevap. `null` ise boş ya da geçersiz. |

**Zor durumlar:**
- OGR-01 ön testi, 4. soru: Cevap sözle yazılmış. Otomatik doğru sayılır.
- OGR-02 ön testi, 12. soru: El yazısı okunaksız. Öğretmene sorulur.
- OGR-03 ön testi, 3. soru: Şık silinip düzeltilmiş. Öğretmene sorulur.
- OGR-07 ön testi, 5. soru: İki şık işaretlenmiş. Öğretmene sorulur ve geçersiz sayılır.
- OGR-07 ön testi, 9. soru ve son testi, 16. soru: Boş bırakılmış.

## Puanlama kuralları

[tanilama_puanla.py](../araclar/tanilama_puanla.py) içinde tanımlı:

- **Kazanım:** Hedef sorularının hepsi doğruysa `kazanildi`, yarısı ya da fazlası doğruysa `gelisiyor`, azsa `destek_gerekli`.
- **Ön koşul:** Ön koşul sorusu yanlışsa o ön koşula bağlı hedef kazanımlar listelenir.
- **Yanılgı:** Yanlış cevap bir yanlış seçenekle eşleşirse o seçeneğin kodu sayılır. 2 ya da daha fazla soruda çıkarsa `yerlesik`, 1 soruda çıkarsa `olasi`. Y36 (hesap hatası) ve Y00 (tahmin) yanılgı sayılmaz, ayrı sayılır.
- **Boş, geçersiz ya da okunamayan cevap:** Yanlış sayılır, yanılgı çıkarılmaz.
- **Açık uçlu cevap:** `cevap_kontrol.esdeger_mi` ile değerlendirilir. "3/4", "6/8", "0,75" ve "dörtte üç" aynı değerdir; testin istediği biçim varsa ona bakılır.

**Önerilen çalışma** (`oneriler`, ön testten sonra):
- **Sıra:** Önce ön koşul eksikleri, sonra destek gereken, sonra gelişen kazanımlar. Aynı gruptakiler, yerleşik yanılgıdan kaynaklanan hata sayısına göre sıralanır.
- **Kaç öneri:** En fazla 3 kazanım. Ama her yerleşik yanılgı en az bir öneride ele alınır, gerekirse 4. ya da 5. öneri eklenir.
- **Anlatım biçimi:**
  - SMS öğrencisine `sms`, telefon öğrencisine `telefon` biçimi.
  - Diğerlerinde ön koşul ve destek için `seviye_destek`, gelişen kazanım için öğrencinin ilgi alanı, her şey doğruysa `seviye_ileri`.
- **Alıştırmalar:**
  - 3 eğitim sorusu. Mümkünse öğrencinin yerleşik yanılgısını yakalayan yanlış seçenekleri olanlar seçilir.
  - SMS ve telefon öğrencilerine yalnızca görselsiz sorular verilir.

## Ekipten gereken

- **El yazısı fotoğrafları:** `cozulmus-testler.json` dosyasındaki cevaplar kâğıda elle yazılıp fotoğraflanmalı. Kâğıt okumayı canlı göstermek için gerçek el yazısı gerekiyor. 3–4 kişinin birkaç kâğıt doldurması yeterli. **Gerçek öğrenci kâğıdı kullanılmamalı.**
- **Karşılaştırma:** Kâğıt okuma ve puanlama servisinin çıktısı `beklenen-sonuclar.json` ile karşılaştırılmalı. Fark varsa ya serviste ya da bu dosyada hata vardır.

## Yeniden üretme

```bash
python3 veri/araclar/demo_uret.py
```

Araç her çalıştığında aynı dosyaları üretir. Öğrenci eklemek ya da profil değiştirmek için aracın başındaki `OGRENCILER` listesini düzenleyin.
