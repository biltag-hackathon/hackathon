# Graph Report - .  (2026-12-19)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2805 nodes · 6508 edges · 134 communities (116 shown, 18 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 259 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b82bb43a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- test_paper.py
- test_telefon.py
- screens/booklets.tsx
- on_kontrol.py
- workshop.ts
- Uretici
- optical.ts
- dependencies
- v1_hazirla.py
- test_baglam.py
- scripts
- supabase/README.md
- esitai_rag/servis.py
- veri.py
- Depo
- test_rag.py
- dependencies
- 4. Biçim
- demo_uret.py
- kesir_veri_uret.py
- v1_soru_bankasi.py
- Aşama 10. Eğitim Erişim Asistanı
- test_channels.py
- screens/assistant.tsx
- EşitAI RAG servisi: büyük model (uygulama ve web asistanı)
- Sanal laboratuvar
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- start-supabase.mjs
- TK
- web-classes.mjs
- EşitAI
- poll
- screens/account.tsx
- useSharedPlans
- Ekip yol haritası
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- screens/knowledge-map.tsx
- public.profiles
- devDependencies
- public.my_courses
- screens/lab.tsx
- kesir
- radar.ts
- access.py
- package.json
- propose
- sms
- Çevrimdışı öncelikli çalışma planı
- screens/materials.tsx
- local-accounts.mjs
- lab.py
- screens/access.tsx
- public.courses
- web-workshop.mjs
- telefon_servis.py
- Aşama 11. Cihazsız eğitim sistemi
- dependencies
- library.ts
- expo-image-manipulator
- src/index.ts
- expo
- reader.ts
- compilerOptions
- page.tsx
- lab-figure.ts
- student.tsx
- evaluation.ts
- materials.ts
- web/package.json
- guvenlik.py
- studio-art.ts
- sms_asistani.py
- Temel
- radar.mjs
- test_sms_asistani.py
- booklets.mjs
- knowledge.ts
- react
- assistant.ts
- web-materials.mjs
- SmsAsistani
- game-scene.tsx
- web-reader.mjs
- Test ve optimizasyon
- expo-file-system
- Aşama 5. Dinamik öğrenci profili
- 1.7 | Türkçe veri kaynakları
- 20261219150000_skill_maps.sql
- expo-crypto
- EsitSmsModule
- model_istemci.py
- learning.ts
- bookletPDF
- metro.config.js
- courses.mjs
- 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)
- expo-image-picker
- main.py
- sms-telefon-asistani/README.md
- channels.py
- Fraction
- use-materials.ts
- OpticalCamera
- expo
- mobile/package.json
- TelefonAsistani
- tts.py
- expo-document-picker
- mobile/tsconfig.json
- @react-three/fiber
- baseline.py
- react-native-svg
- local-env.mjs
- esitai-api
- yeniden_ornekle
- iOS hesap testi
- Bolutleyici
- games.ts
- ses_araclari.py
- @esitai/shared
- BaseModel
- post
- 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)
- calistir.sh
- Protocol

## God Nodes (most connected - your core abstractions)
1. `TK` - 116 edges
2. `Uretici` - 76 edges
3. `scripts` - 50 edges
4. `Depo` - 35 edges
5. `RagServisi` - 28 edges
6. `15.8 Uçtan uca öğrenci ve öğretmen senaryoları` - 27 edges
7. `Temel` - 27 edges
8. `Ekip yol haritası` - 24 edges
9. `ham()` - 22 edges
10. `EşitAI` - 22 edges

## Surprising Connections (you probably didn't know these)
- `sms()` --references--> `Kayıt alanları`  [INFERRED]
  backend/channels.py → veri/1.9-ders-soru-ornekleri.md
- `sms()` --references--> `Puanlama kuralları`  [INFERRED]
  backend/channels.py → veri/demo/README.md
- `sms()` --references--> `Ham diyalog dosyaları buraya`  [INFERRED]
  backend/channels.py → veri/v1/ham/BENIOKU.md
