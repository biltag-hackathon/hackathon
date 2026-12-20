# Graph Report - .  (2026-12-20)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 3235 nodes · 7617 edges · 174 communities (127 shown, 47 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 289 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `525bc1a2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- OpticalCamera
- AramaOturumu
- screens/booklets.tsx
- main.py
- workshop.ts
- Uretici
- screens/optical.tsx
- dependencies
- app/studio.tsx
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
- public.my_courses
- test_channels.py
- assistant.ts
- Aşama 10. Eğitim Erişim Asistanı
- screens/account.tsx
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- start-supabase.mjs
- TK
- team_calls.py
- channels.py
- evaluation.ts
- use-study.ts
- public.shared_plans
- 1.7 | Türkçe veri kaynakları
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- student.tsx
- optical.ts
- devDependencies
- access.py
- screens/covers.ts
- tanilama_ve_ayrim.py
- radar.ts
- materials.ts
- package.json
- use-assistant.ts
- src/index.ts
- Çevrimdışı öncelikli çalışma planı
- knowledge.ts
- local-accounts.mjs
- lab.py
- access.ts
- public.courses
- page.tsx
- screens/lab.tsx
- ondalik
- dependencies
- EşitAI
- expo-image-manipulator
- json
- expo
- 12.1 Kişiselleştirilebilir arayüz
- compilerOptions
- library.ts
- lab-figure.ts
- Kaynaktan kişiselleştirilmiş ders
- puanla.py
- 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)
- channel_assistant.py
- guvenlik.py
- v1_hazirla.py
- access-state.ts
- test_sms_asistani.py
- diyalog_uret.py
- mesajlari_hazirla
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- CardStore
- react
- web-classes.mjs
- app/optical.tsx
- SmsAsistani
- game-scene.tsx
- personalize.tsx
- YerelGGUF
- materials.mjs
- ek
- tid-video.ts
- screens/knowledge-map.tsx
- Receiver
- pathlib
- EşitAI RAG servisi: büyük model (uygulama ve web asistanı)
- learning.ts
- test_lab.py
- metro.config.js
- test_team_calls.py
- sign-panel.tsx
- LoRa alıcıdan telefona PQR aktarımı
- HF
- LlamaCpp
- test_telefon.py
- sms-telefon-asistani/README.md
- web-reader.mjs
- Fraction
- screens/courses.tsx
- OpticalCamera
- sms_asistani.py
- voice_store.py
- mobile/package.json
- radar.mjs
- booklets.mjs
- expo-document-picker
- skill-maps.mjs
- OpenAIUyumlu
- mobile/tsconfig.json
- Ekip yol haritası
- @react-three/fiber
- Referans
- baseline.py
- expo-media-library
- expo-secure-store
- Hareketli QR ile çevrimdışı aktarım
- courses.mjs
- 1.9-ders-soru-ornekleri.md
- local-env.mjs
- esitai-api
- expo
- expo-clipboard
- RagServisi
- expo-crypto
- .kodla
- expo-camera
- expo-gl
- Teknoloji kararları ve paralel geliştirme
- react-native-safe-area-context
- expo-file-system
- 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)
- 20261219110000_accounts.sql
- expo-font
- @expo-google-fonts/plus-jakarta-sans
- expo-keep-awake
- expo-sharing
- expo-speech
- expo-sqlite
- expo-video
- calistir.sh
- lucide-react-native
- react-native
- @shopify/react-native-skia
- Protocol
- Ders videosu sıkıştırma
- fixture
- parametrize
- LessonVideo
- Sunum demosu: çözülmüş testler ve beklenen sonuçlar
- expo-asset
- Request
- BaseModel
- post
- iOS öğrenci profili eşitleme testi
- Sanal laboratuvar
- BaseModel
- post

