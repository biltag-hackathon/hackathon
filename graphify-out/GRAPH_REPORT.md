# Graph Report - .  (2026-12-19)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2873 nodes · 6696 edges · 154 communities (130 shown, 24 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 270 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `995a41cf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- test_paper.py
- Sanal laboratuvar
- screens/booklets.tsx
- telefon_servis.py
- workshop.ts
- Uretici
- optical.ts
- dependencies
- team_calls.py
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
- cevap_kontrol.py
- v1_soru_bankasi.py
- EşitAI
- test_channels.py
- evaluation.ts
- Aşama 10. Eğitim Erişim Asistanı
- Temel
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- start-supabase.mjs
- TK
- web-classes.mjs
- access.py
- json
- screens/account.tsx
- useSharedPlans
- Ekip yol haritası
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- screens/knowledge-map.tsx
- public.profiles
- devDependencies
- Test ve optimizasyon
- screens/lab.tsx
- app/studio.tsx
- radar.ts
- channels.py
- package.json
- public.booklets
- BaseModel
- Çevrimdışı öncelikli çalışma planı
- src/index.ts
- local-accounts.mjs
- lab.py
- screens/access.tsx
- public.courses
- web-workshop.mjs
- tts.py
- Aşama 11. Cihazsız eğitim sistemi
- dependencies
- library.ts
- expo-image-manipulator
- demo.py
- expo
- use-study.ts
- compilerOptions
- main.py
- lab-figure.ts
- student.tsx
- channel_assistant.py
- materials.ts
- web/package.json
- guvenlik.py
- use-assistant.ts
- ModelHatasi
- kesir_anlatim_ekle.py
- kesir
- test_sms_asistani.py
- app/lab.tsx
- knowledge.ts
- react
- @expo-google-fonts/plus-jakarta-sans
- web-materials.mjs
- SmsAsistani
- game-scene.tsx
- web-reader.mjs
- sms_asistani.py
- expo-file-system
- kesir_veri_uret.py
- 1.7 | Türkçe veri kaynakları
- RagServisi
- expo-crypto
- EsitSmsModule
- EşitAI RAG servisi: büyük model (uygulama ve web asistanı)
- learning.ts
- booklets.test.ts
- metro.config.js
- assistant.ts
- 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)
- expo-image-picker
- page.tsx
- test_team_calls.py
- TelefonAsistani
- sms-telefon-asistani/README.md
- pathlib
- Fraction
- courses.ts
- OpticalCamera
- radar.mjs
- Teknoloji kararları ve paralel geliştirme
- mobile/package.json
- veri_hazirla.py
- test_telefon.py
- expo-document-picker
- poll
- Aşama 7. Kişisel Bilgi Haritası
- mobile/tsconfig.json
- screens/courses.tsx
- @react-three/fiber
- Aşama 9. Eğitim materyallerinin dönüştürülmesi
- baseline.py
- studio-art.ts
- puanla.py
- EsitSmsModule.ts
- courses.mjs
- react-native-svg
- local-env.mjs
- esitai-api
- art.ts
- Aşama 15. Test ve optimizasyon
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- Odev
- 12.1 Kişiselleştirilebilir arayüz
- .kodla
- HF
- LlamaCpp
- OpenAIUyumlu
- @esitai/shared
- Referans
- general
- 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)
- post
- booklets.mjs
- public.my_classrooms
- 10.18 Başlangıç performansı (ince ayar öncesi)
- Request
- calistir.sh
- Protocol

## God Nodes (most connected - your core abstractions)
1. `TK` - 116 edges
2. `Uretici` - 76 edges
3. `scripts` - 51 edges
4. `Depo` - 35 edges
5. `RagServisi` - 28 edges
6. `15.8 Uçtan uca öğrenci ve öğretmen senaryoları` - 27 edges
7. `Temel` - 27 edges
8. `Ekip yol haritası` - 24 edges
9. `ham()` - 22 edges
10. `EşitAI` - 22 edges

## Surprising Connections (you probably didn't know these)
- `Puanlama kuralları` --references--> `sms()`  [INFERRED]
  veri/demo/README.md → backend/channels.py
- `Ham diyalog dosyaları buraya` --references--> `sms()`  [INFERRED]
  veri/v1/ham/BENIOKU.md → backend/channels.py
- `Kayıt alanları` --references--> `sms()`  [INFERRED]
  veri/1.9-ders-soru-ornekleri.md → backend/channels.py
- `Yapay zekâ: Gemini API` --references--> `gemini:demo`  [EXTRACTED]
  README.md → package.json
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

