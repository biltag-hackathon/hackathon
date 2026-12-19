# EşitAI | Ekip yol haritası

**16 aşama · 152 görev**

EşitAI, öğrencinin erişim imkânlarına ve öğrenme ihtiyaçlarına göre dersleri uyarlar. Eğitim Erişim Asistanı dersleri öğrenciye ulaştırır. Kişiselleştirilmiş Eğitim Asistanı ise öğrencinin gelişimine göre içerik ve anlatım yöntemini düzenler.

[Özelliklerin çevrimdışı, SMS ve internet gereksinimleri için proje belgesinin 9. bölümüne bakın.](EsitAI-Proje.md#9-çevrimdışı-öncelikli-çalışma-planı)

## Ekip ve sorumluluklar

| Kişi | Ana sorumluluk | İlk teslim |
|---|---|---|
| TK | Genel koordinasyon, mobil ve web uygulamaları, backend, veri tabanı, çevrimdışı çalışma, SMS ve telefon altyapısı, iki modelin entegrasyonu | 2.12 kapsamında iki asistanın örnek istek ve yanıtlarıyla çalışan deneme servisleri |
| İzzet | Telefon ve SMS için Eğitim Erişim Asistanı’nın geliştirilmesi, eğitimi ve değerlendirilmesi | 10.18 kapsamında aynı soruya kısa SMS ve sesli diyalog örnekleri |
| Temel | Mobil ve web için genel asistanın (Kişiselleştirilmiş Eğitim Asistanı) geliştirilmesi, eğitimi ve değerlendirilmesi | 6.9 kapsamında aynı konunun farklı seviyelerde anlatımı ve örnek değerlendirmeler |
| Musa | İki model için veri bulma, kullanım haklarını kontrol etme, temizleme ve veri kümelerini hazırlama | 1.7–1.10 kapsamında kaynak listesi ve her model için ayrı örnek veri paketi |

İzzet telefon ve SMS diyaloglarından, Temel genel eğitim sohbetinden sorumludur. TK iki modeli uygulamaya bağlar ve telefon ile SMS altyapısını kurar. Görev sayıları iş yükünü veya eğitim süresini göstermez.

### Paralel çalışma sırası

1. **İlk örnekler** — TK ortak bir ders senaryosu seçer. İzzet ve Temel örnek girdi ve beklenen çıktıları Musa ile paylaşır. Musa kaynak ararken TK uygulama iskeletini ve deneme servislerini kurar.
2. **Eğitim ve geliştirme** — Musa sürümlü veriyi teslim eder. İzzet ve Temel kendi modellerini ayrı ayrı eğitir. TK bu sırada örnek yanıtlarla mobil, web ve çevrimdışı akışları geliştirir.
3. **Birleştirme** — Her model sorumlusu sürüm, çalıştırma talimatı, örnek yanıt ve test sonuçlarını TK’ye verir. TK iki modeli bağlar ve aynı öğrenci sorusunu uygulama ile SMS üzerinden uçtan uca sınar.

## Ekipçe kullanım

1. Önce 1.4 numaralı görevde canlı demoda göstereceğiniz öğrenci ve öğretmen senaryolarını seçin. Bu belge projenin tüm kapsamını içerir.
2. Her görevin ana sorumlusu tabloda yer alır. **Durum** alanını Bekliyor, Devam ediyor, Engellendi veya Tamamlandı olarak güncelleyin.
3. Son sütuna karar, tasarım, kod veya test bağlantısı ekleyin. Bir engel varsa neye ihtiyaç duyduğunuzu yazın.
4. Her aşamanın çıktısını kontrol edin. Güvenlik ve erişilebilirliği ilk tasarımdan itibaren değerlendirin.

## Aşamalar

| No | Aşama | Görev sayısı |
|---|---|---:|
| 1 | [Proje analizi ve planlama](#asama-1) | 10 |
| 2 | [Sistem mimarisi](#asama-2) | 12 |
| 3 | [UI/UX tasarımı](#asama-3) | 7 |
| 4 | [Temel platform](#asama-4) | 7 |
| 5 | [Dinamik öğrenci profili](#asama-5) | 7 |
| 6 | [Kişiselleştirilmiş Eğitim Asistanı](#asama-6) | 10 |
| 7 | [Kişisel Bilgi Haritası](#asama-7) | 7 |
| 8 | [Kendini değerlendiren yapay zekâ](#asama-8) | 6 |
| 9 | [Eğitim materyallerinin dönüştürülmesi](#asama-9) | 8 |
| 10 | [Eğitim Erişim Asistanı](#asama-10) | 19 |
| 11 | [Cihazsız eğitim sistemi](#asama-11) | 8 |
| 12 | [Erişilebilir eğitim](#asama-12) | 10 |
| 13 | [Öğretmen paneli ve Eşitsizlik Radarı](#asama-13) | 9 |
| 14 | [Sanal laboratuvar](#asama-14) | 8 |
| 15 | [Test ve optimizasyon](#asama-15) | 16 |
| 16 | [Hackathon hazırlığı](#asama-16) | 8 |

<a id="asama-1"></a>

## 1. Proje analizi ve planlama

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 1.1 | Proje kapsamını kesinleştirme | TK | Devam ediyor | Mobil ve web için ilk kesirler senaryosu tanımlandı. [Pilot kapsamı](README.md#pilot-kapsamı-ve-roller) |
| 1.2 | Kullanıcı rollerini belirleme | TK | Tamamlandı | Misafir, öğrenci ve öğretmen rolleri [pilot tablosunda](README.md#pilot-kapsamı-ve-roller). Yetkilendirme 4.7 kapsamında. |
| 1.3 | Kullanıcı senaryolarını hazırlama | TK | Devam ediyor | Misafir ve öğrenci kabul testi hazır. Öğretmen senaryosu taslak. |
| 1.4 | Hackathon MVP kapsamını belirleme | TK | Devam ediyor | İlk demo üç ders, dokuz soru ve iki yönlü puan eşitlemeyi kapsıyor. Nihai sunum kapsamı açık. |
| 1.5 | Kullanılacak teknolojileri araştırma | TK | Tamamlandı | [Onaylanan teknoloji kararları](EsitAI-Proje.md#10-teknoloji-kararları-ve-paralel-geliştirme) |
| 1.6 | Ücretsiz servisleri ve maliyetleri değerlendirme | TK | Devam ediyor | Cloud Run ve GPU maliyetini ölç. SIM tarifesini, otomatik SMS koşullarını ve Twilio deneme sınırlarını kontrol et. |
| 1.7 | İki asistan için Türkçe veri kaynaklarını, lisansları ve kullanım izinlerini listeleme | Musa | Devam ediyor | [Kaynak listesi](veri/1.7-kaynaklar.md): 40 kaynak, bağlantılar ve örnek satırlar kontrol edildi. İzzet ve Temel'in incelemesi bekleniyor. |
| 1.8 | Kısa SMS ve telefon konuşması örneklerini bulma, kişisel verileri ayıklama | Musa | Devam ediyor | İzzet'in veri isteğine göre [veri/v1](veri/v1/SURUM.md) hazırlandı: 80 soruluk soru bankası, diyalog denetleme ve bölme aracı, ses kayıt listesi. SMS ve ses diyalogları başka kaynaktan bekleniyor. Gerçek SMS örnekleri KVKK gereği kullanılmadı. |
| 1.9 | Sınıf ve kazanıma göre ders, soru, çözüm ve yanlış cevap örnekleri toplama | Musa | Devam ediyor | [Kesirler verisi](veri/1.9-ders-soru-ornekleri.md) v0.3, 2–8. sınıf: 2.496 soru (1.999 şablon, 497 Matematik.ai), hepsi çözümlü ve ipuçlu, 2.048'i açık uçlu da sorulabilir. 270 anlatım (30 kazanım × 9 biçim: 4 ilgi alanı, 3 seviye, SMS, telefon), 2–8. sınıf ön-son tanılama testleri, eğitim/doğrulama/test ayrımı, 38 yanılgı kodu. Cevaplar bağımsız kontrolle doğrulandı. JSONL biçiminde. |
| 1.10 | Tekrarları ayıklama, eğitim, doğrulama ve test kümelerini ayırıp sürümleme | Musa | Devam ediyor | [v1 hazırlama aracı](veri/araclar/v1_hazirla.py): diyalogları denetler, cekirdek_id'ye göre %80/%10/%10 böler (test yalnızca özgün kayıtlar, her durumdan en az 2), [SURUM.md](veri/v1/SURUM.md) yazar. Diyaloglar gelince çalıştırılacak. |

<a id="asama-2"></a>

## 2. Sistem mimarisi

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 2.1 | Frontend ve backend mimarisi | TK | Tamamlandı | Mobil ve web ortak TypeScript ders paketini, Supabase Auth ve puan RPC’sini kullanıyor. FastAPI asistan örneklerini sunuyor. |
| 2.2 | Veritabanı tasarımı | TK | Devam ediyor | Profil, puan, sınıf, üyelik, ders, konu ve atama tabloları yerel Supabase üzerinde çalışıyor. |
| 2.3 | Yapay zekâ mimarisi | TK | Devam ediyor | İki model sunucuda çalışacak. İzzet ve Temel bellek ihtiyacını ve yanıt süresini ölçecek. |
| 2.4 | İki asistan arasındaki iletişim | TK | Bekliyor | — |
| 2.5 | Android SMS geçidini ve Twilio Voice deneme bağlantısını kurma | TK | Devam ediyor | [Yerel pilot ve ayar kontrolü](README.md#twilio-ve-android-sms-pilotu) hazır. Android cihaz, SIM, Twilio hesabı ve HTTPS bağlantısının saha denemesi kaldı. |
| 2.6 | Dosya depolama sistemi | TK | Bekliyor | — |
| 2.7 | Güvenlik ve kişisel verilerin korunması | TK | Devam ediyor | Hesap bazlı RLS, kullanıcı kimliği doğrulamalı puan eşitleme ve rol değişikliği kontrolleri var. Canlı ortam ve ağ güvenliği açık. |
| 2.8 | Çevrimdışı öncelikli veri katmanı, şifreli profil ayrımı ve misafir modu | TK | Devam ediyor | Misafir ve kullanıcı kayıtları IndexedDB ve SQLite içinde ayrıldı. Mobil oturum SecureStore’da. Ders verisi şifrelemesi açık. |
| 2.9 | Örnek içerikle ilk açılış, ders ve deney paketleri, depolama ve Wi-Fi tercihleri | TK | Devam ediyor | Üç ders ve dört deney pakette. Dört ek görev indirilebilir. Depolama ve Wi-Fi tercihleri bekliyor. |
| 2.10 | Cihazda test puanlama, bilgi haritası, öğretim yöntemi seçimi ve tekrar planı | TK | Devam ediyor | Cihazda puanlama ve açıklamalı geri bildirim var. Bilgi haritası ve tekrar planı açık. |
| 2.11 | Öğretmen taslakları, son eşitleme zamanı ve çakışma çözümü | TK | Bekliyor | — |
| 2.12 | İki model için örnek istek, yanıt ve hata biçimini belirleme, deneme servislerini kurma | TK | Tamamlandı | [İki örnek servis ve 422 hata yanıtı](README.md#servis-sözleşmeleri) FastAPI testlerinden geçti. |

<a id="asama-3"></a>

## 3. UI/UX tasarımı

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 3.1 | Logo ve kurumsal kimlik | TK | Tamamlandı | Kitap simgesi, ünite kapağı ve ders görselleri aynı [yerel çizim setinden](packages/shared/src/art.ts) gelir. |
| 3.2 | Renk paleti ve tipografi | TK | Tamamlandı | Koyu mavi ve turkuaz yüzeyler, sarı ders düğmeleri, web’de yerel Manrope ve mobilde sistem yazı tipi. |
| 3.3 | Öğrenci ekranları | TK | Tamamlandı | Kaldığın konu, kişisel öneriler, [27 konulu kütüphane ve üç oyun](README.md#kütüphane-ve-oyun-odası), sınıf dersleri ve ilerleme özeti mobil ve web’de kullanılabilir. |
| 3.4 | Öğretmen ekranları | TK | Tamamlandı | Sınıf, ders ve paylaşılan ders sayıları hesaptan gelir. Ana sayfadan sınıf yönetimi, öğretmen paneli ve ders oluşturma açılır. |
| 3.5 | Yapay zekâ sohbet ekranı | TK | Tamamlandı | [Asistan](README.md#kişiselleştirilmiş-eğitim-asistanı) sekmesinde konu seçimi, yazılı soru, alıştırma ve geçmiş mobil ve web’de hazır. |
| 3.6 | Erişilebilirlik tasarımları | TK | Devam ediyor | Büyük yazı, azaltılmış hareket, klavye odağı ve laboratuvar etiketleri kontrol edildi. Gerçek kullanıcı testi kaldı. |
| 3.7 | Mobil ve masaüstü uyumluluğu | TK | Devam ediyor | [16 tarayıcı genişliği](tests/web-screens.mjs), iOS simülatörü ve Android emülatörü kontrol edildi. Fiziksel cihaz testi bekliyor. |

<a id="asama-4"></a>

## 4. Temel platform

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 4.1 | Proje kurulumu | TK | Tamamlandı | [Kurulum](README.md#kurulum) · npm workspaces, Expo, Next.js, FastAPI ve yerel Supabase. |
| 4.2 | Kayıt ve giriş sistemi | TK | Tamamlandı | Mobil ve web için e-posta, şifre ve oturum yönetimi. [Hesap testleri](README.md#hesap-testleri) |
| 4.3 | Öğrenci ve öğretmen hesapları | TK | Tamamlandı | Kayıtta öğrenci veya öğretmen seçimi. Girişte kayıtlı profil yüklenir. Öğretmen dersleri önizler. |
| 4.4 | Sınıf oluşturma | TK | Tamamlandı | Öğretmenler mobilde ve web’de [sınıf oluşturup kod paylaşabilir](README.md#sınıf-oluşturma-ve-katılım). |
| 4.5 | Sınıfa öğrenci ekleme | TK | Tamamlandı | Öğrenci sınıf koduyla katılır. Eşzamanlı tekrarlar tek üyelik oluşturur. |
| 4.6 | Ders ve konu yönetimi | TK | Tamamlandı | [Ders ve konu oluşturma](README.md#ders-konu-ve-sınıfa-atama), çoklu sınıfa atama ve öğrencinin dersleri açması mobil ve web’de hazır. |
| 4.7 | Yetkilendirme sistemi | TK | Devam ediyor | Öğretmen yalnızca kendi derslerini kendi sınıflarına atayabilir. Öğrencinin erişimi üyelikle sınırlıdır. Diğer modüllerin izinleri açık. |

<a id="asama-5"></a>

## 5. Dinamik öğrenci profili

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 5.1 | Öğrenciyi tanıma anketi | TK | Tamamlandı | [Üç adımlı anket](README.md#dinamik-öğrenci-profili), özet ve düzenleme mobil ve web’de hazır. |
| 5.2 | İlgi alanları ve hobiler | TK | Tamamlandı | Sekiz ilgi alanı ve kesirler derslerine uyarlanan yerel örnekler. |
| 5.3 | Teknolojik imkânlar | TK | Tamamlandı | Cihazlar, ortak cihaz kullanımı ve internet erişimine göre çalışma önerisi. |
| 5.4 | Erişilebilirlik ihtiyaçları | TK | Tamamlandı | Büyük yazı, geniş satır aralığı ve sade görünüm. Diğer erişilebilirlik çalışmaları Aşama 12 kapsamında. |
| 5.5 | Akademik seviye belirleme | TK | Tamamlandı | Pilot kesirler derslerinde tamamlanan testlerin en iyi puanlarıyla konu düzeyi ve tekrar önerisi. |
| 5.6 | Günlük çalışma kapasitesi | TK | Tamamlandı | Günde 5–60 dakika arasındaki tercihe göre çalışma bölümleri. |
| 5.7 | Otomatik profil güncelleme | TK | Tamamlandı | Test sonrası güncelleme, hesap bazlı çevrimdışı kayıt, sürüm seçimi ve isteğe bağlı öğretmen desteği. |

<a id="asama-6"></a>

## 6. Kişiselleştirilmiş Eğitim Asistanı

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 6.1 | Yapay zekâ entegrasyonu | TK | Devam ediyor | [FastAPI bağlantısı](README.md#genel-asistan-servisi) hazır içerikle çalışıyor. Temel’in modeli ve model doğrulaması bekleniyor. |
| 6.2 | Öğrenciye özel ders anlatımı | Temel | Devam ediyor | Kesirler pilotunda konu başına üç düzeyde hazır anlatım. Model çıktıları bekleniyor. |
| 6.3 | İlgi alanlarına göre örnek oluşturma | Temel | Devam ediyor | Sekiz ilgi alanına göre örnek seçimi cihazda çalışıyor. Yeni örnek üretimi modele bağlı. |
| 6.4 | Seviyeye göre soru oluşturma | Temel | Devam ediyor | Ders puanı ve son cevaba göre üç düzeyli alıştırmalar cihazda üretiliyor. Modelle değerlendirme açık. |
| 6.5 | Cevap değerlendirme | Temel | Devam ediyor | Seçenekli soruların doğruluk kontrolü ve çözüm adımları hazır. Açık uçlu yanıtlar modele bağlı. |
| 6.6 | Alternatif anlatım yöntemleri | Temel | Devam ediyor | Üç konuda seviyeye göre alternatif hazır anlatım ve sayısal kesir örnekleri var. Model bekleniyor. |
| 6.7 | Kişisel çalışma ve telafi programları | Temel | Devam ediyor | Hedef, süre, testler ve son yanıtlara göre üç günlük çalışma ve telafi planları cihazda hazırlanıyor. Model bekleniyor. |
| 6.8 | Öğrenme geçmişi | TK | Tamamlandı | Her öğrenci için cihazdaki son 30 konuşma, kaldığı soru, doğru sayısı ve geçmişi silme hazır. Kanallar arası geçmiş 10.8 kapsamında. |
| 6.9 | Genel asistan modeli için örnek veri biçimi ve başlangıç performansını belirleme | Temel | Bekliyor | [İstemci ve servis sözleşmesi](README.md#genel-asistan-servisi) hazır. Eğitim verisi biçimi ve başlangıç ölçümü Temel’de. |
| 6.10 | Genel asistan modelini eğitme, doğrulama ve sürümünü TK’ye teslim etme | Temel | Bekliyor | — |

<a id="asama-7"></a>

## 7. Kişisel Bilgi Haritası

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 7.1 | Müfredat ve konu ilişkileri | Musa | Devam ediyor | [Kesirler bilgi haritası](veri/7.1-7.2-bilgi-haritasi.md) v0.3: 1–8. sınıf programları tarandı; 2–8. sınıf 32 öğrenme çıktısı (24 kesir, 6 ön koşul, 2 olasılık uygulaması), [JSON](veri/7.1-7.2-kesirler-bilgi-haritasi.json). Diğer temalar sırada. Uygulamadaki pilot: kesirlerde [altı beceri](packages/shared/src/knowledge.ts) ve üç ders ilişkilendirildi. |
| 7.2 | Ön koşul bilgilerini belirleme | Musa | Devam ediyor | Kesirler için 97 ön koşul ilişkisi, 81'i programın temel kabullerinden. Kalan 16 çıkarım için [öğretmen onay listesi](veri/7.1-7.2-ogretmen-kontrol-listesi.md) hazır. [Bilgi haritası](veri/7.1-7.2-bilgi-haritasi.md#72--ön-koşullar) Uygulamadaki pilotta ortak bölen, bölme, pay ve payda gibi ön koşullar tanımlı. |
| 7.3 | Öğrenme eksikliklerini tespit etme | Temel | Devam ediyor | Ders, asistan ve harita cevaplarıyla cihazda dört durum hesaplanıyor. Tam kapsam ve model değerlendirmesi açık. |
| 7.4 | Kök neden analizi | Temel | Devam ediyor | Yanlış cevap sonrası olası ön koşullar ayrı sorularla kontrol ediliyor. Kural tabanlı pilot, model bekleniyor. |
| 7.5 | Kavram yanılgılarını belirleme | Temel | Devam ediyor | Seçeneğe özel geri bildirimler olası yanılgıları gösteriyor. Açık uçlu değerlendirme ve model doğrulaması bekleniyor. |
| 7.6 | Görsel bilgi haritası | TK | Tamamlandı | [İlerlemem → Bilgi haritam](README.md#kişisel-bilgi-haritası) web ve mobilde hazır. Öğrenci özet paylaşabilir, seçtiği öğretmen inceleyip düzeltebilir. |
| 7.7 | Kişisel öğrenme rotası | Temel | Devam ediyor | Ön koşulları, son cevapları ve günlük süreyi kullanan çevrimdışı rota pilotta hazır. Temel’in modeliyle değerlendirme açık. |

<a id="asama-8"></a>

## 8. Kendini değerlendiren yapay zekâ

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 8.1 | Anlatım yöntemlerini kaydetme | TK | Tamamlandı | [Öğrenme kontrolü](README.md#öğrenme-kontrolü) sırasında konu, düzey, yöntem, kaynak ve cevaplar cihazda hesap bazında kaydediliyor. |
| 8.2 | Anlatım öncesi ve sonrası değerlendirme | Temel | Devam ediyor | Kesirler pilotunda aynı düzeyde ikişer farklı soru ile ön ve son kontrol çalışıyor. Temel’in modeliyle doğrulama açık. |
| 8.3 | Öğretim başarısını ölçme | Temel | Devam ediyor | Her yöntem için önceki ve sonraki doğru sayıları karşılaştırılıyor. Pilot ölçütleri modelle sınanacak. |
| 8.4 | Başarısız yöntemleri değiştirme | Temel | Devam ediyor | İki doğruya ulaşılamadığında ikinci yöntem ve yeni sorular sunuluyor. Yöntem seçimi cihazda çalışıyor. Model bekleniyor. |
| 8.5 | Bilgi kalıcılığını ölçme | Temel | Devam ediyor | İki doğrudan 24 saat sonra yeni bir soru açılıyor. Simüle edilen süreyle test edildi. Uzun dönem doğrulama açık. |
| 8.6 | Öğretmen desteği önerisi | Temel | Devam ediyor | İki yöntemden sonra da destek gerekirse öğrenciye öğretmenine sorabileceği bir soru gösteriliyor. Model değerlendirmesi bekleniyor. |

<a id="asama-9"></a>

## 9. Eğitim materyallerinin dönüştürülmesi

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 9.1 | PDF ve belge yükleme | TK | Tamamlandı | Web ve mobilde [dosya seçimi](README.md#kaynaktan-kişiselleştirilmiş-ders) hazır. Yerel serviste metin içeren PDF, PPTX ve DOCX dosyaları doğrulandı. OCR kapsam dışında. |
| 9.2 | Sunum ve ders notu analizi | TK | Tamamlandı | Slayt ve sayfa sırası, bölüm seçimi, metin düzenleme, TXT, Markdown ve yapıştırılan ders notları destekleniyor. |
| 9.3 | Kaynaklara dayalı ders anlatımı | Temel | Devam ediyor | Kaynak cümlelerinden hedefe göre özet ve bölüm referansı hazırlanıyor. Temel’in modeli ve içerik değerlendirmesi bekleniyor. |
| 9.4 | Kişiselleştirilmiş materyal üretimi | Temel | Devam ediyor | Profil, çalışma süresi, ilgi alanı ve kesir testi sonucuna göre cihazda uyarlama hazır. Model ile yeni materyal üretimi bekleniyor. |
| 9.5 | Sesli materyal oluşturma | TK | Tamamlandı | Türkçe sesli okuma ve durdurma eklendi. Çevrimdışı okuma cihazdaki ses desteğine bağlı. Ses dosyası üretilmiyor. |
| 9.6 | Görsel materyal oluşturma | TK | Tamamlandı | Kaynaktaki uygun kesirlerden parçalı şerit, diğer metinlerden seçilebilir kavram kartları hazırlanıyor. |
| 9.7 | Etkileşimli sınav oluşturma | TK | Tamamlandı | Kaynak cümleleriyle boşluk doldurma, anlık geri bildirim, bölüm referansı ve tekrar çözme web ve mobilde hazır. |
| 9.8 | Aynı sınıfta farklı seviyelerde içerik üretimi | Temel | Devam ediyor | Öğretmen üç düzeyi önizleyip yönergeleri düzenleyebilir. Onaylı ortak kaynaktan her öğrenciye cihazında düzey önerilir. Model değerlendirmesi açık. |

<a id="asama-10"></a>

## 10. Eğitim Erişim Asistanı

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 10.1 | Android SMS geçidi ile çift yönlü mesajlaşma | TK | Devam ediyor | [Geçit kurulumu](README.md#android-sms-geçidi). İmza, tekrar kontrolü, aynı SIM ve teslim bildirimi test edildi. Fiziksel SIM denemesi kaldı. |
| 10.2 | SMS üzerinden yapay zekâ ile iletişim | İzzet | Devam ediyor | Serbest SMS İzzet’in diyalog koduna bağlı. İmzalı kartlar ve izin iptali yerelde sınandı. Gemini denemesi yalnızca yetişkin ekip için kurgusal verilerle ayrıldı. Gerçek SMS denemesi bekleniyor. |
| 10.3 | Telefon görüşmesinde yapay zekânın sesli diyalog akışı ve bağlam takibi | İzzet | Devam ediyor | PIN sonrasında İzzet’in diyalog kodu soru bankası, ipucu ve tekrarla sınandı. Deneme hesabında geri arama kapalı. Gemini için sahte yanıt ve hata durumları sınandı. Canlı ses testi bekleniyor. |
| 10.4 | Konuşmayı metne dönüştürme | İzzet | Devam ediyor | Twilio Gather ile Türkçe konuşma ve tuş girdileri bağlı. Gerçek hat testi kaldı. |
| 10.5 | Metni sese dönüştürme | İzzet | Devam ediyor | Twilio Say ve uygulamada sesli okuma var. Telefon ses kalitesi henüz ölçülmedi. |
| 10.6 | Twilio Voice ile izinli ve planlı arama prototipi | TK | Devam ediyor | İzinli numara, PIN ve planlı arama adaptörü yerel testten geçti. Doğrulanmış +90 hatla canlı deneme kaldı. |
| 10.7 | Otomatik soru gönderimi | TK | Devam ediyor | Tek seferlik SMS ve arama planı ile gönderim kuyruğu hazır. Gerçek teslim ve periyodik plan bekliyor. |
| 10.8 | Ortak öğrenme geçmişi | TK | Tamamlandı | Öğrencinin son 80 etkinliği kanallar arasında eşitleniyor. Yanıtlar beceri haritasına aktarılıyor. |
| 10.9 | Çevrimdışı eğitim materyalleri | TK | Tamamlandı | İlk kesirler paketi ve kayıtlı kartlar çevrimdışı açılıyor. Web ilk yüklemede bağlantı gerektirir. |
| 10.10 | Android SMS izinlerini ve Google Play uygunluğunu gerçek cihaz prototipiyle değerlendirme | TK | Devam ediyor | Normal derlemede SMS izinleri kapalı. Özel Android test derlemesi emülatörde sınandı. Fiziksel cihaz ve mağaza uygunluğu açık. |
| 10.11 | İnternet, SMS ve tamamen çevrimdışı modlar arasında geçiş, ücret uyarısı ve kullanıcı onayı | TK | Tamamlandı | Web ve mobilde üç mod, parça tahmini, ücret uyarısı ve gönderim onayı var. |
| 10.12 | Mesaj kimliği, kaynak doğrulama, Türkçe karakterler ve çok parçalı SMS biçimi | TK | Tamamlandı | Mesaj kimliği, öğrenciye bağlı Ed25519 imzası, Türkçe ve bölünmüş kart testleri geçti. |
| 10.13 | Desteklenen Android cihazlarda EşitAI SMS’lerini otomatik alma ve yanıt gönderme | TK | Devam ediyor | Özel Android test derlemesinde ön planda imzalı kart alma emülatörde doğrulandı. Onaylı doğrudan gönderim gerçek cihazda sınanacak. |
| 10.14 | SMS içeriğini sohbet mesajına veya etkileşimli test kartına dönüştürme | TK | Tamamlandı | Ders, üç seçenekli test ve soruya bağlı geri bildirim kartları hazır. |
| 10.15 | iOS ve SMS izni olmayan Android için onaylı gönderim ve yanıt yapıştırma akışı | TK | Tamamlandı | Sistem mesaj ekranı ve imzalı yanıt yapıştırma akışı eklendi. Gerçek SMS teslimi 10.1 kapsamında. |
| 10.16 | Yerel sohbet geçmişi, kayıtlı testler ve bekleyen gönderim kuyruğu | TK | Tamamlandı | Hesaba özel yerel geçmiş, taslak ve 30 bekleyen işlem sınırı var. |
| 10.17 | İnternet geri geldiğinde otomatik eşitleme ve yinelenen kayıtları önleme | TK | Tamamlandı | İnternet modunda bekleyen işlemler kimlikle eşitleniyor. Yinelenen kart ve bağlantı dönüşü test edildi. |
| 10.18 | Telefon ve SMS asistanı modeli için kısa mesaj ve sesli diyalog örneklerini ve başlangıç performansını belirleme | İzzet | Bekliyor | İlk deneme için kısa Türkçe SMS ve konuşma örnekleri bekleniyor. |
| 10.19 | Telefon ve SMS asistanı modelini eğitme, doğrulama ve sürümünü TK’ye teslim etme | İzzet | Bekliyor | Sunucudaki access_reply işlevine bağlanacak model bekleniyor. |

<a id="asama-11"></a>

## 11. Cihazsız eğitim sistemi

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 11.1 | Kişiselleştirilmiş çalışma kitapçığı | TK | Tamamlandı | [Haftalık kitapçık](README.md#cihazsız-eğitim-ve-çalışma-kitapçıkları) üç konu, kısa anlatımlar, örnekler ve altı soru içerir. Hesapsız öğrenci için takma ad kaydı var. |
| 11.2 | Yazdırılabilir PDF oluşturma | TK | Tamamlandı | [İki A4 sayfası](output/pdf/EsitAI-ornek-kitapcik.pdf) web ve mobilde cihazda üretilir. Türkçe karakterler ve sayfa yerleşimi kontrol edildi. |
| 11.3 | Öğretmen onay sistemi | TK | Tamamlandı | Öğretmen günlerin konularını ve cevap anahtarını inceleyip onaylar. Onaydan önce PDF oluşturulmaz. |
| 11.4 | Çözülen kitapçığın fotoğrafını yükleme | TK | Tamamlandı | Web ve mobilde yanıt fotoğrafı cihazda saklanır, öğretmen isterse sunucuya gönderilir. |
| 11.5 | El yazısı ve cevap analizi | TK | Devam ediyor | Kutu ve el yazısı 1–3 için öneriler, sayfa kodu ve belirsiz yanıt denetimi var. Gerçek kâğıt ve el yazısıyla doğruluk çalışması kaldı. |
| 11.6 | Öğretmen doğrulaması | TK | Tamamlandı | Altı yanıt öğretmen doğrulaması gerektirir. Yinelenen doğrulama sunucuda önlenir. |
| 11.7 | Sonuçları öğrenci profiline aktarma | TK | Tamamlandı | Doğrulanan yanıtlar öğrenci profiline ve bilgi haritasına eklenir. Takma ad kayıtları sınıfta ayrı tutulur. |
| 11.8 | Yeni kitapçığı otomatik hazırlama | TK | Tamamlandı | Son yanıtlar ve ön koşullara göre yeni hafta taslağı otomatik hazırlanır. Baskı için yeniden onay alınır. |

<a id="asama-12"></a>

## 12. Erişilebilir eğitim

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 12.1 | Kişiselleştirilebilir arayüz | TK | Tamamlandı | [Erişilebilirlik paneli](README.md#erişilebilir-eğitim) mobil ve webde açık. Öğrenci profiliyle üç tercih eşitleniyor, diğerleri cihazda. |
| 12.2 | Ekran okuyucu uyumluluğu | TK | Devam ediyor | Ders, şekil, yanıt ve gezinme etiketleri ile odak yönetimi eklendi. Fiziksel VoiceOver ve TalkBack doğrulaması kaldı. |
| 12.3 | Sesli yönlendirme | TK | Tamamlandı | Ders, test, seçenek, geri bildirim ve sonuç okuma ile hız ve cümle denetimleri hazır. |
| 12.4 | Görsel betimleme | TK | Tamamlandı | Üç kesir şeridinin boyalı ve boş parçaları yazılı ve sesli betimleniyor. |
| 12.5 | Altyazı sistemi | TK | Tamamlandı | Hazır anlatımda cümleye göre altyazı ve çevrimdışı metin dökümü var. |
| 12.6 | Renk körlüğü desteği | TK | Tamamlandı | Renkten bağımsız noktalar, doğru ve yanlış simgeleri, kesikli kenarlar ve yüksek kontrast var. |
| 12.7 | Disleksiye uygun görünüm | TK | Tamamlandı | Kolay okuma seçeneği anlatımı kısaltır, yazı ve satır aralığını artırır. |
| 12.8 | Dikkat odaklı sade görünüm | TK | Tamamlandı | Dersler anlatım, şekil ve örnek adımlarına ayrıldı. Hafif görünüm dekoratif görselleri gizler. |
| 12.9 | Motor beceri desteği | TK | Devam ediyor | Büyük hedefler, web klavye kısayolları ve cihazın sesle denetim özelliği için etiketler var. Fiziksel cihazda doğrulama kaldı. |
| 12.10 | Çoklu dil desteği | TK | Tamamlandı | Üç kesir dersi ve dokuz soru Türkçe ve İngilizce hazır. Menülerin tamamı henüz çevrilmedi. |

<a id="asama-13"></a>

## 13. Öğretmen paneli ve Eşitsizlik Radarı

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 13.1 | Sınıf yönetimi | TK | Tamamlandı | [Panel](README.md#öğretmen-paneli-ve-eşitsizlik-radarı) üzerinden sınıf seçimi, sınıf yönetimi, ders ve onaylı ödev atama hazır. |
| 13.2 | Öğrenci gelişim raporları | TK | Tamamlandı | İzinli son iki puan paylaşımı, harita, yöntem ve doğrulanmış haftalık kitapçıklar öğrenci raporunda. |
| 13.3 | Sınıf başarı grafikleri | TK | Tamamlandı | Ders bazında doğru / toplam ve ayrı kitapçık grafiği. Paylaşılmayan sonuçlar hesaba katılmaz. |
| 13.4 | Ortak öğrenme eksiklikleri | TK | Tamamlandı | Paylaşılan harita ve doğrulanmış kitapçıklardan altı beceri için tekrar sayıları ve öğrenci filtreleri. |
| 13.5 | Teknolojik erişim analizi | TK | Tamamlandı | Öğrenci izniyle cihaz, kota, ortak kullanım ve internet erişimi. Erişim gruplarına göre ders karşılaştırması. |
| 13.6 | Erişilebilirlik ihtiyaçları | TK | Tamamlandı | İsteğe bağlı büyük yazı, geniş satır aralığı ve sade görünüm tercihleri materyal önerilerine bağlandı. |
| 13.7 | Öğretim yöntemlerinin başarı analizi | TK | Tamamlandı | Tamamlanan yöntem kontrollerinde önce ve sonra doğru oranları ve kontrol sayısı gösteriliyor. |
| 13.8 | Yapay zekâ destekli öğretmen önerileri | Temel | Devam ediyor | Kurala dayalı öneriler ve genel asistan üzerinden örnek çalışma taslağı hazır. Temel’in model bağlantısı ve değerlendirmesi bekleniyor. |
| 13.9 | Eğitim Eşitsizliği Radarı | TK | Tamamlandı | Sınıf bazlı radar, gönüllü paylaşım, geri alma, çevrimdışı özet ve yerel filtreler mobil ve webde test edildi. |

<a id="asama-14"></a>

## 14. Sanal laboratuvar

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 14.1 | Deney altyapısı | TK | Tamamlandı | Mobil ve web aynı [deney motorunu](packages/shared/src/lab.ts) kullanır. [3D sahneler ve sürükleme](tests/web-graphics.mjs), 2D yedek görünüm, çevrimdışı defter ve isteğe bağlı sınıf paylaşımı hazır. |
| 14.2 | Fizik deneyleri | TK | Tamamlandı | Dünya ve Ay’da yükseklik ile düşme süresini karşılaştırma. |
| 14.3 | Kimya deneyleri | TK | Tamamlandı | Son hacim ve boya kütlesinin derişime etkisi. |
| 14.4 | Biyoloji simülasyonları | TK | Tamamlandı | Işık ve yaprak sayısı için temsili fotosentez göstergesi. |
| 14.5 | Elektrik devreleri | TK | Tamamlandı | Anahtar, direnç ve gerilim ile ideal devrede akım ölçümü. |
| 14.6 | Yapay zekâ rehberliği | Temel | Devam ediyor | Çevrimdışı ipuçları ve [hazır rehber servisi](backend/lab.py) çalışıyor. Temel’in modeli henüz bağlı değil. |
| 14.7 | Hata analizi | Temel | Tamamlandı | Değişken kontrolü, açık devre ve ışıksız ortam için anlık açıklama ve sonuçta hata özeti. |
| 14.8 | Deney öncesi ve sonrası değerlendirme | Temel | Tamamlandı | Tahmin ve son soruyu ayrı değerlendirme, gerekçeli yanıtlar ve son 24 sonucun cihazda saklanması. |
| 14.9 | Karışım atölyesi | TK | Tamamlandı | [36 malzeme ve altı görev](README.md#karışım-atölyesi), 2D ve 3D sahneler, hassas terazi, ayırma araçları, sınıf düzeyine göre efekt, cevap, tekrar ve çevrimdışı kayıt. [Web testi](tests/web-workshop.mjs). |

<a id="asama-15"></a>

## 15. Test ve optimizasyon

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 15.1 | Fonksiyonel testler | TK | Tamamlandı | 58 ortak kod testi, 34 API testi, 9 yerel Supabase ve 19 web senaryosu geçti. [Tekrar çalıştırma](README.md#test-ve-optimizasyon). |
| 15.2 | Yapay zekâ doğruluk testleri | TK | Devam ediyor | Hazır yanıtların konu, seviye ve yöntem seçimi doğrulandı. Model doğruluğu için iki eğitilmiş sürüm ve cevap anahtarı bekleniyor. |
| 15.3 | Erişilebilirlik testleri | TK | Devam ediyor | [61 görünüm](tests/web-screens.mjs) için axe, 16 genişlikte yerleşim ve düğme kontrolleri, web klavye ve iOS iki dil testi geçti. Android ve iOS’ta büyük yazı kontrol edildi. Kullanıcı ve fiziksel cihaz testleri kaldı. |
| 15.4 | Güvenlik testleri | TK | Devam ediyor | Yerel rol, üyelik, paylaşım, geri çekme, imzalı kart ve webhook kontrolleri geçti. Canlı ortam yapılandırması ayrıca sınanacak. |
| 15.5 | Düşük internet hızında çalışma testleri | TK | Tamamlandı | [Yavaş bağlantı testi](tests/web-network.mjs) 2 Mbit/sn ve 150 ms gecikmeyle açıldı, önbellekten ders ve çevrimdışı 3B deney çalıştı. |
| 15.6 | Gelen ve giden Twilio Voice çağrılarını ayrı test etme | TK | Devam ediyor | İmzalı Twilio istekleri ve planlı arama testleri yerel benzetimde geçti. Gerçek gelen ve giden arama, gecikme ve ücret ölçülmedi. |
| 15.7 | Performans ve maliyet optimizasyonu | TK | Devam ediyor | İlk yüklenen JS yaklaşık 928 kB ölçüldü. 3D oyun kodu gerektiğinde açılıyor. Arka plandaki periyodik sorgular duraklıyor. Canlı kullanım maliyeti ölçülecek. |
| 15.8 | Uçtan uca öğrenci ve öğretmen senaryoları | TK | Tamamlandı | Yerel öğrenci ve öğretmen hesaplarıyla sınıf, atama, ders, profil, harita, kitapçık, radar ve deney paylaşımı geçti. |
| 15.9 | Öğrenci telefonunda internet kapalıyken Android SMS geçidini uçtan uca sınama | TK | Devam ediyor | İnternetsiz Android emülatöründe imzalı SMS otomatik alındı. Gerçek geçit hattı, tuşlu telefon ve bağlantı kesintisi testi kaldı. |
| 15.10 | İzin reddi ve iOS senaryolarında elle gönderim ve içe aktarmayı deneme | TK | Devam ediyor | [Android izin reddi](tests/android-pilot.yaml) sonrası elle giriş ve [iOS imzalı kart içe aktarma](tests/ios-access.yaml) geçti. Gerçek SMS gönderimi bekliyor. |
| 15.11 | Eksik, sırasız, yinelenen ve sahte SMS ile Türkçe karakter ve ücret uyarısı testleri | TK | Tamamlandı | Eksik ve ters sıradaki parça, tekrar, değiştirilmiş imza, Türkçe karakter, operatör ücreti uyarısı ve Android tek kayıt kontrol edildi. |
| 15.12 | Bağlantısızken uygulamayı yeniden açma ve bağlantı döndüğünde tek kayıt, tek puan doğrulaması | TK | Devam ediyor | Web’de çevrimdışı kayıt, yeniden bağlanma ve cihazlar arası en iyi puan geçti. Android paketi yarım testten devam etti. Süresi dolan öğrenci oturumu için internet gerekir. |
| 15.13 | Uçak modunda ilk açılış, indirilen ders, erişilebilirlik, test ve laboratuvar kontrolü | TK | Devam ediyor | [Bağımsız Android paketi](tests/android-offline.yaml) uçak modunda ilk açılış, ders, taslak, test, erişilebilirlik ve laboratuvarı geçti. Fiziksel cihazda indirilen içerik kontrolü kaldı. |
| 15.14 | Her özellik için üç bağlantı modunu, ortak cihazda profil ayrımını ve taslakların korunmasını doğrulama | TK | Devam ediyor | [Ortak cihaz](tests/web-shared-device.mjs) üzerinde iki öğrenci ve misafir ayrımı, SMS ve deney taslağı geçti. Gerçek operatör matrisi bekliyor. |
| 15.15 | Telefon ve SMS asistanı modelinin kısa yanıt, bağlam takibi ve anlaşılabilirlik sonuçlarını raporlama | İzzet | Bekliyor | Hazır yanıtlarla SMS ve görüşme provası geçti. İzzet’in modeliyle ölçüm bekliyor. |
| 15.16 | Genel asistan modelinin seviye uyumu, doğruluk ve geri bildirim sonuçlarını raporlama | Temel | Bekliyor | Hazır seviye, yöntem ve değerlendirme akışı geçti. Temel’in modeliyle ölçüm bekliyor. |

<a id="asama-16"></a>

## 16. Hackathon hazırlığı

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 16.1 | Demo öğrenci hesapları | TK | Bekliyor | — |
| 16.2 | Örnek sınıf oluşturma | TK | Bekliyor | — |
| 16.3 | Canlı demo senaryosu | TK | Bekliyor | — |
| 16.4 | Proje sunumu | TK | Bekliyor | — |
| 16.5 | Tanıtım videosu | TK | Bekliyor | — |
| 16.6 | Teknik dokümantasyon | TK | Bekliyor | — |
| 16.7 | Sürdürülebilirlik ve gelir modeli | TK | Bekliyor | — |
| 16.8 | Jüri sorularına hazırlık | TK | Bekliyor | — |


## Sınıfta çevrimdışı medya dağıtımı

TK, [hareketli QR aktarımını](README.md#hareketli-qr-ile-çevrimdışı-aktarım) mobil ve web ekranlarına ekledi. [Sanal kamera testi](tests/web-optical.mjs) iki alıcının çevrimdışı dosya almasını ve yeniden yayını doğrular. Tam uzunlukta, düşük bit hızlı 10 dakikalık sesli video orijinal modunda karşılaştırıldı. Sınıf denemesinde bağımsız Android ve iOS derlemeleriyle gerçek akıllı tahtada birden fazla alıcı, galeriye kayıt, uzun süreli ısınma ve etkin veri hızı kontrol edilecek.
