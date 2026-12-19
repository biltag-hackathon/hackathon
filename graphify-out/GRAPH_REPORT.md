# Graph Report - .  (2026-12-19)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2307 nodes · 5402 edges · 134 communities (100 shown, 34 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 183 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `73210a08`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- baseline.py
- test_telefon.py
- screens/booklets.tsx
- on_kontrol.py
- workshop.ts
- Aşama 10. Eğitim Erişim Asistanı
- game-scene.tsx
- dependencies
- sms_asistani.py
- test_baglam.py
- scripts
- supabase/README.md
- esitai_rag/servis.py
- veri.py
- Depo
- test_rag.py
- dependencies
- 4. Biçim
- asistan/servis.py
- Aşama 12. Erişilebilir eğitim
- Odev
- Aşama 15. Test ve optimizasyon
- test_channels.py
- use-assistant.ts
- Baglam
- app/lab.tsx
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- start-supabase.mjs
- TK
- web-classes.mjs
- Teknoloji kararları ve paralel geliştirme
- page.tsx
- art.ts
- poll
- Ekip yol haritası
- EşitAI
- Kişisel bilgi haritası
- public.profiles
- devDependencies
- materials.ts
- screens/lab.tsx
- telefon_servis.py
- radar.ts
- channels.py
- package.json
- useBookHistory
- web-screens.mjs
- Çevrimdışı öncelikli çalışma planı
- expo-gl
- local-accounts.mjs
- lab.py
- access.ts
- public.courses
- web-workshop.mjs
- Kabul testi
- Aşama 11. Cihazsız eğitim sistemi
- dependencies
- screens/studio.tsx
- expo-image-manipulator
- expo-secure-store
- expo-sharing
- @esitai/shared
- compilerOptions
- lucide-react-native
- lab-figure.ts
- student.tsx
- react-native-safe-area-context
- evaluation.ts
- react-native-url-polyfill
- guvenlik.py
- three
- src/index.ts
- assistant.ts
- Eğitim erişim asistanı
- test_sms_asistani.py
- expo-asset
- knowledge.ts
- react
- Temel
- web-materials.mjs
- SmsAsistani
- workshop-art.ts
- web-reader.mjs
- Cihazsız eğitim ve çalışma kitapçıkları
- expo-file-system
- expo-sqlite
- EşitAI
- depo.py
- expo-crypto
- EsitSmsModule
- useReview
- learning.ts
- materials.mjs
- metro.config.js
- expo-font
- @expo-google-fonts/plus-jakarta-sans
- expo-image-picker
- expo-sms
- expo-speech
- 15.4 Güvenlik testleri
- Colab deneme 1: LoRA hattı (36 örnek, T4)
- expo
- radar.mjs
- puanla.py
- mesajlari_hazirla
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- EsitSmsModule.ts
- mobile/package.json
- booklets.mjs
- courses.mjs
- public.lab_reports
- .kodla
- Kişiselleştirilmiş eğitim asistanı
- mobile/tsconfig.json
- Arama
- ozetle
- web-graphics.mjs
- layout.tsx
- HF
- LlamaCpp
- OpenAIUyumlu
- Referans
- AGENTS.md
- react-native-svg
- local-env.mjs
- esitai-api

## God Nodes (most connected - your core abstractions)
1. `TK` - 116 edges
2. `scripts` - 41 edges
3. `Depo` - 35 edges
4. `RagServisi` - 28 edges
5. `15.8 Uçtan uca öğrenci ve öğretmen senaryoları` - 27 edges
6. `Temel` - 27 edges
7. `Ekip yol haritası` - 22 edges
8. `SmsAsistani` - 22 edges
9. `Aşama 10. Eğitim Erişim Asistanı` - 21 edges
10. `Çevrimdışı öncelikli çalışma planı` - 20 edges

## Surprising Connections (you probably didn't know these)
- `consent()` --izin denetimi--> `İzinli test hatları`  [EXTRACTED]
  backend/access.py → README.md
- `EsitSmsModule` --uygulama kaydı--> `10.10 Android SMS izinlerini ve Google Play uygunluğunu gerçek cihaz prototipiyle değerlendirme`  [EXTRACTED]
  apps/mobile/modules/esit-sms/android/src/main/java/expo/modules/esitsms/EsitSmsModule.kt → EsitAI-Ekip-Yol-Haritasi.md