## Communities (154 total, 24 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.11
Nodes (28): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+20 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 2 - "test_paper.py"
Cohesion: 0.19
Nodes (18): local_auth(), require_role(), student(), align(), digit_choice(), normalized(), post, In-memory reader for EşitAI's second A4 page. No automatic grade writes. (+10 more)

### Community 3 - "Sanal laboratuvar"
Cohesion: 0.12
Nodes (18): Laboratory(), restoreLab(), useLab(), Deney defteri ve paylaşım, Laboratuvar testleri, Sanal laboratuvar, public.lab_reports(), public.lab_submissions (+10 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.14
Nodes (28): device, Panel(), pick(), Props, Review(), s, ui(), Panel() (+20 more)

### Community 5 - "telefon_servis.py"
Cohesion: 0.07
Nodes (35): asyncio, Run a developer-only Gemini check with fixed examples and no telephony or user…, BackgroundTasks, base64, FastAPI, hashlib, hmac, logging (+27 more)

### Community 6 - "workshop.ts"
Cohesion: 0.15
Nodes (26): add(), blend(), Contents, contentsText(), doses(), effectNames, emptyMass, fits() (+18 more)

### Community 7 - "Uretici"
Cohesion: 0.09
Nodes (6): ascii_sms(), ham(), SMS için Türkçe karakterleri sadeleştirir (GSM-7, 160 karakter)., yanlislar: [(cevap, yanılgı_kodu)]. Tekrar ve çakışma varsa None döner., Seçenekleri soru gövdesinde karışık sırayla yazar: 'a, b ve c'., Uretici

### Community 8 - "optical.ts"
Cohesion: 0.07
Nodes (54): c, encoder, Local, media(), nativePrepare(), nativeSink(), Optical(), reader() (+46 more)

### Community 9 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react, react-dom (+15 more)

### Community 10 - "team_calls.py"
Cohesion: 0.18
Nodes (19): valid_pin(), Action, call_status(), dial(), provider(), BaseModel, post, Request (+11 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.09
Nodes (22): BaglamSaglayici, DosyaEslemesi, kisa_mi(), OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, SMS'e (Musa'nın kısa `soru_sms` metniyle de olabilir) ve telefona sığıyor mu?…, SMS ve telefon için ortak: öğrenci bilgisi, ödevler ve oturum/arama başında… (+14 more)

### Community 12 - "scripts"
Cohesion: 0.04
Nodes (51): scripts, api, build:web, channels:api, channels:check, channels:init, channels:listen, channels:pilot (+43 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.10
Nodes (36): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o… (+28 more)

### Community 15 - "veri.py"
Cohesion: 0.10
Nodes (31): ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının…, varsayilan_servis(), Belge, _ozet(), Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, Metni değişmemiş belgeleri ayıklar; yeniden yüklemede boşuna embedding…, BgeM3Embedder, BAAI/bge-m3: çok dilli, Türkçeyi destekler, 1024 boyutlu vektör üretir. (+23 more)

### Community 16 - "Depo"
Cohesion: 0.18
Nodes (6): Depo, date, ndarray, Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller., Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla…, Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu…

### Community 17 - "test_rag.py"
Cohesion: 0.05
Nodes (33): ascii_yap(), kisalt(), SMS'in GSM-7 ile 160 karaktere sığması için Türkçe harfleri sadeleştirir., Metni cümle sınırından keserek `sinir` karaktere indirir., Baglam, Bir öğrenci sorusu için modele verilecek bilgi paketi., BozukLLM, istemci() (+25 more)

### Community 18 - "dependencies"
Cohesion: 0.07
Nodes (28): base64-js, mediabunny, @noble/hashes, dependencies, base64-js, mediabunny, @noble/hashes, pdf-lib (+20 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 20 - "demo_uret.py"
Cohesion: 0.06
Nodes (38): cevapla(), kagit(), main(), oneriler(), Sunum demosu için örnek öğrenciler, çözülmüş ön-son testler ve beklenen…, Ön testten sonra önerilen çalışma: önce ön koşullar, sonra destek gereken,…, Öğrencinin bu soruya verdiği cevap: (secenek_harfi, deger). Profildeki…, Kâğıda yazılan ifade. Açık uçlu yazan öğrenci doğru cevabı farklı geçerli… (+30 more)

### Community 22 - "cevap_kontrol.py"
Cohesion: 0.11
Nodes (29): unicodedata, Kayıt alanları, _bulunma(), deger_oku(), _devirli(), duzle(), esdeger_mi(), kesir_soz() (+21 more)

### Community 23 - "v1_soru_bankasi.py"
Cohesion: 0.10
Nodes (27): anlam(), bolunmus(), butunden(), cikar(), deger(), denetle(), denk(), k() (+19 more)

### Community 24 - "EşitAI"
Cohesion: 0.14
Nodes (14): Form(), Ders, konu ve sınıfa atama, EşitAI, Hesap testleri, İlk çalışan sürüm, Kabul testi, Kurulum, Pilot kapsamı ve roller (+6 more)

### Community 25 - "test_channels.py"
Cohesion: 0.14
Nodes (25): call(), pin(), fixture, parametrize, send(), setup(), sync(), test_adult_trial_consent_is_scoped_to_inbound_voice() (+17 more)

### Community 26 - "evaluation.ts"
Cohesion: 0.16
Nodes (27): fresh(), mark(), pair(), prefs, Answer, begin(), correct(), delay (+19 more)

### Community 27 - "Aşama 10. Eğitim Erişim Asistanı"
Cohesion: 0.15
Nodes (27): 1. Eğitim Erişim Asistanı, Planlı telefon görüşmeleri, Uygulamada internetsiz SMS modu, Eğitim Erişim Asistanı, Birleşik öğrenme geçmişi, Planlı telefon görüşmeleri, Öğrenci ve veli onayı, Ortak telefonda öğrenci doğrulaması (+19 more)

### Community 28 - "Temel"
Cohesion: 0.15
Nodes (21): Temel, Assistant(), 2. Kişiselleştirilmiş Eğitim Asistanı, Dinamik öğrenci profili, Eğitime dönüş için telafi programı, Dinamik öğrenci profili, exampleFor(), Genel asistan servisi (+13 more)

### Community 29 - "use-lab.ts"
Cohesion: 0.11
Nodes (33): Axis, comparison(), Control, decimal(), Experiment, feedback(), finish(), guidance() (+25 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.17
Nodes (17): 15.8 Uçtan uca öğrenci ve öğretmen senaryoları, account(), email(), id, ios(), see(), tap(), iOS öğrenci profili eşitleme testi (+9 more)

### Community 32 - "TK"
Cohesion: 0.12
Nodes (31): TK, LessonPanel(), img(), Student(), Guide(), simple, Aşama 12. Erişilebilir eğitim, Aşama 16. Hackathon hazırlığı (+23 more)

### Community 33 - "web-classes.mjs"
Cohesion: 0.22
Nodes (8): Sınıf oluşturma ve katılım, iOS sınıf oluşturma ve kodla katılım, env, id, ios(), password, register(), tap()

### Community 34 - "access.py"
Cohesion: 0.11
Nodes (33): access_reply(), blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event() (+25 more)

### Community 35 - "json"
Cohesion: 0.09
Nodes (26): collections, json, re, Temel'in RAG servisine ve TK'nin öğrenci eşlemesine bağlantı. 1. Öğrenci…, _env_dosyasi(), _ortam(), _ortam_anahtar(), OpenAI uyumlu sohbet uç noktası istemcisi (vLLM, llama.cpp llama-server,… (+18 more)

### Community 36 - "screens/account.tsx"
Cohesion: 0.11
Nodes (25): Account(), c, client, Props, storage, cache, s, SharedPlans() (+17 more)

### Community 37 - "useSharedPlans"
Cohesion: 0.40
Nodes (9): SharedPlans(), useSharedPlans(), public.learning_profile(), public.learning_profiles, public.shared_plans(), public.update_shared_plan(), public.class_members, public.classrooms (+1 more)

### Community 38 - "Ekip yol haritası"
Cohesion: 0.20
Nodes (15): Musa, Graphify, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Ekip yol haritası (+7 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.14
Nodes (22): 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, 9. Çevrimdışı öncelikli çalışma planı, EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu, Problem, Projenin Temel Farkı, Slogan (+14 more)

### Community 40 - "screens/knowledge-map.tsx"
Cohesion: 0.14
Nodes (20): button(), c, font(), KnowledgeMap(), MapReview(), states, MapReview(), useMapReview() (+12 more)

### Community 41 - "public.profiles"
Cohesion: 0.24
Nodes (8): auth.users, useIdentity(), public.create_profile, create_profile_on_signup, public.lesson_scores, public.profiles, public.sync_scores(), 2.2 Veritabanı tasarımı

### Community 42 - "devDependencies"
Cohesion: 0.11
Nodes (19): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode (+11 more)

### Community 43 - "Test ve optimizasyon"
Cohesion: 0.14
Nodes (15): cover, Test ve optimizasyon, Yerel doğrulama, Aşama 3. UI/UX tasarımı, 3.1 Logo ve kurumsal kimlik, 3.2 Renk paleti ve tipografi, 3.5 Yapay zekâ sohbet ekranı, 3.6 Erişilebilirlik tasarımları (+7 more)

### Community 44 - "screens/lab.tsx"
Cohesion: 0.11
Nodes (28): LabCanvas(), useTurntable(), device, s, Scene(), s, Stage(), Workshop() (+20 more)

### Community 45 - "app/studio.tsx"
Cohesion: 0.18
Nodes (20): Canvas, Games(), img(), Overview(), Shelf, Stage(), arrows, Board (+12 more)

### Community 46 - "radar.ts"
Cohesion: 0.05
Nodes (81): controls(), RadarConsent(), RoomPanel(), s, TeacherPanel(), Bar(), RadarConsent(), RoomPanel() (+73 more)

### Community 47 - "channels.py"
Cohesion: 0.14
Nodes (31): ask(), base(), deliver(), dialogue(), digest(), end(), prepare_sms(), BaseModel (+23 more)

### Community 48 - "package.json"
Cohesion: 0.22
Nodes (8): dependencies, three, name, private, workspaces, apps/*, packages/*, three

### Community 49 - "public.booklets"
Cohesion: 0.29
Nodes (8): useBookHistory(), public.booklets, public.my_booklets(), public.paper_learners, public, public.class_members, public.classrooms, 11.7 Sonuçları öğrenci profiline aktarma

### Community 52 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.09
Nodes (25): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+17 more)

### Community 53 - "src/index.ts"
Cohesion: 0.16
Nodes (19): boot(), createLearningApp(), mergeScores(), score(), Screen, State, Storage, view() (+11 more)

### Community 54 - "local-accounts.mjs"
Cohesion: 0.11
Nodes (16): post, account(), client(), env, args, material, ok(), read() (+8 more)

### Community 55 - "lab.py"
Cohesion: 0.22
Nodes (10): guide(), pack(), BaseModel, post, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally., get (+2 more)

### Community 56 - "screens/access.tsx"
Cohesion: 0.14
Nodes (26): c, device, useStudentAccess(), Access(), device, useStudentAccess(), learnerStore, Channel (+18 more)

### Community 58 - "web-workshop.mjs"
Cohesion: 0.50
Nodes (3): click(), errors, open()

### Community 59 - "tts.py"
Cohesion: 0.06
Nodes (35): io, AkisSeyreltici, _alcak_geciren(), Bolutleyici, mulaw_coz(), ndarray, Telefon sesi yardımcıları (yalnızca numpy): G.711 μ-law, yeniden örnekleme,…, Enerji tabanlı konuşma bölütleme (VAD). 20 ms'lik çerçevelerle beslenir, bitmiş… (+27 more)

### Community 60 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.24
Nodes (15): 6. Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Ortak öğrenme hedefi, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Belirsiz yanıtları öğretmene iletme (+7 more)

### Community 61 - "dependencies"
Cohesion: 0.06
Nodes (35): dependencies, expo, expo-asset, expo-camera, expo-font, expo-gl, expo-keep-awake, expo-media-library (+27 more)

### Community 62 - "library.ts"
Cohesion: 0.14
Nodes (22): Course, coursesFor(), curriculum, gradeLevel(), grades, Item, [M, F, T, E, S, K, H, I], plan (+14 more)

### Community 64 - "demo.py"
Cohesion: 0.13
Nodes (15): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, _env_dosyasi(), OpenAIUyumluLLM, ortamdan_llm(), OpenAI uyumlu sohbet istemcisi. Aynı istemci; yerelde Ollama…, Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri…, `dusunme`: reasoning_effort değeri. Gemma 4 gibi düşünen modeller varsayılan…, Ortam değişkenleri tanımlı değilse None döner; sistem LLM'siz modda çalışır.… (+7 more)

### Community 65 - "expo"
Cohesion: 0.14
Nodes (13): expo, name, plugins, scheme, slug, userInterfaceStyle, version, expo-sharing (+5 more)

### Community 66 - "use-study.ts"
Cohesion: 0.16
Nodes (18): Props, ReaderSettings(), s, speaker, ui(), ReaderSettings(), speaker, description() (+10 more)

### Community 67 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 68 - "main.py"
Cohesion: 0.12
Nodes (6): Sample assistants. Account data and progress are handled by Supabase., Fake, gemini(), fixture, pydantic, pytest

### Community 69 - "lab-figure.ts"
Cohesion: 0.23
Nodes (14): diagram(), sun(), times(), useFrameTime(), measure(), Run, values(), Deneyler ve ölçümler (+6 more)

### Community 70 - "student.tsx"
Cohesion: 0.15
Nodes (18): App(), c, db, Optical(), wash, c, CourseCards(), Games() (+10 more)

### Community 71 - "channel_assistant.py"
Cohesion: 0.16
Nodes (17): context(), engines(), Bridge to the team's local SMS and telephone dialogue engines, without a second…, sms_reply(), voice_reply(), VoiceTurn, chunks(), explanation() (+9 more)

### Community 72 - "materials.ts"
Cohesion: 0.14
Nodes (28): c, Layout, material, topic, activities, draftFrom(), extractFile(), Extraction (+20 more)

### Community 73 - "web/package.json"
Cohesion: 0.13
Nodes (14): devDependencies, serve, @types/node, @types/react-dom, name, private, scripts, build (+6 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.13
Nodes (22): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67). (+14 more)

### Community 75 - "use-assistant.ts"
Cohesion: 0.18
Nodes (20): c, c, Evaluation(), Loaded, Text(), Assistant(), icons, Evaluation() (+12 more)

### Community 76 - "ModelHatasi"
Cohesion: 0.15
Nodes (7): Exception, ModelHatasi, OpenAIIstemci, Sunucusuz deneme için: llama-cpp-python ile GGUF dosyasını süreç içinde…, varsayilan_model(), YerelGGUF, test_bos_model_cevabi_yedege_duser()

### Community 77 - "kesir_anlatim_ekle.py"
Cohesion: 0.25
Nodes (6): fractions, 0.3 anlatım metinleri: her kazanım için üç ilgi alanı ve iki seviye. kazanım:…, kontrol(), main(), 1.9 anlatımlarını bilgi haritasındaki eksik kazanımlar için tamamlar.…, Kontrol sorularının cevaplarını bağımsız olarak hesaplar.

### Community 78 - "kesir"
Cohesion: 0.22
Nodes (3): devirli(), kesir(), Devirli ondalık gösterim: devreden kısım tekrarlanıp '...' ile biter (2/3 ->…

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.20
Nodes (19): parametrize, KapaliModel, SMS asistanı testleri: python -m pytest testler -q, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir() (+11 more)

### Community 80 - "app/lab.tsx"
Cohesion: 0.18
Nodes (13): useGraphics(), useTurntable(), device, Laboratory(), Scene(), Canvas, describeLab(), labs (+5 more)

### Community 81 - "knowledge.ts"
Cohesion: 0.13
Nodes (27): icons, KnowledgeMap(), store, add(), AccessEvent, Draft, results(), analyze() (+19 more)

### Community 84 - "web-materials.mjs"
Cohesion: 0.19
Nodes (14): SourceEditor(), send(), test_convert(), test_invalid(), test_scanned_and_encrypted(), library, Belge servisi ve çevrimdışı kullanım, Kaynaktan kişiselleştirilmiş ders (+6 more)

### Community 85 - "SmsAsistani"
Cohesion: 0.10
Nodes (10): main(), Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın…, BellekDeposu, numara_ozeti(), Oturum, ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı)., Önce çözülmemiş, kolaydan zora. TK'nin bilgi haritası bağlanınca burası…, Oturum başında bir kez: öğrenci bilgisi (TK) + RAG'dan uygun sorular + yerel… (+2 more)

### Community 86 - "game-scene.tsx"
Cohesion: 0.07
Nodes (47): covers, GameCanvas(), Viewport(), covers, Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli (+39 more)

### Community 87 - "web-reader.mjs"
Cohesion: 0.20
Nodes (9): Erişilebilirlik testleri, 15.3 Erişilebilirlik testleri, iOS sesli anlatım ve altyazı testi, iOS iki dilli erişilebilir ders testi, audit(), button(), errors, tap() (+1 more)

### Community 88 - "sms_asistani.py"
Cohesion: 0.11
Nodes (27): dataclasses, EşitAI SMS (10.2) ve telefon (10.3) erişim asistanı çekirdeği., degerlendir(), Degerlendirme, katla(), kesir_bul(), _ortak(), Öğrenci cevabını modelden önce kural tabanlı değerlendirir. Baseline'da model… (+19 more)

### Community 90 - "kesir_veri_uret.py"
Cohesion: 0.13
Nodes (16): Random, ek(), latex_duz(), mai_cek(), mai_donustur(), mai_kod(), mai_yanilgi(), main() (+8 more)

### Community 91 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.12
Nodes (14): 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi, Sonraki görevler için notlar (+6 more)

### Community 92 - "RagServisi"
Cohesion: 0.14
Nodes (12): KokHashEmbedder, Testler için: kelime köklerini sabit boyutlu bir vektöre karma (hash) ile…, LLM, KazanimBilgisi, RagServisi, Öğrencinin sorusu için kazanım, ön koşul, anlatım, çözümlü örnek, yanılgı ve…, Her kazanım için bir anlatım: önce öğrencinin ilgi alanına uygun olan, yoksa…, Model yokken (ya da cevap sızdırdığında): öğretmenin kuralına uygun hazır cevap. (+4 more)

### Community 94 - "EsitSmsModule"
Cohesion: 0.14
Nodes (10): EsitSmsModule, EsitVideoModule, Module, EsitVideoModule, AVFoundation, Context, EsitVideo Android ve iOS modül kaydı, ExpoModulesCore (+2 more)

### Community 95 - "EşitAI RAG servisi: büyük model (uygulama ve web asistanı)"
Cohesion: 0.15
Nodes (9): Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar (+1 more)

### Community 96 - "learning.ts"
Cohesion: 0.13
Nodes (31): Classrooms(), Choices(), LearnerProfile(), s, size(), Choices(), LearnerProfile(), Scores (+23 more)

### Community 97 - "booklets.test.ts"
Cohesion: 0.14
Nodes (16): Booklets(), Booklets(), device, Örnek kitapçık ve yanıt sayfası, b, p, Manrope yazı tipi lisansı, bookletPDF() (+8 more)

### Community 99 - "assistant.ts"
Cohesion: 0.22
Nodes (18): Action, actions, difficulty(), exercise(), fractionReply(), interpret(), Journal, makePlan() (+10 more)

### Community 100 - "7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)"
Cohesion: 0.29
Nodes (7): 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf), 7.1 | Öğrenme çıktıları, 7.2 | Ön koşullar, Ekip için notlar, Harita, Kaynak, Sonraki adımlar

### Community 102 - "page.tsx"
Cohesion: 0.17
Nodes (10): Assistant, Classrooms, KnowledgeMap, Laboratory, LearnerProfile, Optical, TeacherPanel, CourseCards() (+2 more)

### Community 103 - "test_team_calls.py"
Cohesion: 0.25
Nodes (17): action(), live_call(), next_url(), proxy(), parametrize, test_manual_call_retries_status_and_callback(), test_only_team_can_reveal_pin(), test_paid_or_blocked_lines_never_dial() (+9 more)

### Community 104 - "TelefonAsistani"
Cohesion: 0.19
Nodes (7): Arama, Bağlam burada BİR KEZ çekilir: öğrenci bilgisi (TK), soru planı (RAG + banka),…, Telefonda okunacak soru: şıklar kısa, sayılar TTS'te sözle okunur., ses_soru_metni(), SesYaniti, TelefonAsistani, Telefon asistanı (10.3, 10.4, 10.5)

### Community 105 - "sms-telefon-asistani/README.md"
Cohesion: 0.14
Nodes (11): Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme), SMS ve telefon asistanı CPU bağımlılıkları, Bilinen eksikler, Dosyalar (+3 more)

### Community 106 - "pathlib"
Cohesion: 0.12
Nodes (14): ask(), load_env(), one_line(), Gemini API client (OpenAI-compatible endpoint) for the app's assistants.…, Read KEY=value lines from the repo-root .env without overriding real env vars.…, One chat turn. Returns None on any failure so callers fall back to samples., SMS cards keep the message on one line; cut at a sentence end when possible., AdultDemo (+6 more)

### Community 107 - "Fraction"
Cohesion: 0.13
Nodes (15): Nasıl doğrulandı, deger(), dogrula(), dogrula_02(), dolgu_secenek(), _fr(), ondalik(), Fraction (+7 more)

### Community 108 - "courses.ts"
Cohesion: 0.11
Nodes (28): cache, Courses(), Library(), MaterialReader, Props, SourceEditor, blank(), Course (+20 more)

### Community 110 - "radar.mjs"
Cohesion: 0.31
Nodes (9): args, change(), deny(), first(), join(), ok(), post, read() (+1 more)

### Community 111 - "Teknoloji kararları ve paralel geliştirme"
Cohesion: 0.13
Nodes (23): SMS geçidi olarak Android telefon, Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, 10. Teknoloji kararları ve paralel geliştirme, Henüz seçilmemiş hizmetler, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon, 10.1 Android SMS geçidi ile çift yönlü mesajlaşma (+15 more)

### Community 112 - "mobile/package.json"
Cohesion: 0.29
Nodes (6): main, name, private, scripts, start, version

### Community 113 - "veri_hazirla.py"
Cohesion: 0.29
Nodes (7): baseline, bolum_var(), egitim_konusmalari(), kayitlari_yukle(), Diyalog JSONL kayıtlarını ince ayar için sohbet (conversations) biçimine…, Bölünmüş dosya yoksa bölünmemiş dosyalara düşer., Her diyalog tek bir eğitim örneği olur; train_on_responses_only tüm asistan…

### Community 114 - "test_telefon.py"
Cohesion: 0.16
Nodes (17): mulaw_kodla(), float32 [-1, 1] -> μ-law baytları (G.711)., Cozum, asistan(), _konusma_cerceveleri(), _konusmayi_al(), Telefon asistanı testleri (model, STT ve TTS sahte)., Asistanın bir konuşmasını (media... mark) okur, mark adını döndürür. (+9 more)

### Community 116 - "poll"
Cohesion: 0.13
Nodes (16): files, hash, paths, canPoll(), poll(), setForeground(), useLearning(), Ağ ve eşitleme ölçümleri (+8 more)

### Community 117 - "Aşama 7. Kişisel Bilgi Haritası"
Cohesion: 0.20
Nodes (14): 4. Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Kesirleri sadeleştirme örneği, Öğretmen düzeltmesi, misconceptions, Aşama 7. Kişisel Bilgi Haritası (+6 more)

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 119 - "screens/courses.tsx"
Cohesion: 0.24
Nodes (8): cache, Courses(), Props, s, elements(), MaterialReader(), SourceEditor(), iOS kaynak düzenleme ve okuma testi

### Community 120 - "@react-three/fiber"
Cohesion: 0.50
Nodes (4): @react-three/fiber, @react-three/fiber, @react-three/fiber, @react-three/fiber

### Community 121 - "Aşama 9. Eğitim materyallerinin dönüştürülmesi"
Cohesion: 0.12
Nodes (21): Access(), speech, MaterialReader(), speech, convert(), extract(), office(), paragraphs() (+13 more)

### Community 123 - "baseline.py"
Cohesion: 0.21
Nodes (14): calistir(), main(), oku(), Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve…, motor verilirse (uret(msgs, kayit) -> (metin, ilk_token_sn)) onu kullanır;…, Kaydedilmiş sonuçları modeli yeniden çalıştırmadan güncel kurallarla puanlar., veri_yukle(), yeniden_puanla() (+6 more)

### Community 124 - "studio-art.ts"
Cohesion: 0.21
Nodes (8): gameArt, gameDrawing(), labArt, libraryArt, repeat(), star(), svg(), vista

### Community 125 - "puanla.py"
Cohesion: 0.22
Nodes (10): kesir_bicimleri(), ozetle(), oran(), satir(), Otomatik puanlama kuralları. Her kontrol True/False ya da uygulanamazsa None…, 3/12' -> ['3/12', 'üç bölü on iki', 'on ikide üç'], Sonuç listesinden kanal ve durum bazında oranlar., soz() (+2 more)

### Community 126 - "EsitSmsModule.ts"
Cohesion: 0.33
Nodes (3): direct(), EsitSmsModule, inbox

### Community 127 - "courses.mjs"
Cohesion: 0.33
Nodes (5): args, list(), ok(), [room], topics

### Community 134 - "art.ts"
Cohesion: 0.18
Nodes (4): metadata, art, levels, sectors

### Community 135 - "Aşama 15. Test ve optimizasyon"
Cohesion: 0.23
Nodes (13): Student(), Mobil testler ve kalan kontroller, Aşama 15. Test ve optimizasyon, 15.10 İzin reddi ve iOS senaryolarında elle gönderim ve içe aktarmayı deneme, 15.11 Eksik, sırasız, yinelenen ve sahte SMS ile Türkçe karakter ve ücret uyarısı testleri, 15.12 Bağlantısızken uygulamayı yeniden açma ve bağlantı döndüğünde tek kayıt, tek puan doğrulaması, 15.13 Uçak modunda ilk açılış, indirilen ders, erişilebilirlik, test ve laboratuvar kontrolü, 15.14 Her özellik için üç bağlantı modunu, ortak cihazda profil ayrımını ve taslakların korunmasını doğrulama (+5 more)

### Community 136 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.20
Nodes (10): chrf(), norm(), Basit karakter n-gram F-skoru (0-100). Referansa benzerlik; tek başına kalite…, Colab'da ince ayar (10.19), Klasörler, Puanlama, SMS asistanı (10.2), SMS ve Telefon Eğitim Erişim Asistanı (İzzet) (+2 more)

### Community 137 - "Odev"
Cohesion: 0.22
Nodes (9): Odev, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı., parcala(), Metni paragraf sınırlarını koruyarak yaklaşık `hedef` karakterlik parçalara…, date, Öğretmenin kaynağı: ödev ya da özel konu anlatımı (başlık + metin) ve isteğe…, SMS ve sesli özetler ödev yüklenirken bir kez hazırlanır. GSM-7 çevirisi ve son…, _tarih_yazisi() (+1 more)

### Community 138 - "12.1 Kişiselleştirilebilir arayüz"
Cohesion: 0.29
Nodes (10): 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz, Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz, Düşük veri tüketimli görünüm, controls, synced, 12.1 Kişiselleştirilebilir arayüz (+2 more)

### Community 143 - "@esitai/shared"
Cohesion: 0.50
Nodes (4): @esitai/shared, @esitai/shared, @esitai/shared, @esitai/shared

### Community 145 - "general"
Cohesion: 0.33
Nodes (9): example(), ExampleRequest, general(), BaseModel, post, Gemini writes the explanation; the reviewed sample is the reference and…, teach(), TeachingRequest (+1 more)

### Community 146 - "1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)"
Cohesion: 0.18
Nodes (11): 0.2'de eklenen yanılgı kodları, 0.3'te neler değişti, 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf), Bulunan sorun: Matematik.ai'de 6. sınıf kodları, Kaynaklar, Küme ayrımı, Sonraki adımlar, Tanılama testleri (+3 more)

### Community 148 - "booklets.mjs"
Cohesion: 0.25
Nodes (8): room(), answers, args, desk(), mine(), ok(), paper, share()

### Community 149 - "public.my_classrooms"
Cohesion: 0.62
Nodes (6): public.class_members, public.classrooms, public.create_classroom(), public.join_classroom(), public.my_classrooms(), public.profiles

### Community 150 - "10.18 Başlangıç performansı (ince ayar öncesi)"
Cohesion: 0.50
Nodes (3): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19)

### Community 157 - "calistir.sh"
Cohesion: 0.50
Nodes (3): HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

## Knowledge Gaps
- **469 isolated node(s):** `extends`, `expo/tsconfig.base`, `strict`, `device`, `icons` (+464 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `test_paper.py`, `Sanal laboratuvar`, `screens/booklets.tsx`, `Aşama 15. Test ve optimizasyon`, `12.1 Kişiselleştirilebilir arayüz`, `EşitAI`, `evaluation.ts`, `Aşama 10. Eğitim Erişim Asistanı`, `Temel`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `screens/account.tsx`, `Ekip yol haritası`, `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`, `screens/knowledge-map.tsx`, `public.profiles`, `Test ve optimizasyon`, `radar.ts`, `public.booklets`, `Çevrimdışı öncelikli çalışma planı`, `src/index.ts`, `Aşama 11. Cihazsız eğitim sistemi`, `lab-figure.ts`, `web-reader.mjs`, `booklets.test.ts`, `courses.ts`, `Teknoloji kararları ve paralel geliştirme`, `poll`, `Aşama 9. Eğitim materyallerinin dönüştürülmesi`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **Why does `EşitAI` connect `EşitAI` to `booklets.test.ts`, `use-study.ts`, `Sanal laboratuvar`, `web-classes.mjs`, `optical.ts`, `screens/knowledge-map.tsx`, `Test ve optimizasyon`, `use-assistant.ts`, `app/studio.tsx`, `radar.ts`, `channels.py`, `web-materials.mjs`, `Çevrimdışı öncelikli çalışma planı`, `Aşama 9. Eğitim materyallerinin dönüştürülmesi`, `Temel`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Why does `Twilio ve Android SMS pilotu` connect `channels.py` to `access.py`, `channel_assistant.py`, `Teknoloji kararları ve paralel geliştirme`, `EşitAI`, `test_channels.py`, `Aşama 10. Eğitim Erişim Asistanı`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `extends`, `expo/tsconfig.base`, `strict` to the rest of the system?**
  _469 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.10795454545454546 - nodes in this community are weakly interconnected._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._