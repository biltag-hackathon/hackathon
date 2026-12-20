# Graph Report - .  (2026-12-20)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 3409 nodes · 7876 edges · 189 communities (151 shown, 38 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 317 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `37415d82`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- OpticalCamera
- ses_araclari.py
- screens/booklets.tsx
- Twilio ve Android SMS pilotu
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
- cevap_kontrol.py
- v1_soru_bankasi.py
- public.my_courses
- test_channels.py
- Temel
- TK
- tid-video.ts
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- start-supabase.mjs
- Çevrimdışı öncelikli çalışma planı
- main.py
- channels.py
- evaluation.ts
- student.tsx
- public.shared_plans
- 1.7 | Türkçe veri kaynakları
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- 20261219180000_radar.sql
- optical.ts
- devDependencies
- access.py
- screens/covers.ts
- Aşama 7. Kişisel Bilgi Haritası
- radar.ts
- esitai_rag/llm.py
- package.json
- assistant.ts
- src/index.ts
- Aşama 15. Test ve optimizasyon
- knowledge.ts
- local-accounts.mjs
- lab.py
- access.ts
- public.courses
- page.tsx
- test_voice_cloud.py
- tid-player.tsx
- dependencies
- EşitAI
- expo-image-manipulator
- json
- expo
- Aşama 12. Erişilebilir eğitim
- compilerOptions
- screens/graphics.ts
- lab-scene.tsx
- studio-art.ts
- materials.ts
- 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)
- channel_assistant.py
- guvenlik.py
- app/optical.tsx
- main.cpp
- test_sms_asistani.py
- diyalog_uret.py
- TelefonAsistani
- fraction-speech.ts
- CardStore
- react
- web-classes.mjs
- lora.tsx
- SmsAsistani
- game-scene.tsx
- personalize.tsx
- bookletPDF
- public.booklets
- kesir_veri_uret.py
- voice-control.tsx
- Bilgi haritasını paylaşma
- Receiver
- v1_hazirla.py
- EşitAI RAG servisi: büyük model (uygulama ve web asistanı)
- learning.ts
- access-panel.tsx
- metro.config.js
- test_team_calls.py
- sign-panel.tsx
- LoRa alıcıdan telefona PQR aktarımı
- test_paper.py
- screens/account.tsx
- test_telefon.py
- sms-telefon-asistani/README.md
- web-reader.mjs
- Fraction
- courses.ts
- OpticalCamera
- on_kontrol.py
- voice_store.py
- mobile/package.json
- radar.mjs
- booklets.mjs
- expo-document-picker
- ModelHatasi
- tts.py
- mobile/tsconfig.json
- Ekip yol haritası
- @react-three/fiber
- skill-maps.mjs
- baseline.py
- expo-media-library
- expo-secure-store
- Hareketli QR ile çevrimdışı aktarım
- courses.mjs
- WhisperSTT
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
- ble.cpp
- expo-file-system
- 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)
- tanilama_ve_ayrim.py
- 4.7 Yetkilendirme sistemi
- expo-font
- @expo-google-fonts/plus-jakarta-sans
- display.cpp
- expo-sharing
- expo-speech
- expo-sqlite
- Manifest
- calistir.sh
- lucide-react-native
- react-native
- @shopify/react-native-skia
- Protocol
- LessonVideo
- public.my_classrooms
- Bolutleyici
- Sanal laboratuvar
- Header
- sx1278.cpp
- summarize
- Aşama 11. Cihazsız eğitim sistemi
- RagIstemci
- Request
- BaseModel
- post
- pathlib
- LoRa, OLED ve Bluetooth sürücülerinin derlenmesi
- Sunum demosu: çözülmüş testler ve beklenen sonuçlar
- profiles.mjs
- BaseModel
- post
- Pending
- rag_sorusunu_cevir
- three
- Seen
- expo-image-picker
- expo-sms
- react-native-ble-plx
- react-native-url-polyfill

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
- `measure()` --ölçüm modeli--> `Deneyler ve ölçümler`  [EXTRACTED]
  packages/shared/src/lab.ts → README.md
- `Puanlama kuralları` --references--> `sms()`  [INFERRED]
  veri/demo/README.md → backend/channels.py
- `Ham diyalog dosyaları buraya` --references--> `sms()`  [INFERRED]
  veri/v1/ham/BENIOKU.md → backend/channels.py
- `Kayıt alanları` --references--> `sms()`  [INFERRED]
  veri/1.9-ders-soru-ornekleri.md → backend/channels.py
- `Evaluation()` --açıklar--> `Öğrenme kontrolü`  [EXTRACTED]
  apps/web/app/evaluation.tsx → README.md

## Import Cycles
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/reader.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/library.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 4-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 4-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/evaluation.ts`
- 5-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 5-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`

## Communities (189 total, 38 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.11
Nodes (28): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+20 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 2 - "OpticalCamera"
Cohesion: 0.16
Nodes (10): AppContext, OpticalCamera, AVCaptureConnection, AVCaptureMetadataOutput, AVCaptureMetadataOutputObjectsDelegate, AVMetadataObject, Data, DispatchWorkItem (+2 more)