- `Access()` --açıklar--> `Eğitim erişim asistanı`  [EXTRACTED]
  apps/web/app/access.tsx → README.md
- `Access()` --uygulama kaydı--> `10.15 iOS ve SMS izni olmayan Android için onaylı gönderim ve yanıt yapıştırma akışı`  [EXTRACTED]
  apps/web/app/access.tsx → EsitAI-Ekip-Yol-Haritasi.md
- `Assistant()` --açıklar--> `Kişiselleştirilmiş eğitim asistanı`  [EXTRACTED]
  apps/web/app/assistant.tsx → README.md

## Import Cycles
- 3-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/library.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/reader.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 4-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 4-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/evaluation.ts`
- 5-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 5-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`

## Communities (134 total, 34 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.07
Nodes (38): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), _kaynak() (+30 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.04
Nodes (46): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+38 more)

### Community 2 - "baseline.py"
Cohesion: 0.36
Nodes (8): calistir(), main(), oku(), Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve…, motor verilirse (uret(msgs, kayit) -> (metin, ilk_token_sn)) onu kullanır;…, Kaydedilmiş sonuçları modeli yeniden çalıştırmadan güncel kurallarla puanlar., veri_yukle(), yeniden_puanla()

### Community 3 - "test_telefon.py"
Cohesion: 0.09
Nodes (27): mulaw_kodla(), float32 [-1, 1] -> μ-law baytları (G.711)., Cozum, ndarray, kesir_soz(), konusma_metni(), 3, 12 -> 'on ikide üç' (Türkçede kesir paydadan başlayarak okunur)., Telefonda okunacak metin: kesirler ve sayılar sözle, şık harfleri ve işaretler… (+19 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.16
Nodes (27): device, Props, s, device, Panel(), b, p, bookletPDF() (+19 more)

### Community 5 - "on_kontrol.py"
Cohesion: 0.09
Nodes (29): fractions, parametrize, degerlendir(), Degerlendirme, katla(), kesir_bul(), _ortak(), Öğrenci cevabını modelden önce kural tabanlı değerlendirir. Baseline'da model… (+21 more)

### Community 6 - "workshop.ts"
Cohesion: 0.14
Nodes (27): WorkshopState, add(), blend(), Contents, contentsText(), doses(), effectNames, emptyMass (+19 more)

### Community 7 - "Aşama 10. Eğitim Erişim Asistanı"
Cohesion: 0.12
Nodes (28): access_reply(), Provider boundary for İzzet. No phone number or student identity is passed., ask(), spoken(), Eğitim Erişim Asistanı, SMS ile soru ve cevap, Birleşik öğrenme geçmişi, Planlı telefon görüşmeleri (+20 more)

### Community 8 - "game-scene.tsx"
Cohesion: 0.07
Nodes (42): GameCanvas(), Viewport(), Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli, Serbest düşüş kapak görseli, Yaprak ve ışık kapak görseli (+34 more)

### Community 9 - "dependencies"
Cohesion: 0.05
Nodes (39): dependencies, @esitai/shared, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react (+31 more)

### Community 10 - "sms_asistani.py"
Cohesion: 0.06
Nodes (36): baseline, collections, dataclasses, Exception, json, logging, pathlib, re (+28 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.09
Nodes (23): BaglamSaglayici, DosyaEslemesi, OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, SMS ve telefon için ortak: öğrenci bilgisi, ödevler ve oturum/arama başında…, Öncelik: istekte gelen bilgi (TK) > eşleme dosyası., RAG'dan öğrenciye uygun sorular + yerel bankadan tamamlama (sınıf düzeyini… (+15 more)

### Community 12 - "scripts"
Cohesion: 0.05
Nodes (41): scripts, api, build:web, check, db:env, db:setup, db:start, mobile (+33 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.10
Nodes (35): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o… (+27 more)

### Community 15 - "veri.py"
Cohesion: 0.12
Nodes (26): Belge, Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, EşitAI RAG servisi: büyük modelin (uygulama ve web) bilgi tabanı ve öğretmen…, Her kazanım için bir anlatım: önce öğrencinin ilgi alanına uygun olan, yoksa…, anlatim_belgeleri(), bilgi_tabanini_yukle(), BilgiHaritasi, harita_belgeleri() (+18 more)

### Community 16 - "Depo"
Cohesion: 0.11
Nodes (17): Depo, date, ndarray, Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller., Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla…, Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu…, KokHashEmbedder, Testler için: kelime köklerini sabit boyutlu bir vektöre karma (hash) ile… (+9 more)

### Community 17 - "test_rag.py"
Cohesion: 0.05
Nodes (29): ascii_yap(), kisalt(), parcala(), SMS'in GSM-7 ile 160 karaktere sığması için Türkçe harfleri sadeleştirir., Metni cümle sınırından keserek `sinir` karaktere indirir., Metni paragraf sınırlarını koruyarak yaklaşık `hedef` karakterlik parçalara…, BozukLLM, istemci() (+21 more)

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (22): base64-js, dependencies, base64-js, pdf-lib, @pdf-lib/fontkit, @supabase/supabase-js, three, tweetnacl (+14 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 20 - "asistan/servis.py"
Cohesion: 0.09
Nodes (20): BackgroundTasks, FastAPI, hashlib, hmac, pydantic, BellekDeposu, Oturum, SMS oturumları. Telefon numarası saklanmaz; yalnızca anahtarlı özeti (HMAC)… (+12 more)

### Community 22 - "Aşama 12. Erişilebilir eğitim"
Cohesion: 0.14
Nodes (18): LessonPanel(), ReaderSettings(), speaker, ui(), english, simple, useNarration(), Erişilebilir eğitim (+10 more)

### Community 23 - "Odev"
Cohesion: 0.36
Nodes (6): Odev, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı., date, Öğretmenin kaynağı: ödev ya da özel konu anlatımı (başlık + metin) ve isteğe…, SMS ve sesli özetler ödev yüklenirken bir kez hazırlanır. GSM-7 çevirisi ve son…, _tarih_yazisi()

### Community 24 - "Aşama 15. Test ve optimizasyon"
Cohesion: 0.13
Nodes (15): Düşük veri tüketimli görünüm, Mobil testler ve kalan kontroller, Aşama 15. Test ve optimizasyon, 15.10 İzin reddi ve iOS senaryolarında elle gönderim ve içe aktarmayı deneme, 15.11 Eksik, sırasız, yinelenen ve sahte SMS ile Türkçe karakter ve ücret uyarısı testleri, 15.12 Bağlantısızken uygulamayı yeniden açma ve bağlantı döndüğünde tek kayıt, tek puan doğrulaması, 15.13 Uçak modunda ilk açılış, indirilen ders, erişilebilirlik, test ve laboratuvar kontrolü, 15.14 Her özellik için üç bağlantı modunu, ortak cihazda profil ayrımını ve taslakların korunmasını doğrulama (+7 more)

### Community 25 - "test_channels.py"
Cohesion: 0.07
Nodes (40): local_auth(), require_role(), example(), ExampleRequest, general(), BaseModel, post, Sample assistants. Account data and progress are handled by Supabase. (+32 more)

### Community 26 - "use-assistant.ts"
Cohesion: 0.16
Nodes (23): c, c, Evaluation(), Assistant(), icons, Evaluation(), actions, levels (+15 more)

### Community 27 - "Baglam"
Cohesion: 0.09
Nodes (17): Baglam, Bir öğrenci sorusu için modele verilecek bilgi paketi., Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, Model yokken (ya da cevap sızdırdığında): öğretmenin kuralına uygun hazır cevap., _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok (+9 more)

### Community 28 - "app/lab.tsx"
Cohesion: 0.18
Nodes (18): Laboratory(), useGraphics(), useTurntable(), device, Laboratory(), Scene(), Canvas, assessment() (+10 more)

### Community 29 - "use-lab.ts"
Cohesion: 0.09
Nodes (37): Axis, comparison(), Control, decimal(), describeLab(), Experiment, feedback(), finish() (+29 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.18
Nodes (15): 15.8 Uçtan uca öğrenci ve öğretmen senaryoları, account(), email(), id, ios(), see(), tap(), iOS öğrenci profili eşitleme testi (+7 more)

### Community 32 - "TK"
Cohesion: 0.23
Nodes (16): TK, Aşama 16. Hackathon hazırlığı, Aşama 4. Temel platform, 16.1 Demo öğrenci hesapları, 16.2 Örnek sınıf oluşturma, 16.3 Canlı demo senaryosu, 16.4 Proje sunumu, 16.5 Tanıtım videosu (+8 more)

### Community 33 - "web-classes.mjs"
Cohesion: 0.22
Nodes (8): Sınıf oluşturma ve katılım, iOS sınıf oluşturma ve kodla katılım, env, id, ios(), password, register(), tap()

### Community 34 - "Teknoloji kararları ve paralel geliştirme"
Cohesion: 0.11
Nodes (21): SMS geçidi olarak Android telefon, Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, 10.1 Android SMS geçidi ile çift yönlü mesajlaşma, 15.6 Gelen ve giden Twilio Voice çağrılarını ayrı test etme, 15.9 Öğrenci telefonunda internet kapalıyken Android SMS geçidini uçtan uca sınama, 1.5 Kullanılacak teknolojileri araştırma, 1.6 Ücretsiz servisleri ve maliyetleri değerlendirme (+13 more)

### Community 35 - "page.tsx"
Cohesion: 0.10
Nodes (30): Account(), AccountDialog(), client, cache, Courses(), MaterialReader, Props, SourceEditor (+22 more)

### Community 36 - "art.ts"
Cohesion: 0.22
Nodes (4): art, levels, mark, sectors

### Community 37 - "poll"
Cohesion: 0.10
Nodes (31): cache, Classrooms(), SharedPlans(), files, hash, paths, ClassCache, Classroom (+23 more)

### Community 38 - "Ekip yol haritası"
Cohesion: 0.19
Nodes (14): Musa, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Ekip yol haritası, Aşama 1. Proje analizi ve planlama (+6 more)

### Community 39 - "EşitAI"
Cohesion: 0.17
Nodes (12): EşitAI, Eğitim Materyallerinin Dönüştürülmesi, Çözüm, Sanal Laboratuvar, Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, Slogan, Problem, Eğitimde fırsat eşitsizliği (+4 more)

### Community 40 - "Kişisel bilgi haritası"
Cohesion: 0.16
Nodes (17): button(), font(), KnowledgeMap(), MapReview(), MapReview(), useMapReview(), public.clear_skill_map, public.learning_profiles (+9 more)

### Community 41 - "public.profiles"
Cohesion: 0.24
Nodes (8): auth.users, public.create_profile, create_profile_on_signup, public.lesson_scores, public.profiles, public.sync_scores(), 2.2 Veritabanı tasarımı, 4.7 Yetkilendirme sistemi

### Community 42 - "devDependencies"
Cohesion: 0.12
Nodes (17): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/react (+9 more)

### Community 43 - "materials.ts"
Cohesion: 0.05
Nodes (71): c, elements(), Layout, MaterialReader(), SourceEditor(), speech, Library(), MaterialReader() (+63 more)

### Community 44 - "screens/lab.tsx"
Cohesion: 0.13
Nodes (23): covers, LabCanvas(), useTurntable(), device, s, Scene(), s, Stage() (+15 more)

### Community 45 - "telefon_servis.py"
Cohesion: 0.06
Nodes (44): asyncio, base64, io, numpy, os, AkisSeyreltici, _alcak_geciren(), Bolutleyici (+36 more)

### Community 46 - "radar.ts"
Cohesion: 0.05
Nodes (82): controls(), RadarConsent(), RoomPanel(), s, TeacherPanel(), Bar(), RadarConsent(), RoomPanel() (+74 more)

### Community 47 - "channels.py"
Cohesion: 0.16
Nodes (38): blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event(), Input (+30 more)

### Community 48 - "package.json"
Cohesion: 0.22
Nodes (8): dependencies, three, three, name, private, workspaces, apps/*, packages/*

### Community 49 - "useBookHistory"
Cohesion: 0.29
Nodes (8): useBookHistory(), public.booklets, public.my_booklets(), public.paper_learners, public, public.class_members, public.classrooms, 11.7 Sonuçları öğrenci profiline aktarma

### Community 50 - "web-screens.mjs"
Cohesion: 0.19
Nodes (14): Engelli Öğrenciler İçin Erişilebilir Eğitim, cover, Test ve optimizasyon, Aşama 3. UI/UX tasarımı, 3.1 Logo ve kurumsal kimlik, 3.2 Renk paleti ve tipografi, 3.5 Yapay zekâ sohbet ekranı, 3.6 Erişilebilirlik tasarımları (+6 more)

### Community 52 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.10
Nodes (23): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+15 more)

### Community 54 - "local-accounts.mjs"
Cohesion: 0.13
Nodes (12): post, account(), client(), env, ok(), plan, read(), settings (+4 more)

### Community 55 - "lab.py"
Cohesion: 0.22
Nodes (10): guide(), pack(), BaseModel, post, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally., get (+2 more)

### Community 56 - "access.ts"
Cohesion: 0.16
Nodes (22): Access(), device, useStudentAccess(), learnerStore, Channel, channels, Command, delayLabel() (+14 more)

### Community 58 - "web-workshop.mjs"
Cohesion: 0.50
Nodes (3): click(), errors, open()

### Community 59 - "Kabul testi"
Cohesion: 0.40
Nodes (5): Form(), Hesap testleri, Kabul testi, iOS hesap testi, iOS ders testi

### Community 60 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.17
Nodes (17): Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Belirsiz yanıtları öğretmene iletme, Onaylı sonuçlarla harita güncelleme, Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Kesirleri sadeleştirme örneği, dependsOn(), misconceptions (+9 more)

### Community 61 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, expo, expo-document-picker, react-native, @react-three/fiber, @react-three/fiber, expo, expo-document-picker (+1 more)

### Community 62 - "screens/studio.tsx"
Cohesion: 0.08
Nodes (50): c, Games(), Library(), Overview(), Props, Shelf, style(), Canvas (+42 more)

### Community 67 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 69 - "lab-figure.ts"
Cohesion: 0.25
Nodes (13): diagram(), sun(), times(), useFrameTime(), measure(), Run, values(), Deneyler ve ölçümler (+5 more)

### Community 70 - "student.tsx"
Cohesion: 0.09
Nodes (33): Access(), c, device, useStudentAccess(), Account(), c, client, Props (+25 more)

### Community 72 - "evaluation.ts"
Cohesion: 0.18
Nodes (24): fresh(), mark(), pair(), prefs, Answer, begin(), correct(), delay (+16 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.14
Nodes (21): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67). (+13 more)

### Community 76 - "src/index.ts"
Cohesion: 0.12
Nodes (28): Props, s, Öğrenciye göre uyarlanan arayüz, boot(), createLearningApp(), mergeScores(), score(), Screen (+20 more)

### Community 77 - "assistant.ts"
Cohesion: 0.21
Nodes (16): Action, difficulty(), exercise(), fractionReply(), interpret(), Journal, normalize(), Request (+8 more)

### Community 78 - "Eğitim erişim asistanı"
Cohesion: 0.50
Nodes (4): Android SMS geçidi, Eğitim erişim asistanı, İzinli test hatları, Twilio Voice ve gönderim kuyruğu

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.25
Nodes (16): SMS asistanı testleri: python -m pytest testler -q, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla(), test_ilk_mesaj_soru_verir() (+8 more)

### Community 81 - "knowledge.ts"
Cohesion: 0.14
Nodes (26): c, states, icons, KnowledgeMap(), store, add(), AccessEvent, analyze() (+18 more)

### Community 83 - "Temel"
Cohesion: 0.17
Nodes (21): Temel, Aynı sınıfta tek kaynaktan farklı dersler, Ortak öğrenme hedefi, Kişiselleştirilmiş Eğitim Asistanı, Eğitime dönüş için telafi programı, Dinamik öğrenci profili, makePlan(), exampleFor() (+13 more)

### Community 84 - "web-materials.mjs"
Cohesion: 0.33
Nodes (9): SourceEditor(), send(), test_convert(), test_invalid(), test_scanned_and_encrypted(), Kaynaktan kişiselleştirilmiş ders, Kesirler örnek dosyası DOCX, Kesirler örnek dosyası PDF (+1 more)

### Community 85 - "SmsAsistani"
Cohesion: 0.19
Nodes (7): main(), numara_ozeti(), ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı)., Önce çözülmemiş, kolaydan zora. TK'nin bilgi haritası bağlanınca burası…, Oturum başında bir kez: öğrenci bilgisi (TK) + RAG'dan uygun sorular + yerel…, SmsAsistani, Yanit

### Community 86 - "workshop-art.ts"
Cohesion: 0.21
Nodes (10): SceneProps, LabScene(), benchDrawing(), BenchSceneProps, repeat(), star(), svg(), vial() (+2 more)

### Community 87 - "web-reader.mjs"
Cohesion: 0.20
Nodes (9): Erişilebilirlik testleri, 15.3 Erişilebilirlik testleri, iOS sesli anlatım ve altyazı testi, iOS iki dilli erişilebilir ders testi, audit(), button(), errors, tap() (+1 more)

### Community 88 - "Cihazsız eğitim ve çalışma kitapçıkları"
Cohesion: 0.22
Nodes (9): Booklets(), Booklets(), Örnek kitapçık ve yanıt sayfası, Manrope yazı tipi lisansı, Cihazsız eğitim ve çalışma kitapçıkları, Kitapçık kurulumu ve testleri, 11.1 Kişiselleştirilmiş çalışma kitapçığı, 11.2 Yazdırılabilir PDF oluşturma (+1 more)

### Community 91 - "EşitAI"
Cohesion: 0.20
Nodes (10): Ders, konu ve sınıfa atama, EşitAI, İlk çalışan sürüm, Kurulum, Pilot kapsamı ve roller, Web ve iOS simülatörü arasında eşitleme, Öğrenci ve öğretmen hesapları, 1.2 Kullanıcı rollerini belirleme (+2 more)

### Community 92 - "depo.py"
Cohesion: 0.17
Nodes (9): EslesenSoruCikti, Bağlam paketinde: cevap ve çözüm yalnızca yardım düzeyi "cevap" ise gelir., OgretmenSorusu, _ozet(), Ödevlerin ve vektör parçalarının SQLite deposu. Prototip için yerel SQLite…, Metni değişmemiş belgeleri ayıklar; yeniden yüklemede boşuna embedding…, Öğretmenin yüklediği soru; cevap ve çözüm yalnızca yardım düzeyi izin verirse…, secrets (+1 more)

### Community 94 - "EsitSmsModule"
Cohesion: 0.38
Nodes (3): EsitSmsModule, Context, Module

### Community 95 - "useReview"
Cohesion: 0.20
Nodes (11): Panel(), pick(), Review(), ui(), read(), Review(), post, upload() (+3 more)

### Community 96 - "learning.ts"
Cohesion: 0.12
Nodes (33): Choices(), LearnerProfile(), Scores, allFields, chosen(), defaults, describe(), examples (+25 more)

### Community 97 - "materials.mjs"
Cohesion: 0.22
Nodes (9): library, Belge servisi ve çevrimdışı kullanım, seq, public.create_material_course(), public.my_courses(), args, material, ok() (+1 more)

### Community 104 - "15.4 Güvenlik testleri"
Cohesion: 0.20
Nodes (9): Projenin Temel Farkı, Kişisel verilerin korunması, Ortak telefonda öğrenci doğrulaması, Yerel doğrulama, 15.4 Güvenlik testleri, 2.7 Güvenlik ve kişisel verilerin korunması, client(), config (+1 more)

### Community 105 - "Colab deneme 1: LoRA hattı (36 örnek, T4)"
Cohesion: 0.18
Nodes (8): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme)

### Community 106 - "expo"
Cohesion: 0.20
Nodes (9): expo, name, plugins, scheme, slug, userInterfaceStyle, version, expo-sharing (+1 more)

### Community 107 - "radar.mjs"
Cohesion: 0.31
Nodes (9): args, change(), deny(), first(), join(), ok(), post, read() (+1 more)

### Community 108 - "puanla.py"
Cohesion: 0.31
Nodes (8): kesir_bicimleri(), kontroller(), norm(), Otomatik puanlama kuralları. Her kontrol True/False ya da uygulanamazsa None…, 3/12' -> ['3/12', 'üç bölü on iki', 'on ikide üç'], soz(), e4b-q4-cpu değerlendirme özeti, referans değerlendirme özeti

### Community 109 - "mesajlari_hazirla"
Cohesion: 0.29
Nodes (7): baglam_paketi(), mesajlari_hazirla(), Sistem istemleri ve bağlam paketi. Eğitim (Colab) ve değerlendirme aynı istemi…, Arama/SMS başında bir kez çekilen ders bağlamı (ortak RAG'dan gelecek kısmın…, Kaydın geçmişini chat şablonu biçiminde döndürür. son_dahil=False: son asistan…, egitim_konusmalari(), Her diyalog tek bir eğitim örneği olur; train_on_responses_only tüm asistan…

### Community 110 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.25
Nodes (8): chrf(), Basit karakter n-gram F-skoru (0-100). Referansa benzerlik; tek başına kalite…, Colab'da ince ayar (10.19), Klasörler, Puanlama, SMS ve Telefon Eğitim Erişim Asistanı (İzzet), Temel'in RAG'ı ve TK ile bağlantı (ödev, bağlam, sınıf), Çalıştırma

### Community 111 - "EsitSmsModule.ts"
Cohesion: 0.33
Nodes (3): direct(), EsitSmsModule, inbox

### Community 112 - "mobile/package.json"
Cohesion: 0.29
Nodes (6): main, name, private, scripts, start, version

### Community 113 - "booklets.mjs"
Cohesion: 0.33
Nodes (6): answers, args, desk(), mine(), ok(), paper

### Community 114 - "courses.mjs"
Cohesion: 0.33
Nodes (5): args, list(), ok(), [room], topics

### Community 115 - "public.lab_reports"
Cohesion: 0.40
Nodes (5): public.lab_reports(), public.lab_submissions, public, public.classrooms, public.profiles

### Community 117 - "Kişiselleştirilmiş eğitim asistanı"
Cohesion: 0.50
Nodes (5): Assistant(), Dinamik öğrenci profili, Kişiselleştirilmiş eğitim asistanı, Öğrenciye uyarlama, iOS eğitim asistanı testi

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 120 - "ozetle"
Cohesion: 0.67
Nodes (4): ozetle(), oran(), satir(), Sonuç listesinden kanal ve durum bazında oranlar.

### Community 121 - "web-graphics.mjs"
Cohesion: 0.67
Nodes (3): checkpoint(), errors, open()

## Knowledge Gaps
- **413 isolated node(s):** `name`, `slug`, `scheme`, `version`, `userInterfaceStyle` (+408 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `screens/booklets.tsx`, `workshop.ts`, `Aşama 10. Eğitim Erişim Asistanı`, `Aşama 12. Erişilebilir eğitim`, `Aşama 15. Test ve optimizasyon`, `test_channels.py`, `use-assistant.ts`, `app/lab.tsx`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `Teknoloji kararları ve paralel geliştirme`, `poll`, `Ekip yol haritası`, `EşitAI`, `public.profiles`, `materials.ts`, `radar.ts`, `channels.py`, `useBookHistory`, `web-screens.mjs`, `Çevrimdışı öncelikli çalışma planı`, `Aşama 11. Cihazsız eğitim sistemi`, `lab-figure.ts`, `student.tsx`, `evaluation.ts`, `src/index.ts`, `Temel`, `web-reader.mjs`, `Cihazsız eğitim ve çalışma kitapçıkları`, `EşitAI`, `useReview`, `learning.ts`, `15.4 Güvenlik testleri`?**
  _High betweenness centrality (0.208) - this node is a cross-community bridge._
- **Why does `setup()` connect `test_channels.py` to `test_rag.py`?**
  _High betweenness centrality (0.182) - this node is a cross-community bridge._
- **Why does `test_convert()` connect `web-materials.mjs` to `on_kontrol.py`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `Henüz yok` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **Are the 10 inferred relationships involving `RagServisi` (e.g. with `Sonuc` and `Embedder`) actually correct?**
  _`RagServisi` has 10 INFERRED edges - model-reasoned connections that need verification._
- **What connects `name`, `slug`, `scheme` to the rest of the system?**
  _413 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.0700354609929078 - nodes in this community are weakly interconnected._