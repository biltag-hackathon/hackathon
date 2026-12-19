# EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu

## Problem

Eğitimde fırsat eşitsizliği; öğrencilerin ekonomik koşulları, teknolojik imkânları, sağlık sorunları, fiziksel engelleri ve akademik seviyelerindeki farklılıklardan kaynaklanmaktadır.

Her öğrenci internete, akıllı telefona, bilgisayara veya yeterli eğitim materyaline erişememektedir. Bunun yanında mevcut eğitim içerikleri öğrencilerin bireysel ihtiyaçlarına, ilgi alanlarına ve öğrenme eksikliklerine yeterince uyum sağlayamamaktadır.

Öğretmenlerin ise her öğrencinin ihtiyaçlarını ayrı ayrı belirlemesi, kişiselleştirilmiş materyaller hazırlaması ve gelişimlerini sürekli takip etmesi oldukça zordur.

## Çözüm

Öğrencilerin sahip oldukları imkânlardan bağımsız olarak eğitime erişmelerini sağlayan ve eğitim sürecini bireysel ihtiyaçlarına göre şekillendiren, iki farklı yapay zekâ asistanının birlikte çalıştığı bir eğitim platformu geliştirmek.

## 1. Eğitim Erişim Asistanı

İnternet veya akıllı cihaz erişimi olmayan öğrencilerin eğitimden mahrum kalmasını önlemek.

- SMS üzerinden soru sorma ve cevap alma.
- Normal telefon araması üzerinden yapay zekâ ile konuşma.
- Öğrencinin seviyesine uygun ders anlatımı.
- Belirli aralıklarla öğrenciye sorular gönderme.
- Öğrencinin cevaplarını değerlendirerek gelişimini takip etme.
- Öğrenme geçmişini ana eğitim platformuyla birleştirme.

### Uygulamada internetsiz SMS modu

Öğrenci mobil veri veya Wi-Fi olmadan da uygulamadaki sohbet ve test ekranlarını kullanabilir. Yeni bir yapay zekâ yanıtı almak için telefonun SMS alıp gönderebilmesi ve EşitAI sunucusunun SMS hizmetine bağlı olması gerekir.

| Bağlantı | Uygulamanın davranışı |
|---|---|
| İnternet var | Sorular ve yanıtlar internet üzerinden iletilir. Bekleyen çalışmalar eşitlenir. |
| Yalnızca SMS var | Öğrenci olası ücreti görüp SMS modunu açar. Kısa dersler, sorular ve yanıtlar SMS ile taşınır. |
| İnternet ve SMS yok | Kayıtlı konuşmalar, indirilmiş dersler ve testler açılır. Yeni sorular ve cevaplar cihazda bekler. |

Örneğin sunucu “12 şutun 3’ü gol oldu. Hangi kesir bunu gösterir?” sorusunu seçenekleriyle birlikte kısa bir SMS olarak gönderir. Otomatik alım destekleniyorsa uygulama gelen EşitAI mesajını doğrular, parçalarını birleştirir ve soruyu seçenekli bir test kartı olarak gösterir. Öğrenci bir seçenek işaretlediğinde uygulama soru kimliğini ve seçimi SMS ile sunucuya iletir. Sunucunun açıklaması aynı kartın altında görünür.

**Platform desteği**