### Community 3 - "ses_araclari.py"
Cohesion: 0.11
Nodes (21): io, numpy, AkisSeyreltici, _alcak_geciren(), mulaw_coz(), mulaw_kodla(), ndarray, Telefon sesi yardımcıları (yalnızca numpy): G.711 μ-law, yeniden örnekleme,… (+13 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.12
Nodes (36): device, Panel(), pick(), Props, Review(), s, ui(), Optical() (+28 more)

### Community 5 - "Twilio ve Android SMS pilotu"
Cohesion: 0.06
Nodes (27): Run a developer-only Gemini check with fixed examples and no telephony or user…, ask(), load_env(), one_line(), Gemini API client (OpenAI-compatible endpoint) for the app's assistants.…, Read KEY=value lines from the repo-root .env without overriding real env vars.…, One chat turn. Returns None on any failure so callers fall back to samples., SMS cards keep the message on one line; cut at a sentence end when possible. (+19 more)

### Community 6 - "workshop.ts"
Cohesion: 0.09
Nodes (48): useTurntable(), s, Stage(), Workshop(), button(), Canvas, Stage(), svg() (+40 more)

### Community 7 - "Uretici"
Cohesion: 0.09
Nodes (6): ascii_sms(), ham(), SMS için Türkçe karakterleri sadeleştirir (GSM-7, 160 karakter)., yanlislar: [(cevap, yanılgı_kodu)]. Tekrar ve çakışma varsa None döner., Seçenekleri soru gövdesinde karışık sırayla yazar: 'a, b ve c'., Uretici

### Community 8 - "screens/optical.tsx"
Cohesion: 0.12
Nodes (23): plugins, c, encoder, Local, media(), nativeOpenPqr(), nativePrepare(), nativeSink() (+15 more)

### Community 9 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, @esitai/shared, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react (+33 more)

### Community 10 - "app/studio.tsx"
Cohesion: 0.07
Nodes (50): Canvas, CourseCards(), Games(), GradePicker(), img(), Library(), OptionSignBadge, Overview() (+42 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.15
Nodes (15): BaglamSaglayici, DosyaEslemesi, OgrenciBilgisi, SMS ve telefon için ortak: öğrenci bilgisi, ödevler ve oturum/arama başında…, Öncelik: istekte gelen bilgi (TK) > eşleme dosyası., Pilot için: anahtar (numara özeti ya da ogrenci_ref) -> öğrenci bilgisi.…, Temel'in RAG'ına (ödevler, /rag/baglam) ve öğrenci eşlemesine bağlantı testleri…, SahteRag (+7 more)

### Community 12 - "scripts"
Cohesion: 0.04
Nodes (50): scripts, api, build:web, channels:api, channels:check, channels:init, channels:listen, channels:pilot (+42 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.10
Nodes (36): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o… (+28 more)

### Community 15 - "veri.py"
Cohesion: 0.10
Nodes (32): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının…, varsayilan_servis(), Belge, _ozet(), Ödevlerin ve vektör parçalarının SQLite deposu. Prototip için yerel SQLite…, Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, Metni değişmemiş belgeleri ayıklar; yeniden yüklemede boşuna embedding… (+24 more)

### Community 16 - "Depo"
Cohesion: 0.13
Nodes (11): Depo, date, ndarray, Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller., Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla…, Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu…, KokHashEmbedder, Testler için: kelime köklerini sabit boyutlu bir vektöre karma (hash) ile… (+3 more)

### Community 17 - "test_rag.py"
Cohesion: 0.05
Nodes (35): ascii_yap(), kisalt(), parcala(), SMS'in GSM-7 ile 160 karaktere sığması için Türkçe harfleri sadeleştirir., Metni cümle sınırından keserek `sinir` karaktere indirir., Metni paragraf sınırlarını koruyarak yaklaşık `hedef` karakterlik parçalara…, Baglam, Bir öğrenci sorusu için modele verilecek bilgi paketi. (+27 more)

### Community 18 - "dependencies"
Cohesion: 0.07
Nodes (28): base64-js, mediabunny, @noble/hashes, dependencies, base64-js, mediabunny, @noble/hashes, pdf-lib (+20 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 20 - "demo_uret.py"
Cohesion: 0.10
Nodes (22): esdeger_mi(), Öğrenci cevabı doğru cevaba eşit mi? bicim: serbest -> değer eşitse doğru (3/4…, cevapla(), kagit(), main(), oneriler(), Sunum demosu için örnek öğrenciler, çözülmüş ön-son testler ve beklenen…, Ön testten sonra önerilen çalışma: önce ön koşullar, sonra destek gereken,… (+14 more)

### Community 22 - "cevap_kontrol.py"
Cohesion: 0.12
Nodes (24): _bulunma(), deger_oku(), _devirli(), duzle(), kesir_soz(), _payda_eki(), Fraction, Açık uçlu kesir cevaplarını kontrol eder. Öğrencinin yazdığı ya da söylediği… (+16 more)

### Community 23 - "v1_soru_bankasi.py"
Cohesion: 0.10
Nodes (27): anlam(), bolunmus(), butunden(), cikar(), deger(), denetle(), denk(), k() (+19 more)

### Community 24 - "public.my_courses"
Cohesion: 0.15
Nodes (21): public.class_members, public.classrooms, public.course_assignments, public.course_topics, public.courses, public.profiles, Ders, konu ve sınıfa atama, public.assign_course() (+13 more)

### Community 25 - "test_channels.py"
Cohesion: 0.13
Nodes (28): call(), pin(), fixture, parametrize, send(), setup(), sync(), test_adult_trial_consent_is_scoped_to_inbound_voice() (+20 more)

### Community 26 - "Temel"
Cohesion: 0.19
Nodes (17): Temel, 2. Kişiselleştirilmiş Eğitim Asistanı, Dinamik öğrenci profili, Dinamik öğrenci profili, exampleFor(), Aşama 6. Kişiselleştirilmiş Eğitim Asistanı, 5.2 İlgi alanları ve hobiler, 6.10 Genel asistan modelini eğitme, doğrulama ve sürümünü TK’ye teslim etme (+9 more)

### Community 27 - "TK"
Cohesion: 0.11
Nodes (41): TK, Access(), Uygulamada internetsiz SMS modu, Uygulamada internetsiz SMS modu, Aşama 10. Eğitim Erişim Asistanı, Aşama 16. Hackathon hazırlığı, Aşama 4. Temel platform, Aşama 5. Dinamik öğrenci profili (+33 more)

### Community 28 - "tid-video.ts"
Cohesion: 0.20
Nodes (14): Türk İşaret Dili video sözlüğü (tid-sozluk.json), aliases, blocked, lemmaFor(), lower(), numberSteps(), signStep(), soften (+6 more)

### Community 29 - "use-lab.ts"
Cohesion: 0.07
Nodes (54): device, s, WorkshopCard(), useGraphics(), useTurntable(), device, Laboratory(), Scene() (+46 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.15
Nodes (18): 15.1 Fonksiyonel testler, 15.8 Uçtan uca öğrenci ve öğretmen senaryoları, account(), email(), id, ios(), see(), tap() (+10 more)

### Community 32 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.09
Nodes (25): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+17 more)

### Community 33 - "main.py"
Cohesion: 0.28
Nodes (12): example(), ExampleRequest, general(), Sample assistants. Account data and progress are handled by Supabase., Gemini writes the explanation; the reviewed sample is the reference and…, teach(), TeachingRequest, TeachingResponse (+4 more)

### Community 34 - "channels.py"
Cohesion: 0.10
Nodes (54): voice_command(), ask(), base(), deliver(), dialogue(), digest(), end(), prepare_sms() (+46 more)

### Community 35 - "evaluation.ts"
Cohesion: 0.17
Nodes (25): fresh(), mark(), pair(), prefs, Answer, begin(), correct(), delay (+17 more)

### Community 36 - "student.tsx"
Cohesion: 0.07
Nodes (40): client, cache, Courses(), Props, s, c, Code(), Props (+32 more)

### Community 37 - "public.shared_plans"
Cohesion: 0.54
Nodes (7): public.learning_profile(), public.learning_profiles, public.shared_plans(), public.update_shared_plan(), public.class_members, public.classrooms, public.profiles

### Community 38 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.12
Nodes (15): 1.7 İki asistan için Türkçe veri kaynaklarını, lisansları ve kullanım izinlerini listeleme, 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi (+7 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.13
Nodes (29): 1. Eğitim Erişim Asistanı, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, 9. Çevrimdışı öncelikli çalışma planı, EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu, Planlı telefon görüşmeleri, Problem (+21 more)

### Community 40 - "20261219180000_radar.sql"
Cohesion: 0.14
Nodes (14): RadarConsent(), public.clear_radar, Öğrenci izni ve veri kapsamı, on_radar_plan_change, public.clear_radar(), public.radar_assignments, public.radar_share(), public.radar_shares (+6 more)

### Community 41 - "optical.ts"
Cohesion: 0.10
Nodes (35): fixture(), source(), binaryPacket(), calibratedWidth(), checksum(), Config, copyChunks(), crc() (+27 more)

### Community 42 - "devDependencies"
Cohesion: 0.11
Nodes (19): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode (+11 more)

### Community 43 - "access.py"
Cohesion: 0.12
Nodes (32): access_reply(), blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event() (+24 more)

### Community 44 - "screens/covers.ts"
Cohesion: 0.26
Nodes (11): covers, covers, Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli, Serbest düşüş kapak görseli, Yaprak ve ışık kapak görseli (+3 more)

### Community 45 - "Aşama 7. Kişisel Bilgi Haritası"
Cohesion: 0.13
Nodes (19): 4. Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Kesirleri sadeleştirme örneği, Öğretmen düzeltmesi, misconceptions, Aşama 7. Kişisel Bilgi Haritası (+11 more)

### Community 46 - "radar.ts"
Cohesion: 0.08
Nodes (45): controls(), RadarConsent(), RoomPanel(), s, TeacherPanel(), methods, Access, Field (+37 more)

### Community 47 - "esitai_rag/llm.py"
Cohesion: 0.15
Nodes (10): _env_dosyasi(), OpenAIUyumluLLM, ortamdan_llm(), OpenAI uyumlu sohbet istemcisi. Aynı istemci; yerelde Ollama…, Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri…, `dusunme`: reasoning_effort değeri. Gemma 4 gibi düşünen modeller varsayılan…, Ortam değişkenleri tanımlı değilse None döner; sistem LLM'siz modda çalışır.…, _llm_sunucusu() (+2 more)

### Community 48 - "package.json"
Cohesion: 0.33
Nodes (5): name, private, workspaces, apps/*, packages/*

### Community 49 - "assistant.ts"
Cohesion: 0.14
Nodes (30): c, Assistant(), icons, Evaluation(), Action, actions, difficulty(), exercise() (+22 more)

### Community 50 - "src/index.ts"
Cohesion: 0.12
Nodes (29): files, hash, paths, boot(), addScores(), App, createLearningApp(), mergeScores() (+21 more)

### Community 52 - "Aşama 15. Test ve optimizasyon"
Cohesion: 0.14
Nodes (13): useStudentAccess(), Student(), Mobil testler ve kalan kontroller, Aşama 15. Test ve optimizasyon, 15.13 Uçak modunda ilk açılış, indirilen ders, erişilebilirlik, test ve laboratuvar kontrolü, 15.14 Her özellik için üç bağlantı modunu, ortak cihazda profil ayrımını ve taslakların korunmasını doğrulama, 15.15 Telefon ve SMS asistanı modelinin kısa yanıt, bağlam takibi ve anlaşılabilirlik sonuçlarını raporlama, 15.16 Genel asistan modelinin seviye uyumu, doğruluk ve geri bildirim sonuçlarını raporlama (+5 more)

### Community 53 - "knowledge.ts"
Cohesion: 0.11
Nodes (32): button(), c, font(), KnowledgeMap(), MapReview(), states, KnowledgeMap(), icons (+24 more)

### Community 54 - "local-accounts.mjs"
Cohesion: 0.22
Nodes (9): 15.4 Güvenlik testleri, post, account(), client(), env, args, material, ok() (+1 more)

### Community 55 - "lab.py"
Cohesion: 0.22
Nodes (10): guide(), pack(), BaseModel, post, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally., get (+2 more)

### Community 56 - "access.ts"
Cohesion: 0.08
Nodes (39): direct(), EsitSmsModule, inbox, missed(), shares, c, device, Access() (+31 more)

### Community 58 - "page.tsx"
Cohesion: 0.08
Nodes (27): speaker, FractionWords(), MathText(), Access, AccessPanel, AccessWelcome, ActiveContextStrip, Assistant (+19 more)

### Community 59 - "test_voice_cloud.py"
Cohesion: 0.15
Nodes (4): cloud(), fixture, Run only against an empty, disposable local voice_test_* database., fastapi_testclient

### Community 60 - "tid-player.tsx"
Cohesion: 0.35
Nodes (10): savedSet(), savedSource(), saveVideos(), tidApi(), urls, Flat, loadDictionary(), speeds (+2 more)

### Community 61 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, @esitai/shared, expo-asset, expo-keep-awake, expo-video, react-native-safe-area-context, react-native-svg, @esitai/shared (+5 more)

### Community 62 - "EşitAI"
Cohesion: 0.12
Nodes (22): Form(), Assistant(), Evaluation(), Assistant(), Dinamik öğrenci profili, EşitAI, Hesap testleri, İlk çalışan sürüm (+14 more)

### Community 64 - "json"
Cohesion: 0.04
Nodes (59): argparse, asyncio, BackgroundTasks, base64, hashlib, hmac, json, logging (+51 more)

### Community 65 - "expo"
Cohesion: 0.18
Nodes (10): intentFilters, package, expo, android, name, scheme, slug, userInterfaceStyle (+2 more)

### Community 66 - "Aşama 12. Erişilebilir eğitim"
Cohesion: 0.12
Nodes (24): LessonPanel(), img(), Student(), 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz, Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz, Düşük veri tüketimli görünüm (+16 more)

### Community 67 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 68 - "screens/graphics.ts"
Cohesion: 0.20
Nodes (5): GameCanvas(), LabCanvas(), Viewport(), GameScene(), GameSceneProps

### Community 69 - "lab-scene.tsx"
Cohesion: 0.13
Nodes (23): Sanal Laboratuvar, diagram(), SceneProps, sun(), times(), useFrameTime(), measure(), Ball() (+15 more)

### Community 70 - "studio-art.ts"
Cohesion: 0.21
Nodes (8): gameArt, gameDrawing(), labArt, libraryArt, repeat(), star(), svg(), vista

### Community 71 - "materials.ts"
Cohesion: 0.05
Nodes (65): c, elements(), Layout, MaterialReader(), SourceEditor(), speech, MaterialReader(), SourceEditor() (+57 more)

### Community 72 - "7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)"
Cohesion: 0.29
Nodes (7): 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf), 7.1 | Öğrenme çıktıları, 7.2 | Ön koşullar, Ekip için notlar, Harita, Kaynak, Sonraki adımlar

### Community 73 - "channel_assistant.py"
Cohesion: 0.09
Nodes (29): Düz SMS ve arama asistanı bağlantısı, context(), engines(), question(), Bridge to the team's local SMS and telephone dialogue engines, without a second…, One assistant turn, with the learning record the app and teacher need., _reply(), sms_reply() (+21 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.17
Nodes (17): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, Öğrenciye gidecek son SMS metni: GSM-7'ye uygun ve tek SMS (160 septet)., SMS'teki soru: tam metin 160'a sığmazsa Musa'nın kısa `soru_sms` metni… (+9 more)

### Community 75 - "app/optical.tsx"
Cohesion: 0.16
Nodes (22): fit(), LoraSend(), prepareLoraPqr(), Props, serial(), SerialLike, SerialPortLike, buildPqr() (+14 more)

### Community 76 - "main.cpp"
Cohesion: 0.23
Nodes (21): alreadySeen(), bleText(), buildData(), buildManifest(), fillHeader(), finish(), handlePacket(), hex() (+13 more)

### Community 77 - "test_sms_asistani.py"
Cohesion: 0.19
Nodes (20): gsm7_mi(), Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67)., sms_parca_sayisi(), SMS asistanı testleri: python -m pytest testler -q, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz() (+12 more)

### Community 78 - "diyalog_uret.py"
Cohesion: 0.26
Nodes (13): Kural tabanlı eğitim diyalogları v1, diyalog(), gecerli_mi(), ilk_cumle(), ipucu_yanlis(), main(), ms_ogr(), ogrenci_cevabi() (+5 more)

### Community 79 - "TelefonAsistani"
Cohesion: 0.21
Nodes (6): Arama, Bağlam burada BİR KEZ çekilir: öğrenci bilgisi (TK), soru planı (RAG + banka),…, Telefonda okunacak soru: şıklar kısa, sayılar TTS'te sözle okunur., ses_soru_metni(), SesYaniti, TelefonAsistani

### Community 80 - "fraction-speech.ts"
Cohesion: 0.35
Nodes (8): fractionWords(), locative(), MathPart, speakableMath(), splitFractions(), numberWords(), ones, tens

### Community 81 - "CardStore"
Cohesion: 0.27
Nodes (5): CardReceiver, CardStore, Context, Intent, BroadcastReceiver

### Community 83 - "web-classes.mjs"
Cohesion: 0.22
Nodes (8): Sınıf oluşturma ve katılım, iOS sınıf oluşturma ve kodla katılım, env, id, ios(), password, register(), tap()

### Community 84 - "lora.tsx"
Cohesion: 0.10
Nodes (25): Helpers, loraAvailable, LoraReceive(), manager(), Phase, createLoraReader(), END, LORA_MAX_FILE (+17 more)

### Community 85 - "SmsAsistani"
Cohesion: 0.18
Nodes (7): main(), Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın…, ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı)., Önce çözülmemiş, kolaydan zora. TK'nin bilgi haritası bağlanınca burası…, Oturum başında bir kez: öğrenci bilgisi (TK) + RAG'dan uygun sorular + yerel…, SmsAsistani, Yanit

### Community 86 - "game-scene.tsx"
Cohesion: 0.15
Nodes (22): Confetti(), cube, Island(), Palm(), Towers(), palette, LabStudio(), digits (+14 more)

### Community 87 - "personalize.tsx"
Cohesion: 0.15
Nodes (24): AccessWelcome(), usePersonalContext(), ActiveContextStrip(), minuteChoices, needIcon(), PersonalOnboarding(), SupportProfileCard(), ReaderDialog() (+16 more)

### Community 88 - "bookletPDF"
Cohesion: 0.21
Nodes (12): Booklets(), Booklets(), device, Örnek kitapçık ve yanıt sayfası, Manrope yazı tipi lisansı, bookletPDF(), Cihazsız eğitim ve çalışma kitapçıkları, Kitapçık kurulumu ve testleri (+4 more)

### Community 89 - "public.booklets"
Cohesion: 0.29
Nodes (8): useBookHistory(), public.booklets, public.my_booklets(), public.paper_learners, public, public.class_members, public.classrooms, 11.7 Sonuçları öğrenci profiline aktarma

### Community 90 - "kesir_veri_uret.py"
Cohesion: 0.13
Nodes (16): Random, ek(), latex_duz(), mai_cek(), mai_donustur(), mai_kod(), mai_yanilgi(), main() (+8 more)

### Community 91 - "voice-control.tsx"
Cohesion: 0.22
Nodes (15): openAccessPanel(), articleText(), button(), label(), readable(), Recognition, recognitionClass(), visible() (+7 more)

### Community 92 - "Bilgi haritasını paylaşma"
Cohesion: 0.20
Nodes (11): MapReview(), public.clear_skill_map, public.learning_profiles, Bilgi haritasını paylaşma, on_class_exit, on_plan_share_change, public.clear_skill_map(), public.skill_map() (+3 more)

### Community 93 - "Receiver"
Cohesion: 0.26
Nodes (4): nativeJournal(), Receiver, xor(), Yarım kalan QR alımını sürdürme

### Community 94 - "v1_hazirla.py"
Cohesion: 0.15
Nodes (16): collections, fractions, 0.3 anlatım metinleri: her kazanım için üç ilgi alanı ve iki seviye. kazanım:…, kontrol(), main(), 1.9 anlatımlarını bilgi haritasındaki eksik kazanımlar için tamamlar.…, Kontrol sorularının cevaplarını bağımsız olarak hesaplar., bol() (+8 more)

### Community 95 - "EşitAI RAG servisi: büyük model (uygulama ve web asistanı)"
Cohesion: 0.15
Nodes (9): Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar (+1 more)

### Community 96 - "learning.ts"
Cohesion: 0.12
Nodes (30): Classrooms(), Choices(), LearnerProfile(), s, size(), LearnerProfile(), allFields, chosen() (+22 more)

### Community 97 - "access-panel.tsx"
Cohesion: 0.31
Nodes (7): AccessTab, openAccessEvent, AccessPanel(), selectedText(), Tab, tabs, simplify()

### Community 99 - "test_team_calls.py"
Cohesion: 0.26
Nodes (18): action(), live_call(), next_url(), proxy(), parametrize, test_homework_scoped_to_team_student(), test_manual_call_retries_status_and_callback(), test_only_final_stop_interrupts_private_lesson() (+10 more)

### Community 100 - "sign-panel.tsx"
Cohesion: 0.29
Nodes (13): signPanel(), img(), OptionSignBadge(), SignHomeBanner(), SignLessonPanel(), VisualFeedbackCue(), signById(), SignCue (+5 more)

### Community 101 - "LoRa alıcıdan telefona PQR aktarımı"
Cohesion: 0.83
Nodes (4): Bluetooth LE bildirimleri ve komutları, LoRa alıcıdan telefona PQR aktarımı, PQR boyutu ve SHA-256 doğrulaması, BLE kabul ölçütleri ve kartsız test

### Community 102 - "test_paper.py"
Cohesion: 0.20
Nodes (17): require_role(), student(), align(), digit_choice(), normalized(), post, In-memory reader for EşitAI's second A4 page. No automatic grade writes., scan() (+9 more)

### Community 103 - "screens/account.tsx"
Cohesion: 0.07
Nodes (31): Account(), c, Props, storage, cache, s, SharedPlans(), Classrooms() (+23 more)

### Community 104 - "test_telefon.py"
Cohesion: 0.18
Nodes (15): Cozum, asistan(), _konusma_cerceveleri(), _konusmayi_al(), Telefon asistanı testleri (model, STT ve TTS sahte)., Asistanın bir konuşmasını (media... mark) okur, mark adını döndürür., SahteSTT, test_duyulamayinca_iki_denemede_kapatir() (+7 more)

### Community 105 - "sms-telefon-asistani/README.md"
Cohesion: 0.11
Nodes (16): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+8 more)

### Community 106 - "web-reader.mjs"
Cohesion: 0.09
Nodes (25): cover, Erişilebilirlik testleri, Test ve optimizasyon, Yerel doğrulama, Aşama 3. UI/UX tasarımı, 15.3 Erişilebilirlik testleri, 3.1 Logo ve kurumsal kimlik, 3.2 Renk paleti ve tipografi (+17 more)

### Community 107 - "Fraction"
Cohesion: 0.10
Nodes (20): Kayıt alanları, Nasıl doğrulandı, deger(), devirli(), dogrula(), dogrula_02(), dolgu_secenek(), _fr() (+12 more)

### Community 108 - "courses.ts"
Cohesion: 0.10
Nodes (24): cache, Courses(), Library(), MaterialReader, Props, SourceEditor, blank(), Course (+16 more)

### Community 109 - "OpticalCamera"
Cohesion: 0.31
Nodes (5): ExpoView, OpticalCamera, Image, InputImage, Rect

### Community 110 - "on_kontrol.py"
Cohesion: 0.16
Nodes (17): degerlendir(), Degerlendirme, katla(), kesir_bul(), _ortak(), Öğrenci cevabını modelden önce kural tabanlı değerlendirir. Baseline'da model…, Sistem istemine eklenecek tek satırlık karar notu., Öğrenci mesajını soru bağlamında sınıflandırır. soru None ise yalnızca… (+9 more)

### Community 111 - "voice_store.py"
Cohesion: 0.13
Nodes (20): Stage a voice-only build or refresh the consented team's encrypted data., runtime(), settings(), snapshot(), stage(), sync(), call_connection(), connect() (+12 more)

### Community 112 - "mobile/package.json"
Cohesion: 0.25
Nodes (7): main, name, private, scripts, start, test, version

### Community 113 - "radar.mjs"
Cohesion: 0.31
Nodes (9): args, change(), deny(), first(), join(), ok(), post, read() (+1 more)

### Community 114 - "booklets.mjs"
Cohesion: 0.25
Nodes (8): room(), answers, args, desk(), mine(), ok(), paper, share()

### Community 116 - "ModelHatasi"
Cohesion: 0.28
Nodes (5): Exception, ModelHatasi, OpenAIIstemci, KapaliModel, test_bos_model_cevabi_yedege_duser()

### Community 117 - "tts.py"
Cohesion: 0.17
Nodes (12): EmaTTS, kesir_soz(), konusma_metni(), 10.5 Metni konuşmaya çevirme: EMA Lightning (Apache 2.0, Türkçe, 8,6M…, 3, 12 -> 'on ikide üç' (Türkçede kesir paydadan başlayarak okunur)., Telefonda okunacak metin: kesirler ve sayılar sözle, şık harfleri ve işaretler…, 48 kHz float32 parçalar üretir (ilk parça ~1 sn)., Testler için: okunacak metnin yaklaşık süresi kadar sessizlik (saniyede ~14… (+4 more)

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 119 - "Ekip yol haritası"
Cohesion: 0.17
Nodes (16): Musa, Graphify, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Pilot kapsamı ve roller (+8 more)

### Community 121 - "skill-maps.mjs"
Cohesion: 0.25
Nodes (4): args, edit, marks, settings

### Community 123 - "baseline.py"
Cohesion: 0.06
Nodes (38): baseline, calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve… (+30 more)

### Community 126 - "Hareketli QR ile çevrimdışı aktarım"
Cohesion: 0.24
Nodes (9): Sınıfta çevrimdışı medya dağıtımı, mediaModes(), EA1 paket biçimi, Hareketli QR ile çevrimdışı aktarım, Ders videosu sıkıştırma, errors, pqr(), press() (+1 more)

### Community 127 - "courses.mjs"
Cohesion: 0.25
Nodes (6): args, homework, list(), ok(), [room], topics

### Community 128 - "WhisperSTT"
Cohesion: 0.33
Nodes (4): ndarray, WhisperSTT, Bilesenler, STT/TTS/asistan ağır nesneleri ilk aramada bir kez yüklenir; testlerde…

### Community 137 - "RagServisi"
Cohesion: 0.15
Nodes (12): Odev, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı., LLM, Cevap, date, RagServisi, Öğretmenin kaynağı: ödev ya da özel konu anlatımı (başlık + metin) ve isteğe…, SMS ve sesli özetler ödev yüklenirken bir kez hazırlanır. GSM-7 çevirisi ve son… (+4 more)

### Community 142 - "Teknoloji kararları ve paralel geliştirme"
Cohesion: 0.14
Nodes (21): SMS geçidi olarak Android telefon, Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, 10. Teknoloji kararları ve paralel geliştirme, Henüz seçilmemiş hizmetler, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon, 10.1 Android SMS geçidi ile çift yönlü mesajlaşma (+13 more)

### Community 143 - "ble.cpp"
Cohesion: 0.18
Nodes (11): ble_gap_event, ble_gatt_access_ctxt, advertise(), bleBegin(), bleConnected(), bleSend(), bleTakeCommand(), onAccess() (+3 more)

### Community 146 - "1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)"
Cohesion: 0.18
Nodes (11): 0.2'de eklenen yanılgı kodları, 0.3'te neler değişti, 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf), Bulunan sorun: Matematik.ai'de 6. sınıf kodları, Kaynaklar, Küme ayrımı, Sonraki adımlar, Tanılama testleri (+3 more)

### Community 147 - "tanilama_ve_ayrim.py"
Cohesion: 0.29
Nodes (11): ayrim_uygula(), _ciftler(), _kod_sira(), _madde(), Ön-son tanılama testleri ve eğitim / doğrulama / test ayrımı.…, Her kayda `ayrim` alanı ekler. Kazanım ve kaynak bazında %80 / %10 / %10;…, Aynı şablon ve zorlukta, daha önce kullanılmamış soru çiftleri seçer.…, _sira() (+3 more)

### Community 148 - "4.7 Yetkilendirme sistemi"
Cohesion: 0.24
Nodes (8): auth.users, public.create_profile, create_profile_on_signup, public.lesson_scores, public.profiles, public.sync_scores(), 2.2 Veritabanı tasarımı, 4.7 Yetkilendirme sistemi

### Community 151 - "display.cpp"
Cohesion: 0.35
Nodes (11): command(), displayBar(), displayBegin(), displayClear(), displayReady(), displayShow(), displayText(), pixel() (+3 more)

### Community 156 - "Manifest"
Cohesion: 0.15
Nodes (12): DataHead, index, Manifest, chunk, count, name, nameLen, sha (+4 more)

### Community 157 - "calistir.sh"
Cohesion: 0.50
Nodes (3): HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

### Community 163 - "LessonVideo"
Cohesion: 0.06
Nodes (27): EsitSmsModule, Context, Intent, EsitVideoModule, Module, LessonVideo, EsitVideoModule, Failure (+19 more)

### Community 164 - "public.my_classrooms"
Cohesion: 0.62
Nodes (6): public.class_members, public.classrooms, public.create_classroom(), public.join_classroom(), public.my_classrooms(), public.profiles

### Community 165 - "Bolutleyici"
Cohesion: 0.22
Nodes (7): Bolutleyici, Enerji tabanlı konuşma bölütleme (VAD). 20 ms'lik çerçevelerle beslenir, bitmiş…, Konuşma bittiyse tüm konuşmayı (float32) döndürür, yoksa None., AramaOturumu, medya(), Metinleri sırayla seslendirir; sonunda bir işaret (mark) yollar., WebSocket

### Community 166 - "Sanal laboratuvar"
Cohesion: 0.15
Nodes (15): Laboratory(), Deney defteri ve paylaşım, Deneyler ve ölçümler, Laboratuvar testleri, Sanal laboratuvar, public.lab_reports(), public.lab_submissions, public (+7 more)

### Community 169 - "Header"
Cohesion: 0.18
Nodes (11): Header, fileId, flags, hops, last, magic, origin, seq (+3 more)

### Community 171 - "sx1278.cpp"
Cohesion: 0.38
Nodes (9): loraBegin(), loraReceive(), loraSend(), loraTimeOnAirMs(), rd(), wr(), xfer(), LoraConfig (+1 more)

### Community 172 - "summarize"
Cohesion: 0.13
Nodes (24): Bar(), TeacherPanel(), Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, basic(), constrained(), details(), gaps(), methodLines() (+16 more)

### Community 174 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.24
Nodes (15): 6. Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Ortak öğrenme hedefi, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Belirsiz yanıtları öğretmene iletme (+7 more)

### Community 179 - "pathlib"
Cohesion: 0.08
Nodes (29): Fill the SMS gateway fields of backend/.env.channels interactively. Values are…, Expose only provider callbacks on the tunnel port. The student API stays local., _fetch(), Türk İşaret Dili videoları için köprü. Güncel TİD Sözlüğü (Aile ve Sosyal…, video(), Entrypoint for the isolated Vercel deployment built by voice_release.py., create_app(), Voice-only origin. The public relay proves it has reached this machine before… (+21 more)

### Community 181 - "LoRa, OLED ve Bluetooth sürücülerinin derlenmesi"
Cohesion: 0.36
Nodes (6): block(), ror(), sha256(), ESP-IDF derleme ve yükleme, ESP-IDF esitai_lora projesi, LoRa, OLED ve Bluetooth sürücülerinin derlenmesi

### Community 182 - "Sunum demosu: çözülmüş testler ve beklenen sonuçlar"
Cohesion: 0.25
Nodes (7): Akış, Dosyalar, Ekipten gereken, Kâğıt okuma çıktısı, Sunum demosu: çözülmüş testler ve beklenen sonuçlar, Yeniden üretme, Öğrenciler

### Community 186 - "profiles.mjs"
Cohesion: 0.40
Nodes (4): ok(), plan, read(), settings

### Community 189 - "Pending"
Cohesion: 0.40
Nodes (5): Pending, at, data, len, used

### Community 190 - "rag_sorusunu_cevir"
Cohesion: 0.33
Nodes (6): kisa_mi(), rag_sorusunu_cevir(), SMS'e (Musa'nın kısa `soru_sms` metniyle de olabilir) ve telefona sığıyor mu?…, Temel'in /rag/baglam ornek_sorular öğesi (Musa 1.9 biçimi) -> asistanın soru…, test_rag_sorusu_cevrilir(), test_uzun_soru_kisa_sms_metniyle_alinir_cok_uzun_atlanir()

### Community 192 - "three"
Cohesion: 0.50
Nodes (4): three, dependencies, three, three

### Community 193 - "Seen"
Cohesion: 0.67
Nodes (3): Seen, origin, seq

## Knowledge Gaps
- **560 isolated node(s):** `extends`, `expo/tsconfig.base`, `strict`, `cache`, `SourceEditor` (+555 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **38 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `screens/booklets.tsx`, `workshop.ts`, `Teknoloji kararları ve paralel geliştirme`, `4.7 Yetkilendirme sistemi`, `public.my_courses`, `Temel`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `Çevrimdışı öncelikli çalışma planı`, `main.py`, `evaluation.ts`, `student.tsx`, `Sanal laboratuvar`, `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`, `20261219180000_radar.sql`, `summarize`, `Aşama 11. Cihazsız eğitim sistemi`, `src/index.ts`, `Aşama 15. Test ve optimizasyon`, `local-accounts.mjs`, `EşitAI`, `Aşama 12. Erişilebilir eğitim`, `lab-scene.tsx`, `materials.ts`, `bookletPDF`, `public.booklets`, `Bilgi haritasını paylaşma`, `test_paper.py`, `web-reader.mjs`, `Ekip yol haritası`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Why does `EşitAI` connect `EşitAI` to `Çevrimdışı öncelikli çalışma planı`, `Twilio ve Android SMS pilotu`, `Sanal laboratuvar`, `materials.ts`, `app/studio.tsx`, `web-reader.mjs`, `summarize`, `web-classes.mjs`, `Ekip yol haritası`, `access.ts`, `public.my_courses`, `page.tsx`, `bookletPDF`, `Hareketli QR ile çevrimdışı aktarım`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Why does `Twilio ve Android SMS pilotu` connect `Twilio ve Android SMS pilotu` to `channels.py`, `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`, `channel_assistant.py`, `access.py`, `Teknoloji kararları ve paralel geliştirme`, `pathlib`, `test_channels.py`, `EşitAI`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `extends`, `expo/tsconfig.base`, `strict` to the rest of the system?**
  _560 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.10795454545454546 - nodes in this community are weakly interconnected._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._