- `gemini:demo` --references--> `Yapay zekâ: Gemini API`  [EXTRACTED]
  package.json → README.md
- `EsitSmsModule` --uygulama kaydı--> `10.10 Android SMS izinlerini ve Google Play uygunluğunu gerçek cihaz prototipiyle değerlendirme`  [EXTRACTED]
  apps/mobile/modules/esit-sms/android/src/main/java/expo/modules/esitsms/EsitSmsModule.kt → EsitAI-Ekip-Yol-Haritasi.md

## Import Cycles
- 3-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/reader.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/library.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 4-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 4-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/evaluation.ts`
- 5-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 5-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`

## Communities (134 total, 18 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.11
Nodes (28): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+20 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 2 - "test_paper.py"
Cohesion: 0.19
Nodes (18): local_auth(), require_role(), student(), align(), digit_choice(), normalized(), post, In-memory reader for EşitAI's second A4 page. No automatic grade writes. (+10 more)

### Community 3 - "test_telefon.py"
Cohesion: 0.18
Nodes (15): Cozum, asistan(), _konusma_cerceveleri(), _konusmayi_al(), Telefon asistanı testleri (model, STT ve TTS sahte)., Asistanın bir konuşmasını (media... mark) okur, mark adını döndürür., SahteSTT, test_duyulamayinca_iki_denemede_kapatir() (+7 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.16
Nodes (22): device, Panel(), pick(), Props, Review(), s, ui(), Panel() (+14 more)

### Community 5 - "on_kontrol.py"
Cohesion: 0.15
Nodes (18): parametrize, degerlendir(), Degerlendirme, katla(), kesir_bul(), _ortak(), Öğrenci cevabını modelden önce kural tabanlı değerlendirir. Baseline'da model…, Sistem istemine eklenecek tek satırlık karar notu. (+10 more)

### Community 6 - "workshop.ts"
Cohesion: 0.13
Nodes (32): add(), benchDrawing(), repeat(), star(), svg(), vial(), blend(), Contents (+24 more)

### Community 7 - "Uretici"
Cohesion: 0.09
Nodes (6): ascii_sms(), ham(), SMS için Türkçe karakterleri sadeleştirir (GSM-7, 160 karakter)., yanlislar: [(cevap, yanılgı_kodu)]. Tekrar ve çakışma varsa None döner., Seçenekleri soru gövdesinde karışık sırayla yazar: 'a, b ve c'., Uretici

### Community 8 - "optical.ts"
Cohesion: 0.07
Nodes (54): c, encoder, Local, media(), nativePrepare(), nativeSink(), Optical(), reader() (+46 more)

### Community 9 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react, react-dom (+15 more)

### Community 10 - "v1_hazirla.py"
Cohesion: 0.38
Nodes (9): bol(), cumle_sayisi(), denetle(), main(), oku(), ozet(), Path, EşitAI veri v1 | Diyalogları denetler, kümelere ayırır ve SURUM.md'yi yazar… (+1 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.09
Nodes (24): BaglamSaglayici, DosyaEslemesi, kisa_mi(), OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, Temel'in RAG servisine ve TK'nin öğrenci eşlemesine bağlantı. 1. Öğrenci…, SMS'e (Musa'nın kısa `soru_sms` metniyle de olabilir) ve telefona sığıyor mu?… (+16 more)