- Android’de otomatik alma ve gönderme, gerekli izinlerin alınmasına ve [Google Play SMS politikasına](https://support.google.com/googleplay/android-developer/answer/10208820?hl=tr) uygunluğun doğrulanmasına bağlıdır. Bu özellik için önce gerçek cihazda fizibilite testi yapılır.
- iOS’ta ve otomatik erişimin bulunmadığı Android cihazlarda öğrenci [sistem mesaj ekranında gönderimi onaylar](https://developer.apple.com/documentation/messageui/mfmessagecomposeviewcontroller) ve gelen yanıtı uygulamaya yapıştırır. Tuşlu telefonlarda doğrudan SMS ile eğitim devam eder.

**Kayıt ve eşitleme**

Uygulama yalnızca doğrulanmış EşitAI içeriğini işler. SMS metnine öğrenci adı, sağlık bilgisi veya profil ayrıntıları eklenmez. Gönderim öncesinde tahmini SMS parça sayısı gösterilir. Eksik mesajlar tamamlanana kadar bekler. İnternet geri geldiğinde uygulama yerel geçmişi sunucuyla otomatik eşitler. Benzersiz mesaj kimlikleri sayesinde aynı cevap iki kez puanlanmaz ve teslim edilmiş bir soru yeniden gönderilmez.

### Planlı telefon görüşmeleri

Öğrenci ve velisi görüşmeyi kabul ettiğinde EşitAI, belirledikleri gün ve saatlerde öğrenciyi normal telefon hattından arar. Görüşme başında öğrencinin müsait olup olmadığını sorar. Öğrenci aramayı erteleyebilir veya otomatik aramaları kapatabilir.

Asistan son dersten kısa bir tekrar sorusu seçer. Yanıta göre ipucu verir, farklı bir örnek sunar veya bir sonraki konuya geçer. Görüşmenin eğitimle ilgili sonuçlarını öğrencinin öğrenme geçmişine kaydeder. Ortak kullanılan telefonlarda öğrenci doğrulanana kadar kişisel bilgileri ve ders sonuçlarını paylaşmaz.

## 2. Kişiselleştirilmiş Eğitim Asistanı

Eğitim içeriklerini öğrencinin bireysel ihtiyaçlarına göre yeniden düzenlemek.

- Öğrencinin hobilerine ve ilgi alanlarına uygun örnekler oluşturma.
- Sağlık sorunları nedeniyle eğitimine ara veren öğrencilere telafi programları hazırlama.
- Öğrencinin eğitimsel ihtiyaçlarına göre ders süresini ve yoğunluğunu düzenleme.
- Akademik seviyesine göre kişiselleştirilmiş ders anlatımı.
- Öğrencinin anlamadığı konuları farklı yöntemlerle yeniden anlatma.
- Öğretmenin yüklediği kaynakları öğrenciye özel eğitim materyallerine dönüştürme.

### Dinamik öğrenci profili

Öğrencinin sınıfı, hedefleri, ilgi alanları, kullanabildiği cihazlar, internet erişimi, çalışmaya ayırabildiği süre ve erişilebilirlik tercihleri ortak bir profilde tutulur. Öğrenci ve öğretmen bu bilgileri güncelleyebilir.

Asistan, farklı anlatımlardan sonra öğrencinin yeni soruları nasıl çözdüğünü izler. Sonraki derslerin süresini, örneklerini ve zorluk düzeyini bu gözlemlere göre ayarlar. Örneğin futbolu seven ve günde 20 dakika çalışabilen bir öğrenciye kesirleri şut ve gol sayıları üzerinden iki kısa etkinlikle anlatabilir.

## 3. Engelli Öğrenciler İçin Erişilebilir Eğitim

Fiziksel engellerin ve farklı öğrenme ihtiyaçlarının eğitim sürecinde oluşturduğu engelleri azaltmak.

- Görme engelli öğrenciler için sesli anlatım ve görsel betimleme.
- İşitme engelli öğrenciler için altyazı, yazılı ve görsel anlatım.
- Renk körlüğü yaşayan öğrenciler için uygun renkler, desenler ve semboller.
- Disleksi yaşayan öğrenciler için sadeleştirilmiş ve seslendirilebilir içerikler.
- Dikkat güçlüğü yaşayan öğrenciler için kısa ve bölümlere ayrılmış dersler.
- Dil farklılığı yaşayan öğrenciler için çok dilli eğitim desteği.

### Öğrenciye göre uyarlanan arayüz

Öğrenci, herhangi bir tanı bildirmeden ihtiyaç duyduğu ayarları seçebilir, birlikte kullanabilir ve istediği zaman değiştirebilir.

- Yazı boyutu, satır aralığı ve kontrast ayarları.
- Ekran okuyucu desteği, sesli yönlendirme ve altyazılar.
- Grafiklerde renklerle birlikte desen ve semboller.
- Tek seferde bir görev gösteren sade çalışma ekranı.
- Büyük düğmeler, klavye ile gezinme ve sesli kontrol.
- Düşük donanımlı cihazlar için daha az veri kullanan görünüm.

## 4. Öğrenme Eksikliklerinin Tespit Edilmesi

Öğrencinin yalnızca hangi konuyu bilmediğini değil, neden öğrenemediğini de araştırmak.

- Öğrencinin konuşmalarını, sorularını ve cevaplarını analiz etme.
- Belirli aralıklarla seviyesine uygun sorular sorma.
- Kişisel öğrenme haritası oluşturma.
- Geçmiş sınıflardan gelen temel bilgi eksikliklerini tespit etme.
- Kavram yanılgılarını belirleme.
- Eksik konulara yönelik kişisel telafi programları hazırlama.
- Öğrenilen bilgilerin kalıcılığını ölçme.

### Kişisel bilgi haritası ve eksikliğin kaynağını araştırma

Bilgi haritası her konuyu, onu öğrenmek için gereken ön bilgilerle ilişkilendirir. Asistan öğrencinin zorlandığı adımdan başlayarak kısa sorularla hangi ön bilgilerin eksik olabileceğini araştırır.

Örneğin öğrenci 12 şutun 3’ünün gol olduğu bir soruda 3/12 kesrini doğru yazıyor ancak sadeleştiremiyorsa asistan önce ortak bölen bulmayı ve bölme işlemini ayrı ayrı kontrol eder. Eksik görünen beceri için kısa bir çalışma hazırlar. Ardından öğrencinin bu beceriyi kullanabildiğini yeni bir kesir sorusuyla sınar.

Haritada öğrencinin gösterdiği beceriler, destek gereken konular ve henüz yeterli kanıt bulunmayan alanlar ayrı gösterilir. Öğretmen değerlendirmeyi inceleyebilir ve düzeltebilir.

## 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni

Yapay zekânın yalnızca öğrencinin başarısını değil, kendi öğretim yöntemlerinin başarısını da değerlendirmesini sağlamak.

- Hangi anlatım yöntemlerinin öğrenci için daha etkili olduğunu belirleme.
- Başarısız anlatım yöntemlerini değiştirme.
- Aynı konuyu farklı örneklerle yeniden anlatma.
- Anlatım sonrasında öğrencinin konuyu öğrenip öğrenmediğini ölçme.
- Gerektiğinde öğretmen desteği önerme.

## 6. Eğitim Materyallerinin Dönüştürülmesi

Öğretmenlerin yüklediği ders notlarını, kitapları, PDF dosyalarını ve sunumları farklı öğrenci ihtiyaçlarına uygun hâle getirmek.

- Sesli eğitim materyalleri.
- Görsel eğitim içerikleri.
- Erişilebilir ders belgeleri.
- Öğrenciye özel çalışma kaynakları.
- Etkileşimli sınavlar.
- SMS üzerinden kullanılabilecek ders içerikleri.
- Çevrimdışı eğitim materyalleri.

### Aynı sınıfta tek kaynaktan farklı dersler

Öğretmen bir kaynak yükler ve sınıfın ortak öğrenme hedefini seçer. EşitAI her öğrenci için anlatım biçimini, örnekleri, ön alıştırmaları ve çalışma hızını profiline göre uyarlar. Öğretmen hazırlanan sürümleri inceleyip düzenleyebilir ve onaylayabilir.

Örneğin hedef bir bütünün belirli bir kısmını kesirle ifade etmekse aynı ders farklı biçimlerde sunulabilir.

| Öğrencinin ihtiyacı veya ilgisi | Hazırlanan etkinlik |
|---|---|
| Futbola ilgi duyuyor | Gol olan şutların tüm şutlar içindeki payını kesirle yazar. |
| Sesli anlatım kullanıyor | Eş parçalara ayrılmış bir bütünün betimlemesini dinler ve sözlü yanıt verir. |
| Yalnızca tuşlu telefon kullanıyor | Kısa soruyu SMS ile alır ve kesri mesajla gönderir. |
| Pay ve paydayı karıştırıyor | Önce toplam parça sayısını, sonra seçilen parça sayısını belirler. |
| Evinde cihaz yok | Basılı kitapçıkta boyalı parçaların bütüne oranını kesirle yazar. |

### Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı

1. EşitAI öğrencinin bilgi haritasına göre haftalık bir kitapçık hazırlar. Kitapçık kısa anlatımlar, çözümlü örnekler ve bağımsız alıştırmalar içerir.
2. Öğretmen kitapçığı kontrol eder, okulda yazdırır ve öğrenciye verir.
3. Öğrenci evde kâğıt üzerinde çalışır ve kitapçığı öğretmenine teslim eder.
4. Öğretmen yanıt sayfalarının fotoğraflarını sisteme yükler. Asistan okuyamadığı veya değerlendirmesinden emin olmadığı yanıtları öğretmene gösterir.
5. Öğretmenin doğruladığı sonuçlar bilgi haritasına işlenir. Bir sonraki kitapçık bu sonuçlara göre hazırlanır.

## 7. Sanal Laboratuvar

Laboratuvar ve deney ekipmanlarına erişemeyen öğrencilerin uygulamalı eğitim almasını sağlamak.

- Sanal fizik ve kimya deneyleri.
- Elektrik devresi uygulamaları.
- Biyoloji simülasyonları.
- Yapay zekâ rehberliğinde etkileşimli deneyler.
- Öğrencinin yaptığı hataların açıklanması.
- Deney öncesi ve sonrası öğrenme seviyesinin değerlendirilmesi.

## 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı

Öğretmenlerin öğrencilerinin ihtiyaçlarını daha kolay belirlemelerini ve eğitim sürecini iyileştirmelerini sağlamak.

- Öğrencilerin bireysel gelişimlerini takip etme.
- Sınıf genelindeki ortak öğrenme eksikliklerini belirleme.
- Öğretim yöntemlerinin başarısını değerlendirme.
- Öğrencilerin eğitim materyali ve erişilebilirlik ihtiyaçlarını belirleme.
- Teknolojik imkân farklılıklarını analiz etme.
- Öğretmenlere kişiselleştirilmiş eğitim önerileri sunma.

## Projenin Temel Farkı

EşitAI yalnızca soru cevaplayan bir yapay zekâ eğitim asistanı değildir. Öğrencinin teknolojik imkânlarını, akademik seviyesini, erişilebilirlik ihtiyaçlarını ve ilgi alanlarını dikkate alarak eğitim sürecini bütüncül biçimde kişiselleştiren bir eğitim eşitliği platformudur.

Sistem sağlık sorunlarına yönelik tıbbi teşhis koymaz; öğrencilerin belirtilen eğitimsel ihtiyaçlarına göre uyarlamalar gerçekleştirir ve kişisel verilerinin korunmasını esas alır.

## Slogan

**Eğitim herkese ulaşmalı, herkes eğitime ulaşmak zorunda kalmamalı.**

## 9. Çevrimdışı öncelikli çalışma planı

Uygulama önce cihazdaki veriyi açar ve değişiklikleri yerel olarak kaydeder. Bağlantı beklemek öğrencinin çalışmasını kesmez. Aşağıdaki tablo planlanan davranışı gösterir. SMS ve telefon görüşmesi internet paketi gerektirmez ancak mobil şebeke ve sunucu gerektirir.

İlk kurulumla birlikte örnek ders, test ve temel deney paketi gelir. Hesapsız öğrenci bunları hemen kullanabilir. Öğrenci okulda internete bağlandığında kendi ders paketini indirir. Paket, anlatımın yanı sıra alternatif örnekleri, ipuçlarını, yanıt anahtarlarını, konu ilişkilerini ve seçilen erişilebilir biçimleri içerir.

| Özellik | Tamamen çevrimdışı | Yalnızca SMS veya arama | İnternet gereken işlem |
|---|---|---|---|
| Hesap ve sınıf | Misafir modu veya önceden doğrulanmış yerel profil | Mevcut eşleşmeyle kısa ders alma | Hesap açma, yeni cihazı bağlama, sınıfa katılma |
| Öğrenci profili | İlgi alanı, hedef, süre ve erişim tercihlerini düzenleme | Kısa yanıtlarla çalışma süresi bildirme | Profili diğer cihazlarla eşitleme |
| Ders ve sohbet | İndirilen dersler, geçmiş mesajlar, yerel arama ve hazır açıklamalar | Yeni kısa sorulara sunucudan yanıt alma | Uzun yapay zekâ görüşmeleri ve yeni büyük içerikler |
| Kişiselleştirme ve telafi | Paket içinden seviyeye göre örnek seçme, çalışma süresine göre takvimi düzenleme | Kısa günlük plan ve hatırlatma | Yeni kişisel içerik üretimi ve güncel sınıf programını alma |
| Test ve ödev | Test çözme, taslak saklama, cevap anahtarıyla anında kontrol | Kısa cevap gönderme ve geri bildirim | Dosyalı ödev teslimi ve kapsamlı açık uçlu değerlendirme |
| Bilgi haritası | Paketli ön koşulları izleme, eksik becerileri işaretleme | Kısa tanılama soruları | Tüm cihaz ve sınıf verileriyle ayrıntılı analiz |
| Öğretim yöntemini değerlendirme | Başarıyı karşılaştırma, alternatif örnek seçme, tekrar zamanlama | Takip sorusu ve kısa açıklama | Yeni anlatım üretme ve sınıf çapında karşılaştırma |
| Erişilebilirlik | Yazı, kontrast, sade görünüm, altyazı, kayıtlı betimleme ve yüklü dil sesleri | Telefonla sesli anlatım veya yazılı SMS | Eksik ses ve dil paketleri, yeni görsel betimleme üretimi |
| Materyal ve kitapçık | Belge açma, hazır sorulardan PDF hazırlama, cevap fotoğrafı kaydetme | Metin özeti ve kısa soru alma | Kaynağı paylaşma, yeni materyal üretimi, sunucuda el yazısı analizi |
| Sanal laboratuvar | İndirilen simülasyonları çalıştırma, ölçüm, hazır ipucu ve sonuç kaydı | Deneyle ilgili kısa soru sorma | Yeni deney paketi indirme ve sonuç paylaşımı |
| Öğretmen paneli ve radar | Son eşitleme tarihli sınıf özeti, yerel filtreler, not ve ödev taslakları | Kısa bildirimler | Güncel sınıf verisi, ödev yayımlama, yetki değişikliği ve toplu analiz |
| Hatırlatmalar | Cihazda tekrar ve çalışma bildirimleri | İzinli otomatik aramalar ve SMS hatırlatmaları | Sunucudaki arama programını eşitleme |

**Bağlantı kesilince** uygulama hazır açıklamaları göstermeye devam eder. Yeni bir sunucu yanıtı gerekiyorsa öğrenci SMS seçeneğini açıkça onaylar veya soruyu beklemeye alır. Ücretli SMS’e kendiliğinden geçilmez. Öğrenci mesajın cihazda kayıtlı, gönderim bekliyor veya teslim edildi durumunu görür.

**Bağlantı geri gelince** önce bekleyen kayıtlar kimlikleriyle karşılaştırılır. SMS ile işlenmiş yanıtlar tekrar gönderilmez. Çakışan düzenlemeler sessizce silinmez. Büyük paketler için boyut ve yalnızca Wi-Fi ile indirme seçeneği gösterilir. Ortak cihazlarda yerel kayıtlar şifrelenir ve her profil ayrı tutulur.

## 10. Teknoloji kararları ve paralel geliştirme

Mobil uygulama ve web aynı özellik üzerinde aynı anda ilerler. TK önce ortak API isteğini, örnek yanıtı ve bağlantı kesildiğinde beklenen davranışı tanımlar. Her iki istemci aynı örneklerle geliştirilir. İzzet ve Temel modellerini teslim ettikçe TK örnek yanıtları gerçek servislerle değiştirir.

| Katman | Seçilen teknolojiler | Kullanım |
|---|---|---|
| Mobil | React Native, Expo Development Build, TypeScript, NativeWind | Android ve iOS uygulaması. İzin verilen Android SMS işlemleri için Kotlin modülü |
| Web | Next.js, TypeScript, Tailwind CSS, shadcn/ui | Öğrenci ekranları ve öğretmen paneli |
| Ortak istemci mantığı | TypeScript, Zustand | Veri tipleri, çalışma oturumu, test puanlama ve eşitleme kuralları |
| Yerel veri | Mobilde SQLite, web’de IndexedDB | İndirilen dersler, geçmiş ve bekleyen işlemler. Web uygulamasının ilk çevrimdışı açılışı için arayüz dosyaları da önceden önbelleğe alınır |
| Sunucu | Python, FastAPI, Docker | Ortak API, yetki kontrolleri, eşitleme, SMS ve arama bağlantıları |
| Veri ve dosyalar | Supabase PostgreSQL, Auth ve Storage | Kullanıcı hesapları, sınıflar, öğrenme kayıtları ve materyaller |
| Yapay zekâ | Python, PyTorch, Hugging Face | Temel’in genel asistanı ve İzzet’in SMS ve telefon asistanı sunucuda çalışır |
| Sanal laboratuvar | Three.js, React Three Fiber | İndirilebilir deneyler ve cihazda simülasyon |
| Ekip çalışması | GitHub, Graphify | Sürüm kontrolü, görev ve kaynak ilişkileri |

Uygulama ve web, modellere FastAPI üzerinden erişir. Tam bağlantısız kullanımda cihaz hazır içeriği ve yerel kuralları kullanır. SMS modunda yeni yanıtı sunucudaki erişim asistanı üretir. Model servislerine yalnızca görev için gerekli bilgiler iletilir.

**İlk ortak test önerisi** — Öğrenci bir dersi indirir, bağlantıyı kapatır, testi çözer ve uygulamayı yeniden açar. Sonuç yerelde görünür. Bağlantı döndüğünde aynı sonuç diğer istemcide yalnızca bir kez görünür. Test hem mobilden web’e hem web’den mobile yapılır.

### Henüz seçilmemiş hizmetler

- **Barındırma** — İlk aday, Next.js ve FastAPI için Frankfurt’ta iki ayrı [Cloud Run](https://cloud.google.com/run/pricing) hizmeti ve aynı şehirde [Supabase](https://supabase.com/docs/guides/platform/regions). Önce örnek verilerle gecikme, ilk istek süresi ve maliyet ölçülür. Sürekli çalışan ses bağlantıları için sabit bir sunucu da karşılaştırılır.
- **Model sunucusu** — Her ekip üyesi modeli için bellek ihtiyacını, ilk yanıt süresini ve eşzamanlı istek kapasitesini bildirir. CPU yeterliyse GPU kiralanmaz. GPU gerekiyorsa [Runpod](https://www.runpod.io/product/serverless) gibi kullandıkça ödenen bir hizmet denenebilir. Telefon için ilk çağrıda model yükleme gecikmesi ayrıca ölçülür.

### SMS geçidi olarak Android telefon

Pilot uygulamada ekibe ait, internete ve şarja bağlı bir Android telefon ile ayrı bir SIM kart kullanılacak. Öğrencinin telefonuna geçit yazılımı kurulmaz. Öğrenci tuşlu telefondan bile normal SMS ile katılabilir. Öğrenci uygulamasında otomatik SMS işleme için gereken izinler ayrı değerlendirilir.

1. TK, geçit telefonuna [SMS Gateway for Android](https://docs.sms-gate.app/) kurar. İlk denemede Cloud Server modunu yalnızca test hattı ve örnek verilerle kullanır.
2. Öğrencinin mesajı geçit hattına gelir. Telefon [sms:received olayını](https://docs.sms-gate.app/features/webhooks/) HTTPS üzerinden FastAPI’deki `/webhooks/sms` adresine iletir.
3. Sunucu bildirimin kaynağını doğrular, yinelenen mesajları eler ve soruyu İzzet’in erişim asistanına yönlendirir. API kimlik bilgileri sunucuda tutulur.
4. FastAPI yanıtı geçit API’sine gönderir. Android telefon aynı SIM üzerinden öğrenciye SMS yollar. Bağlantı kesilirse bekleyen mesajların teslim durumu kontrol edilerek çift gönderim önlenir.

[Geçit yazılımı ücretsizdir](https://docs.sms-gate.app/pricing/). Öğrencinin ve geçit hattının SMS ücretleri tarifelerine bağlıdır. Pilot öncesi otomatik gönderim koşulları ve günlük sınırlar kontrol edilir.

### Sesli aramalar için ilk aday Twilio Voice

TK telefon altyapısını, İzzet Türkçe sesli diyaloğu ve konuşma bağlamını üstlenir. Önce izinli bir +90 test numarasına giden çağrı denenir. Ardından öğrencinin arayabileceği numaranın temini, Türkiye’den erişimi ve öğrenciye maliyeti ayrı doğrulanır. İki yönde de öğrencinin sesinin modele ulaştığı ve yanıtı duyabildiği sınanır.

[Twilio deneme hesabında](https://www.twilio.com/docs/usage/trials) ülke, doğrulanmış alıcı ve sesli komut kısıtları vardır. [Türkiye arama tarifesi](https://www.twilio.com/en-us/voice/pricing/tr) ve gerçek zamanlı ses aktarımı doğrulanmadan canlı kullanım kararı verilmez.
