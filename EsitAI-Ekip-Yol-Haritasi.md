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
| 1.1 | Proje kapsamını kesinleştirme | TK | Bekliyor | — |
| 1.2 | Kullanıcı rollerini belirleme | TK | Bekliyor | — |
| 1.3 | Kullanıcı senaryolarını hazırlama | TK | Bekliyor | — |
| 1.4 | Hackathon MVP kapsamını belirleme | TK | Bekliyor | — |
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
| 2.1 | Frontend ve backend mimarisi | TK | Devam ediyor | TK mobil ve web uygulamalarını aynı anda, ortak FastAPI sözleşmesiyle geliştirecek. |
| 2.2 | Veritabanı tasarımı | TK | Bekliyor | — |
| 2.3 | Yapay zekâ mimarisi | TK | Devam ediyor | İki model sunucuda çalışacak. İzzet ve Temel bellek ihtiyacını ve yanıt süresini ölçecek. |
| 2.4 | İki asistan arasındaki iletişim | TK | Bekliyor | — |
| 2.5 | Android SMS geçidini ve Twilio Voice deneme bağlantısını kurma | TK | Bekliyor | Ayrı Android cihaz ve SIM, SMS Gateway for Android, HTTPS webhook ve sunucuda saklanan API bilgileri. |
| 2.6 | Dosya depolama sistemi | TK | Bekliyor | — |
| 2.7 | Güvenlik ve kişisel verilerin korunması | TK | Bekliyor | — |
| 2.8 | Çevrimdışı öncelikli veri katmanı, şifreli profil ayrımı ve misafir modu | TK | Bekliyor | — |
| 2.9 | Örnek içerikle ilk açılış, ders ve deney paketleri, depolama ve Wi-Fi tercihleri | TK | Bekliyor | — |
| 2.10 | Cihazda test puanlama, bilgi haritası, öğretim yöntemi seçimi ve tekrar planı | TK | Bekliyor | — |
| 2.11 | Öğretmen taslakları, son eşitleme zamanı ve çakışma çözümü | TK | Bekliyor | — |
| 2.12 | İki model için örnek istek, yanıt ve hata biçimini belirleme, deneme servislerini kurma | TK | Bekliyor | — |

<a id="asama-3"></a>

## 3. UI/UX tasarımı

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 3.1 | Logo ve kurumsal kimlik | TK | Bekliyor | — |
| 3.2 | Renk paleti ve tipografi | TK | Bekliyor | — |
| 3.3 | Öğrenci ekranları | TK | Bekliyor | — |
| 3.4 | Öğretmen ekranları | TK | Bekliyor | — |
| 3.5 | Yapay zekâ sohbet ekranı | TK | Bekliyor | — |
| 3.6 | Erişilebilirlik tasarımları | TK | Bekliyor | — |
| 3.7 | Mobil ve masaüstü uyumluluğu | TK | Bekliyor | — |

<a id="asama-4"></a>

## 4. Temel platform

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 4.1 | Proje kurulumu | TK | Bekliyor | — |
| 4.2 | Kayıt ve giriş sistemi | TK | Bekliyor | — |
| 4.3 | Öğrenci ve öğretmen hesapları | TK | Bekliyor | — |
| 4.4 | Sınıf oluşturma | TK | Bekliyor | — |
| 4.5 | Sınıfa öğrenci ekleme | TK | Bekliyor | — |
| 4.6 | Ders ve konu yönetimi | TK | Bekliyor | — |
| 4.7 | Yetkilendirme sistemi | TK | Bekliyor | — |

<a id="asama-5"></a>

## 5. Dinamik öğrenci profili

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 5.1 | Öğrenciyi tanıma anketi | TK | Bekliyor | — |
| 5.2 | İlgi alanları ve hobiler | TK | Bekliyor | — |
| 5.3 | Teknolojik imkânlar | TK | Bekliyor | — |
| 5.4 | Erişilebilirlik ihtiyaçları | TK | Bekliyor | — |
| 5.5 | Akademik seviye belirleme | TK | Bekliyor | — |
| 5.6 | Günlük çalışma kapasitesi | TK | Bekliyor | — |
| 5.7 | Otomatik profil güncelleme | TK | Bekliyor | — |

<a id="asama-6"></a>

## 6. Kişiselleştirilmiş Eğitim Asistanı

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 6.1 | Yapay zekâ entegrasyonu | TK | Bekliyor | — |
| 6.2 | Öğrenciye özel ders anlatımı | Temel | Bekliyor | — |
| 6.3 | İlgi alanlarına göre örnek oluşturma | Temel | Bekliyor | — |
| 6.4 | Seviyeye göre soru oluşturma | Temel | Bekliyor | — |
| 6.5 | Cevap değerlendirme | Temel | Bekliyor | — |
| 6.6 | Alternatif anlatım yöntemleri | Temel | Bekliyor | — |
| 6.7 | Kişisel çalışma ve telafi programları | Temel | Bekliyor | — |
| 6.8 | Öğrenme geçmişi | TK | Bekliyor | — |
| 6.9 | Genel asistan modeli için örnek veri biçimi ve başlangıç performansını belirleme | Temel | Bekliyor | — |
| 6.10 | Genel asistan modelini eğitme, doğrulama ve sürümünü TK’ye teslim etme | Temel | Bekliyor | — |

<a id="asama-7"></a>