### Community 12 - "scripts"
Cohesion: 0.04
Nodes (50): scripts, api, build:web, channels:api, channels:check, channels:init, channels:listen, channels:pilot (+42 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.08
Nodes (40): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o… (+32 more)

### Community 15 - "veri.py"
Cohesion: 0.10
Nodes (32): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının…, varsayilan_servis(), Belge, Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, BgeM3Embedder, BAAI/bge-m3: çok dilli, Türkçeyi destekler, 1024 boyutlu vektör üretir., EşitAI RAG servisi: büyük modelin (uygulama ve web) bilgi tabanı ve öğretmen… (+24 more)

### Community 16 - "Depo"
Cohesion: 0.08
Nodes (25): Depo, Odev, _ozet(), date, ndarray, Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller., Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla…, Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu… (+17 more)

### Community 17 - "test_rag.py"
Cohesion: 0.04
Nodes (39): OpenAIUyumluLLM, `dusunme`: reasoning_effort değeri. Gemma 4 gibi düşünen modeller varsayılan…, ascii_yap(), kisalt(), parcala(), SMS'in GSM-7 ile 160 karaktere sığması için Türkçe harfleri sadeleştirir., Metni cümle sınırından keserek `sinir` karaktere indirir., Metni paragraf sınırlarını koruyarak yaklaşık `hedef` karakterlik parçalara… (+31 more)

### Community 18 - "dependencies"
Cohesion: 0.07
Nodes (28): base64-js, mediabunny, @noble/hashes, dependencies, base64-js, mediabunny, @noble/hashes, pdf-lib (+20 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 20 - "demo_uret.py"
Cohesion: 0.06
Nodes (38): cevapla(), kagit(), main(), oneriler(), Sunum demosu için örnek öğrenciler, çözülmüş ön-son testler ve beklenen…, Ön testten sonra önerilen çalışma: önce ön koşullar, sonra destek gereken,…, Öğrencinin bu soruya verdiği cevap: (secenek_harfi, deger). Profildeki…, Kâğıda yazılan ifade. Açık uçlu yazan öğrenci doğru cevabı farklı geçerli… (+30 more)

### Community 22 - "kesir_veri_uret.py"
Cohesion: 0.07
Nodes (43): fractions, unicodedata, _bulunma(), deger_oku(), _devirli(), duzle(), esdeger_mi(), kesir_soz() (+35 more)

### Community 23 - "v1_soru_bankasi.py"
Cohesion: 0.10
Nodes (27): anlam(), bolunmus(), butunden(), cikar(), deger(), denetle(), denk(), k() (+19 more)

### Community 24 - "Aşama 10. Eğitim Erişim Asistanı"
Cohesion: 0.10
Nodes (38): Access(), Student(), access_reply(), model_lesson(), Provider boundary for İzzet. No phone number or student identity is passed., 1. Eğitim Erişim Asistanı, Uygulamada internetsiz SMS modu, Mobil testler ve kalan kontroller (+30 more)

### Community 25 - "test_channels.py"
Cohesion: 0.11
Nodes (25): call(), pin(), fixture, send(), setup(), sync(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts() (+17 more)

### Community 26 - "screens/assistant.tsx"
Cohesion: 0.16
Nodes (19): Assistant(), c, c, Evaluation(), Assistant(), icons, Evaluation(), levels (+11 more)

### Community 27 - "EşitAI RAG servisi: büyük model (uygulama ve web asistanı)"
Cohesion: 0.15
Nodes (9): Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar (+1 more)

### Community 28 - "Sanal laboratuvar"
Cohesion: 0.13
Nodes (18): Laboratory(), Laboratory(), dateLabel(), reportLine(), restoreLab(), useLab(), Deney defteri ve paylaşım, Laboratuvar testleri (+10 more)

### Community 29 - "use-lab.ts"
Cohesion: 0.10
Nodes (34): Axis, comparison(), Control, decimal(), Experiment, feedback(), finish(), guidance() (+26 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.19
Nodes (15): 15.8 Uçtan uca öğrenci ve öğretmen senaryoları, account(), email(), id, ios(), see(), tap(), iOS öğrenci profili eşitleme testi (+7 more)

### Community 32 - "TK"
Cohesion: 0.07
Nodes (49): TK, LessonPanel(), img(), Student(), Guide(), simple, İlk çalışan sürüm, Kabul testi (+41 more)

### Community 33 - "web-classes.mjs"
Cohesion: 0.22
Nodes (8): Sınıf oluşturma ve katılım, iOS sınıf oluşturma ve kodla katılım, env, id, ios(), password, register(), tap()

### Community 34 - "EşitAI"
Cohesion: 0.12
Nodes (26): SMS geçidi olarak Android telefon, Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, 10. Teknoloji kararları ve paralel geliştirme, Henüz seçilmemiş hizmetler, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon, Eğitim erişim asistanı (+18 more)

### Community 35 - "poll"
Cohesion: 0.19
Nodes (15): cache, Classrooms(), ClassCache, Classroom, displayCode(), useClassrooms(), canPoll(), poll() (+7 more)

### Community 36 - "screens/account.tsx"
Cohesion: 0.11
Nodes (17): Account(), c, Props, storage, Account(), AccountDialog(), metadata, accountClient() (+9 more)

### Community 37 - "useSharedPlans"
Cohesion: 0.40
Nodes (9): SharedPlans(), useSharedPlans(), public.learning_profile(), public.learning_profiles, public.shared_plans(), public.update_shared_plan(), public.class_members, public.classrooms (+1 more)

### Community 38 - "Ekip yol haritası"
Cohesion: 0.13
Nodes (19): Musa, Graphify, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Pilot kapsamı ve roller (+11 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.12
Nodes (27): 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, 9. Çevrimdışı öncelikli çalışma planı, EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu, Planlı telefon görüşmeleri, Problem, Projenin Temel Farkı (+19 more)

### Community 40 - "screens/knowledge-map.tsx"
Cohesion: 0.15
Nodes (21): button(), c, font(), KnowledgeMap(), MapReview(), states, icons, KnowledgeMap() (+13 more)

### Community 41 - "public.profiles"
Cohesion: 0.24
Nodes (8): auth.users, scoreSync(), useIdentity(), public.create_profile, create_profile_on_signup, public.lesson_scores, public.profiles, public.sync_scores()

### Community 42 - "devDependencies"
Cohesion: 0.11
Nodes (19): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode (+11 more)

### Community 43 - "public.my_courses"
Cohesion: 0.27
Nodes (13): Ders, konu ve sınıfa atama, public.assign_course(), public.course_assignments, public.course_topics, public.courses, public.create_course(), public.my_courses(), public.class_members (+5 more)

### Community 44 - "screens/lab.tsx"
Cohesion: 0.10
Nodes (33): covers, LabCanvas(), useTurntable(), device, s, Scene(), s, Stage() (+25 more)

### Community 45 - "kesir"
Cohesion: 0.22
Nodes (3): devirli(), kesir(), Devirli ondalık gösterim: devreden kısım tekrarlanıp '...' ile biter (2/3 ->…

### Community 46 - "radar.ts"
Cohesion: 0.05
Nodes (79): controls(), RadarConsent(), RoomPanel(), s, TeacherPanel(), Bar(), RadarConsent(), RoomPanel() (+71 more)

### Community 47 - "access.py"
Cohesion: 0.18
Nodes (23): blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event(), Input (+15 more)

### Community 48 - "package.json"
Cohesion: 0.22
Nodes (8): dependencies, three, name, private, workspaces, apps/*, packages/*, three

### Community 49 - "propose"
Cohesion: 0.19
Nodes (13): propose(), useBookHistory(), useDesk(), public.book_desk(), public.booklets, public.my_booklets(), public.paper_learners, public (+5 more)

### Community 50 - "sms"
Cohesion: 0.14
Nodes (24): ask(), base(), deliver(), dialogue(), digest(), end(), prepare_sms(), Claim exactly once. Uncertain network outcomes require reconciliation. (+16 more)

### Community 52 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.14
Nodes (14): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+6 more)

### Community 53 - "screens/materials.tsx"
Cohesion: 0.12
Nodes (24): c, elements(), Layout, MaterialReader(), SourceEditor(), speech, MaterialReader(), SourceEditor() (+16 more)

### Community 54 - "local-accounts.mjs"
Cohesion: 0.11
Nodes (17): 15.4 Güvenlik testleri, post, account(), client(), env, args, material, ok() (+9 more)

### Community 55 - "lab.py"
Cohesion: 0.22
Nodes (10): guide(), pack(), BaseModel, post, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally., get (+2 more)

### Community 56 - "screens/access.tsx"
Cohesion: 0.11
Nodes (29): direct(), EsitSmsModule, inbox, c, device, useStudentAccess(), Access(), device (+21 more)

### Community 58 - "web-workshop.mjs"
Cohesion: 0.50
Nodes (3): click(), errors, open()

### Community 59 - "telefon_servis.py"
Cohesion: 0.05
Nodes (47): Ödevlerin ve vektör parçalarının SQLite deposu. Prototip için yerel SQLite…, asyncio, BackgroundTasks, base64, collections, hashlib, hmac, json (+39 more)

### Community 60 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.14
Nodes (27): 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 6. Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Ortak öğrenme hedefi (+19 more)

### Community 61 - "dependencies"
Cohesion: 0.06
Nodes (35): dependencies, expo-asset, expo-camera, expo-font, expo-gl, @expo-google-fonts/plus-jakarta-sans, expo-keep-awake, expo-media-library (+27 more)

### Community 62 - "library.ts"
Cohesion: 0.14
Nodes (22): Course, coursesFor(), curriculum, gradeLevel(), grades, Item, [M, F, T, E, S, K, H, I], plan (+14 more)

### Community 64 - "src/index.ts"
Cohesion: 0.12
Nodes (19): files, hash, paths, add(), boot(), App, createLearningApp(), mergeScores() (+11 more)

### Community 65 - "expo"
Cohesion: 0.14
Nodes (13): expo, name, plugins, scheme, slug, userInterfaceStyle, version, expo-sharing (+5 more)

### Community 66 - "reader.ts"
Cohesion: 0.12
Nodes (28): Props, ReaderSettings(), s, speaker, ui(), ReaderSettings(), speaker, Lesson (+20 more)

### Community 67 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 68 - "page.tsx"
Cohesion: 0.14
Nodes (18): Assistant, Classrooms, KnowledgeMap, Laboratory, LearnerProfile, Optical, TeacherPanel, Canvas (+10 more)

### Community 69 - "lab-figure.ts"
Cohesion: 0.21
Nodes (15): Sanal Laboratuvar, diagram(), sun(), times(), useFrameTime(), measure(), Run, values() (+7 more)

### Community 70 - "student.tsx"
Cohesion: 0.14
Nodes (19): App(), c, db, Optical(), wash, c, CourseCards(), Games() (+11 more)

### Community 71 - "evaluation.ts"
Cohesion: 0.18
Nodes (26): fresh(), mark(), pair(), prefs, restore(), Turn, Answer, begin() (+18 more)

### Community 72 - "materials.ts"
Cohesion: 0.11
Nodes (27): convert(), extract(), office(), paragraphs(), pdf(), post, Read text only. Uploaded documents are never written to a file., material (+19 more)

### Community 73 - "web/package.json"
Cohesion: 0.13
Nodes (14): devDependencies, serve, @types/node, @types/react-dom, name, private, scripts, build (+6 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.13
Nodes (23): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67). (+15 more)

### Community 75 - "studio-art.ts"
Cohesion: 0.19
Nodes (9): palette, gameArt, gameDrawing(), labArt, libraryArt, repeat(), star(), svg() (+1 more)

### Community 76 - "sms_asistani.py"
Cohesion: 0.11
Nodes (14): Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın…, EşitAI SMS (10.2) ve telefon (10.3) erişim asistanı çekirdeği., varsayilan_model(), BellekDeposu, Oturum, 10.2 SMS üzerinden yapay zekâ iletişimi: tek giriş noktası SmsAsistani.isle().…, soru_bankasi_yukle(), 10.3 Telefonda sesli diyalog akışı ve bağlam takibi. Arama durumları: karsilama… (+6 more)

### Community 77 - "Temel"
Cohesion: 0.17
Nodes (21): Temel, 2. Kişiselleştirilmiş Eğitim Asistanı, Dinamik öğrenci profili, Kişiselleştirilmiş Eğitim Asistanı, Eğitime dönüş için telafi programı, Dinamik öğrenci profili, delay, exampleFor() (+13 more)

### Community 78 - "radar.mjs"
Cohesion: 0.31
Nodes (9): args, change(), deny(), first(), join(), ok(), post, read() (+1 more)

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.18
Nodes (20): Exception, ModelHatasi, KapaliModel, SMS asistanı testleri: python -m pytest testler -q, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz() (+12 more)

### Community 80 - "booklets.mjs"
Cohesion: 0.25
Nodes (8): room(), answers, args, desk(), mine(), ok(), paper, share()

### Community 81 - "knowledge.ts"
Cohesion: 0.16
Nodes (23): b, p, AccessEvent, Book, Draft, notes, outcome(), Pupil (+15 more)

### Community 83 - "assistant.ts"
Cohesion: 0.26
Nodes (15): Action, actions, difficulty(), exercise(), fractionReply(), interpret(), Journal, makePlan() (+7 more)

### Community 84 - "web-materials.mjs"
Cohesion: 0.20
Nodes (13): send(), test_convert(), test_invalid(), test_scanned_and_encrypted(), library, Belge servisi ve çevrimdışı kullanım, Kaynaktan kişiselleştirilmiş ders, seq (+5 more)

### Community 85 - "SmsAsistani"
Cohesion: 0.19
Nodes (7): main(), numara_ozeti(), ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı)., Önce çözülmemiş, kolaydan zora. TK'nin bilgi haritası bağlanınca burası…, Oturum başında bir kez: öğrenci bilgisi (TK) + RAG'dan uygun sorular + yerel…, SmsAsistani, Yanit

### Community 86 - "game-scene.tsx"
Cohesion: 0.07
Nodes (45): GameCanvas(), Viewport(), Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli, Serbest düşüş kapak görseli, Yaprak ve ışık kapak görseli (+37 more)

### Community 87 - "web-reader.mjs"
Cohesion: 0.11
Nodes (15): Erişilebilirlik testleri, Yerel doğrulama, 15.3 Erişilebilirlik testleri, client(), config, signup(), iOS sesli anlatım ve altyazı testi, iOS iki dilli erişilebilir ders testi (+7 more)

### Community 88 - "Test ve optimizasyon"
Cohesion: 0.12
Nodes (20): 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz, Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz, Düşük veri tüketimli görünüm, cover, Test ve optimizasyon (+12 more)

### Community 90 - "Aşama 5. Dinamik öğrenci profili"
Cohesion: 0.25
Nodes (8): useLearning(), Aşama 5. Dinamik öğrenci profili, 5.1 Öğrenciyi tanıma anketi, 5.3 Teknolojik imkânlar, 5.4 Erişilebilirlik ihtiyaçları, 5.5 Akademik seviye belirleme, 5.6 Günlük çalışma kapasitesi, 5.7 Otomatik profil güncelleme

### Community 91 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.12
Nodes (15): 1.7 İki asistan için Türkçe veri kaynaklarını, lisansları ve kullanım izinlerini listeleme, 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi (+7 more)

### Community 92 - "20261219150000_skill_maps.sql"
Cohesion: 0.33
Nodes (6): public.clear_skill_map, public.learning_profiles, on_class_exit, on_plan_share_change, public.skill_maps, public.classrooms

### Community 94 - "EsitSmsModule"
Cohesion: 0.14
Nodes (10): EsitSmsModule, EsitVideoModule, Module, EsitVideoModule, AVFoundation, Context, EsitVideo Android ve iOS modül kaydı, ExpoModulesCore (+2 more)

### Community 95 - "model_istemci.py"
Cohesion: 0.14
Nodes (10): _env_dosyasi(), OpenAIIstemci, _ortam(), _ortam_anahtar(), OpenAI uyumlu sohbet uç noktası istemcisi (vLLM, llama.cpp llama-server,…, Sunucusuz deneme için: llama-cpp-python ile GGUF dosyasını süreç içinde…, ESITAI_MODEL_<ad> yoksa ESITAI_LLM_<ad karşılığı> (Temel'in adları)., Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri… (+2 more)

### Community 96 - "learning.ts"
Cohesion: 0.11
Nodes (37): client, cache, Classrooms(), s, Choices(), LearnerProfile(), s, SharedPlans() (+29 more)

### Community 97 - "bookletPDF"
Cohesion: 0.21
Nodes (11): Booklets(), Booklets(), device, Örnek kitapçık ve yanıt sayfası, Manrope yazı tipi lisansı, bookletPDF(), Cihazsız eğitim ve çalışma kitapçıkları, Kitapçık kurulumu ve testleri (+3 more)

### Community 99 - "courses.mjs"
Cohesion: 0.33
Nodes (5): args, list(), ok(), [room], topics

### Community 100 - "7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)"
Cohesion: 0.29
Nodes (7): 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf), 7.1 | Öğrenme çıktıları, 7.2 | Ön koşullar, Ekip için notlar, Harita, Kaynak, Sonraki adımlar

### Community 104 - "main.py"
Cohesion: 0.17
Nodes (13): example(), ExampleRequest, general(), BaseModel, post, Sample assistants. Account data and progress are handled by Supabase., Gemini writes the explanation; the reviewed sample is the reference and…, teach() (+5 more)

### Community 105 - "sms-telefon-asistani/README.md"
Cohesion: 0.11
Nodes (14): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+6 more)

### Community 106 - "channels.py"
Cohesion: 0.06
Nodes (32): _env_dosyasi(), OpenAI uyumlu sohbet istemcisi. Aynı istemci; yerelde Ollama…, Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri…, context(), engines(), Bridge to the team's local SMS and telephone dialogue engines, without a second…, sms_reply(), voice_reply() (+24 more)

### Community 107 - "Fraction"
Cohesion: 0.12
Nodes (16): Random, Nasıl doğrulandı, deger(), dogrula(), dogrula_02(), dolgu_secenek(), _fr(), ondalik() (+8 more)

### Community 108 - "use-materials.ts"
Cohesion: 0.11
Nodes (24): cache, Courses(), Props, s, client, cache, Courses(), Library() (+16 more)

### Community 112 - "mobile/package.json"
Cohesion: 0.29
Nodes (6): main, name, private, scripts, start, version

### Community 113 - "TelefonAsistani"
Cohesion: 0.13
Nodes (12): Arama, Bağlam burada BİR KEZ çekilir: öğrenci bilgisi (TK), soru planı (RAG + banka),…, Telefonda okunacak soru: şıklar kısa, sayılar TTS'te sözle okunur., ses_soru_metni(), SesYaniti, TelefonAsistani, Colab'da ince ayar (10.19), Klasörler (+4 more)

### Community 114 - "tts.py"
Cohesion: 0.18
Nodes (11): EmaTTS, kesir_soz(), konusma_metni(), 10.5 Metni konuşmaya çevirme: EMA Lightning (Apache 2.0, Türkçe, 8,6M…, 3, 12 -> 'on ikide üç' (Türkçede kesir paydadan başlayarak okunur)., Telefonda okunacak metin: kesirler ve sayılar sözle, şık harfleri ve işaretler…, 48 kHz float32 parçalar üretir (ilk parça ~1 sn)., Testler için: okunacak metnin yaklaşık süresi kadar sessizlik (saniyede ~14… (+3 more)

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 120 - "@react-three/fiber"
Cohesion: 0.50
Nodes (4): @react-three/fiber, @react-three/fiber, @react-three/fiber, @react-three/fiber

### Community 125 - "baseline.py"
Cohesion: 0.06
Nodes (39): baseline, calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve… (+31 more)

### Community 134 - "yeniden_ornekle"
Cohesion: 0.17
Nodes (10): AkisSeyreltici, _alcak_geciren(), Kaiser pencereli sinc alçak geçiren FIR. kesim: Nyquist'e oranla (0-1)., Örtüşmesiz (anti-aliasing) yeniden örnekleme: L katı ara örnek, FIR süzgeç, M…, Akış hâlinde gelen parçalar için durumlu tam sayı oranlı aşağı örnekleme (ör.…, yeniden_ornekle(), ndarray, Twilio'ya gidecek 8 kHz μ-law bayt parçaları (örtüşmesiz, parça sınırında tık… (+2 more)

### Community 135 - "iOS hesap testi"
Cohesion: 0.67
Nodes (3): Form(), Hesap testleri, iOS hesap testi

### Community 136 - "Bolutleyici"
Cohesion: 0.23
Nodes (6): Bolutleyici, Enerji tabanlı konuşma bölütleme (VAD). 20 ms'lik çerçevelerle beslenir, bitmiş…, Konuşma bittiyse tüm konuşmayı (float32) döndürür, yoksa None., AramaOturumu, Metinleri sırayla seslendirir; sonunda bir işaret (mark) yollar., WebSocket

### Community 138 - "games.ts"
Cohesion: 0.21
Nodes (14): arrows, Board, directions, GameId, games, move(), puzzle(), rounds (+6 more)

### Community 141 - "ses_araclari.py"
Cohesion: 0.24
Nodes (10): io, mulaw_coz(), mulaw_kodla(), ndarray, Telefon sesi yardımcıları (yalnızca numpy): G.711 μ-law, yeniden örnekleme,…, μ-law baytları -> float32 [-1, 1]., float32 [-1, 1] -> μ-law baytları (G.711)., wav_oku() (+2 more)

### Community 143 - "@esitai/shared"
Cohesion: 0.50
Nodes (4): @esitai/shared, @esitai/shared, @esitai/shared, @esitai/shared

### Community 146 - "1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)"
Cohesion: 0.10
Nodes (18): 0.2'de eklenen yanılgı kodları, 0.3'te neler değişti, 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf), Bulunan sorun: Matematik.ai'de 6. sınıf kodları, Kaynaklar, Kayıt alanları, Küme ayrımı, Sonraki adımlar (+10 more)

### Community 157 - "calistir.sh"
Cohesion: 0.50
Nodes (3): HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

## Knowledge Gaps
- **469 isolated node(s):** `extends`, `expo/tsconfig.base`, `strict`, `device`, `icons` (+464 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `test_paper.py`, `screens/booklets.tsx`, `Aşama 10. Eğitim Erişim Asistanı`, `Sanal laboratuvar`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `EşitAI`, `Ekip yol haritası`, `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`, `public.my_courses`, `radar.ts`, `propose`, `sms`, `Çevrimdışı öncelikli çalışma planı`, `screens/materials.tsx`, `local-accounts.mjs`, `Aşama 11. Cihazsız eğitim sistemi`, `src/index.ts`, `reader.ts`, `lab-figure.ts`, `evaluation.ts`, `materials.ts`, `Temel`, `web-reader.mjs`, `Test ve optimizasyon`, `Aşama 5. Dinamik öğrenci profili`, `bookletPDF`, `main.py`?**
  _High betweenness centrality (0.187) - this node is a cross-community bridge._
- **Why does `EşitAI` connect `EşitAI` to `TK`, `bookletPDF`, `reader.ts`, `web-classes.mjs`, `Ekip yol haritası`, `optical.ts`, `screens/knowledge-map.tsx`, `games.ts`, `public.my_courses`, `radar.ts`, `web-materials.mjs`, `screens/materials.tsx`, `Test ve optimizasyon`, `screens/assistant.tsx`, `Sanal laboratuvar`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Why does `Twilio ve Android SMS pilotu` connect `EşitAI` to `channels.py`, `access.py`, `sms`, `Aşama 10. Eğitim Erişim Asistanı`, `test_channels.py`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `extends`, `expo/tsconfig.base`, `strict` to the rest of the system?**
  _469 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.10795454545454546 - nodes in this community are weakly interconnected._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._