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
| 1.7 | İki asistan için Türkçe veri kaynaklarını, lisansları ve kullanım izinlerini listeleme | Musa | Bekliyor | — |
| 1.8 | Kısa SMS ve telefon konuşması örneklerini bulma, kişisel verileri ayıklama | Musa | Bekliyor | — |
| 1.9 | Sınıf ve kazanıma göre ders, soru, çözüm ve yanlış cevap örnekleri toplama | Musa | Bekliyor | — |
| 1.10 | Tekrarları ayıklama, eğitim, doğrulama ve test kümelerini ayırıp sürümleme | Musa | Bekliyor | — |

<a id="asama-2"></a>

## 2. Sistem mimarisi

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 2.1 | Frontend ve backend mimarisi | TK | Tamamlandı | Mobil ve web ortak TypeScript ders paketini, Supabase Auth ve puan RPC’sini kullanıyor. FastAPI asistan örneklerini sunuyor. |
| 2.2 | Veritabanı tasarımı | TK | Devam ediyor | Profil, puan, sınıf, üyelik, ders, konu ve atama tabloları yerel Supabase üzerinde çalışıyor. |
| 2.3 | Yapay zekâ mimarisi | TK | Devam ediyor | İki model sunucuda çalışacak. İzzet ve Temel bellek ihtiyacını ve yanıt süresini ölçecek. |
| 2.4 | İki asistan arasındaki iletişim | TK | Bekliyor | — |
| 2.5 | Android SMS geçidini ve Twilio Voice deneme bağlantısını kurma | TK | Bekliyor | Ayrı Android cihaz ve SIM, SMS Gateway for Android, HTTPS webhook ve sunucuda saklanan API bilgileri. |
| 2.6 | Dosya depolama sistemi | TK | Bekliyor | — |
| 2.7 | Güvenlik ve kişisel verilerin korunması | TK | Devam ediyor | Hesap bazlı RLS, kullanıcı kimliği doğrulamalı puan eşitleme ve rol değişikliği kontrolleri var. Canlı ortam ve ağ güvenliği açık. |
| 2.8 | Çevrimdışı öncelikli veri katmanı, şifreli profil ayrımı ve misafir modu | TK | Devam ediyor | Misafir ve kullanıcı kayıtları IndexedDB ve SQLite içinde ayrıldı. Mobil oturum SecureStore’da. Ders verisi şifrelemesi açık. |
| 2.9 | Örnek içerikle ilk açılış, ders ve deney paketleri, depolama ve Wi-Fi tercihleri | TK | Devam ediyor | Üç ders pakette. Deneyler ve indirme tercihleri bekliyor. |
| 2.10 | Cihazda test puanlama, bilgi haritası, öğretim yöntemi seçimi ve tekrar planı | TK | Devam ediyor | Cihazda puanlama ve açıklamalı geri bildirim var. Bilgi haritası ve tekrar planı açık. |
| 2.11 | Öğretmen taslakları, son eşitleme zamanı ve çakışma çözümü | TK | Bekliyor | — |
| 2.12 | İki model için örnek istek, yanıt ve hata biçimini belirleme, deneme servislerini kurma | TK | Tamamlandı | [İki örnek servis ve 422 hata yanıtı](README.md#servis-sözleşmeleri) FastAPI testlerinden geçti. |

<a id="asama-3"></a>

## 3. UI/UX tasarımı

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 3.1 | Logo ve kurumsal kimlik | TK | Devam ediyor | [Ortak kitap simgesi ve ders çizimleri](packages/shared/src/art.ts) ilk sürümde kullanılıyor. |
| 3.2 | Renk paleti ve tipografi | TK | Devam ediyor | İlk öğrenci ekranlarında yeşil, sarı ve pastel tonlar, web’de Manrope, mobilde sistem yazısı. |
| 3.3 | Öğrenci ekranları | TK | Devam ediyor | Mobil ve web ders listesi, konu anlatımı, test, açıklama ve ilerleme ekranları hazır. |
| 3.4 | Öğretmen ekranları | TK | Bekliyor | — |
| 3.5 | Yapay zekâ sohbet ekranı | TK | Tamamlandı | [Asistan](README.md#kişiselleştirilmiş-eğitim-asistanı) sekmesinde konu seçimi, yazılı soru, alıştırma ve geçmiş mobil ve web’de hazır. |
| 3.6 | Erişilebilirlik tasarımları | TK | Devam ediyor | Büyük yazı, metinli soru geri bildirimi ve desenli web kesir modeli eklendi. |
| 3.7 | Mobil ve masaüstü uyumluluğu | TK | Devam ediyor | Masaüstü ve dar web ekranları ile iOS simülatörü kontrol edildi. Android cihaz testi açık. |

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
| 7.1 | Müfredat ve konu ilişkileri | Musa | Devam ediyor | Kesirler pilotunda [altı beceri](packages/shared/src/knowledge.ts) ve üç ders ilişkilendirildi. Tam müfredat eşlemesi ve doğrulaması Musa’da. |
| 7.2 | Ön koşul bilgilerini belirleme | Musa | Devam ediyor | Ortak bölen, bölme, pay ve payda gibi ön koşullar pilotta tanımlandı. Müfredat genelinde doğrulama bekleniyor. |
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
| 10.1 | Android SMS geçidi ile çift yönlü mesajlaşma | TK | Bekliyor | sms:received → /webhooks/sms → erişim asistanı → aynı SIM üzerinden SMS. Kaynak doğrulaması ve tekrar kontrolü uygula. |
| 10.2 | SMS üzerinden yapay zekâ ile iletişim | İzzet | Bekliyor | — |
| 10.3 | Telefon görüşmesinde yapay zekânın sesli diyalog akışı ve bağlam takibi | İzzet | Bekliyor | — |
| 10.4 | Konuşmayı metne dönüştürme | İzzet | Bekliyor | — |
| 10.5 | Metni sese dönüştürme | İzzet | Bekliyor | — |
| 10.6 | Twilio Voice ile izinli ve planlı arama prototipi | TK | Bekliyor | Önce doğrulanmış +90 test hattında Türkçe ses alışverişini dene. |
| 10.7 | Otomatik soru gönderimi | TK | Bekliyor | — |
| 10.8 | Ortak öğrenme geçmişi | TK | Bekliyor | — |
| 10.9 | Çevrimdışı eğitim materyalleri | TK | Devam ediyor | İlk matematik paketi yerelde. Web için ilk çevrimiçi yükleme gerekli. |
| 10.10 | Android SMS izinlerini ve Google Play uygunluğunu gerçek cihaz prototipiyle değerlendirme | TK | Bekliyor | — |
| 10.11 | İnternet, SMS ve tamamen çevrimdışı modlar arasında geçiş, ücret uyarısı ve kullanıcı onayı | TK | Bekliyor | — |
| 10.12 | Mesaj kimliği, kaynak doğrulama, Türkçe karakterler ve çok parçalı SMS biçimi | TK | Bekliyor | — |
| 10.13 | Desteklenen Android cihazlarda EşitAI SMS’lerini otomatik alma ve yanıt gönderme | TK | Bekliyor | — |
| 10.14 | SMS içeriğini sohbet mesajına veya etkileşimli test kartına dönüştürme | TK | Bekliyor | — |
| 10.15 | iOS ve SMS izni olmayan Android için onaylı gönderim ve yanıt yapıştırma akışı | TK | Bekliyor | — |
| 10.16 | Yerel sohbet geçmişi, kayıtlı testler ve bekleyen gönderim kuyruğu | TK | Bekliyor | — |
| 10.17 | İnternet geri geldiğinde otomatik eşitleme ve yinelenen kayıtları önleme | TK | Devam ediyor | Öğrenci puanları hesap kimliğine göre eşitleniyor. SMS kayıtları henüz bağlı değil. |
| 10.18 | Telefon ve SMS asistanı modeli için kısa mesaj ve sesli diyalog örneklerini ve başlangıç performansını belirleme | İzzet | Bekliyor | — |
| 10.19 | Telefon ve SMS asistanı modelini eğitme, doğrulama ve sürümünü TK’ye teslim etme | İzzet | Bekliyor | — |

<a id="asama-11"></a>

## 11. Cihazsız eğitim sistemi

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 11.1 | Kişiselleştirilmiş çalışma kitapçığı | TK | Bekliyor | — |
| 11.2 | Yazdırılabilir PDF oluşturma | TK | Bekliyor | — |
| 11.3 | Öğretmen onay sistemi | TK | Bekliyor | — |
| 11.4 | Çözülen kitapçığın fotoğrafını yükleme | TK | Bekliyor | — |
| 11.5 | El yazısı ve cevap analizi | TK | Bekliyor | — |
| 11.6 | Öğretmen doğrulaması | TK | Bekliyor | — |
| 11.7 | Sonuçları öğrenci profiline aktarma | TK | Bekliyor | — |
| 11.8 | Yeni kitapçığı otomatik hazırlama | TK | Bekliyor | — |

<a id="asama-12"></a>

## 12. Erişilebilir eğitim

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 12.1 | Kişiselleştirilebilir arayüz | TK | Devam ediyor | Büyük yazı tercihi iki istemcide yerel olarak saklanıyor. |
| 12.2 | Ekran okuyucu uyumluluğu | TK | Bekliyor | — |
| 12.3 | Sesli yönlendirme | TK | Bekliyor | — |
| 12.4 | Görsel betimleme | TK | Bekliyor | — |
| 12.5 | Altyazı sistemi | TK | Bekliyor | — |
| 12.6 | Renk körlüğü desteği | TK | Bekliyor | — |
| 12.7 | Disleksiye uygun görünüm | TK | Bekliyor | — |
| 12.8 | Dikkat odaklı sade görünüm | TK | Bekliyor | — |
| 12.9 | Motor beceri desteği | TK | Bekliyor | — |
| 12.10 | Çoklu dil desteği | TK | Bekliyor | — |

<a id="asama-13"></a>

## 13. Öğretmen paneli ve Eşitsizlik Radarı

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 13.1 | Sınıf yönetimi | TK | Devam ediyor | Sınıf oluşturma, katılım, üye listesi ve ders atama hazır. |
| 13.2 | Öğrenci gelişim raporları | TK | Bekliyor | — |
| 13.3 | Sınıf başarı grafikleri | TK | Bekliyor | — |
| 13.4 | Ortak öğrenme eksiklikleri | TK | Bekliyor | — |
| 13.5 | Teknolojik erişim analizi | TK | Bekliyor | — |
| 13.6 | Erişilebilirlik ihtiyaçları | TK | Bekliyor | — |
| 13.7 | Öğretim yöntemlerinin başarı analizi | TK | Bekliyor | — |
| 13.8 | Yapay zekâ destekli öğretmen önerileri | Temel | Bekliyor | — |
| 13.9 | Eğitim Eşitsizliği Radarı | TK | Bekliyor | — |

<a id="asama-14"></a>

## 14. Sanal laboratuvar

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 14.1 | Deney altyapısı | TK | Bekliyor | — |
| 14.2 | Fizik deneyleri | TK | Bekliyor | — |
| 14.3 | Kimya deneyleri | TK | Bekliyor | — |
| 14.4 | Biyoloji simülasyonları | TK | Bekliyor | — |
| 14.5 | Elektrik devreleri | TK | Bekliyor | — |
| 14.6 | Yapay zekâ rehberliği | Temel | Bekliyor | — |
| 14.7 | Hata analizi | Temel | Bekliyor | — |
| 14.8 | Deney öncesi ve sonrası değerlendirme | Temel | Bekliyor | — |

<a id="asama-15"></a>

## 15. Test ve optimizasyon

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 15.1 | Fonksiyonel testler | TK | Devam ediyor | Ortak mantık ve API testleri ile tarayıcı ve iOS akışları geçti. |
| 15.2 | Yapay zekâ doğruluk testleri | TK | Bekliyor | — |
| 15.3 | Erişilebilirlik testleri | TK | Bekliyor | — |
| 15.4 | Güvenlik testleri | TK | Devam ediyor | [Yerel API testleri](tests/accounts.mjs) farklı kullanıcıya yazma, başka profil okuma, rol değiştirme ve anonim puan çağrısını sınar. |
| 15.5 | Düşük internet hızında çalışma testleri | TK | Bekliyor | — |
| 15.6 | Gelen ve giden Twilio Voice çağrılarını ayrı test etme | TK | Bekliyor | Numara temini, iki yönlü ses, yanıt gecikmesi ve dakika maliyetini kaydet. |
| 15.7 | Performans ve maliyet optimizasyonu | TK | Bekliyor | — |
| 15.8 | Uçtan uca öğrenci ve öğretmen senaryoları | TK | Devam ediyor | [Ders atama](tests/web-courses.mjs), [sınıf](tests/web-classes.mjs) ve [hesap](tests/web-accounts.mjs) senaryoları eklendi. |
| 15.9 | Öğrenci telefonunda internet kapalıyken Android SMS geçidini uçtan uca sınama | TK | Bekliyor | Tuşlu telefon ve uygulamada soru, yanıt ve test kartını doğrula. Geçit interneti kesilip geri geldiğinde çift yanıt oluşmadığını kontrol et. |
| 15.10 | İzin reddi ve iOS senaryolarında elle gönderim ve içe aktarmayı deneme | TK | Bekliyor | — |
| 15.11 | Eksik, sırasız, yinelenen ve sahte SMS ile Türkçe karakter ve ücret uyarısı testleri | TK | Bekliyor | — |
| 15.12 | Bağlantısızken uygulamayı yeniden açma ve bağlantı döndüğünde tek kayıt, tek puan doğrulaması | TK | Devam ediyor | Web’de çevrimdışı yeniden yükleme, API’de tekrar gönderim ve iki istemci arasında en yüksek puan kontrol edildi. Web’de süresi dolmuş oturumla çevrimdışı açılışta misafir ekranı geliyor. Öğrenci erişimi için çevrimiçi oturum yenileme gerekiyor. Bağımsız paket testi bekliyor. |
| 15.13 | Uçak modunda ilk açılış, indirilen ders, erişilebilirlik, test ve laboratuvar kontrolü | TK | Bekliyor | — |
| 15.14 | Her özellik için üç bağlantı modunu, ortak cihazda profil ayrımını ve taslakların korunmasını doğrulama | TK | Bekliyor | — |
| 15.15 | Telefon ve SMS asistanı modelinin kısa yanıt, bağlam takibi ve anlaşılabilirlik sonuçlarını raporlama | İzzet | Bekliyor | — |
| 15.16 | Genel asistan modelinin seviye uyumu, doğruluk ve geri bildirim sonuçlarını raporlama | Temel | Bekliyor | — |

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