## 7. Kişisel Bilgi Haritası

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 7.1 | Müfredat ve konu ilişkileri | Musa | Devam ediyor | [Kesirler bilgi haritası](veri/7.1-7.2-bilgi-haritasi.md) v0.3: 1–8. sınıf programları tarandı; 2–8. sınıf 32 öğrenme çıktısı (24 kesir, 6 ön koşul, 2 olasılık uygulaması), [JSON](veri/7.1-7.2-kesirler-bilgi-haritasi.json). Diğer temalar sırada. |
| 7.2 | Ön koşul bilgilerini belirleme | Musa | Devam ediyor | Kesirler için 97 ön koşul ilişkisi, 81'i programın temel kabullerinden. Kalan 16 çıkarım için [öğretmen onay listesi](veri/7.1-7.2-ogretmen-kontrol-listesi.md) hazır. [Bilgi haritası](veri/7.1-7.2-bilgi-haritasi.md#72--ön-koşullar) |
| 7.3 | Öğrenme eksikliklerini tespit etme | Temel | Bekliyor | — |
| 7.4 | Kök neden analizi | Temel | Bekliyor | — |
| 7.5 | Kavram yanılgılarını belirleme | Temel | Bekliyor | — |
| 7.6 | Görsel bilgi haritası | TK | Bekliyor | — |
| 7.7 | Kişisel öğrenme rotası | Temel | Bekliyor | — |

<a id="asama-8"></a>

## 8. Kendini değerlendiren yapay zekâ

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 8.1 | Anlatım yöntemlerini kaydetme | TK | Bekliyor | — |
| 8.2 | Anlatım öncesi ve sonrası değerlendirme | Temel | Bekliyor | — |
| 8.3 | Öğretim başarısını ölçme | Temel | Bekliyor | — |
| 8.4 | Başarısız yöntemleri değiştirme | Temel | Bekliyor | — |
| 8.5 | Bilgi kalıcılığını ölçme | Temel | Bekliyor | — |
| 8.6 | Öğretmen desteği önerisi | Temel | Bekliyor | — |

<a id="asama-9"></a>

## 9. Eğitim materyallerinin dönüştürülmesi

| No | Görev | Sorumlu | Durum | Çıktı veya not |
|---|---|---|---|---|
| 9.1 | PDF ve belge yükleme | TK | Bekliyor | — |
| 9.2 | Sunum ve ders notu analizi | TK | Bekliyor | — |
| 9.3 | Kaynaklara dayalı ders anlatımı | Temel | Bekliyor | — |
| 9.4 | Kişiselleştirilmiş materyal üretimi | Temel | Bekliyor | — |
| 9.5 | Sesli materyal oluşturma | TK | Bekliyor | — |
| 9.6 | Görsel materyal oluşturma | TK | Bekliyor | — |
| 9.7 | Etkileşimli sınav oluşturma | TK | Bekliyor | — |
| 9.8 | Aynı sınıfta farklı seviyelerde içerik üretimi | Temel | Bekliyor | — |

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
| 10.9 | Çevrimdışı eğitim materyalleri | TK | Bekliyor | — |
| 10.10 | Android SMS izinlerini ve Google Play uygunluğunu gerçek cihaz prototipiyle değerlendirme | TK | Bekliyor | — |
| 10.11 | İnternet, SMS ve tamamen çevrimdışı modlar arasında geçiş, ücret uyarısı ve kullanıcı onayı | TK | Bekliyor | — |
| 10.12 | Mesaj kimliği, kaynak doğrulama, Türkçe karakterler ve çok parçalı SMS biçimi | TK | Bekliyor | — |
| 10.13 | Desteklenen Android cihazlarda EşitAI SMS’lerini otomatik alma ve yanıt gönderme | TK | Bekliyor | — |
| 10.14 | SMS içeriğini sohbet mesajına veya etkileşimli test kartına dönüştürme | TK | Bekliyor | — |
| 10.15 | iOS ve SMS izni olmayan Android için onaylı gönderim ve yanıt yapıştırma akışı | TK | Bekliyor | — |
| 10.16 | Yerel sohbet geçmişi, kayıtlı testler ve bekleyen gönderim kuyruğu | TK | Bekliyor | — |
| 10.17 | İnternet geri geldiğinde otomatik eşitleme ve yinelenen kayıtları önleme | TK | Bekliyor | — |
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
| 12.1 | Kişiselleştirilebilir arayüz | TK | Bekliyor | — |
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
| 13.1 | Sınıf yönetimi | TK | Bekliyor | — |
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
| 15.1 | Fonksiyonel testler | TK | Bekliyor | — |
| 15.2 | Yapay zekâ doğruluk testleri | TK | Bekliyor | — |
| 15.3 | Erişilebilirlik testleri | TK | Bekliyor | — |
| 15.4 | Güvenlik testleri | TK | Bekliyor | — |
| 15.5 | Düşük internet hızında çalışma testleri | TK | Bekliyor | — |
| 15.6 | Gelen ve giden Twilio Voice çağrılarını ayrı test etme | TK | Bekliyor | Numara temini, iki yönlü ses, yanıt gecikmesi ve dakika maliyetini kaydet. |
| 15.7 | Performans ve maliyet optimizasyonu | TK | Bekliyor | — |
| 15.8 | Uçtan uca öğrenci ve öğretmen senaryoları | TK | Bekliyor | — |
| 15.9 | Öğrenci telefonunda internet kapalıyken Android SMS geçidini uçtan uca sınama | TK | Bekliyor | Tuşlu telefon ve uygulamada soru, yanıt ve test kartını doğrula. Geçit interneti kesilip geri geldiğinde çift yanıt oluşmadığını kontrol et. |
| 15.10 | İzin reddi ve iOS senaryolarında elle gönderim ve içe aktarmayı deneme | TK | Bekliyor | — |
| 15.11 | Eksik, sırasız, yinelenen ve sahte SMS ile Türkçe karakter ve ücret uyarısı testleri | TK | Bekliyor | — |
| 15.12 | Bağlantısızken uygulamayı yeniden açma ve bağlantı döndüğünde tek kayıt, tek puan doğrulaması | TK | Bekliyor | — |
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
