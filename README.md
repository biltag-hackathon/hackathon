# EşitAI

[Ürün kapsamı](EsitAI-Proje.md) · [Ekip görevleri](EsitAI-Ekip-Yol-Haritasi.md)

## İlk çalışan sürüm

Mobil ve web uygulamasında [kütüphane ve oyun odası](#kütüphane-ve-oyun-odası) bulunur. Öğrenciler altı alandaki 27 konudan birini seçebilir, 57 açıklamalı soruyla çalışabilir ve üç eğitici oyun oynayabilir. Öğretmenler ana sayfada kendi sınıf ve ders sayılarını görür, ders oluşturup atayabilir. İlk kullanımda hayalî öğrenci kaydı veya hazır başarı puanı eklenmez.

### Öğrenci ve öğretmen hesapları

Sağ üstten **Giriş yap → Kayıt ol** yolunu izleyin. Öğrenci veya öğretmen rolünü seçin, adınızı, e-postanızı ve en az sekiz karakterli şifrenizi girin. Sonraki girişlerde e-posta ve şifre yeterlidir. Adı ve e-postayı görmek veya bu cihazdan çıkmak için sağ üstteki rol düğmesini açın.

- Öğrenci aynı hesapla mobil ve web arasında en iyi ders puanlarını eşitler. Taslak yanıtlar cihazda ve hesaba özel tutulur.
- Öğretmen dersleri önizler. Önizleme puanları öğrenci puanlarına eklenmez. Öğretmen sınıfındaki öğrencilerin adlarını görür. Çalışma planına erişmek için öğrencinin paylaşımı açması gerekir.
- Misafir giriş yapmadan çalışabilir. Misafir kayıtları hesaplara taşınmaz. Kayıt ve yeni oturum açma için bağlantı gerekir.
- Yerel Supabase yalnızca geliştirme içindir. E-posta doğrulaması kapalıdır. Test adresleri ve örnek veri kullanın. Gerçek öğrenci bilgisi girmeyin.

## Kurulum

Docker Desktop, Node 22.13+ (22.x), npm ve FastAPI örnekleri için uv gerekir. Docker çalışırken proje kökünde şu komutları çalıştırın.

```sh
npm ci
npm run db:setup
(cd backend && uv sync --frozen)
```

`db:setup` yerel Supabase Auth, PostgreSQL, REST ve API geçidini başlatır. Bekleyen şema değişikliklerini uygular. `apps/web/.env.local` ve `apps/mobile/.env.local` içine yalnızca yerel API adresini ve istemci anahtarını yazar. Mevcut özel ayar dosyalarını değiştirmez. Bu dosyalar Git dışındadır. Yerel yapılandırma yoksa misafir akışı çalışmaya devam eder.

Ağ ayarını `docker port supabase_db_biltag-hackathon` ve `docker port supabase_kong_biltag-hackathon` ile kontrol edin. Docker Desktop, ağın localhost tercihine rağmen 54321 ve 54322 portlarını tüm arayüzlere bağlayabilir. Böyle bir durumda yalnızca güvenilen ağda örnek veriyle test edin. Çalışma bitince veri birimini koruyarak durdurmak için `npx supabase stop --project-id biltag-hackathon` kullanın.

### Web ve iOS simülatörü arasında eşitleme

Aşağıdaki satırları ayrı terminallerde çalıştırın. Web önizlemesi için önce derlemenin bitmesini bekleyin.

```sh
npm run api
npm run build:web && npm run preview
npm run mobile -- --localhost --port 8086
```

[Web önizlemesi](http://127.0.0.1:3100) · [FastAPI şeması](http://127.0.0.1:8100/docs). Geliştirme için web’de `npm run web` kullanılabilir. Mobilde Expo Go 58 ile Metro terminalinde `i` tuşuna basın. Android emülatöründe mobil ortam dosyasındaki yerel adresi `http://10.0.2.2:54321` yapın. Ayar değişince Metro’yu yeniden başlatın.

### Yapay zekâ: Gemini API

Yetişkin geliştiriciler genel asistanı, SMS ve telefon diyaloglarını sabit örneklerle sınamak için `.env.example` dosyasını `backend/.env.gemini` olarak kopyalayıp `GEMINI_API_KEY` alanını doldurabilir. Dosyayı yalnızca kullanıcı okuyabilmeli (`chmod 600 backend/.env.gemini`). `npm run gemini:demo` bu ayarları yalnızca test sürecine yükler. Üç Gemini isteği yapar ve modelin yanıtı kullanıldığında bunu her kanal için bildirir. Gerçek arama başlatmaz, SMS göndermez ve pilot listesini okumaz. Varsayılan model `gemini-3.5-flash-lite`, düşünme seviyesi `minimal`.

[Google’ın kullanım şartları](https://ai.google.dev/gemini-api/terms) 18 yaş altına yönelik veya bu yaş grubunun erişmesi muhtemel uygulamalarda Gemini API kullanımına izin vermiyor. Ücretsiz hizmete kişisel veya gizli veri göndermeyin. Kök `.env` dosyasındaki veya ortak ortam değişkenlerindeki anahtarı servisler otomatik okur. Öğrencilere açık servislerde bu anahtarı tanımlamayın.

| Servis | Gemini’nin yaptığı | Anahtar yoksa veya Gemini hata verirse |
|---|---|---|
| `backend` genel asistan (`/v1/assistants/general`) | Kontrol edilmiş örnek anlatıma sadık kalarak düzeye göre anlatır. Uygulama etiketi model olur. | Hazır içerik |
| `backend` SMS modu | Anlatımlar ve serbest sorular, tek satır ve en fazla 300 karakter. Testler ve puanlama kurallı kalır. | Hazır içerik ve yardım metni |
| `sms-telefon-asistani` | SMS ve telefon geri bildirimleri | Yedek cevaplar |
| `ai/rag` | Ödev soruları, özetler ve cevaplar | LLM’siz mod |

Model etkinse mesaj içeriği sağlayıcıya iletilir. `pytest` ile çalışan birim testleri `.env` dosyasını okumaz. Gemma’ya dönmek için `ESITAI_MODEL_URL` veya `ESITAI_LLM_URL` verin.

## Ortak ders ve kayıt modeli

- [Ortak paket](packages/shared/src/index.ts) dersleri, yanıt kontrolünü, puanlamayı ve tekrar gönderim kurallarını taşır.
- [Web](apps/web/app/page.tsx) IndexedDB kullanır. Üretim derlemesinde ilk çevrimiçi açılışta uygulama dosyaları da önbelleğe alınır. Geliştirme sunucusu bu özelliği açmaz.
- [Mobil](apps/mobile/src/screens/student.tsx) dersleri uygulama paketinden, ilerlemeyi SQLite üzerinden okur. Expo Go geliştirme oturumu ilk yüklemede Metro’ya ihtiyaç duyar.
- [Supabase şeması](supabase/migrations/20261219110000_accounts.sql) kayıt sırasında profil oluşturur. Profil ve puan satırları, oturum sahibinin kimliğine göre filtrelenir. Kullanıcının değiştirilebilir metadata alanı sonradan yetki vermez. Mobil oturum Expo SecureStore, web oturumu Supabase tarayıcı depolaması kullanır.
- [FastAPI](backend/main.py) asistan örneklerini sunar. Eski ortak puan uç noktası kaldırıldı.

### Servis sözleşmeleri

| İstek | Örnek JSON gövdesi | Beklenen sonuç |
|---|---|---|
| Supabase RPC sync_scores | `{"expected_user":"<oturum UUID>","scores":{"parts":3}}` | Yalnızca oturum sahibi öğrenci. Her ders için en yüksek 0–3 puan saklanır. |
| POST /demo/assistants/general | `{"topic":"parts","channel":"app"}` | Temel için sabit örnek yanıt |
| POST /demo/assistants/access | `{"topic":"equal","channel":"sms"}` | İzzet için sabit örnek yanıt. Telefon için channel değeri phone olur. |

Geçerli konu anahtarları `parts`, `equal`, `compare`. Asistan yanıtları `assistant`, `channel`, `sample: true` ve `text` alanlarını içerir. Hatalı konuda FastAPI, HTTP 422 ve hatalı alanın belirtildiği `detail` dizisini döndürür. Bu servisler yapay zekâ, SMS ya da telefon sağlayıcısına bağlanmaz.

## Kabul testi

1. İki istemcide aynı öğrenci hesabına girin. Web önizlemesinde ilk dersi açın. Ağ bağlantısını kapatın, bir soruyu cevaplayın ve sayfayı yenileyin. Aynı cihazda test ikinci sorudan devam etmeli.
2. Testi bitirip ağı açın. iOS simülatöründe aynı puanı doğrulayın. İkinci dersi orada tamamlayın. Web’de iki ayrı dersin en iyi puanı görünmeli. Otomatik kontrol aralığı 15 saniye.
3. Daha düşük puanla tekrarlayın. Önceki en yüksek puan korunmalı. Yeniden gönderimler ders sayısını artırmamalı.

`npm run check`, `npm test` ve `npm run test:api` ile türleri ve iş kurallarını kontrol edin. Chrome yüklüyken çalışan üretim önizlemesinde `npm run test:web` çevrimdışı akışı sınar. Maestro ile Expo Go ders ana ekranında `maestro test tests/ios.yaml` ikinci dersi çözer.

### Hesap testleri

- `npm run test:accounts` yerel Auth ve veritabanında iki kullanıcı oluşturur. Puan birleştirme, başka hesaplara erişimin reddi ve rol değişikliğinin engellenmesini sınar.
- `npm run test:web-accounts` çalışan üretim önizlemesinde öğrenci ve öğretmen kaydını, hatalı ve doğru şifreyi, çıkışı, ağsız yenilemeyi ve ikinci oturumdaki puanı sınar.
- `tests/ios-account.yaml` Türkçe iOS simülatöründe Expo Go açıkken Maestro ile çalışır. ROLE, EMAIL ve PASSWORD olarak rolün Türkçe adını, benzersiz test adresini ve tek kullanımlık test şifresini geçin. Sistem parola penceresinin konumu cihaza bağlıdır.

## Sınıf oluşturma ve katılım

1. Öğretmen hesabıyla **Sınıflarım** sekmesine girin. Sınıfın adını yazıp **Sınıf oluştur** düğmesine basın.
2. Karttaki sekiz karakterli kodu web’de **Kopyala**, mobilde **Paylaş** ile öğrencilere iletin. Kodu yalnızca sınıfa katılacak kişilerle paylaşın. Kodu bilen her öğrenci hesabı doğrudan katılabilir.
3. Öğrenci hesabıyla **Sınıflarım** sekmesine geçin. Kodu yazıp **Sınıfa katıl** düğmesine basın. Tire, boşluk ve büyük/küçük harf farkı yok sayılır. Aynı kodu yeniden girmek ikinci bir üyelik oluşturmaz.
4. Öğretmen sınıf kartındaki öğrenci sayısına basarak isim listesini açabilir. Sayfa açıkken liste 15 saniyede bir güncellenir. Anında kontrol için **Yenile** düğmesi vardır.

İşlemler bağlantı gerektirir. Mobilde SQLite, web’de IndexedDB son sınıf adlarını hesap bazında saklar. Davet kodu ve üye listesi çevrimdışı önbelleğe yazılmaz. Öğrenci arkadaşlarının listesini, e-postalarını veya puanlarını göremez. Sınıf kodlarının henüz geçerlilik süresi yoktur.

Mevcut kurulumda yeni [sınıf şemasını](supabase/migrations/20261219120000_classrooms.sql) uygulamak için yerel Supabase açıkken `npx supabase migration up` çalıştırın. `npm run test:classes` yerel yetkileri ve eşzamanlı katılımı, `npm run test:web-classes` ise iki ayrı tarayıcı oturumunu sınar. Türkçe iOS simülatöründe aynı yerel projeye bağlı Expo Go misafir ekranı açıkken `IOS_DEVICE=<simülatör-kimliği> npm run test:web-classes` iki yöndeki mobil ve web akışını Maestro ile çalıştırır. Testler yalnızca örnek hesaplar oluşturur.

## Ders, konu ve sınıfa atama

1. Öğretmen olarak **Derslerim → Ders oluştur** yolunu izleyin. Ders adını, ilk konu başlığını ve konu anlatımını yazın. **Konu ekle** ile aynı derse en fazla 20 konu ekleyebilirsiniz.
2. Bir veya birden fazla sınıfı işaretleyip **Kaydet ve ata** düğmesine basın. Sınıf seçmeden **Dersi kaydet** ile yalnızca sizin görebileceğiniz bir ders de oluşturabilirsiniz.
3. Kaydedilmiş dersi açıp **Sınıfa ata** ile yeni sınıflara atayın. Dersteki tüm konular birlikte paylaşılır. Kaydedilen konuların düzenlenmesi ve atamanın geri alınması bu sürümde yoktur.
4. Öğrenciler **Derslerim → Atanan dersler** bölümünde kendi sınıflarının derslerini açabilir. Sonradan katılan öğrenciler de aynı içerikleri görür. Birden çok sınıftan gelen aynı ders tek kartta görüntülenir.

Derslerin güncellenmesi için bağlantı gerekir. Derslerim ekranı açıkken liste 15 saniyede bir yenilenir. Yenileme düğmesiyle hemen kontrol edebilirsiniz. Alınan içerik, hesap kimliğiyle web’de IndexedDB, mobilde SQLite içinde saklanır. Daha önce yüklenmiş konular çevrimdışı okunabilir.

Yerel Supabase üzerinde [ders ve atama şemasını](supabase/migrations/20261219130000_courses.sql) uygulamak için `npx supabase migration up` çalıştırın. `npm run test:courses` veritabanı yetkilerini, `npm run test:web-courses` üretim önizlemesinde öğretmen ve öğrenci akışlarını denetler. Aynı yerel Supabase’e bağlı Türkçe Expo Go simülatöründe misafir ekranını açıp `IOS_DEVICE=<simülatör-kimliği> npm run test:web-courses` ile mobil ve web arasındaki ders atamalarını sınayabilirsiniz.

## Dinamik öğrenci profili

Öğrenci hesabında **Profilim** sekmesini açın. İlk anket üç adımdır.

1. Sınıf düzeyini, öğrenme hedefini ve günde ayırabileceğiniz süreyi seçin. Başlangıçta 5. sınıf, yeni konu öğrenme ve 15 dakika seçilidir. Bu değerler ilk kayda kadar yalnızca öneridir.
2. İlgi alanlarınızı, kullanabildiğiniz cihazları ve internet durumunu belirtin. Örneğin **Spor** seçimi kesirler dersindeki örneği şutlarla anlatır. Cihaz ve bağlantı bilgileri çalışma önerisine yansır.
3. İsterseniz büyük yazı, geniş satır aralığı veya sade görünüm seçeneklerini açıp **Profili kaydet** düğmesine basın. Sağlık bilgisi istenmez. **Düzenle** ile seçimleri değiştirebilirsiniz.

**Paylaşım.** Varsayılan seçim **Yalnızca ben**. Bir sınıf öğretmenini seçerseniz o öğretmen sınıf düzeyi, hedef ve günlük süreyi görüp değiştirebilir. Öğretmen **Sınıflarım** ekranında öğrenci sayısına dokunup **Paylaşılan çalışma planları** altından öğrenciyi seçer. İlgi alanları, cihazlar, bağlantı ve okuma tercihleri bu işlemde paylaşılmaz. Erişimi kaldırmak için **Yalnızca ben** seçimini kaydedin. İzin değişikliği sunucuyla eşitlenince geçerli olur.

**Düzey ve öneriler.** Gösterge yalnızca pilot 5. sınıf kesirler konusunu kapsar. İlk test bitmeden ölçüm gösterilmez. Tamamlanmış testlerde en iyi puanların toplamı, bu testlerdeki soru sayısına bölünür. %50 altı temel tekrar, %50 ile %80 arası pekiştirme, %80 ve üzeri iyi ilerleme olarak gösterilir. Üç soruda iki doğrunun altında kalan ilk derse öncelik verilir. Bu kurallar cihazda çalışır. Profilde seçilen sınıf veya hedefler test sonucu nedeniyle değişmez.

**Çevrimdışı çalışma.** Geçerli öğrenci oturumunda kaydedilen tercihler kullanıcıya göre ayrılır. Web IndexedDB, mobil Expo SecureStore kullanır. Bağlantı geri geldiğinde bekleyen kayıt yeniden gönderilir. İki farklı sürüm varsa öğrenci ekrandaki karşılaştırmadan hangi sürümü koruyacağına karar verir. Kaydedilmemiş anket yanıtları sekmeden çıkıldığında saklanmaz.

[Profil şeması](supabase/migrations/20261219140000_learning_profiles.sql) için yerelde `npx supabase migration up` çalıştırın. `npm run test:profiles` paylaşım ve yetki kontrollerini, `npm run test:web-profile` üretim önizlemesinde anketi, öğretmen düzenlemesini, seviye güncellemesini, çevrimdışı kaydı ve sürüm seçimini sınar. Aynı projeye bağlı Türkçe iOS simülatörü açıksa `IOS_DEVICE=<simülatör-kimliği> npm run test:web-profile` web’deki tercihi mobilde değiştirir ve sonucu web’de kontrol eder.

## Pilot kapsamı ve roller

İlk ortak senaryo 5. sınıf kesirler konusudur. Bu deneme, ekibin nihai hackathon kapsamı kararını değiştirmez.

| Rol | Pilot senaryosu | Durum |
|---|---|---|
| Misafir | Hazır derse girer, soruyu çözer ve aynı cihazda devam eder. | Çalışıyor |
| Öğrenci | Kesir testlerinin en iyi puanlarını kendi cihazları arasında eşitler. | Yerel Supabase ile çalışıyor |
| Öğretmen | Sınıf oluşturur, kod paylaşır, katılanları görür ve konuları sınıfa atar. | Yerel Supabase ile çalışıyor |

Öğrenci hesabında **Asistan** sekmesi kesirler pilotunu açar. SMS ve arama geçitleri ayrı hizmet testleri gerektirir.

## Kişiselleştirilmiş eğitim asistanı

Öğrenci hesabıyla web veya mobil uygulamada **Asistan** sekmesini açın. Pilot, 5. sınıf kesirlerinde hazır anlatımlar ve cihazda çalışan kurallar kullanır. Temel’in modeli henüz bağlı değil. Öğretmen kaynaklarından ders üretme Aşama 9 kapsamında.

1. **Profilim** bölümünde örneğin **Spor** ve **20 dk** seçin. Profil yoksa asistan genel örnekler ve günlük 15 dakika ile başlar.
2. **Pay ve payda**, **Denk kesirler** veya **Kesirleri karşılaştırma** konusunu seçin. **Konuyu anlat** profilinizden bir örnek ekler. **Farklı anlat** aynı konuya başka bir yöntemle yaklaşır. **Dersi aç** sizi ilgili derse götürür.
3. **Soru sor** ile alıştırma başlatın. Seçeneğe dokunun veya seçenekteki değeri yazın. Doğru cevap ve çözüm adımları görünür. Yeni sorunun düzeyi o konudaki en iyi ders puanıyla başlar. Üç soruda 0–1 doğru temel, 2 doğru pekiştirme, 3 doğru ileri düzeydir. Asistan alıştırmasında her doğru cevap düzeyi bir basamak yükseltir, yanlış cevap bir basamak düşürür. Bu alıştırmalar ders puanını değiştirmez.
4. Yazı alanında “Payda nedir?”, “Denk kesirlerden soru sor”, “15/25 sadeleştir” veya “2/3 mü 3/4 mü büyük?” deneyin. Sayısal örnekler en çok üç basamaklı doğal sayılarla yazılmış bir veya iki kesri destekler. Serbest sohbet ve genel matematik çözümü yoktur.
5. **Çalışma planım** seçili konuyla, **Telafi planım** son cevap veya ders puanına göre tekrar gereken konuyla başlar. Üç günlük planda hedef, günlük süre ve sade görünüm tercihine göre etkinlik ve mola önerileri değişir.

**Çevrimdışı çalışma** için web üretim önizlemesini bağlantı varken bir kez açın ve öğrenci hesabına girin. Son 30 konuşma ve seçili konu hesap başına bu tarayıcıda IndexedDB, mobilde SQLite içinde tutulur. Konunun son sorusuna sekmeyi yeniden açarak dönebilirsiniz. **Geçmiş → Geçmişi sil** bu cihazdaki asistan kaydını sıfırlar. Çıkış yapmak geçmişi silmez. Yazılan metin, ilgi alanları ve alıştırma cevapları asistan servisine gönderilmez. Geçmiş cihazlar arasında eşitlenmez.

### Genel asistan servisi

`npm run api` yerel FastAPI servisini başlatır. Web localhost üzerinde ve geliştirme modundaki iOS simülatöründe varsayılan adres `http://127.0.0.1:8100`, Android emülatöründe `http://10.0.2.2:8100`. Özel adres için web’de `NEXT_PUBLIC_API_URL`, mobilde `EXPO_PUBLIC_API_URL` kullanılır. Adres yoksa, servis hata verirse veya 2,5 saniyede yanıt gelmezse uygulama [ortak açıklamaları](packages/shared/src/explanations.json) cihazdan okur.

`POST /v1/assistants/general` yalnızca anlatım ve alternatif anlatım içindir. Konu `parts`, `equal` veya `compare`, işlem `explain` veya `alternate`, düzey 0, 1 veya 2 olmalıdır. Ek alanlar ve geçersiz değerler HTTP 422 döndürür.

```json
{"topic":"equal","action":"explain","level":0}
```

```json
{"source":"sample","text":"Bir elmanın yarısını al. Bu yarıyı ikiye bölersen iki çeyreğin olur. Miktar değişmedi. 1/2 = 2/4."}
```

Temel modelini teslim ettiğinde [backend/main.py](backend/main.py) içindeki `teach` işlevini model sağlayıcısına bağlayın. Gerçek model yanıtında `source` alanını `model` yapın. `text` 1–1200 karakterlik düz metin olmalı. Eğitim veri biçimi, başlangıç performansı ve model doğrulaması 6.9–6.10 kapsamındadır.

`npm test` ortak kuralları, `npm run test:api` servis sözleşmesini sınar. Yerel Supabase, API ve 3100 portundaki üretim önizlemesi açıkken `npm run test:web-assistant` ile çevrimdışı devam ve silme dahil öğrenci akışını çalıştırın. Expo Go ve Maestro için `IOS_DEVICE=<simülatör-kimliği> npm run test:web-assistant` aynı test öğrencisiyle önce iOS akışını çalıştırır.

## Kişisel bilgi haritası

Öğrenci hesabında **İlerlemem → Bilgi haritam** bölümünü açın. Bu pilot 5. sınıf kesirleri için altı beceriyi kapsar. [Ortak değerlendirme kuralları](packages/shared/src/knowledge.ts) web ve mobilde cihazda çalışır. Temel’in modeli ve Musa’nın tam müfredat eşlemesi henüz bağlı değil.

| Beceri | Kontrol edilen ön bilgiler |
|---|---|
| Pay ve payda, ortak bölen, kalansız bölme | Ayrı ayrı ölçülen başlangıç becerileri |
| Denk kesirler | Pay ve payda |
| Sadeleştirme | Ortak bölen, kalansız bölme, pay ve payda |
| Kesirleri karşılaştırma | Denk kesirler ve onun ön koşulları |

**Örnek akış.** Denk kesirler dersinin son sorusunda 4/8 için 2/4 seçin. Haritada **Sadeleştirme** kartını açın. 2/4 denk bir kesir olsa da bir kez daha sadeleştirilebilir. **Rotama dön** ile varsa önce ortak bölen ve bölme adımlarını kontrol edin. **Kısa soru çöz** ile başlayın. **Yeni soru** sayıları değiştirir. Ön koşulları gösterdiğinizde rota yeniden sadeleştirme sorusuna döner.

Harita her beceri için bu cihazdaki en son ders denemesini, asistanın saklanan seçenekli alıştırmalarını, son 60 harita yanıtını, anlatım sonrası kontrolleri ve hatırlama cevaplarını kullanır. Ders testini yeniden başlatmak o dersin önceki cevaplarını, asistan geçmişini silmek asistan cevaplarını ve öğrenme kontrollerini değerlendirmeden çıkarır. Bir beceride son iki yanıt doğruysa **Gösterdin**, son yanıt yanlışsa **Destek önerisi**, tek veya yanlış sonrası bir doğru varsa **Kontrol sürüyor** görünür. Yanıt yoksa **Kanıt yok** görünür. Tek yanlış yalnızca olası bir zorlanmaya işaret eder. Diğer cihazdan eşitlenen düşük ders puanı kontrol sırasını etkileyebilir. Hangi sorunun yanlış olduğu bu puandan çıkarılmaz.

**Kişisel rotam** önce zorlanılan becerilerin ön koşullarını, ardından becerinin kendisini önerir. Profildeki günlük süreye göre yaklaşık üç dakikalık adımlar listelenir. Her yeni cevapla sıra yeniden hesaplanır. Harita soruları ders puanını değiştirmez. Hesaplar ayrıdır. Cevaplar tarayıcıda IndexedDB, mobil uygulamada SQLite içinde kalır. Çevrimdışı çalışmak için öğrenci oturumunu ve web üretim önizlemesini internet varken bir kez açın.

### Bilgi haritasını paylaşma

1. **Profilim** ekranında çalışma planı için sınıf öğretmeninizi seçip profili kaydedin. Bu işlem tek başına haritayı paylaşmaz.
2. **İlerlemem → Öğretmen desteği → Özeti paylaş** ile yalnızca o andaki altı durumun bir kopyasını gönderin. Tek tek cevaplar, sohbet ve öneri metinleri gönderilmez.
3. Öğretmen **Sınıflarım → öğrenci sayısı → Paylaşılan çalışma planları → öğrenci adı** yolundan özeti inceleyip **Değerlendirmeyi kaydet** ile düzeltebilir. Öğrenci **Haritayı yenile** ile öğretmen değerlendirmesini görür. Bu değerlendirme yerel cevaplardan hesaplanan rotadan ayrı gösterilir.
4. Paylaşım ve inceleme bağlantı gerektirir. **Özeti güncelle** önceki değerlendirmeyi yeni özetle değiştirir. **Paylaşımı kaldır** özeti ve değerlendirmeyi siler. Planın sınıfını değiştirmek veya paylaşımını kapatmak sunucuya ulaşınca eski harita silinir.

Yerel kurulumda [harita şemasını](supabase/migrations/20261219150000_skill_maps.sql) uygulamak için `npx supabase migration up --local` çalıştırın. `npm test` ortak analiz ve soru kurallarını, `npm run test:maps` paylaşım izinlerini ve eşzamanlı düzenlemeleri sınar. Yerel Supabase ve 3100 portundaki üretim önizlemesi açıkken `npm run test:web-map` çalıştırın. Expo Go ve Maestro ile iOS akışını da sınamak için `IOS_DEVICE=<simülatör-kimliği> npm run test:web-map` kullanın.

## Öğrenme kontrolü

Öğrenci hesabında **Asistan → konu seçimi → Öğrenme kontrolü** yolunu izleyin. Mobil ve web aynı [değerlendirme kurallarını](packages/shared/src/evaluation.ts) kullanır. Pilot üç kesir konusuyla sınırlıdır. Temel’in modeli henüz bağlı değil. Hazır anlatımın servisten mi cihazdan mı geldiği ekranda gösterilir.

1. **Ön kontrol** için iki soru çözün. Her cevapta bir seçenek işaretleyip **Cevabı kaydet** düğmesine basın. Konu ve düzey kontrol boyunca sabittir.
2. **Anlatım** adımında örnekleri inceleyin. **Son kontrole geç** ile aynı düzeyde iki farklı soru çözün. Ekranda her yöntem için önceki ve sonraki doğru sayıları ile değişim görünür. İki soruluk fark, tek başına yöntemin etkisini kanıtlamaz.
3. Son iki cevaptan biri yanlışsa diğer anlatım yöntemi ve iki yeni soru gelir. İkinci yöntemin başlangıç ölçümü, ilk yöntemin son kontrolüdür. İki yöntemde de tam doğruya ulaşılamazsa uygulama öğretmene sorulabilecek bir soru önerir. Otomatik mesaj gönderilmez.
4. İki doğru sonrasında cihaz saatine göre **24 saat sonra** yeni bir hatırlama sorusu açılır. Zamanı geldiğinde **Asistan → Hatırlama sorusu** üzerinden yanıtlayın. Başka bir konu seçiliyse hatırlatma asistan ekranında da görünür. Bildirim izni gerekmez. Hatırlama sorusu yanlışsa bir sonraki çalışmada diğer yöntem önce denenir.

**Yöntem seçimi.** İlk tercih örnekle anlatımdır. Sonraki çalışmalarda aynı konu ve düzeydeki sonuçlar kullanılır. Son kontrolde tam doğru varsa yöntem, artan doğru sayısı kadar puan kazanır. Aksi halde bir puan kaybeder. Hatırlama sorusu doğruysa bir puan eklenir, yanlışsa iki puan düşülür. Eşitlikte örnekle anlatım seçilir. Bu puanlar öğrenci notuna eklenmez. Son kontrol ve hatırlama cevapları bilgi haritasına yansır. Ön kontrol cevapları haritada kullanılmaz.

**Kayıt ve bağlantı.** Her konu için son 10 çalışma, yöntemler, anlatım metinleri ve cevaplar bu cihazdaki öğrenci hesabında saklanır. **Asistan → Geçmiş** sonuçları gösterir. **Geçmişi sil** konuşmalarla birlikte kontrolleri ve bekleyen hatırlama sorularını da kaldırır. Cihazlar arasında kontrol geçmişi eşitlenmez. Etkin öğrenci oturumunda çevrimdışı çalışılabilir. Web’de oturum süresi geçmişse uygulamayı internetsiz yeniden açtığınızda misafir ekranı gelebilir. Kayıtlı kontrollere erişmek için internet bağlantısıyla öğrenci oturumunuzu yenileyin. Asistan servisi yalnızca konu, düzey ve anlatım türü alır.

**Doğrulama.** Yerel Supabase, FastAPI ve web üretim önizlemesi açıkken `npm test` ve `npm run test:web-evaluation` çalıştırın. Web testi, bekleme süresini tarayıcı saatinde 25 saatlik bir fark oluşturarak sınar. Açık iOS simülatörü, Expo Go ve Maestro ile `IOS_DEVICE=<simülatör-kimliği> npm run test:web-evaluation` önce mobilde ön kontrolü, anlatımı, kaldığı yerden devam etmeyi ve sonuç geçmişini sınar.

## Kaynaktan kişiselleştirilmiş ders

Öğretmen hesabıyla **Derslerim → Kaynaktan hazırla** yolunu izleyin. Öğrenci, onaylanıp sınıfına atanan içeriği **Atanan dersler** altında açar.

1. Metin içeren bir PDF, PowerPoint sunumu (PPTX), Word belgesi (DOCX), UTF-8 düz metin (TXT) veya Markdown (MD) seçin. Ders notunu doğrudan da yapıştırabilirsiniz.
2. Bir ders adı ve sınıfın ortak öğrenme hedefini yazın. **Materyale dönüştür** ile önizlemeyi açın. Dosyadan gelen bölümlerin sırasını ve içeriğini kontrol edin. Sunumlarda slayt, PDF’lerde sayfa numarası korunur.
3. **Adım adım**, **Pekiştirme** ve **İleri** sürümlerini inceleyin. Bölüm başlığı ve kaynak metni üç sürüm için ortaktır. Her düzeyin yönergesini ayrıca düzenleyebilirsiniz. Bu yönerge dersin tüm bölümlerine uygulanır. Kaynağı düzenleyince özet ve sorular yeniden hazırlanır.
4. Tüm bölümleri ve düzeyleri onaylayın. Sınıf seçerek **Kaydet ve ata** düğmesine basın. Sınıf seçmezseniz dersi yalnızca siz görürsünüz ve sonradan atayabilirsiniz. Kaydetmeden sekmeden ayrılmak önizlemeyi siler.

**Deneme dosyaları** olarak [PDF](tests/fixtures/kesirler.pdf), [PPTX](tests/fixtures/kesirler.pptx) ve [DOCX](tests/fixtures/kesirler.docx) kullanabilirsiniz. Örnek hedef olarak “Boyalı kısmı kesirle ifade et.” yazın.

### Öğrenciye uyarlama

- Öğrencinin ilgili kesirler testine ait en iyi sonuç 0–1 ise Adım adım, 2 ise Pekiştirme, 3 ise İleri önerilir. İlgili sonuç yoksa profilin sınıf ve hedef bilgileri kullanılır. Öğrenci istediği zaman düzey değiştirebilir.
- [Ortak dönüştürücü](packages/shared/src/materials.ts) öğrenme hedefindeki kelimelere öncelik verir. Özet, düzenlenen kaynak metinden düzeye göre en fazla 1, 2 veya 4 cümle seçer. Çalışma süresi profildeki günlük süreyle sınırlıdır. Öğrencinin ilgi alanına göre ek etkinlik veya hazır bir kesir örneği gösterilir. Bu ek örnekler kaynak alıntısı değildir. Temel’in modeli henüz bağlı değil.
- **Sesli dinle** başlığı, hedefi, özeti, yönergeyi ve etkinliği Türkçe okur. Cihazda uygun ses bulunması gerekir. Ses dosyası kaydedilmez. Metinde uygun bir kesir varsa en fazla 24 eş parçalı bir şerit, diğer durumlarda anahtar sözcük kartları gösterilir.
- **Kaynak testi** kısa cümlelerden düzeye göre en fazla 1–3 boşluk doldurma sorusu hazırlar. Doğru yanıtın dayandığı cümleyi ve bölüm bilgisini gösterir. Çok kısa metinlerde soru üretilemeyebilir. Test alıştırma amaçlıdır. Yanıtlar ders puanını değiştirmez ve ekran kapanınca sıfırlanır.
- **Kaynak metnin tamamı** öğretmenin onayladığı metni açar. **Kısa not** SMS için en fazla 140 karakterlik bir metin sunar. Telefon veya SMS gönderimi yapılmaz.

### Belge servisi ve çevrimdışı kullanım

`npx supabase migration up --local` ile [materyal şemasını](supabase/migrations/20261219160000_materials.sql) uygulayın. `npm run api` yerel [metin çıkarma servisini](backend/materials.py) çalıştırır. Geliştirme adresleri genel asistan ile aynıdır. Web’de `NEXT_PUBLIC_API_URL`, mobilde `EXPO_PUBLIC_API_URL` ile değiştirilebilir. `POST /v1/materials/{pdf|pptx|docx}` dosya baytlarını `application/octet-stream` olarak alır. `sections` dizisinde bölüm referansını ve metnini, `skipped` alanında boş bölüm sayısını döndürür. Servis orijinal dosyayı diske veya Supabase’e kaydetmez. Bu yerel deneme servisi kimlik doğrulaması yapmaz. Dışarı açılmadan önce kullanıcı doğrulaması ve kaynak sınırları gözden geçirilmelidir.

Dosya başına 8 MB, en fazla 100 sayfa veya slayt ve 90.000 karakter desteklenir. Tek derse en fazla 20 bölüm seçilir. Uzun metinler 5.000 karakteri aşmayan bölümlere ayrılır. Görsellerden metin okuma, parolalı PDF, eski PPT ve DOC biçimleri, gömülü ses, çizimler ve slayt düzeni aktarımı yoktur. Özellikle sütunlu sayfalarda metin sırasını onaydan önce kontrol edin.

TXT, MD, yazılan notlar, önizleme ve testler cihazda işlenir. PDF, PPTX ve DOCX için belge servisine, kayıt ve atama için Supabase’e bağlantı gerekir. Onaylanan ders metinleri, bölüm referansları, hedef ve yönergeler sınıf izniyle paylaşılır. Öğrenciye özel seçimler cihazda hesaplanır. İlk başarılı eşitlemeden sonra etkin öğrenci oturumunda ders çevrimdışı açılabilir. Sesli okuma çevrimdışıyken yerel ses desteğine bağlıdır.

**Testler.** `npm test`, `npm run test:api` ve `npm run test:materials` dönüşümü, dosya biçimlerini ve paylaşım izinlerini sınar. Web önizlemesi, Supabase ve FastAPI açıkken `npm run test:web-materials` ile öğrenci ve öğretmen akışını çalıştırın. `IOS_DEVICE=<simülatör-kimliği> npm run test:web-materials` aynı hesaplarla Expo Go ve Maestro akışlarını da çalıştırır.

## Eğitim erişim asistanı

Öğrenci hesabında **Asistan → SMS ve telefon** ekranını açın. İlk çevrimiçi eşitleme, hesaba ait geçmişi ve SMS kartlarını doğrulamak için gereken açık anahtarı indirir. **SMS provası → SMS’i doğrula** ile imzalı bir kartı açın. **Telefon provası** ile müsaitlik, soru, ipucu ve yanıt adımlarını deneyin. Provalar sunucuyu kullanır. Operatöre mesaj veya çağrı gitmez. Model kapalıyken [access_reply](backend/access.py) kesirler için hazırlanmış üç konudan seviyeye göre içerik seçer.

| Mod | Öğrencinin kullanabildikleri |
|---|---|
| İnternet | Soru, açıklama, prova, geçmiş ve planlama. Ekran açıkken veya kuyrukta işlem varken 30 saniyede bir eşitleme denenir. |
| SMS | Önceden tanımlanmış geçide onayla SMS gönderme, imzalı yanıtı yapıştırma ve test çözme. Öğrencide hücresel SMS hizmeti, geçitte internet gerekir. |
| Çevrimdışı | Kayıtlı kartları ve dersleri okuma, yeni soru ve yanıtları cihazda bekletme. İnternet moduna dönünce en fazla 30 bekleyen işlem eşitlenir. |

Web’de IndexedDB, mobilde SQLite son 80 etkinliği hesaba göre saklar. Sunucuda geçmiş, kuyruk, görüşme kayıtları (metin) ve imza anahtarı aynı kalıcı SQLite dosyasındadır. `ACCESS_DB` ile dosya konumu değiştirilebilir. API ve gönderim işlemi aynı dosyayı kullanmalıdır. Dosyayı depoya veya herkese açık dizine koymayın. Anahtarı değiştirdikten sonra cihazları yeniden eşitleyin. SMS içeriği imzalıdır, şifrelenmez. Pilot için sadece örnek veri kullanın.

**Yerel deneme.** `npm ci`, `npm run db:setup`, ardından ayrı terminallerde `npm run api`, `npm run build:web && npm run preview` ve `npm run mobile` çalıştırın. Sunucu Supabase öğrenci oturumunu doğrular. `SUPABASE_URL` ve `SUPABASE_PUBLISHABLE_KEY` yoksa yerelde web uygulamasının `.env.local` değerlerini kullanır. Cihazda erişilebilir API adresini `EXPO_PUBLIC_API_URL`, web’de `NEXT_PUBLIC_API_URL` ile belirleyin. `npm test`, `npm run test:api` ve `npm run test:web-access` ile kontrol edin. Son komuta `IOS_DEVICE=<simülatör-kimliği>` eklemek [Maestro akışını](tests/ios-access.yaml) da çalıştırır.

### İzinli test hatları

Canlı iletişim varsayılan olarak kapalıdır. Yalnızca doğrulanmış test hattını ve alınmış onayları sunucuda, depo dışında, dosya izinleri `0600` olan bir JSON listesine kaydedin. `ACCESS_PILOTS` bu dosyanın tam yoludur. Her öğrenciye tek bir ayrı hat tanımlayın. Örnek değerler gönderime kapalıdır.

```json
[{
  "owner": "<Supabase öğrenci kimliği>",
  "number": "+905XXXXXXXXX",
  "verified": false,
  "studentConsent": false,
  "guardianConsent": false,
  "sms": false,
  "call": false,
  "pin": "<tuz:özet>"
}]
```

Öğrenci ve veli onayı ile hat doğrulaması ayrı ayrı kaydedilir. Yalnızca izin verilen kanalı etkinleştirin. Görüşme için `cd backend && uv run python channels.py pin` komutuyla dört haneli kodun tuzlu özetini üretin. Sağlayıcı sırlarını yalnızca sunucu ortamında tutun. HTTPS üzerinden yalnızca gerekli webhook yollarını yayımlayın. Yerel demo API’sinin tamamını dışarı açmayın.

### Android SMS geçidi

1. Ekibin ayrı SIM kartlı Android cihazına [SMS Gateway for Android](https://docs.sms-gate.app/) kurun. Cloud Server için `GATEWAY_USER`, `GATEWAY_PASSWORD`, `GATEWAY_DEVICE`, `GATEWAY_NUMBER` (+90 ve 10 rakam), `GATEWAY_SIGNING_KEY` ve planlı gönderimler için `GATEWAY_SIM` (varsayılan 1) tanımlayın.
2. [Webhook ayarlarında](https://docs.sms-gate.app/features/webhooks/) toplu gönderimi kapalı tutun. `sms:received`, `sms:sent`, `sms:delivered`, `sms:failed`, `sms:cancelled` olaylarını HTTPS ile `POST /webhooks/sms` yoluna yönlendirin. Cihaz kimliği, imza ve beş dakikalık zaman aralığı kontrol edilir. [Yanıt gönderiminde](https://docs.sms-gate.app/features/sending-messages/) mesajın geldiği SIM seçilir.
3. Tuşlu telefondan PAYDA, DENK, KARŞILAŞTIR veya SORU yazılabilir. Son soruya A, B veya C ile yanıt verilir. DUR, SMS kanalını ve bekleyen planlarını kapatır. Öğrencinin EşitAI uygulaması mesaj kimliğini de ekler. Uzun veya Türkçe karakter içeren iletiler birden fazla SMS ücreti doğurabilir.

**Öğrenci telefonu.** Standart uygulama ve Expo Go sistem mesaj ekranını açar. Yanıt uygulamaya yapıştırılır, "Panodan yapıştır" ile alınır ya da Android'de Mesajlar'dan EşitAI'ye paylaşılır. Bir mesajdaki birden çok kart birlikte doğrulanır. Web’de gönderim, cihazda SMS bağlantılarını açan bir uygulama gerektirir. Özel Android denemesi için ayrı bir çalışma kopyasında `cd apps/mobile && ESITAI_SMS_PILOT=1 npx expo run:android` ile debug derlemesi oluşturun. Expo paket adı isterse deneme için `org.esitai.pilot` kullanılabilir. SMS modunda öğrenci "Otomatik alım"ı açarsa yalnızca kayıtlı geçitten gelen kartlar işlenir; uygulama kapalıyken gelenler cihazda saklanır ve uygulama açılınca eklenir. Alım kapatılınca saklanan kartlar silinir. "Kaçırılan kartları al" ayrı bir SMS okuma izniyle gelen kutusunda yalnızca geçit hattından gelen `EAI1` kartlarını arar. İmza doğrulanmadan kart oluşturulmaz. Doğrudan gönderim ayrıca onay gerektirir. [Google Play SMS politikası](https://support.google.com/googleplay/android-developer/answer/10208820?hl=tr) ve fiziksel cihaz uygunluğu henüz doğrulanmadı.

### Twilio Voice ve gönderim kuyruğu

`TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM` ve `PUBLIC_BASE_URL` (örneğin `https://pilot.example.org`) sunucuda tanımlanır. Numaraya gelen çağrıların adresi `POST /webhooks/voice` olur. Ters vekil, [imza doğrulaması](https://www.twilio.com/docs/usage/webhooks/webhooks-security) için dış URL’yi, yolu ve sorgu dizisini korumalıdır. [Türkçe ses ve tuş akışı](https://www.twilio.com/docs/voice/twiml/gather) önce uygunluğu sorar. 1 ile başla, 2 ile bir saat ertele, 9 ile aramaları kapat. PIN tuşlandıktan sonra sorular başlar. 4 ipucu verir.

Yalnızca ücretli pilot onaylandığında API ve gönderim sürecinde `ACCESS_LIVE=1` ayarlayın. `backend` dizininde `uv run python channels.py worker` zamanı gelen SMS ve [aramaları](https://www.twilio.com/docs/voice/api/call-resource) işler. `once` komutu da gerçek bir işlem gönderebilir. Öğrenci başına son 24 saatte en fazla 25 SMS işi ve 3 arama işi oluşturulur. Bu sınır SMS parça sayısını kapsamaz. Planlar tek seferliktir. Gönderimden önce izinler tekrar kontrol edilir, 15 dakikadan fazla geciken işler iptal edilir. Durumu belirsiz işleri tekrar göndermeden önce sağlayıcı kayıtlarını inceleyin. Fiziksel SIM, operatör teslimi ve gerçek +90 hatta Türkçe ses kalitesi saha denemesi bekliyor.

## Cihazsız eğitim ve çalışma kitapçıkları

Öğrencinin evde telefona, bilgisayara veya internete ihtiyacı yoktur. Öğretmen sınıfta [iki sayfalık A4 kitapçığı](output/pdf/EsitAI-ornek-kitapcik.pdf) yazdırır. Örnek PDF yalnızca tanıtım içindir. Gerçek çalışmalar için uygulamadan her öğrenciye ayrı kodlu bir kitapçık oluşturun.

1. Öğretmen hesabında **Sınıflarım → Çalışma kitapçıkları** bölümüne girin. Sınıftan bir öğrenci seçin veya **Hesabı olmayan öğrenci ekle** ile yalnızca bu sınıfta kullanılan bir takma ad oluşturun. Takma adla yapılan çalışmalar ayrı bir kayıtta kalır.
2. Paylaşılan bilgi haritası varsa öğretmen değerlendirmesi veya paylaşılan özet ilk konu sırasını belirler. Paylaşım yoksa hazır kesirler paketiyle başlanır. Her hafta üç konu ve her konu için iki soru vardır. Günlere dokunarak konuları değiştirebilirsiniz.
3. **Taslağı incele** ile kısa anlatımları, çözümlü örnekleri ve cevap anahtarını kontrol edin. **Kitapçığı onayla** ile haftayı sabitleyin. Web’de **PDF indir**, mobilde **PDF paylaş** ile yazdırılabilir kopyayı alın. Öğretmen anahtarı ve öğrenci kimliği PDF’ye yazılmaz. Öğrenci adını kendisi ekleyebilir.
4. Öğrenci her soruda tek kutuyu tamamen boyar veya sağdaki alana seçenek numarasını yazar. İkinci sayfanın dört siyah köşesi ve üst kodu görünürken fotoğrafını çekin. **Fotoğraf seç** ile galeriden veya dosyadan ekleyin. **Fotoğrafı oku** işlemi görüntüyü analiz sunucusuna gönderir.
5. Fotoğraf ve önerileri karşılaştırın. Hatalı seçimleri düzeltin ve cevapsız sorularda **Boş** seçin. Fotoğraf olmadan da elle giriş yapılabilir. Altı satırın tamamını kontrol ettikten sonra **Sonuçları doğrula** ile haftayı kapatın. Bir sonraki taslak otomatik hazırlanır. Her baskı haftası için yeniden öğretmen onayı gerekir.

### Yanıtların okunması ve öğrenci geçmişi

[Tarama servisi](backend/paper.py) öğretmen oturumu ister. JPEG veya PNG kabul eder. Sunucuda sınır 5 MB ve 12 milyon pikseldir. Köşelerden perspektifi düzeltir ve kodu kontrol eder. Farklı bir kitapçığın kodu okunursa fotoğrafı değiştirmeniz gerekir. Çift işaret, boş kutu ve belirsiz rakam kararını öğretmene bırakır. Rakam tanıma, 1, 2 ve 3 için şekil karşılaştırmasına dayanır. Serbest metin ya da işlem basamakları değerlendirilmez. Basılı sayfalar ve gerçek öğrenci el yazılarıyla doğruluk ölçümü henüz yapılmadı.

Sunucu fotoğrafı bellekte işler. Supabase’e yalnızca onaylı kitapçık, seçilen cevaplar ve zaman bilgileri yazılır. Kayıtlı öğrenciler son sonuçları **Profilim → Basılı çalışmalarım** bölümünde, beceri değişimini **İlerlemem → Bilgi haritam** bölümünde görür. Boş yanıtlar yanlış sayılmaz. Her iki sorusu doğru olan konuların önceliği azalır. Yeni haftanın seçiminde hatalar ve ön koşullar öne çıkar. Takma adla açılan kâğıt kayıtlarının geçmişini yalnızca sınıfın öğretmeni görür.

| Çevrimdışı kullanılabilir | Bağlantı gerektirir |
|---|---|
| Daha önce eşitlenen açık kitapçığı koduyla bulma, PDF’yi tekrar üretme, cevap fotoğrafını cihazda saklama ve kayıtlı öğrenci sonuçlarını görme | Sınıf listesini alma, yeni kayıt, haftayı onaylama, fotoğraf analizi, sonuç doğrulama ve cihazlar arasında eşitleme |

Web’de ilk başarılı yüklemeden sonra IndexedDB, mobilde SQLite kullanılır. Fotoğraf, seçildiği cihazda öğretmen ve kitapçık kimliğine göre tutulur. Aynı cihazdan doğrulama veya **Kaldır** işlemi yerel kopyayı temizler. Galerideki asıl fotoğrafı etkilemez. Henüz doğrulanmamış seçimler ekran kapanınca kaybolabilir.

### Kitapçık kurulumu ve testleri

[Veritabanı değişikliğini](supabase/migrations/20261219170000_booklets.sql) yerel Supabase’de `npx supabase migration up --local` ile uygulayın. `npm ci` ve `npm run api` ile bağımlılıkları kurup servisi başlatın. API adresi erişim asistanıyla aynıdır. PDF, cihazdaki [Manrope yazı tipi alt kümesiyle](packages/shared/Manrope-OFL.txt) üretilir.

- `npm run check`, `npm test`, `npm run test:api` ve `npm run test:booklets` ile kişiselleştirme, tarama, sınıf yetkileri ve eşzamanlı doğrulama kontrol edilir.
- Web önizlemesi ve API açıkken `npm run test:web-booklets` gerçek PDF’yi Poppler içindeki `pdftoppm` ile görüntüye dönüştürür. Örnek işaretler ekleyip fotoğraf kaydından öğrenci profiline kadar akışı sınar. Önce `npm run build:web` çalıştırın.
- [iOS Maestro akışı](tests/ios-booklets.yaml) bir sınıfı ve bir öğrencisi olan deneme öğretmeniyle taslak, onay ve sistem paylaşım ekranını sınar. `EMAIL` ve `PASSWORD` değerlerini Maestro ortamına test hesabından verin.

## Erişilebilir eğitim

Üst çubuktaki **Erişilebilirlik** simgesi kesir derslerinin ve testlerinin ayarlarını açar. Misafirler de kullanabilir. Seçimler anında uygulanır. **Varsayılana dön** yalnızca görünüm, anlatım ve dil tercihlerini sıfırlar. Ders sonuçları korunur.

| Tercih | Etkisi |
|---|---|
| Büyük yazı ve geniş satır aralığı | Yazıları büyütür, metin satırlarının arasını açar. |
| Kolay okuma | Daha kısa cümleler, aralıklı yazı ve açık renkli okuma zemini sunar. |
| Yüksek kontrast | Ders ekranında siyah ve beyaz yüzeyler ile belirgin kenarlıklar kullanır. Kesirlerde dolu bölümler noktayla, doğru ve yanlış yanıtlar farklı simgelerle de belirtilir. |
| Sade görünüm | Anlatımı, şekli ve örneği ayrı adımlara böler. Geri dönmek mümkündür. |
| Hafif görünüm | Kapak ve ders kartlarındaki süs görsellerini çizmez. Öğretici kesir şekli korunur. |
| Büyük düğmeler | Ders ve test düğmelerinin dokunma alanlarını genişletir. |
| Görsel betimleme | Boyanan ve boş kalan parça sayılarını metin olarak gösterir. Ekran okuyucu için açıklama her zaman vardır. |
| Altyazı ve yavaş anlatım | Okunan cümleyi ve sıra numarasını gösterir. Okuma hızı azaltılabilir. |
| Ders dili | Üç hazır ders, örnekler, dokuz soru, çözüm açıklamaları ve okuma araçları Türkçe veya İngilizce kullanılabilir. Genel menüler ve diğer modüller Türkçedir. |

### Sesli okuma ve gezinme

**Sesli oku** ders, soru, seçenekler, geri bildirim veya sonuç için o anki içeriği okur. **Önceki cümle**, **Sonraki cümle** ve **Durdur** ile yönetilir. **Anlatım metni** ses olmadan da kullanılabilir. Altyazılar bu anlatıma eşlik eder. Video veya canlı konuşma çözümlemesi yapılmaz. Çevrimdışı ses için cihazda seçilen dile uygun ses bulunmalıdır. Web’de ilk yükleme ve çevrimdışı önbelleğin hazırlanması gerekir.

Web’de Tab ile odak değişir, Enter ile düğme seçilir, Escape ayarları kapatır. Alt + L okumayı başlatır veya durdurur. Alt + 1, 2, 3 testte sırasıyla A, B, C seçeneklerini işaretler. Alt + Enter sonraki adıma geçer. Cihazın sesle denetim özelliği açıksa düğme adlarıyla işlem yapılabilir. Uygulama mikrofonu dinlemez.

Kayıtlı öğrenci profilinde büyük yazı, geniş satır aralığı ve sade görünüm eşitlenir. Diğer seçimler cihazda hesaba göre, web’de IndexedDB ve mobilde SQLite içinde saklanır. Misafir ayarları ayrıdır. Tanı bilgisi istenmez.

### Erişilebilirlik testleri

- `npm run check` ve `npm test` ile tipleri, iki dilde yanıt sırasını, eski kayıtların okunmasını ve tercihlerin kalıcılığını kontrol edin.
- `npm run build:web` sonrasında `npm run preview` açıkken `npm run test:web-reader` çalıştırın. Test, axe-core ile ana ekran, ayarlar, ders, test, geri bildirim ve sonuç ekranlarını tarar. Klavye, 320 piksele kadar dar görünüm, çevrimdışı dil değişimi ve benzetilmiş ses olaylarıyla altyazı geçişlerini de sınar. `npm run test:web-profile` ilk profil oluşturulurken eşitlenen tercihleri kontrol eder.
- iOS simülatöründe Expo Go ile [okuma ayarları ve iki dilli test](tests/ios-reader.yaml) için bir öğrenci deneme hesabının EMAIL ve PASSWORD değerlerini Maestro’ya verin. [Sesli anlatım kontrolünü](tests/ios-narration.yaml) misafir ana ekranından çalıştırın.
- Fiziksel cihazlarda VoiceOver ve TalkBack ile odak sırasını, sesle denetimi, sistem yazı boyutunu ve internet kapalıyken Türkçe ve İngilizce sesleri deneyin. Otomatik testler tam erişilebilirlik uygunluğu belgesi sağlamaz.

## Öğretmen paneli ve Eşitsizlik Radarı

Öğretmen hesabında **Panel** sekmesini açın ve sınıf seçin. **Sınıf yönetimi** üzerinden sınıf oluşturabilir, katılım kodunu ve üyeleri görebilir, basılı kitapçık hazırlayabilirsiniz. **Ders ve atama** mevcut ders düzenleyicisini açar. Öğretmenin kendi deneme puanları sınıf istatistiklerine katılmaz.

| Bölüm | Kullanım |
|---|---|
| Genel bakış | En iyi kesir testi sonuçlarını, doğrulanmış kitapçıkları, ortak tekrar konularını ve öğretim yöntemlerini inceleyin. |
| Eşitsizlik Radarı | Cihaz ve bağlantı kısıtlarını, okuma tercihlerini ve aynı ders için erişim gruplarının sonuçlarını görün. **Yalnızca bildirilen ihtiyaçlar** sıfır sayılı satırları gizler. |
| Öğrenciler | İsimle arayın veya destek ve basılı çalışma filtrelerini kullanın. Bir kaydı açarak izinli sonuçları, becerileri, kitapçık geçmişini ve önerileri görün. |
| Not ve ödev | Sınıfa özel not tutun, önerilen konuyu değiştirin veya örnek hazırlayın. Taslağı inceleyip **Ödevi yayımla** ile sınıf adını kontrol ederek atayın. |

### Öğrenci izni ve veri kapsamı

Öğrenci **Profilim** bölümünden çalışma planını bir sınıfla paylaştıktan sonra **İlerlemem → Radar paylaşımı** altında ayrıca izin verebilir. Plan ve bilgi haritası paylaşımları radar iznini açmaz. Radar özeti öğrenci adıyla yalnızca seçili sınıfın öğretmenine gider.

- Öğrenci eşitlenen en iyi test puanlarını, cihaz ve internet bilgisini, üç okuma tercihini ve bu cihazdaki tamamlanmış yöntem kontrollerinin toplamlarını ayrı ayrı seçer. Sohbet metinleri, tek tek asistan yanıtları ve ilgi alanları gönderilmez.
- **Radar özetini güncelle** yeni bir anlık görüntü gönderir. Test puanları art arda paylaşıldığında son iki paylaşım karşılaştırılır. Güncellemede kaldırılan alanlar ve artık paylaşılmayan önceki puanlar silinir.
- **Radar paylaşımını kaldır** işlemi, plan paylaşımının başka sınıfa taşınması veya sınıftan ayrılma radar özetini siler. Öğretmen, değişikliği sonraki başarılı yenilemede görür. Ayrı izinli bilgi haritası ve öğretmenin kendi sınıfında oluşturduğu kitapçık kayıtlarının erişim kuralları değişmez.
- Hesapsız öğrenciler sınıfın kâğıt kayıtlarıyla görünür. Cihazları ve internetleri hakkında varsayım yapılmaz. Öğretmen, doğruladığı kitapçıkların haftalık sonuçlarını izleyebilir.

### Grafiklerin ve önerilerin yorumu

Dijital testlerde payda, ilgili sonucu paylaşan öğrenci sayısının üç katıdır. Gerçek sıfır puan hesaba girer. Eksik veri **Veri yok** olarak görünür. Basılı çalışmalarda boşlar dışarıda tutulur. Beceri bazında öncelik öğretmenin gözden geçirdiği veya öğrencinin paylaştığı bilgi haritasındadır. Bilinmeyen becerilerde son doğrulanmış ve yanıtlanmış kitapçık soruları kullanılır.

Radarın erişim grupları yalnızca aynı dersin puanını ve erişimini paylaşan öğrencileri kapsar. Düzenli interneti olmayanlar, ortak cihaz kullananlar veya akıllı telefon, tablet ya da bilgisayar erişimi bildirmeyenler kısıtlı gruptadır. Bir öğrenci birkaç ihtiyaç satırında yer alabilir. Toplam erişim kısıtı sayısında bir kez sayılır. Pilot karşılaştırma eşiği grup başına üç öğrencidir. Yüzde puan farkı neden sonuç ilişkisi göstermez.

Yöntem grafiği aynı anlatımdan önce ve sonra iki sorusu da tamamlanan kontrolleri karşılaştırır. Bir öğrenci birden fazla kontrol yapabilir. [Ortak analiz kodu](packages/shared/src/radar.ts) tekrar, erişim ve materyal önerilerini yerelde hesaplar. **Örnek hazırla** genel asistanın mevcut servisinden yalnızca konu, seviye ve yöntem ile örnek ister. Bağlantı kesilirse hazır içerik kullanılır. Temel’in modeli bağlanana kadar içerik **Hazır içerik** olarak işaretlenir.

### Panelde çevrimdışı çalışma ve testler

Panel açıkken 30 saniyede bir yenileme denenir. Web’de IndexedDB, mobilde SQLite son eşitleme zamanını ve isim içermeyen sınıf istatistiklerini saklar. Bağlantı yokken kayıtlı özet eski olabilir. Sınıf seçimi, ihtiyaç filtresi, yerel örnekler, özel not ve ödev taslağı çevrimdışı çalışır. Bireysel raporlar için bağlantı gerekir. Özel notlar ve taslaklar hesap ve sınıf bazında bu cihazda kalır. Notlara kişisel bilgi yazmayın. Bağlantı dönünce taslak kendiliğinden yayımlanmaz.

Ödev bir ders olarak yalnızca seçili sınıfın **Atanan dersler** bölümüne gider. Aynı taslak tekrarlanırsa ikinci bir ders oluşturulmaz. Kâğıt kayıtları için basılı çalışma dağıtılır. Panelden SMS gönderilmez.

[Panel şemasını](supabase/migrations/20261219180000_radar.sql) yerel Supabase’e `npx supabase migration up --local` ile uygulayın. `npm run check`, `npm test` ve `npm run test:radar` analizi, paylaşımı, yetki sınırlarını ve ödev tekrarlarını sınar. Web önizlemesi, Supabase ve API açıkken `npm run test:web-radar` ile uçtan uca akışı çalıştırın. iOS simülatörü için [öğretmen](tests/ios-radar.yaml) ve [öğrenci](tests/ios-radar-share.yaml) Maestro senaryoları bulunur. Öğretmen senaryosunda 5A sınıfında pay ve payda testinden 2/3 paylaşan bir öğrenci, öğrenci senaryosunda ise planı paylaşılan bir sınıf ve deneme hesabı gerekir.

## Sanal laboratuvar

Mobilde ve web’de **Lab** sekmesini açın. Misafir olarak da dört temel deneyi yapabilirsiniz. Önce bir tahminde bulunun. İlk ölçümü alın ve **Değiştir** etiketli ayarı değiştirin. İkinci ölçümü alıp sonuçları karşılaştırın. Son soruyu yanıtlayınca iki sorunun puanlarını, yanıtların gerekçelerini ve varsa ölçüm hatalarını görebilirsiniz. İki sorudan genel bir başarı düzeyi çıkarılmaz.

### Karışım atölyesi

**Lab → Karışım atölyesi** ile misafir olarak da çalışabilirsiniz. Altı rafta [36 malzeme](packages/shared/src/workshop.ts) var. Bir malzeme seçin, miktarını ayarlayın ve **Ekle** düğmesine basın. En az iki farklı malzeme ekledikten sonra **Karıştır** ile sonucu inceleyin. Aynı kabı [2D çizimde](packages/shared/src/workshop-art.ts) veya [döndürülebilir 3D sahnede](packages/shared/src/workshop-scene.tsx) görebilirsiniz.

- **Ölçüm** için boş kabın 82,40 g kütlesini **Dara al** ile sıfırlayın. Terazi 0,01 g adımlı, pipet 0,05 mL doz verebilir. Mezür eklenen sıvıların hacmini gösterir. Kap sınırı için her 1 g katı yaklaşık 1 mL yer kaplar.
- **Araçlar** bölümünde mıknatıs demiri, süzgeç iri taneleri ayırır. Kronometreyle yağın ayrılmasını izleyin. Büyüteç görünen parçaları açıklar. pH kâğıdı nitel bir ipucu verir. Şafak damlasının rengini su banyosunda değiştirip termometreden sıcaklığı okuyun.
- **Hayal** rafındaki Yıldız tozu ile Ay iksirini karıştırın. Sınıfı bilinmeyenler ve 1–6. sınıflar köpük bıyıklı bir bulut, 7–12. sınıflar renkli bir enerji dalgası görür. Profildeki sınıf düzeyi yaş için yaklaşık bir ölçüttür. Hareketi azaltma açıkken son kare gösterilir.
- **Görevler** altı alıştırma sunar. **Cevabı gör** açıklamayı açar. **Tekrar dene** kabı temizleyip görevi korur. **Geri al** son işlemi kaldırır. Görev değiştirmeden önce kaydetmek istediğiniz karışımı **Deftere ekle** ile saklayın.
- **Çevrimdışı kullanım** için web uygulamasını ilk kez internet varken açın. Atölye taslağı ve elle kaydedilen son 12 karışım cihazda hesaplara göre ayrı tutulur. Karışımlar sınıfa gönderilmez.

Etkileşimler eğitim amaçlı basitleştirilmiş kurallara dayanır. Renkler, yoğunluklar ve bekleme süreleri temsilidir. Model gerçek kimyasal tepkimeleri veya tehlikeleri öngörmez. Denemeler sanal ortamda kalmalıdır.

### Deneyler ve ölçümler

| Deney | Temel görev | İndirilen ek görev | Model |
|---|---|---|---|
| Serbest düşüş | Yüksekliği değiştir | Dünya ve Ay’ı karşılaştır | Durgun başlangıç ve hava direnci olmadan süre √(2h/g) saniye |
| Renkli çözelti | Çözeltinin son hacmini değiştir | Boya miktarını değiştir | Boya kütlesi / son hacim (g/L) |
| Yaprak ve ışık | Işık düzeyini değiştir | Eş yaprak sayısını değiştir | 10 × yaprak sayısı × ışık yüzdesi / (25 + ışık yüzdesi). Yalnızca temsili bir gösterge |
| Basit devre | Direnci değiştir | Gerilimi değiştir | Kapalı anahtarda akım = gerilim / direnç (A). Açık anahtarda 0 A |

Ayarlar [ortak hesaplama koduna](packages/shared/src/lab.ts) bağlıdır. Desteklenen cihazlarda 3D sahne otomatik açılır. Deneyi yatay sürükleyerek veya yön düğmeleriyle döndürebilirsiniz. **Çizime dön** ile 2D görünüme geçebilirsiniz. Hafif görünümde çizim kullanılır. Hareketi azaltma tercihi deney animasyonlarını kapatır.

### Deney defteri ve paylaşım

Temel deneyler uygulama paketinde gelir. Web’de önce siteyi çevrimiçi açıp önbelleğin kurulmasını bekleyin. **4 ek görev indir** ile ikinci değişkenleri inceleyen görevleri bir kez indirin. Ölçümler, sorular ve cihaz ipuçları bundan sonra bağlantısız da çalışır. Expo Go geliştirme oturumunu ilk açarken Metro bağlantısı gerekir.

Yarım kalan her görev ve son 24 sonuç web’de IndexedDB, mobilde SQLite içinde kullanıcıya göre ayrı tutulur. Misafirler aynı cihazdaki misafir defterini kullanır. **Bu cihazda kayıtlı** yazısı göründükten sonra çıkabilirsiniz. **Deney defterim** ile geçmiş sonuçları inceleyebilirsiniz.

Öğrenci internet varken bir sonuçtan sınıf seçip **Öğretmenimle paylaş** düğmesine basabilir. Öğretmen **Sınıf deneyleri** bölümünde öğrencinin adını, görevi, ölçüm çiftini, iki sorunun doğru veya yanlış olduğunu ve paylaşım tarihini görür. Aynı sınıfta aynı görevi tekrar göndermek önceki paylaşımı günceller. **Paylaşımlarım → Paylaşımı kaldır** ile erişim kaldırılır. Öğretmen yenileyince değişikliği görür. Defter ve hata geçmişi cihazda kalır.

**İpucu al** cihazdaki açıklamayı hemen gösterir. Bağlantı varsa [rehber servisine](backend/lab.py) yalnızca deney kimliği ve değiştirilen ayarın sıra numarası gönderilir. Temel’in modeli bağlanana kadar çevrimiçi yanıtlar **Hazır rehber** etiketiyle gelir.

### Laboratuvar testleri

Bağımlılıkları `npm ci` ile kurun. Yerel Supabase açıkken [paylaşım şemasını](supabase/migrations/20261219190000_labs.sql) `npx supabase migration up --local` ile uygulayın. Paket ve ipucu servisi için `npm run api` çalıştırın. Özel API adresi için web’de `NEXT_PUBLIC_API_URL`, mobilde `EXPO_PUBLIC_API_URL` kullanın.

- `npm run check`, `npm test` ve `npm run test:api` iki istemcinin tiplerini, ölçümleri, hata açıklamalarını ve servis yanıtlarını kontrol eder.
- `npm run test:labs` yerel Supabase üzerinde sınıf üyeliğini, okuma yetkilerini ve paylaşımı geri çekmeyi sınar.
- `npm run build:web` ve `npm run preview` sonrasında ayrı terminalde `npm run test:web-lab` ile çevrimdışı açılış, 3B görünüm, ek görevler ve öğretmen paylaşımını sınayın. Atölyenin altı görevini, çevrimdışı kaydı ve görünüm değişimini [atölye testiyle](tests/web-workshop.mjs) çalıştırmak için `npm run test:web-workshop` kullanın.
- iOS simülatöründe Expo Go açıkken misafir hesabında, Hafif görünüm kapalıyken ve yarım kalmış serbest düşüş görevi yokken `maestro test tests/ios-lab.yaml` ile ölçüm ve defter akışını çalıştırın.

## Test ve optimizasyon

Mobil ve web aynı [ders görsellerini](packages/shared/src/art.ts) kullanır. Ana ekranda devam eden dersin adı ve ünite ilerlemesi görünür. Öğrenciye henüz ders atanmamışsa hazır dersler önce gelir. Öğretmenin oluşturma ve atama araçları üstte kalır. Büyük yazıda gezinme alanı birden fazla satıra ayrılabilir.

### Yerel doğrulama

Yerel Supabase, API ve web önizlemesi gerekir. Testler örnek öğrenci ve öğretmen hesapları oluşturur. Proje kökünde `npm ci` ve `npm run db:setup` çalıştırın. API’yi `npm run api` ile, ayrı terminalde statik web sürümünü `npm run build:web && npm run preview` ile açın. Geliştirme sunucusunda çevrimdışı önbellek kurulmaz.

| Kapsam | Nasıl çalıştırılır | Son yerel sonuç |
|---|---|---|
| Mobil ve web tip denetimi | `npm run check` | Geçti |
| Ortak hesaplamalar ve eşitleme | `npm test` | 58 geçti |
| FastAPI, içerik, SMS ve arama benzetimleri | `npm run test:api` | 34 geçti |
| Yetki ve veri akışları | Aşağıdaki ilk döngü | 9 komut geçti |
| Chrome, öğrenci ve öğretmen | Aşağıdaki ikinci döngü | 19 komut geçti |

```sh
for test in accounts classes courses profiles maps materials booklets radar labs
do
  npm run "test:$test" || exit 1
done

for test in web web-accounts web-classes web-courses web-profile web-assistant web-map web-evaluation web-materials web-access web-booklets web-reader web-radar web-lab web-studio web-workshop web-network web-screens web-shared-device
do
  npm run "test:$test" || exit 1
done
```

[Arayüz testi](tests/web-screens.mjs) öğrenci ve öğretmenin 17 sekmesini normal yazı, büyük yazı ve büyük yazıyla birlikte yüksek kontrast, sade görünüm ve büyük düğmeler açıkken sınar. Misafir ekranları, formlar ve ayarlarla birlikte 61 görünümü 320–1440 piksel arasında 16 genişlikte kontrol eder. İçerik açıldığında taşmaları, menü hizasını, 44 × 44 pikselden küçük düğmeleri ve koyu zeminde kaybolan rol etiketlerini denetler. Her görünümü 320 pikselde axe ile WCAG 2.0 ve 2.1 A ve AA kuralları açısından tarar. [Okuyucu testi](tests/web-reader.mjs) klavye, odak, açıklama ve dil seçeneklerini tamamlar. Otomatik taramaya ek olarak gerçek kullanıcılarla ekran okuyucu ve dokunma testi yapılacak.

### Ağ ve eşitleme ölçümleri

[Bağlantı testi](tests/web-network.mjs) Chrome’da 390 × 844 piksellik bir sayfa açar. İndirme hızı 2 Mbit/sn, gecikme 150 ms olarak ayarlanır. Misafir ana ekranında ilk ders düğmesi görünene kadar yüklenen sıkıştırılmamış JS boyutu yaklaşık 928 kB olarak ölçüldü. Laboratuvar, panel ve diğer ikincil ekranların kodu açıldıklarında çalışır. Web önbelleği çevrimdışı kullanım için bu dosyaları önceden indirir. Toplam indirme miktarı ve ilk ekrandaki JS miktarı farklı ölçümlerdir.

İlk açılış iki sürümde de yaklaşık 1,9 saniye sürdü. Son yerel ölçümde önbellek hazırken yeniden açılıştan ilk ders içeriğine kadar 105 ms geçti. Bunlar tek makinedeki denemelerdir. İnternet kapatıldıktan sonra 3B deney de açıldı. Önbellekte yalnızca uygulamanın ana sayfası ve statik dosyalar bulunur.

[Periyodik sorgular](packages/shared/src/polling.ts) arka planda durur. Tarayıcı çevrimdışı olduğunu bildirirse periyodik sorgular da bekler. Önceki eşitleme bitmeden test tamamlanırsa [puan kaydı](packages/shared/src/index.ts) hemen ardından en iyi sonuçlarla bir kez daha denenir. [Ortak cihaz senaryosu](tests/web-shared-device.mjs) ilk öğrencinin SMS ve deney taslaklarının misafire veya ikinci öğrenciye görünmediğini, ilk öğrenci geri döndüğünde taslakların korunduğunu doğrular.

### Mobil testler ve kalan kontroller

- iOS simülatöründe [erişilebilirlik](tests/ios-reader.yaml), [deney defteri](tests/ios-lab.yaml), [imzalı SMS içe aktarma ve görüşme provası](tests/ios-access.yaml) geçti. SMS testi sanal bir kart kullandı.
- Android 13 emülatöründe ayrı test kopyası için paket kimliği `org.esitai.stage15` seçildi. Standart bağımsız sürümde SMS okuma ve gönderme izni bulunmadığı doğrulandı. Temiz kurulumda uçak modunu açıp Wi-Fi’ı kapatın. `maestro test tests/android-offline.yaml` ile ilk açılış, yarım testten devam, puan, erişilebilirlik ve deney akışını çalıştırın.
- Ayrı SMS pilotu için test sürümünü `ESITAI_SMS_PILOT=1` ile debug modunda derleyin. Test öğrencisine ait yerel deneme servisi bir geçit numarası ve doğrulama anahtarı döndürmelidir. [İzin reddi senaryosu](tests/android-pilot.yaml) Maestro’ya verilen `EMAIL` ve `PASSWORD` ile bu deneme hesabını açar. İzin reddedildiğinde elle giriş kullanılabilir kalır.
- İkinci emülatör denemesinde yalnızca alma izni verildi. Mobil veri ve Wi-Fi kapalıyken emülatörün yerleşik SMS benzetimi kullanıldı. Geçit numarasından gelen, öğrenciye bağlı imzalı kart açıldı. Değiştirilmiş kart reddedildi ve tekrar gelen özgün kart geçmişte bir kez göründü.
- Canlı hat, gerçek Twilio aramaları, operatör maliyeti ve fiziksel telefon testleri açık. Temel ve İzzet’in modelleri bağlandığında yanıt doğruluğu, bağlam takibi, seviye uyumu ve gecikme ayrıca ölçülecek.

## Kütüphane ve oyun odası

**Derslerim** ekranında kaldığınız konuya dönebilirsiniz. Sınıf düzeyi ve ilgi alanları kayıtlıysa öneriler bunlara göre sıralanır. **Senin için** alanında önce işaretlediğiniz ek konular gösterilir. Öğretmenin atadığı içerikler **Atanan dersler** bölümündedir.

**Kütüphane** içinde sözcükle arayın, alan seçin veya yer imi düğmesiyle kaydettiğiniz konuları filtreleyin. [24 kısa konu](packages/shared/src/library.ts) matematik, fen bilimleri, Türkçe, İngilizce, sosyal bilgiler ve kodlama alanlarına dağılır. Her birinde anlatım, örnek ve iki açıklamalı soru bulunur. [Üç kesir dersinde](packages/shared/src/lessons.ts) ayrıca dokuz soru ve iki dilli okuma desteği vardır. Bu içerik tam bir müfredat değildir.

**Oyunlar** bölümünde her oyun beş tur sürer. [Three.js sahneleri](packages/shared/src/game-scene.tsx) desteklenen cihazlarda açılır. Geçide dokunarak yanıt verin, komşu karelerle rota çizin veya kuleye dokunarak küp ekleyin. **2D görünüm** düğmesi aynı turu çizimle sürdürür. Hafif görünümde veya 3D desteği yoksa çizim otomatik açılır. [Görünüm testi](tests/web-graphics.mjs) doğrudan etkileşimi, döndürmeyi ve WebGL olmadan çevrimdışı açılışı denetler.

| Oyun | Nasıl oynanır? |
|---|---|
| Yörünge Pilotu | İşlemi çözün ve soldan sağa doğru geçidi seçin. Web’de 1, 2 veya 3 tuşunu da kullanabilirsiniz. |
| Ada Robotu | Yönleri sıraya koyun ve **Çalıştır** düğmesine basın. Kayaya çarparsanız **Geri al** ile listeyi düzenleyin. Web’de ok tuşları kullanılabilir. |
| Küp Atölyesi | Renkli kulelerin yüksekliklerini plana göre ayarlayın. Dört küpten sonraki dokunuş kuleyi sıfırlar. **Kontrol et** düğmesi farkı gösterir. |

Web’de ilk yükleme tamamlandıktan sonra kütüphane ve oyunlar çevrimdışı çalışır. Yer imleri, ek konu yanıtları ve oyunlarda geçilen en yüksek tur bu cihazdaki hesaba kaydedilir. Misafirler aynı cihazda misafir kaydını kullanır. Alıştırmaların ve oyunların sonuçları öğretmen raporlarına gönderilmez. Mevcut puan eşitlemesi, bilgi haritası ve asistan kesirler pilotuna bağlıdır.

Yerel önizleme ve Supabase açıkken [oyun ve kütüphane testi](tests/web-studio.mjs) için `npm run test:web-studio` çalıştırın. [Ortak testler](packages/shared/studio.test.ts) soru seçeneklerini, ilerlemeyi, robotun rotasını ve küp hedeflerini sınar.


## Hareketli QR ile çevrimdışı aktarım

Öğretmen **QR aktar** ile cihazındaki medyayı seçer. **Sıkıştır** fotoğrafı veya varsa ses iziyle birlikte videonun tamamını cihazda dönüştürür. **En küçük** seçeneği düşük çözünürlüklü bir kopya hazırlar. **Orijinal** seçilen dosyanın baytlarını korur. Süreye göre kırpma yoktur. [Paket biçimi](packages/shared/src/optical.ts) tek dosya için 4 GiB altını destekler. Özellikle uzun bir videoda boş alan, bellek ve aktarım süresi belirleyicidir. Web’de video sıkıştırma için uyumlu tarayıcı kodlayıcısı gerekir. Desteklenmeyen dosyalarda orijinal modunu deneyin.

**Akıllı tahta** ayarı 4 kod, 15 kare/sn ve 810 baytla başlar. **Telefon** ayarı 1 kod, 8 kare/sn ve 540 baytla başlar. 1, 2 veya 4 kod, 2–30 kare/sn ve 240, 540, 810 veya 1350 bayt seçilebilir. Tahtada yayını büyütün. **Otomatik hız** yayın öncesinde ekran boyutundan yoğunluk seçer, yayın sırasında göndericinin çizim hızına göre kare hızını düşürebilir. Alıcının hız ve tahmini kayıp bilgisi göndericiye iletilmez. Okuma zorlaşırsa önce hızı düşürün. Yoğunluk veya paket biçimi değişirse alıcılar baştan taramalıdır. İlk tur tahmini yayın süresidir. Her öğrencinin kamerası farklı hızda okuyabilir.

Öğrenciler **QR aktar → Kamerayı aç** ile aynı yayına farklı zamanlarda katılabilir. Ekranı gören herkes dosyayı alabilir. Her alıcı kendi ilerlemesini görür. Eksik veriler için yayın otomatik olarak onarım paketleri üretir. Son öğrenci dosyayı doğrulayana kadar yayını açık tutun. Alıcı taramayı aynı ekranda duraklatıp sürdürebilir. Yarım kalan alımı sürdürmek için aynı dosyayı aynı yoğunluk ve paket biçimiyle tekrar tarayın. Son alımın paketleri web’de IndexedDB, mobilde SQLite içinde yerel olarak saklanır. Doğrulama, taramayı sıfırlama veya başka dosyayı tarama bu kaydı siler. Depolama kullanılamazsa yalnızca o oturumda devam edilebilir. Sonucu mobilde galeriye kaydedin, web’de indirin veya yeniden yayınlayın.

- [Web](apps/web/app/optical.tsx) ilk yüklemeden ve çevrimdışı önbellek kurulduktan sonra sunucusuz çalışır. Kamera için HTTPS veya localhost gerekir. QR okuyucusu uygulamayla birlikte gelir.
- [Mobil](apps/mobile/src/screens/optical.tsx) kamera, galeri ve QR yayını için yerel cihaz özelliklerini kullanır. Expo Go’da video orijinal haliyle gönderilir. Video sıkıştırma, hızlı modda alım ve çoklu QR okuma için [yerel modülü](apps/mobile/modules/esit-video) içeren EşitAI derlemesi gerekir. Expo Go’nun geliştirme sunucusuna bağlı olduğu kurulum yerine kalıcı çevrimdışı kullanım için bağımsız paket kurun.
- **Uyumlu** mod metin tabanlı EA1 biçimini kullanır. **Hızlı** mod ham bayt taşıyan EA2 ile aynı yoğunlukta 320, 720, 1080 veya 1800 bayt taşır. Alıcı olarak güncel web veya yerel EşitAI derlemesi gerekir. Expo Go ile alım için Uyumlu modunu seçin. Kodlar sırayla üretilir. Dört tam grup olduğunda ilk turda her gruptan sırayla bir paket yayınlanır. Her pakette CRC32, dosyanın tamamında SHA-256 kontrolü vardır. Bu kontroller dosya bütünlüğünü sınar. Yayın şifrelenmez. 24 kaynak paketlik gruplarda sistematik Fountain kodlaması ve ikili denklem çözümü kullanılır. [Ortak testler](packages/shared/optical.test.ts) kayıp, tekrar, sıra değişikliği ve bozuk veriyi kapsar.
- [Çevrimdışı kamera testi](tests/web-optical.mjs) için web önizlemesi açıkken `npm run test:web-optical` çalıştırın. İki sanal kamera aynı ekrandaki pikselleri okur. Hızlı biçimi ve sayfa yenileme sonrası alımı sınamak için `QR_BINARY=1 QR_RESUME=1 npm run test:web-optical` çalıştırın. Sesli bir videoyu da sınamak için `VIDEO=/dosya/video.mp4 ORIGINAL=1 npm run test:web-optical` kullanın. Fiziksel tahta ve farklı telefonlarda mesafe, parlaklık ve hız ayrıca ölçülmelidir.

### PQR dosyasını indirip tekrar açma

Yayında veya bir dosyayı aldıktan sonra web’de **PQR indir**, mobilde **PQR kaydet** seçin. Android’de hedef klasörü seçin. iOS’ta paylaşım menüsünden **Dosyalara Kaydet** seçin. Web’de **Fotoğraf, video veya PQR seç**, mobilde **PQR aç** ile paketi açın. Medyanın SHA-256 değeri doğrulandıktan sonra önizleme açılır. **Yayını başlat** ile tekrar sıkıştırmadan kayıtlı ayarlarla yayın yapın.

EşitAI’nin PQR1 dosyasında medya bir kez saklanır. 64 baytlık başlıkta yayın ayarları, boyut ve medya özeti bulunur. QR kareleri açılışta üretilir. Dosya şifrelenmez. Pakete erişebilen herkes medyayı görebilir.

Web, Android ve iOS’ta video seçtikten sonra **Ders videosu** ile tahta ve slayt ağırlıklı dersleri küçültebilirsiniz. Bu seçenek uzun kenarda en çok 512 piksel, saniyede 5 kare ve konuşma için tek kanallı ses hedefler. Dersin süresi korunur. Hızlı hareketlerde **Sıkıştır** veya **Orijinal** daha akıcı görüntü verir. Dönüştürülen kopya daha büyükse desteklenen kaynak dosya kullanılır.

Android ve iOS’ta bu seçenek güncel EsitVideo modülünü içeren uygulama derlemesi gerektirir. Expo Go’da videolar **Orijinal** seçeneğiyle gönderilir. Mobil çıktı MP4 (H.264 ve varsa AAC) olur. Bazı Android cihazlarda kodlayıcının dosyayı büyütmesini önlemek için çözünürlük otomatik düşer. Web’de tarayıcı desteklediğinde sesli video WebM (VP9 ve Opus) olarak hazırlanır. WebM oynatamayan alıcılar için MP4 destekli tarayıcıda **Sıkıştır** veya kaynak MP4 ise **Orijinal** seçin. Dosya boyutu içeriğe ve cihazın kodlayıcısına bağlıdır.

## Twilio ve Android SMS pilotu

### Vercel ile ekip aramaları

[Arama paneli](https://www.tahakaraca.com/esitai/) ve Twilio’nun `POST /webhooks/voice` adresi Vercel’deki `esitai-voice` servisine bağlı. Dört kişilik ekip, bilgisayar ve Cloudflare tüneli kapalıyken de ders yapabilir. **Ara** düğmesi gerçek arama başlatır ve deneme dakikası kullanır. Android SMS geçidi ayrı çalışır.

Supabase’de `backend/voice_cloud.sql` ile tanımlanan şema, ekip profillerini ve ödev özetlerini şifreli tutar. Ders sırasında farklı sunucular aynı görüşmeye devam edebilir. Yerelde değişen ödevler otomatik aktarılmaz. Yerel Supabase çalışırken kurulumun yapıldığı bilgisayarda `backend` klasöründen `uv run --env-file .env.channels python voice_release.py sync` çalıştırın. Dört profilin doğrulandığını kontrol edin.

Servisi güncellerken `backend` klasöründen `uv run python voice_release.py stage /tmp/esitai-yayin` ile boş bir klasöre yalnızca gereken dosyaları hazırlayın. Bu klasörü Vercel’deki `esitai-voice` projesine yayımlayın. `ESITAI_VOICE_CONFIG` yalnızca arama servisinde, eşleşen `ESITAI_RELAY_TOKEN` ise site projesinde gizli üretim ayarı olarak tutulur. Arama servisinde `ESITAI_ALLOW_DIAL=1` yalnızca gerçek aramalar için açılır. `backend/test_voice_cloud.py` testlerini ayrı bir deneme veritabanında çalıştırın.

### Yerel geçit kurulumu

Telefon aramalarını Twilio Voice, SMS gönderimini ayrı Android telefonun SIM kartı üstlenir. Öğrenci normal telefon hattını kullanır. Geçit telefonu ve sunucu için internet gerekir. İlk denemede öğrenci bilgisi içermeyen bir deneme hesabı kullanın.

1. Proje kökünde `npm run channels:init` çalıştırın. `backend/.env.channels` ayarları ve `~/.config/esitai/pilots.json` izin listesi yalnızca dosya sahibinin erişimine açık oluşturulur. Komut mevcut dosyaların üzerine yazmaz. Anahtarları sohbete, Git’e veya istemciye koymayın.
2. `npm run channels:listen` yalnızca iki sağlayıcı girişini 127.0.0.1 üzerinde 8101 portunda dinler. HTTPS adresini bu porta yönlendirin. `PUBLIC_BASE_URL` alanına yol eklemeden HTTPS kök adresini yazın. Geçici adres değişirse her iki sağlayıcıyı ve bu alanı güncelleyin. Kalıcı kullanımda alt alan adıyla birlikte sürekli çalışan bir sunucu gerekir.
3. [Twilio deneme hesabında](https://www.twilio.com/docs/usage/trials/try-out-voice) telefonunuzu doğrulayın. Sesli aramayı destekleyen Twilio numarasının gelen çağrı ayarında `POST /webhooks/voice` seçin. Yukarıdaki [Twilio alanlarını](#twilio-voice-ve-gönderim-kuyruğu) doldurun. `TWILIO_TRIAL=1` gelen aramaya izin verir, EşitAI’den dış arama ve geri arama planlamasını kapatır. Denemede her yanıtın beş saniye içinde dönmesi ve görüşmenin en fazla on yönlendirmede tamamlanması gerekir.
4. Ayrı SIM kartlı cihaza [SMS Gateway for Android’in standart sürümünü](https://docs.sms-gate.app/installation/) kurun. [Cloud Server](https://docs.sms-gate.app/getting-started/public-cloud-server/) seçeneğini açıp **Start Service** ve **Sign Up** ile kayıt olun. [Android SMS geçidi](#android-sms-geçidi) bölümündeki alanları ve `POST /webhooks/sms` bildirimlerini ayarlayın. Gelen SMS bildirimleri bu hatta ulaşan özel mesajları da içerebilir. Kişisel hattı kullanmayın.
5. `npm run channels:pilot` ile hat doğrulaması ve gerekli izinleri tamamlanan öğrenciyi ekleyin. Telefon görüşmesinin dört haneli PIN’i yalnızca tuzlu özet olarak saklanır. `npm run channels:check` eksikleri ve onaylı öğrenci sayılarını sağlayıcılara bağlanmadan gösterir. `npm run channels:test` imzalı istekleri, izinleri ve asistan diyaloglarını yerelde sınar.
6. Kurulumda `ACCESS_LIVE=0` kalır. Gerçek kullanım ve ücretler onaylandığında `ACCESS_LIVE=1` yapın. Ayarları değiştirdikten sonra geçidi yeniden başlatın. Öğrenci uygulaması için 8100 portunda `npm run channels:api` kullanın. SMS yanıtı ve zamanlanmış gönderimler için ayrı süreçte `npm run channels:worker` gerekir. Durdurmak için gönderim sürecini kapatın, canlı ayarı sıfırlayın ve servisleri yeniden başlatın.

`ACCESS_ASSISTANT=izzet` ayarında serbest SMS ve PIN sonrasındaki Türkçe konuşma İzzet’in diyalog kodunu kullanır. Telefon tuşlarından 1–3 seçenek, 4 ipucu, 5 tekrar içindir. İmzalı uygulama kartları kendi biçimini korur. Model ve bilgi servisi bağlanana kadar yerel soru bankası ve hazır yanıtlar kullanılır. Görüşme belleği tek geçit sürecindedir. Geçidi yeniden başlatmak devam eden dersi sonlandırır.

Uygulamayı en az bir kez eşitlemiş öğrenciye İzzet'in yanıtları imzalı kart olarak gider (tuşlu telefonlar ve pilot kaydında `"cards": false` olanlar düz metin almaya devam eder). Her tur ayrı kayıt olur: yeni soru `quiz` kartı (2–4 seçenek), cevap `ok`/`retry` kartı. Kartın imzalı `@` satırı sonucu, deneme sayısını, yanılgı kodunu (Y01–Y06), soru kimliğini, beceriyi ve sınıfı taşır. Uygulama eşitlerken öğrencinin seçtiği sınıfı gönderir; sorular önce o sınıftan gelir. `channels:init` 3–5. sınıf için 336 soruluk bankayı (`ESITAI_SORU_BANKASI`) ayarlar. Beceriler uygulamanın derslerine eşlenir: pay-payda ve parça-bütün → Parçalar, denk kesir, sadeleştirme ve toplama-çıkarma → Denk kesirler, karşılaştırma → Karşılaştırma. Bir derste o dersin soru sayısı kadar SMS sorusu cevaplanınca ilk denemedeki doğru oranı ders puanına çevrilir ve mevcut puanla en yükseği alınır. Puanlar her zamanki eşitlemeyle öğretmene gider. Öğrenci radar paylaşımında ayrıca "SMS soru özeti"ni seçerse öğretmen çözülen soru sayısını, ilk denemedeki doğruları ve en sık yanılgıları görür; tek tek mesajlar paylaşılmaz.