## God Nodes (most connected - your core abstractions)
1. `TK` - 116 edges
2. `Uretici` - 76 edges
3. `scripts` - 51 edges
4. `Depo` - 35 edges
5. `RagServisi` - 28 edges
6. `15.8 Uçtan uca öğrenci ve öğretmen senaryoları` - 27 edges
7. `Temel` - 27 edges
8. `Ekip yol haritası` - 24 edges
9. `sms()` - 24 edges
10. `ham()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `Puanlama kuralları` --references--> `sms()`  [INFERRED]
  veri/demo/README.md → backend/channels.py
- `Ham diyalog dosyaları buraya` --references--> `sms()`  [INFERRED]
  veri/v1/ham/BENIOKU.md → backend/channels.py
- `Kayıt alanları` --references--> `sms()`  [INFERRED]
  veri/1.9-ders-soru-ornekleri.md → backend/channels.py
- `SourceEditor()` --açıklar--> `Kaynaktan kişiselleştirilmiş ders`  [EXTRACTED]
  apps/web/app/materials.tsx → README.md
- `MaterialReader()` --açıklar--> `Öğrenciye uyarlama`  [EXTRACTED]
  apps/web/app/materials.tsx → README.md

## Import Cycles
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/reader.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/library.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 4-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 4-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/evaluation.ts`
- 5-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 5-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`

## Communities (174 total, 47 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.06
Nodes (46): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti (+38 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 2 - "OpticalCamera"
Cohesion: 0.16
Nodes (10): AppContext, OpticalCamera, AVCaptureConnection, AVCaptureMetadataOutput, AVCaptureMetadataOutputObjectsDelegate, AVMetadataObject, Data, DispatchWorkItem (+2 more)

### Community 3 - "AramaOturumu"
Cohesion: 0.19
Nodes (8): ndarray, WhisperSTT, AramaOturumu, Bilesenler, medya(), STT/TTS/asistan ağır nesneleri ilk aramada bir kez yüklenir; testlerde…, Metinleri sırayla seslendirir; sonunda bir işaret (mark) yollar., WebSocket

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.05
Nodes (76): Booklets(), device, Panel(), pick(), Props, Review(), s, ui() (+68 more)

### Community 5 - "main.py"
Cohesion: 0.13
Nodes (13): example(), ExampleRequest, general(), Sample assistants. Account data and progress are handled by Supabase., Gemini writes the explanation; the reviewed sample is the reference and…, teach(), TeachingRequest, TeachingResponse (+5 more)

### Community 6 - "workshop.ts"
Cohesion: 0.11
Nodes (35): Action, WorkshopState, add(), benchDrawing(), repeat(), star(), svg(), vial() (+27 more)

### Community 7 - "Uretici"
Cohesion: 0.09
Nodes (6): ascii_sms(), ham(), SMS için Türkçe karakterleri sadeleştirir (GSM-7, 160 karakter)., yanlislar: [(cevap, yanılgı_kodu)]. Tekrar ve çakışma varsa None döner., Seçenekleri soru gövdesinde karışık sırayla yazar: 'a, b ve c'., Uretici

### Community 8 - "screens/optical.tsx"
Cohesion: 0.10
Nodes (28): plugins, c, encoder, Local, media(), nativeJournal(), nativeOpenPqr(), nativePrepare() (+20 more)

### Community 9 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, @esitai/shared, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react (+33 more)

### Community 10 - "app/studio.tsx"
Cohesion: 0.08
Nodes (36): Canvas, CourseCards(), Games(), GradePicker(), img(), Library(), OptionSignBadge, Overview() (+28 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.09
Nodes (22): BaglamSaglayici, DosyaEslemesi, kisa_mi(), OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, SMS'e (Musa'nın kısa `soru_sms` metniyle de olabilir) ve telefona sığıyor mu?…, SMS ve telefon için ortak: öğrenci bilgisi, ödevler ve oturum/arama başında… (+14 more)

### Community 12 - "scripts"
Cohesion: 0.04
Nodes (50): scripts, api, build:web, channels:api, channels:check, channels:init, channels:listen, channels:pilot (+42 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.11
Nodes (32): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o… (+24 more)

### Community 15 - "veri.py"
Cohesion: 0.15
Nodes (23): Belge, Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, EşitAI RAG servisi: büyük modelin (uygulama ve web) bilgi tabanı ve öğretmen…, anlatim_belgeleri(), bilgi_tabanini_yukle(), BilgiHaritasi, harita_belgeleri(), _jsonl() (+15 more)

### Community 16 - "Depo"
Cohesion: 0.11
Nodes (13): Depo, _ozet(), date, ndarray, Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller., Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla…, Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu…, Metni değişmemiş belgeleri ayıklar; yeniden yüklemede boşuna embedding… (+5 more)

### Community 17 - "test_rag.py"
Cohesion: 0.04
Nodes (37): ascii_yap(), kisalt(), parcala(), SMS'in GSM-7 ile 160 karaktere sığması için Türkçe harfleri sadeleştirir., Metni cümle sınırından keserek `sinir` karaktere indirir., Metni paragraf sınırlarını koruyarak yaklaşık `hedef` karakterlik parçalara…, Baglam, Bir öğrenci sorusu için modele verilecek bilgi paketi. (+29 more)

### Community 18 - "dependencies"
Cohesion: 0.07
Nodes (28): base64-js, mediabunny, @noble/hashes, dependencies, base64-js, mediabunny, @noble/hashes, pdf-lib (+20 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 20 - "demo_uret.py"
Cohesion: 0.10
Nodes (19): cevapla(), kagit(), main(), oneriler(), Sunum demosu için örnek öğrenciler, çözülmüş ön-son testler ve beklenen…, Ön testten sonra önerilen çalışma: önce ön koşullar, sonra destek gereken,…, Öğrencinin bu soruya verdiği cevap: (secenek_harfi, deger). Profildeki…, Kâğıda yazılan ifade. Açık uçlu yazan öğrenci doğru cevabı farklı geçerli… (+11 more)

### Community 22 - "kesir_veri_uret.py"
Cohesion: 0.09
Nodes (39): Kayıt alanları, _bulunma(), deger_oku(), _devirli(), duzle(), esdeger_mi(), kesir_soz(), _payda_eki() (+31 more)

### Community 23 - "v1_soru_bankasi.py"
Cohesion: 0.10
Nodes (27): anlam(), bolunmus(), butunden(), cikar(), deger(), denetle(), denk(), k() (+19 more)

### Community 24 - "public.my_courses"
Cohesion: 0.15
Nodes (21): public.class_members, public.classrooms, public.course_assignments, public.course_topics, public.courses, public.profiles, Ders, konu ve sınıfa atama, public.assign_course() (+13 more)

### Community 25 - "test_channels.py"
Cohesion: 0.09
Nodes (32): call(), pin(), send(), setup(), sync(), test_adult_trial_consent_is_scoped_to_inbound_voice(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts() (+24 more)

### Community 26 - "assistant.ts"
Cohesion: 0.14
Nodes (29): Temel, Action, actions, difficulty(), exercise(), fractionReply(), interpret(), Journal (+21 more)

### Community 27 - "Aşama 10. Eğitim Erişim Asistanı"
Cohesion: 0.10
Nodes (40): useStudentAccess(), Student(), 1. Eğitim Erişim Asistanı, Planlı telefon görüşmeleri, Uygulamada internetsiz SMS modu, Eğitim Erişim Asistanı, Birleşik öğrenme geçmişi, Planlı telefon görüşmeleri (+32 more)

### Community 28 - "screens/account.tsx"
Cohesion: 0.07
Nodes (34): Account(), c, client, Props, storage, cache, s, Account() (+26 more)

### Community 29 - "use-lab.ts"
Cohesion: 0.11
Nodes (32): Axis, comparison(), Control, decimal(), Experiment, feedback(), finish(), guidance() (+24 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.15
Nodes (18): 15.1 Fonksiyonel testler, 15.8 Uçtan uca öğrenci ve öğretmen senaryoları, account(), email(), id, ios(), see(), tap() (+10 more)

### Community 32 - "TK"
Cohesion: 0.10
Nodes (35): TK, LessonPanel(), img(), Student(), scoreSync(), simple, Aşama 12. Erişilebilir eğitim, Aşama 16. Hackathon hazırlığı (+27 more)

### Community 33 - "team_calls.py"
Cohesion: 0.16
Nodes (24): blocked(), enqueue(), local_auth(), valid_pin(), Action, call_status(), dial(), provider() (+16 more)

### Community 34 - "channels.py"
Cohesion: 0.16
Nodes (28): exchange(), get_event(), latest(), stop(), ask(), base(), deliver(), dialogue() (+20 more)

### Community 35 - "evaluation.ts"
Cohesion: 0.17
Nodes (25): fresh(), mark(), pair(), prefs, Answer, begin(), correct(), delay (+17 more)

### Community 36 - "use-study.ts"
Cohesion: 0.11
Nodes (25): Props, ReaderSettings(), s, speaker, ui(), ReaderSettings(), speaker, Lesson (+17 more)

### Community 37 - "public.shared_plans"
Cohesion: 0.54
Nodes (7): public.learning_profile(), public.learning_profiles, public.shared_plans(), public.update_shared_plan(), public.class_members, public.classrooms, public.profiles

### Community 38 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.12
Nodes (15): 1.7 İki asistan için Türkçe veri kaynaklarını, lisansları ve kullanım izinlerini listeleme, 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi (+7 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.07
Nodes (42): 2. Kişiselleştirilmiş Eğitim Asistanı, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, 9. Çevrimdışı öncelikli çalışma planı, Aynı sınıfta tek kaynaktan farklı dersler, Dinamik öğrenci profili (+34 more)

### Community 40 - "student.tsx"
Cohesion: 0.13
Nodes (22): App(), c, db, Optical(), wash, c, CourseCards(), Games() (+14 more)

### Community 41 - "optical.ts"
Cohesion: 0.10
Nodes (35): fixture(), source(), binaryPacket(), calibratedWidth(), checksum(), Config, copyChunks(), crc() (+27 more)

### Community 42 - "devDependencies"
Cohesion: 0.11
Nodes (19): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode (+11 more)

### Community 43 - "access.py"
Cohesion: 0.16
Nodes (27): access_reply(), consent(), disable(), enabled(), Input, line(), model_lesson(), outbound_enabled() (+19 more)

### Community 44 - "screens/covers.ts"
Cohesion: 0.26
Nodes (11): covers, covers, Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli, Serbest düşüş kapak görseli, Yaprak ve ışık kapak görseli (+3 more)

### Community 45 - "tanilama_ve_ayrim.py"
Cohesion: 0.26
Nodes (11): ayrim_uygula(), _ciftler(), _kod_sira(), _madde(), Ön-son tanılama testleri ve eğitim / doğrulama / test ayrımı.…, Her kayda `ayrim` alanı ekler. Kazanım ve kaynak bazında %80 / %10 / %10;…, Aynı şablon ve zorlukta, daha önce kullanılmamış soru çiftleri seçer.…, _sira() (+3 more)

### Community 46 - "radar.ts"
Cohesion: 0.05
Nodes (80): controls(), RadarConsent(), RoomPanel(), s, TeacherPanel(), Bar(), RadarConsent(), TeacherPanel() (+72 more)

### Community 47 - "materials.ts"
Cohesion: 0.07
Nodes (51): c, elements(), Layout, MaterialReader(), SourceEditor(), speech, MaterialReader(), SourceEditor() (+43 more)

### Community 48 - "package.json"
Cohesion: 0.20
Nodes (9): three, dependencies, three, name, private, workspaces, apps/*, packages/* (+1 more)

### Community 49 - "use-assistant.ts"
Cohesion: 0.17
Nodes (20): c, c, Evaluation(), Loaded, Text(), icons, Evaluation(), levels (+12 more)

### Community 50 - "src/index.ts"
Cohesion: 0.16
Nodes (13): files, hash, paths, boot(), addScores(), createLearningApp(), mergeScores(), Screen (+5 more)

### Community 52 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.09
Nodes (26): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+18 more)

### Community 53 - "knowledge.ts"
Cohesion: 0.12
Nodes (29): 4. Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Kesirleri sadeleştirme örneği, Öğretmen düzeltmesi, add(), AccessEvent (+21 more)

### Community 54 - "local-accounts.mjs"
Cohesion: 0.21
Nodes (8): post, account(), client(), env, ok(), plan, read(), settings

### Community 55 - "lab.py"
Cohesion: 0.22
Nodes (10): guide(), pack(), BaseModel, post, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally., get (+2 more)

### Community 56 - "access.ts"
Cohesion: 0.09
Nodes (36): direct(), EsitSmsModule, inbox, missed(), shares, Access(), c, device (+28 more)

### Community 58 - "page.tsx"
Cohesion: 0.09
Nodes (23): Access, AccessPanel, AccessWelcome, ActiveContextStrip, Assistant, Classrooms, Guide, Home() (+15 more)

### Community 59 - "screens/lab.tsx"
Cohesion: 0.10
Nodes (31): GameCanvas(), LabCanvas(), useTurntable(), device, s, Scene(), s, Stage() (+23 more)

### Community 60 - "ondalik"
Cohesion: 0.13
Nodes (6): Random, dolgu_secenek(), ondalik(), Sonlu ondalık gösterim, Türkçe virgülle., Doğru cevaba yakın, küçük bir hesap hatasıyla elde edilen bir yanlış seçenek…, sonlu_mu()

### Community 61 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, @esitai/shared, expo-image-picker, expo-sms, react-native-svg, react-native-url-polyfill, @esitai/shared, expo-image-picker (+3 more)

### Community 62 - "EşitAI"
Cohesion: 0.10
Nodes (26): Form(), Assistant(), Access(), Assistant(), gemini:demo, Android SMS geçidi, Dinamik öğrenci profili, Eğitim erişim asistanı (+18 more)

### Community 64 - "json"
Cohesion: 0.05
Nodes (53): argparse, asyncio, add_pilot(), Local pilot configuration. Never print credentials, phone numbers or PINs., pin_hash(), Run a developer-only Gemini check with fixed examples and no telephony or user…, Run only against an empty, disposable local voice_test_* database., Entrypoint for the isolated Vercel deployment built by voice_release.py. (+45 more)

### Community 65 - "expo"
Cohesion: 0.22
Nodes (8): intentFilters, expo, android, name, scheme, slug, userInterfaceStyle, version

### Community 66 - "12.1 Kişiselleştirilebilir arayüz"
Cohesion: 0.33
Nodes (10): 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz, Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz, Düşük veri tüketimli görünüm, controls, synced, 12.1 Kişiselleştirilebilir arayüz (+2 more)

### Community 67 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 68 - "library.ts"
Cohesion: 0.15
Nodes (23): Course, coursesFor(), curriculum, gradeLevel(), grades, Item, [M, F, T, E, S, K, H, I], plan (+15 more)

### Community 69 - "lab-figure.ts"
Cohesion: 0.23
Nodes (14): Sanal Laboratuvar, diagram(), sun(), times(), useFrameTime(), measure(), Run, values() (+6 more)

### Community 70 - "Kaynaktan kişiselleştirilmiş ders"
Cohesion: 0.36
Nodes (8): send(), test_convert(), test_invalid(), test_scanned_and_encrypted(), Kaynaktan kişiselleştirilmiş ders, Kesirler örnek dosyası DOCX, Kesirler örnek dosyası PDF, Kesirler örnek dosyası PPTX

### Community 71 - "puanla.py"
Cohesion: 0.22
Nodes (10): chrf(), kesir_bicimleri(), norm(), Otomatik puanlama kuralları. Her kontrol True/False ya da uygulanamazsa None…, 3/12' -> ['3/12', 'üç bölü on iki', 'on ikide üç'], Basit karakter n-gram F-skoru (0-100). Referansa benzerlik; tek başına kalite…, soz(), e4b-q4-cpu değerlendirme özeti (+2 more)

### Community 72 - "7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)"
Cohesion: 0.29
Nodes (7): 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf), 7.1 | Öğrenme çıktıları, 7.2 | Ön koşullar, Ekip için notlar, Harita, Kaynak, Sonraki adımlar

### Community 73 - "channel_assistant.py"
Cohesion: 0.12
Nodes (25): Düz SMS ve arama asistanı bağlantısı, normalize(), context(), engines(), question(), Bridge to the team's local SMS and telephone dialogue engines, without a second…, One assistant turn, with the learning record the app and teacher need., _reply() (+17 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.13
Nodes (23): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67). (+15 more)

### Community 75 - "v1_hazirla.py"
Cohesion: 0.16
Nodes (15): fractions, 0.3 anlatım metinleri: her kazanım için üç ilgi alanı ve iki seviye. kazanım:…, kontrol(), main(), 1.9 anlatımlarını bilgi haritasındaki eksik kazanımlar için tamamlar.…, Kontrol sorularının cevaplarını bağımsız olarak hesaplar., bol(), cumle_sayisi() (+7 more)

### Community 76 - "access-state.ts"
Cohesion: 0.40
Nodes (4): device, useStudentAccess(), client, learnerStore

### Community 77 - "test_sms_asistani.py"
Cohesion: 0.14
Nodes (22): Exception, ModelHatasi, OpenAIIstemci, KapaliModel, SMS asistanı testleri: python -m pytest testler -q, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms() (+14 more)

### Community 78 - "diyalog_uret.py"
Cohesion: 0.26
Nodes (13): Kural tabanlı eğitim diyalogları v1, diyalog(), gecerli_mi(), ilk_cumle(), ipucu_yanlis(), main(), ms_ogr(), ogrenci_cevabi() (+5 more)

### Community 79 - "mesajlari_hazirla"
Cohesion: 0.33
Nodes (6): baglam_paketi(), mesajlari_hazirla(), Arama/SMS başında bir kez çekilen ders bağlamı (ortak RAG'dan gelecek kısmın…, Kaydın geçmişini chat şablonu biçiminde döndürür. son_dahil=False: son asistan…, egitim_konusmalari(), Her diyalog tek bir eğitim örneği olur; train_on_responses_only tüm asistan…

### Community 80 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.40
Nodes (5): Colab'da ince ayar (10.19), Klasörler, SMS ve Telefon Eğitim Erişim Asistanı (İzzet), Temel'in RAG'ı ve TK ile bağlantı (ödev, bağlam, sınıf), Çalıştırma

### Community 81 - "CardStore"
Cohesion: 0.27
Nodes (5): CardReceiver, CardStore, Context, Intent, BroadcastReceiver

### Community 83 - "web-classes.mjs"
Cohesion: 0.22
Nodes (8): Sınıf oluşturma ve katılım, iOS sınıf oluşturma ve kodla katılım, env, id, ios(), password, register(), tap()

### Community 84 - "app/optical.tsx"
Cohesion: 0.17
Nodes (20): fit(), LoraSend(), prepareLoraPqr(), Props, serial(), SerialLike, SerialPortLike, buildPqr() (+12 more)

### Community 85 - "SmsAsistani"
Cohesion: 0.11
Nodes (9): main(), BellekDeposu, numara_ozeti(), Oturum, ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı)., Önce çözülmemiş, kolaydan zora. TK'nin bilgi haritası bağlanınca burası…, Oturum başında bir kez: öğrenci bilgisi (TK) + RAG'dan uygun sorular + yerel…, SmsAsistani (+1 more)

### Community 86 - "game-scene.tsx"
Cohesion: 0.08
Nodes (36): Viewport(), Confetti(), cube, GameScene(), GameSceneProps, Island(), Palm(), Towers() (+28 more)

### Community 87 - "personalize.tsx"
Cohesion: 0.18
Nodes (23): AccessWelcome(), usePersonalContext(), ActiveContextStrip(), minuteChoices, needIcon(), PersonalOnboarding(), SupportProfileCard(), ReaderDialog() (+15 more)

### Community 89 - "materials.mjs"
Cohesion: 0.50
Nodes (4): args, material, ok(), read()

### Community 90 - "ek"
Cohesion: 0.33
Nodes (3): ek(), Sayıya kesme işaretli ek: tur='iyelik' (5'i, 20'si) veya 'ilgi' (5'in, 20'nin)., _son_sozcuk()

### Community 91 - "tid-video.ts"
Cohesion: 0.06
Nodes (56): AccessTab, openAccessEvent, openAccessPanel(), AccessPanel(), selectedText(), Tab, tabs, FractionWords() (+48 more)

### Community 92 - "screens/knowledge-map.tsx"
Cohesion: 0.11
Nodes (27): button(), c, font(), KnowledgeMap(), MapReview(), states, icons, KnowledgeMap() (+19 more)

### Community 94 - "pathlib"
Cohesion: 0.06
Nodes (30): Fill the SMS gateway fields of backend/.env.channels interactively. Values are…, ask(), load_env(), one_line(), Gemini API client (OpenAI-compatible endpoint) for the app's assistants.…, Read KEY=value lines from the repo-root .env without overriding real env vars.…, One chat turn. Returns None on any failure so callers fall back to samples., SMS cards keep the message on one line; cut at a sentence end when possible. (+22 more)

### Community 95 - "EşitAI RAG servisi: büyük model (uygulama ve web asistanı)"
Cohesion: 0.15
Nodes (9): Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar (+1 more)

### Community 96 - "learning.ts"
Cohesion: 0.11
Nodes (32): Classrooms(), Choices(), LearnerProfile(), s, SharedPlans(), size(), SharedPlans(), Scores (+24 more)

### Community 99 - "test_team_calls.py"
Cohesion: 0.25
Nodes (17): action(), live_call(), next_url(), proxy(), parametrize, test_homework_scoped_to_team_student(), test_manual_call_retries_status_and_callback(), test_only_team_can_reveal_pin() (+9 more)

### Community 100 - "sign-panel.tsx"
Cohesion: 0.33
Nodes (12): img(), OptionSignBadge(), SignHomeBanner(), SignLessonPanel(), VisualFeedbackCue(), signById(), SignCue, SignId (+4 more)

### Community 101 - "LoRa alıcıdan telefona PQR aktarımı"
Cohesion: 0.83
Nodes (4): Bluetooth LE bildirimleri ve komutları, LoRa alıcıdan telefona PQR aktarımı, PQR boyutu ve SHA-256 doğrulaması, BLE kabul ölçütleri ve kartsız test

### Community 104 - "test_telefon.py"
Cohesion: 0.05
Nodes (50): numpy, AkisSeyreltici, _alcak_geciren(), Bolutleyici, mulaw_coz(), mulaw_kodla(), ndarray, Telefon sesi yardımcıları (yalnızca numpy): G.711 μ-law, yeniden örnekleme,… (+42 more)

### Community 105 - "sms-telefon-asistani/README.md"
Cohesion: 0.17
Nodes (9): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+1 more)

### Community 106 - "web-reader.mjs"
Cohesion: 0.10
Nodes (24): Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, cover, Erişilebilirlik testleri, Test ve optimizasyon, Yerel doğrulama, Aşama 3. UI/UX tasarımı, 15.3 Erişilebilirlik testleri, 3.1 Logo ve kurumsal kimlik (+16 more)

### Community 107 - "Fraction"
Cohesion: 0.13
Nodes (14): Nasıl doğrulandı, deger(), devirli(), dogrula(), dogrula_02(), _fr(), kesir(), Fraction (+6 more)

### Community 108 - "screens/courses.tsx"
Cohesion: 0.10
Nodes (25): cache, Courses(), Props, s, cache, Courses(), Library(), MaterialReader (+17 more)

### Community 109 - "OpticalCamera"
Cohesion: 0.31
Nodes (5): ExpoView, OpticalCamera, Image, InputImage, Rect

### Community 110 - "sms_asistani.py"
Cohesion: 0.06
Nodes (40): dataclasses, logging, re, Temel'in RAG servisine ve TK'nin öğrenci eşlemesine bağlantı. 1. Öğrenci…, Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın…, EşitAI SMS (10.2) ve telefon (10.3) erişim asistanı çekirdeği., varsayilan_model(), degerlendir() (+32 more)

### Community 111 - "voice_store.py"
Cohesion: 0.13
Nodes (23): create_app(), Stage a voice-only build or refresh the consented team's encrypted data., runtime(), settings(), snapshot(), stage(), sync(), connect() (+15 more)

### Community 112 - "mobile/package.json"
Cohesion: 0.29
Nodes (6): main, name, private, scripts, start, version

### Community 113 - "radar.mjs"
Cohesion: 0.31
Nodes (9): args, change(), deny(), first(), join(), ok(), post, read() (+1 more)

### Community 114 - "booklets.mjs"
Cohesion: 0.25
Nodes (8): room(), answers, args, desk(), mine(), ok(), paper, share()

### Community 116 - "skill-maps.mjs"
Cohesion: 0.25
Nodes (4): args, edit, marks, settings

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 119 - "Ekip yol haritası"
Cohesion: 0.18
Nodes (15): Musa, Graphify, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Pilot kapsamı ve roller (+7 more)

### Community 123 - "baseline.py"
Cohesion: 0.25
Nodes (13): calistir(), main(), oku(), Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve…, motor verilirse (uret(msgs, kayit) -> (metin, ilk_token_sn)) onu kullanır;…, Kaydedilmiş sonuçları modeli yeniden çalıştırmadan güncel kurallarla puanlar., veri_yukle(), yeniden_puanla() (+5 more)

### Community 126 - "Hareketli QR ile çevrimdışı aktarım"
Cohesion: 0.31
Nodes (7): Sınıfta çevrimdışı medya dağıtımı, EA1 paket biçimi, Hareketli QR ile çevrimdışı aktarım, errors, pqr(), press(), student()

### Community 127 - "courses.mjs"
Cohesion: 0.25
Nodes (6): args, homework, list(), ok(), [room], topics

### Community 128 - "1.9-ders-soru-ornekleri.md"
Cohesion: 0.18
Nodes (8): 1.9 Sınıf ve kazanıma göre ders, soru, çözüm ve yanlış cevap örnekleri toplama, 7.1 Müfredat ve konu ilişkileri, Bilgi haritası: öğretmen onay listesi, Bilinen eksikler, Dosyalar, Düzeltme yaparken, EşitAI veri v1 — sürüm notu, İçerik

### Community 137 - "RagServisi"
Cohesion: 0.13
Nodes (14): Odev, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı., LLM, Cevap, KazanimBilgisi, date, RagServisi, Öğretmenin kaynağı: ödev ya da özel konu anlatımı (başlık + metin) ve isteğe… (+6 more)

### Community 142 - "Teknoloji kararları ve paralel geliştirme"
Cohesion: 0.13
Nodes (22): SMS geçidi olarak Android telefon, Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, 10. Teknoloji kararları ve paralel geliştirme, Henüz seçilmemiş hizmetler, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon, 10.1 Android SMS geçidi ile çift yönlü mesajlaşma (+14 more)

### Community 146 - "1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)"
Cohesion: 0.18
Nodes (11): 0.2'de eklenen yanılgı kodları, 0.3'te neler değişti, 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf), Bulunan sorun: Matematik.ai'de 6. sınıf kodları, Kaynaklar, Küme ayrımı, Sonraki adımlar, Tanılama testleri (+3 more)

### Community 148 - "20261219110000_accounts.sql"
Cohesion: 0.28
Nodes (7): auth.users, public.create_profile, create_profile_on_signup, public.lesson_scores, public.profiles, public.sync_scores(), 2.2 Veritabanı tasarımı

### Community 157 - "calistir.sh"
Cohesion: 0.50
Nodes (3): HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

### Community 163 - "Ders videosu sıkıştırma"
Cohesion: 0.09
Nodes (18): EsitSmsModule, Context, Intent, EsitVideoModule, Module, LessonVideo, EsitVideoModule, AVFoundation (+10 more)

### Community 167 - "LessonVideo"
Cohesion: 0.23
Nodes (10): Failure, unsupported, LessonVideo, AVAsset, AVAssetReader, AVAssetWriter, Bool, Error (+2 more)

### Community 169 - "Sunum demosu: çözülmüş testler ve beklenen sonuçlar"
Cohesion: 0.25
Nodes (7): Akış, Dosyalar, Ekipten gereken, Kâğıt okuma çıktısı, Sunum demosu: çözülmüş testler ve beklenen sonuçlar, Yeniden üretme, Öğrenciler

### Community 181 - "Sanal laboratuvar"
Cohesion: 0.18
Nodes (17): Laboratory(), Laboratory(), assessment(), dateLabel(), reportLine(), restoreLab(), useLab(), Deney defteri ve paylaşım (+9 more)

## Knowledge Gaps
- **515 isolated node(s):** `extends`, `expo/tsconfig.base`, `strict`, `cache`, `SourceEditor` (+510 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `screens/booklets.tsx`, `main.py`, `workshop.ts`, `Teknoloji kararları ve paralel geliştirme`, `20261219110000_accounts.sql`, `public.my_courses`, `assistant.ts`, `Aşama 10. Eğitim Erişim Asistanı`, `screens/account.tsx`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `evaluation.ts`, `use-study.ts`, `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`, `access.py`, `radar.ts`, `materials.ts`, `Çevrimdışı öncelikli çalışma planı`, `Sanal laboratuvar`, `page.tsx`, `EşitAI`, `12.1 Kişiselleştirilebilir arayüz`, `lab-figure.ts`, `screens/knowledge-map.tsx`, `test_lab.py`, `web-reader.mjs`, `Ekip yol haritası`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Why does `EşitAI` connect `EşitAI` to `screens/booklets.tsx`, `use-study.ts`, `Kaynaktan kişiselleştirilmiş ders`, `app/studio.tsx`, `web-reader.mjs`, `radar.ts`, `use-assistant.ts`, `web-classes.mjs`, `Çevrimdışı öncelikli çalışma planı`, `Sanal laboratuvar`, `Ekip yol haritası`, `access.ts`, `public.my_courses`, `screens/knowledge-map.tsx`, `Hareketli QR ile çevrimdışı aktarım`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Why does `Twilio ve Android SMS pilotu` connect `EşitAI` to `json`, `channels.py`, `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`, `channel_assistant.py`, `Teknoloji kararları ve paralel geliştirme`, `test_channels.py`, `Aşama 10. Eğitim Erişim Asistanı`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `extends`, `expo/tsconfig.base`, `strict` to the rest of the system?**
  _515 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.05807622504537205 - nodes in this community are weakly interconnected._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._