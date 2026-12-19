# Graph Report - .  (2026-12-20)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 3011 nodes · 7072 edges · 167 communities (129 shown, 38 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 273 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `14ab8910`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- screens/optical.tsx
- app/lab.tsx
- screens/booklets.tsx
- asistan/servis.py
- workshop.ts
- Uretici
- screens/optical-media.ts
- dependencies
- screens/studio.tsx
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
- assistant.ts
- Aşama 10. Eğitim Erişim Asistanı
- channels.py
- use-lab.ts
- browser-accounts.mjs
- start-supabase.mjs
- TK
- on_kontrol.py
- access.py
- json
- screens/knowledge-map.tsx
- public.shared_plans
- 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- student.tsx
- use-optical.ts
- devDependencies
- web-reader.mjs
- app/workshop.tsx
- tanilama_ve_ayrim.py
- radar.ts
- team_calls.py
- package.json
- public.booklets
- BaseModel
- Çevrimdışı öncelikli çalışma planı
- Aşama 12. Erişilebilir eğitim
- local-accounts.mjs
- guidance
- access.ts
- public.courses
- page.tsx
- screens/lab.tsx
- Aşama 11. Cihazsız eğitim sistemi
- dependencies
- library.ts
- expo-image-manipulator
- telefon_servis.py
- expo
- src/index.ts
- compilerOptions
- esitai_rag/llm.py
- lab-figure.ts
- web-materials.mjs
- voice_tutor.py
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- channel_assistant.py
- guvenlik.py
- optical.ts
- test_paper.py
- test_sms_asistani.py
- diyalog_uret.py
- TelefonAsistani
- screens/materials.tsx
- CardStore
- react
- web-classes.mjs
- Sunum demosu: çözülmüş testler ve beklenen sonuçlar
- SmsAsistani
- game-scene.tsx
- Hareketli QR ile çevrimdışı aktarım
- sms_asistani.py
- bookletPDF
- kesir_veri_uret.py
- 1.7 | Türkçe veri kaynakları
- knowledge.ts
- Receiver
- OpticalCamera
- EşitAI RAG servisi: büyük model (uygulama ve web asistanı)
- learning.ts
- materials.py
- metro.config.js
- web-screens.mjs
- channel_setup.py
- Belge servisi ve çevrimdışı kullanım
- public.visible_course_library
- test_team_calls.py
- web-workshop.mjs
- sms-telefon-asistani/README.md
- pathlib
- Fraction
- courses.ts
- OpticalCamera
- booklets.mjs
- EşitAI
- mobile/package.json
- radar.mjs
- 11.4 Çözülen kitapçığın fotoğrafını yükleme
- expo-document-picker
- skill-maps.mjs
- Ekip yol haritası
- mobile/tsconfig.json
- poll
- @react-three/fiber
- materials.ts
- re
- public.my_classrooms
- public.lab_reports
- 20261219150000_skill_maps.sql
- courses.mjs
- profiles.mjs
- local-env.mjs
- esitai-api
- art.ts
- expo
- expo-clipboard
- Odev
- expo-crypto
- BgeM3Embedder
- expo-camera
- expo-gl
- expo-secure-store
- @esitai/shared
- react-native-safe-area-context
- expo-file-system
- 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)
- post
- web-graphics.mjs
- expo-font
- @expo-google-fonts/plus-jakarta-sans
- expo-keep-awake
- expo-media-library
- expo-sharing
- expo-speech
- expo-sqlite
- expo-video
- calistir.sh
- lucide-react-native
- react-native
- @shopify/react-native-skia
- Protocol
- Request
- fixture
- parametrize
- Context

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
- `Assistant()` --uygulama kaydı--> `3.5 Yapay zekâ sohbet ekranı`  [EXTRACTED]
  apps/web/app/assistant.tsx → EsitAI-Ekip-Yol-Haritasi.md
- `read()` --uygulama kaydı--> `11.4 Çözülen kitapçığın fotoğrafını yükleme`  [EXTRACTED]
  apps/web/app/booklets.tsx → EsitAI-Ekip-Yol-Haritasi.md

## Import Cycles
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/library.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/reader.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 4-file cycle: `packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/evaluation.ts`
- 4-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 5-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 5-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`

## Communities (167 total, 38 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.11
Nodes (28): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+20 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 2 - "screens/optical.tsx"
Cohesion: 0.17
Nodes (19): c, nativeJournal(), Optical(), reader(), webJournal(), webSink(), Optical(), save() (+11 more)

### Community 3 - "app/lab.tsx"
Cohesion: 0.15
Nodes (17): Laboratory(), useGraphics(), useTurntable(), device, Laboratory(), Scene(), Canvas, assessment() (+9 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.14
Nodes (31): device, Props, s, Panel(), read(), Review(), b, p (+23 more)

### Community 5 - "asistan/servis.py"
Cohesion: 0.08
Nodes (25): Run a developer-only Gemini check with fixed examples and no telephony or user…, BackgroundTasks, hashlib, hmac, BellekDeposu, Oturum, SMS oturumları. Telefon numarası saklanmaz; yalnızca anahtarlı özeti (HMAC)…, asistan_sms() (+17 more)

### Community 6 - "workshop.ts"
Cohesion: 0.15
Nodes (26): add(), blend(), Contents, contentsText(), doses(), effectNames, emptyMass, fits() (+18 more)

### Community 7 - "Uretici"
Cohesion: 0.09
Nodes (6): ascii_sms(), ham(), SMS için Türkçe karakterleri sadeleştirir (GSM-7, 160 karakter)., yanlislar: [(cevap, yanılgı_kodu)]. Tekrar ve çakışma varsa None döner., Seçenekleri soru gövdesinde karışık sırayla yazar: 'a, b ve c'., Uretici

### Community 8 - "screens/optical-media.ts"
Cohesion: 0.12
Nodes (29): plugins, encoder, Local, media(), nativeOpenPqr(), nativePrepare(), nativeSink(), savePqr() (+21 more)

### Community 9 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, @esitai/shared, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react (+33 more)

### Community 10 - "screens/studio.tsx"
Cohesion: 0.09
Nodes (37): c, CourseCards(), Games(), GradePicker(), Library(), Overview(), Props, Shelf (+29 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.09
Nodes (22): BaglamSaglayici, DosyaEslemesi, kisa_mi(), OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, SMS'e (Musa'nın kısa `soru_sms` metniyle de olabilir) ve telefona sığıyor mu?…, SMS ve telefon için ortak: öğrenci bilgisi, ödevler ve oturum/arama başında… (+14 more)

### Community 12 - "scripts"
Cohesion: 0.04
Nodes (50): scripts, api, build:web, channels:api, channels:check, channels:init, channels:listen, channels:pilot (+42 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.10
Nodes (36): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o… (+28 more)

### Community 15 - "veri.py"
Cohesion: 0.13
Nodes (24): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, Belge, _ozet(), Ödevlerin ve vektör parçalarının SQLite deposu. Prototip için yerel SQLite…, Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, Metni değişmemiş belgeleri ayıklar; yeniden yüklemede boşuna embedding…, EşitAI RAG servisi: büyük modelin (uygulama ve web) bilgi tabanı ve öğretmen…, anlatim_belgeleri() (+16 more)

### Community 16 - "Depo"
Cohesion: 0.10
Nodes (19): Depo, date, ndarray, Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller., Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla…, Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu…, KokHashEmbedder, Testler için: kelime köklerini sabit boyutlu bir vektöre karma (hash) ile… (+11 more)

### Community 17 - "test_rag.py"
Cohesion: 0.05
Nodes (31): ascii_yap(), kisalt(), SMS'in GSM-7 ile 160 karaktere sığması için Türkçe harfleri sadeleştirir., Metni cümle sınırından keserek `sinir` karaktere indirir., Baglam, Bir öğrenci sorusu için modele verilecek bilgi paketi., Model yokken (ya da cevap sızdırdığında): öğretmenin kuralına uygun hazır cevap., BozukLLM (+23 more)

### Community 18 - "dependencies"
Cohesion: 0.07
Nodes (28): base64-js, mediabunny, @noble/hashes, dependencies, base64-js, mediabunny, @noble/hashes, pdf-lib (+20 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 20 - "demo_uret.py"
Cohesion: 0.10
Nodes (18): Random, cevapla(), kagit(), main(), Sunum demosu için örnek öğrenciler, çözülmüş ön-son testler ve beklenen…, Öğrencinin bu soruya verdiği cevap: (secenek_harfi, deger). Profildeki…, Kâğıda yazılan ifade. Açık uçlu yazan öğrenci doğru cevabı farklı geçerli…, Kâğıt okuma çıktısını zor duruma göre değiştirir. (okunan, guven, not,… (+10 more)

### Community 22 - "cevap_kontrol.py"
Cohesion: 0.14
Nodes (22): unicodedata, _bulunma(), deger_oku(), _devirli(), duzle(), esdeger_mi(), kesir_soz(), _payda_eki() (+14 more)

### Community 23 - "v1_soru_bankasi.py"
Cohesion: 0.10
Nodes (27): anlam(), bolunmus(), butunden(), cikar(), deger(), denetle(), denk(), k() (+19 more)

### Community 24 - "public.my_courses"
Cohesion: 0.27
Nodes (13): Ders, konu ve sınıfa atama, public.assign_course(), public.course_assignments, public.course_topics, public.courses, public.create_course(), public.my_courses(), public.class_members (+5 more)

### Community 25 - "test_channels.py"
Cohesion: 0.09
Nodes (32): call(), pin(), send(), setup(), sync(), test_adult_trial_consent_is_scoped_to_inbound_voice(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts() (+24 more)

### Community 26 - "assistant.ts"
Cohesion: 0.05
Nodes (89): Temel, Assistant(), c, c, Evaluation(), Loaded, Text(), Typography() (+81 more)

### Community 27 - "Aşama 10. Eğitim Erişim Asistanı"
Cohesion: 0.13
Nodes (32): 1. Eğitim Erişim Asistanı, Planlı telefon görüşmeleri, Uygulamada internetsiz SMS modu, Eğitim Erişim Asistanı, Birleşik öğrenme geçmişi, Planlı telefon görüşmeleri, Öğrenci ve veli onayı, Ortak telefonda öğrenci doğrulaması (+24 more)

### Community 28 - "channels.py"
Cohesion: 0.17
Nodes (20): student(), ask(), base(), deliver(), end(), BaseModel, post, SMSGate and Twilio adapters. No delivery occurs in the API process. (+12 more)

### Community 29 - "use-lab.ts"
Cohesion: 0.09
Nodes (36): Axis, comparison(), Control, decimal(), describeLab(), Experiment, feedback(), finish() (+28 more)

### Community 30 - "browser-accounts.mjs"
Cohesion: 0.19
Nodes (14): account(), email(), id, ios(), see(), tap(), iOS öğrenci profili eşitleme testi, dir (+6 more)

### Community 32 - "TK"
Cohesion: 0.09
Nodes (39): TK, cover, Kurulum, Ortak ders ve kayıt modeli, Servis sözleşmeleri, Web ve iOS simülatörü arasında eşitleme, Aşama 16. Hackathon hazırlığı, Aşama 2. Sistem mimarisi (+31 more)

### Community 33 - "on_kontrol.py"
Cohesion: 0.17
Nodes (16): degerlendir(), Degerlendirme, katla(), kesir_bul(), _ortak(), Öğrenci cevabını modelden önce kural tabanlı değerlendirir. Baseline'da model…, Sistem istemine eklenecek tek satırlık karar notu., Öğrenci mesajını soru bağlamında sınıflandırır. soru None ise yalnızca… (+8 more)

### Community 34 - "access.py"
Cohesion: 0.15
Nodes (36): access_reply(), blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event() (+28 more)

### Community 35 - "json"
Cohesion: 0.10
Nodes (21): collections, fractions, json, dosya_denetle(), main(), Path, Veri biçimi denetleyicisi (Musa'nın veri isteğindeki kurallar). Kullanım:…, 0.3 anlatım metinleri: her kazanım için üç ilgi alanı ve iki seviye. kazanım:… (+13 more)

### Community 36 - "screens/knowledge-map.tsx"
Cohesion: 0.17
Nodes (17): button(), c, font(), KnowledgeMap(), MapReview(), states, icons, MapReview() (+9 more)

### Community 37 - "public.shared_plans"
Cohesion: 0.54
Nodes (7): public.learning_profile(), public.learning_profiles, public.shared_plans(), public.update_shared_plan(), public.class_members, public.classrooms, public.profiles

### Community 38 - "7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)"
Cohesion: 0.12
Nodes (14): 7.1 Müfredat ve konu ilişkileri, 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf), 7.1 | Öğrenme çıktıları, 7.2 | Ön koşullar, Ekip için notlar, Harita, Kaynak, Sonraki adımlar (+6 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.11
Nodes (30): 2. Kişiselleştirilmiş Eğitim Asistanı, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, 9. Çevrimdışı öncelikli çalışma planı, Dinamik öğrenci profili, EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu, Problem (+22 more)

### Community 40 - "student.tsx"
Cohesion: 0.08
Nodes (34): Account(), c, client, Props, storage, cache, Classrooms(), s (+26 more)

### Community 41 - "use-optical.ts"
Cohesion: 0.17
Nodes (13): fixture(), source(), calibratedWidth(), Config, broadcast(), drawCodes(), Pixels, Playhead (+5 more)

### Community 42 - "devDependencies"
Cohesion: 0.11
Nodes (19): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode (+11 more)

### Community 43 - "web-reader.mjs"
Cohesion: 0.20
Nodes (9): Erişilebilirlik testleri, 15.3 Erişilebilirlik testleri, iOS sesli anlatım ve altyazı testi, iOS iki dilli erişilebilir ders testi, audit(), button(), errors, tap() (+1 more)

### Community 44 - "app/workshop.tsx"
Cohesion: 0.20
Nodes (14): covers, button(), Canvas, Stage(), svg(), Workshop(), WorkshopCard(), WorkshopState (+6 more)

### Community 45 - "tanilama_ve_ayrim.py"
Cohesion: 0.29
Nodes (11): ayrim_uygula(), _ciftler(), _kod_sira(), _madde(), Ön-son tanılama testleri ve eğitim / doğrulama / test ayrımı.…, Her kayda `ayrim` alanı ekler. Kazanım ve kaynak bazında %80 / %10 / %10;…, Aynı şablon ve zorlukta, daha önce kullanılmamış soru çiftleri seçer.…, _sira() (+3 more)

### Community 46 - "radar.ts"
Cohesion: 0.05
Nodes (84): controls(), RadarConsent(), RoomPanel(), s, TeacherPanel(), learnerStore, Bar(), RadarConsent() (+76 more)

### Community 47 - "team_calls.py"
Cohesion: 0.14
Nodes (25): digest(), Learning records for one assistant turn: feedback or result, then a new…, sms_rows(), valid_pin(), Action, call_status(), dial(), provider() (+17 more)

### Community 48 - "package.json"
Cohesion: 0.20
Nodes (9): three, dependencies, three, name, private, workspaces, apps/*, packages/* (+1 more)

### Community 49 - "public.booklets"
Cohesion: 0.29
Nodes (8): useBookHistory(), public.booklets, public.my_booklets(), public.paper_learners, public, public.class_members, public.classrooms, 11.7 Sonuçları öğrenci profiline aktarma

### Community 52 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.10
Nodes (25): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+17 more)

### Community 53 - "Aşama 12. Erişilebilir eğitim"
Cohesion: 0.13
Nodes (24): LessonPanel(), img(), Student(), Guide(), 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz, Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz (+16 more)

### Community 54 - "local-accounts.mjs"
Cohesion: 0.22
Nodes (9): 15.4 Güvenlik testleri, post, account(), client(), env, args, material, ok() (+1 more)

### Community 55 - "guidance"
Cohesion: 0.20
Nodes (11): guide(), pack(), BaseModel, post, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally., get (+3 more)

### Community 56 - "access.ts"
Cohesion: 0.08
Nodes (41): direct(), EsitSmsModule, inbox, missed(), shares, Access(), c, device (+33 more)

### Community 58 - "page.tsx"
Cohesion: 0.08
Nodes (24): client, cache, Courses(), MaterialReader, Props, SourceEditor, Assistant, Classrooms (+16 more)

### Community 59 - "screens/lab.tsx"
Cohesion: 0.17
Nodes (16): covers, LabCanvas(), useTurntable(), device, s, Scene(), s, Stage() (+8 more)

### Community 60 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.12
Nodes (31): 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 6. Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Ortak öğrenme hedefi (+23 more)

### Community 61 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, expo-asset, expo-image-picker, expo-sms, react-native-svg, react-native-url-polyfill, expo-asset, expo-image-picker (+3 more)

### Community 62 - "library.ts"
Cohesion: 0.15
Nodes (23): Course, coursesFor(), curriculum, gradeLevel(), grades, Item, [M, F, T, E, S, K, H, I], plan (+15 more)

### Community 64 - "telefon_servis.py"
Cohesion: 0.05
Nodes (54): asyncio, base64, io, numpy, os, AkisSeyreltici, _alcak_geciren(), Bolutleyici (+46 more)

### Community 65 - "expo"
Cohesion: 0.22
Nodes (8): intentFilters, expo, android, name, scheme, slug, userInterfaceStyle, version

### Community 66 - "src/index.ts"
Cohesion: 0.10
Nodes (36): Props, ReaderSettings(), s, speaker, ui(), ReaderSettings(), speaker, boot() (+28 more)

### Community 67 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 68 - "esitai_rag/llm.py"
Cohesion: 0.11
Nodes (14): ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının…, varsayilan_servis(), _env_dosyasi(), LLM, OpenAIUyumluLLM, ortamdan_llm(), OpenAI uyumlu sohbet istemcisi. Aynı istemci; yerelde Ollama…, Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri… (+6 more)

### Community 69 - "lab-figure.ts"
Cohesion: 0.21
Nodes (15): Sanal Laboratuvar, diagram(), sun(), times(), useFrameTime(), measure(), Run, values() (+7 more)

### Community 70 - "web-materials.mjs"
Cohesion: 0.33
Nodes (9): SourceEditor(), send(), test_convert(), test_invalid(), test_scanned_and_encrypted(), Kaynaktan kişiselleştirilmiş ders, Kesirler örnek dosyası DOCX, Kesirler örnek dosyası PDF (+1 more)

### Community 71 - "voice_tutor.py"
Cohesion: 0.24
Nodes (10): chunks(), explanation(), generate(), lessons(), local_model(), Question-first telephone tutoring, using the team's local model and lesson bank., Reply, sensitive() (+2 more)

### Community 72 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.27
Nodes (9): Form(), KnowledgeMap(), Hesap testleri, Kabul testi, Kişisel bilgi haritası, 15.8 Uçtan uca öğrenci ve öğretmen senaryoları, iOS hesap testi, iOS kişisel bilgi haritası testi (+1 more)

### Community 73 - "channel_assistant.py"
Cohesion: 0.20
Nodes (12): Düz SMS ve arama asistanı bağlantısı, context(), engines(), question(), Bridge to the team's local SMS and telephone dialogue engines, without a second…, One assistant turn, with the learning record the app and teacher need., sms_reply(), sms_turn() (+4 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.12
Nodes (24): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67). (+16 more)

### Community 75 - "optical.ts"
Cohesion: 0.24
Nodes (14): binaryPacket(), checksum(), crc(), crcTable, Equation, Ext, extensions, fountain() (+6 more)

### Community 76 - "test_paper.py"
Cohesion: 0.20
Nodes (17): local_auth(), require_role(), align(), digit_choice(), normalized(), post, In-memory reader for EşitAI's second A4 page. No automatic grade writes., scan() (+9 more)

### Community 77 - "test_sms_asistani.py"
Cohesion: 0.12
Nodes (31): Cozum, KapaliModel, SMS asistanı testleri: python -m pytest testler -q, SahteModel, _soruya_getir(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla() (+23 more)

### Community 78 - "diyalog_uret.py"
Cohesion: 0.26
Nodes (13): Kural tabanlı eğitim diyalogları v1, diyalog(), gecerli_mi(), ilk_cumle(), ipucu_yanlis(), main(), ms_ogr(), ogrenci_cevabi() (+5 more)

### Community 79 - "TelefonAsistani"
Cohesion: 0.21
Nodes (6): Arama, Bağlam burada BİR KEZ çekilir: öğrenci bilgisi (TK), soru planı (RAG + banka),…, Telefonda okunacak soru: şıklar kısa, sayılar TTS'te sözle okunur., ses_soru_metni(), SesYaniti, TelefonAsistani

### Community 80 - "screens/materials.tsx"
Cohesion: 0.16
Nodes (19): c, elements(), Layout, MaterialReader(), SourceEditor(), speech, MaterialReader(), speech (+11 more)

### Community 81 - "CardStore"
Cohesion: 0.27
Nodes (5): CardReceiver, CardStore, Context, Intent, BroadcastReceiver

### Community 83 - "web-classes.mjs"
Cohesion: 0.22
Nodes (8): Sınıf oluşturma ve katılım, iOS sınıf oluşturma ve kodla katılım, env, id, ios(), password, register(), tap()

### Community 84 - "Sunum demosu: çözülmüş testler ve beklenen sonuçlar"
Cohesion: 0.18
Nodes (10): oneriler(), Ön testten sonra önerilen çalışma: önce ön koşullar, sonra destek gereken,…, Akış, Dosyalar, Ekipten gereken, Kâğıt okuma çıktısı, Puanlama kuralları, Sunum demosu: çözülmüş testler ve beklenen sonuçlar (+2 more)

### Community 85 - "SmsAsistani"
Cohesion: 0.19
Nodes (7): main(), numara_ozeti(), ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı)., Önce çözülmemiş, kolaydan zora. TK'nin bilgi haritası bağlanınca burası…, Oturum başında bir kez: öğrenci bilgisi (TK) + RAG'dan uygun sorular + yerel…, SmsAsistani, Yanit

### Community 86 - "game-scene.tsx"
Cohesion: 0.07
Nodes (45): GameCanvas(), Viewport(), Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli, Serbest düşüş kapak görseli, Yaprak ve ışık kapak görseli (+37 more)

### Community 87 - "Hareketli QR ile çevrimdışı aktarım"
Cohesion: 0.31
Nodes (7): Sınıfta çevrimdışı medya dağıtımı, EA1 paket biçimi, Hareketli QR ile çevrimdışı aktarım, errors, pqr(), press(), student()

### Community 88 - "sms_asistani.py"
Cohesion: 0.07
Nodes (30): dataclasses, Exception, logging, Temel'in RAG servisine ve TK'nin öğrenci eşlemesine bağlantı. 1. Öğrenci…, Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın…, EşitAI SMS (10.2) ve telefon (10.3) erişim asistanı çekirdeği., _env_dosyasi(), ModelHatasi (+22 more)

### Community 89 - "bookletPDF"
Cohesion: 0.24
Nodes (11): Booklets(), Booklets(), device, Örnek kitapçık ve yanıt sayfası, Manrope yazı tipi lisansı, bookletPDF(), Cihazsız eğitim ve çalışma kitapçıkları, Kitapçık kurulumu ve testleri (+3 more)

### Community 90 - "kesir_veri_uret.py"
Cohesion: 0.12
Nodes (22): Kayıt alanları, acik_uclu_ekle(), cevap_bicimi(), ek(), kabul_listesi(), latex_duz(), mai_cek(), mai_donustur() (+14 more)

### Community 91 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.12
Nodes (15): 1.7 İki asistan için Türkçe veri kaynaklarını, lisansları ve kullanım izinlerini listeleme, 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi (+7 more)

### Community 92 - "knowledge.ts"
Cohesion: 0.20
Nodes (16): add(), analyze(), Assessment, byQuestion, Check, collect(), dependsOn(), Evidence (+8 more)

### Community 94 - "OpticalCamera"
Cohesion: 0.07
Nodes (23): AppContext, EsitSmsModule, Context, Intent, EsitVideoModule, Module, EsitVideoModule, OpticalCamera (+15 more)

### Community 95 - "EşitAI RAG servisi: büyük model (uygulama ve web asistanı)"
Cohesion: 0.15
Nodes (9): Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar (+1 more)

### Community 96 - "learning.ts"
Cohesion: 0.13
Nodes (34): Choices(), LearnerProfile(), s, size(), Choices(), LearnerProfile(), SharedPlans(), Scores (+26 more)

### Community 97 - "materials.py"
Cohesion: 0.33
Nodes (8): convert(), extract(), office(), paragraphs(), pdf(), post, Read text only. Uploaded documents are never written to a file., 9.1 PDF ve belge yükleme

### Community 99 - "web-screens.mjs"
Cohesion: 0.20
Nodes (11): Test ve optimizasyon, Yerel doğrulama, 3.7 Mobil ve masaüstü uyumluluğu, client(), config, signup(), errors, inspect() (+3 more)

### Community 100 - "channel_setup.py"
Cohesion: 0.29
Nodes (6): argparse, add_pilot(), Local pilot configuration. Never print credentials, phone numbers or PINs., pin_hash(), secrets, urllib_parse

### Community 101 - "Belge servisi ve çevrimdışı kullanım"
Cohesion: 0.40
Nodes (5): library, Belge servisi ve çevrimdışı kullanım, seq, public.create_material_course(), public.my_courses()

### Community 102 - "public.visible_course_library"
Cohesion: 0.33
Nodes (8): public.class_members, public.classrooms, public.course_assignments, public.course_topics, public.courses, public.profiles, public.assign_student_homework(), public.visible_course_library()

### Community 103 - "test_team_calls.py"
Cohesion: 0.22
Nodes (19): action(), live_call(), next_url(), proxy(), parametrize, test_homework_scoped_to_team_student(), test_manual_call_retries_status_and_callback(), test_only_team_can_reveal_pin() (+11 more)

### Community 104 - "web-workshop.mjs"
Cohesion: 0.50
Nodes (3): click(), errors, open()

### Community 105 - "sms-telefon-asistani/README.md"
Cohesion: 0.11
Nodes (15): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+7 more)

### Community 106 - "pathlib"
Cohesion: 0.09
Nodes (20): Fill the SMS gateway fields of backend/.env.channels interactively. Values are…, ask(), load_env(), one_line(), Gemini API client (OpenAI-compatible endpoint) for the app's assistants.…, Read KEY=value lines from the repo-root .env without overriding real env vars.…, One chat turn. Returns None on any failure so callers fall back to samples., SMS cards keep the message on one line; cut at a sentence end when possible. (+12 more)

### Community 107 - "Fraction"
Cohesion: 0.12
Nodes (13): deger(), devirli(), dogrula(), dolgu_secenek(), kesir(), ondalik(), Fraction, Şablon sorularında cevapları bağımsız olarak yeniden hesaplar. (+5 more)

### Community 108 - "courses.ts"
Cohesion: 0.19
Nodes (13): Library(), blank(), Course, CourseCache, Library, Mode, Room, useCourses() (+5 more)

### Community 109 - "OpticalCamera"
Cohesion: 0.31
Nodes (5): ExpoView, OpticalCamera, Image, InputImage, Rect

### Community 110 - "booklets.mjs"
Cohesion: 0.25
Nodes (8): room(), answers, args, desk(), mine(), ok(), paper, share()

### Community 111 - "EşitAI"
Cohesion: 0.10
Nodes (31): SMS geçidi olarak Android telefon, Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, 10. Teknoloji kararları ve paralel geliştirme, Henüz seçilmemiş hizmetler, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon, Android SMS geçidi (+23 more)

### Community 112 - "mobile/package.json"
Cohesion: 0.29
Nodes (6): main, name, private, scripts, start, version

### Community 113 - "radar.mjs"
Cohesion: 0.31
Nodes (9): args, change(), deny(), first(), join(), ok(), post, read() (+1 more)

### Community 114 - "11.4 Çözülen kitapçığın fotoğrafını yükleme"
Cohesion: 0.40
Nodes (5): Panel(), pick(), Review(), ui(), 11.4 Çözülen kitapçığın fotoğrafını yükleme

### Community 116 - "skill-maps.mjs"
Cohesion: 0.25
Nodes (4): args, edit, marks, settings

### Community 117 - "Ekip yol haritası"
Cohesion: 0.18
Nodes (16): Musa, Graphify, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Pilot kapsamı ve roller (+8 more)

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 119 - "poll"
Cohesion: 0.22
Nodes (10): files, hash, paths, canPoll(), poll(), setForeground(), useLearning(), Ağ ve eşitleme ölçümleri (+2 more)

### Community 121 - "materials.ts"
Cohesion: 0.17
Nodes (21): material, topic, Question, activities, draftFrom(), extractFile(), Extraction, fractionIndex() (+13 more)

### Community 123 - "re"
Cohesion: 0.07
Nodes (32): re, calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve… (+24 more)

### Community 124 - "public.my_classrooms"
Cohesion: 0.62
Nodes (6): public.class_members, public.classrooms, public.create_classroom(), public.join_classroom(), public.my_classrooms(), public.profiles

### Community 125 - "public.lab_reports"
Cohesion: 0.29
Nodes (7): restoreLab(), Deney defteri ve paylaşım, public.lab_reports(), public.lab_submissions, public, public.classrooms, public.profiles

### Community 126 - "20261219150000_skill_maps.sql"
Cohesion: 0.33
Nodes (6): public.clear_skill_map, public.learning_profiles, on_class_exit, on_plan_share_change, public.skill_maps, public.classrooms

### Community 127 - "courses.mjs"
Cohesion: 0.22
Nodes (7): 4.7 Yetkilendirme sistemi, args, homework, list(), ok(), [room], topics

### Community 128 - "profiles.mjs"
Cohesion: 0.40
Nodes (4): ok(), plan, read(), settings

### Community 134 - "art.ts"
Cohesion: 0.18
Nodes (5): metadata, art, levels, mark, sectors

### Community 137 - "Odev"
Cohesion: 0.22
Nodes (9): Odev, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı., parcala(), Metni paragraf sınırlarını koruyarak yaklaşık `hedef` karakterlik parçalara…, date, Öğretmenin kaynağı: ödev ya da özel konu anlatımı (başlık + metin) ve isteğe…, SMS ve sesli özetler ödev yüklenirken bir kez hazırlanır. GSM-7 çevirisi ve son…, _tarih_yazisi() (+1 more)

### Community 139 - "BgeM3Embedder"
Cohesion: 0.25
Nodes (4): BgeM3Embedder, ndarray, Metinleri birim uzunluklu float32 vektörlere çevirir (satır başına bir metin)., BAAI/bge-m3: çok dilli, Türkçeyi destekler, 1024 boyutlu vektör üretir.

### Community 146 - "1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)"
Cohesion: 0.12
Nodes (16): 0.2'de eklenen yanılgı kodları, 0.3'te neler değişti, 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf), Bulunan sorun: Matematik.ai'de 6. sınıf kodları, Kaynaklar, Küme ayrımı, Nasıl doğrulandı, Sonraki adımlar (+8 more)

### Community 148 - "web-graphics.mjs"
Cohesion: 0.67
Nodes (3): checkpoint(), errors, open()

### Community 157 - "calistir.sh"
Cohesion: 0.50
Nodes (3): HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

## Knowledge Gaps
- **476 isolated node(s):** `extends`, `expo/tsconfig.base`, `strict`, `icons`, `cache` (+471 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **38 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `app/lab.tsx`, `screens/booklets.tsx`, `public.my_courses`, `assistant.ts`, `Aşama 10. Eğitim Erişim Asistanı`, `access.py`, `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`, `web-reader.mjs`, `radar.ts`, `public.booklets`, `Çevrimdışı öncelikli çalışma planı`, `Aşama 12. Erişilebilir eğitim`, `local-accounts.mjs`, `Aşama 11. Cihazsız eğitim sistemi`, `src/index.ts`, `lab-figure.ts`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `test_paper.py`, `screens/materials.tsx`, `bookletPDF`, `materials.py`, `web-screens.mjs`, `EşitAI`, `11.4 Çözülen kitapçığın fotoğrafını yükleme`, `Ekip yol haritası`, `poll`, `materials.ts`, `courses.mjs`?**
  _High betweenness centrality (0.148) - this node is a cross-community bridge._
- **Why does `EşitAI` connect `EşitAI` to `TK`, `src/index.ts`, `app/lab.tsx`, `web-screens.mjs`, `web-materials.mjs`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `radar.ts`, `screens/materials.tsx`, `web-classes.mjs`, `library.ts`, `Ekip yol haritası`, `Hareketli QR ile çevrimdışı aktarım`, `access.ts`, `bookletPDF`, `assistant.ts`, `public.my_courses`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Why does `Twilio ve Android SMS pilotu` connect `EşitAI` to `channel_setup.py`, `channel_assistant.py`, `test_channels.py`, `Aşama 10. Eğitim Erişim Asistanı`, `channels.py`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `extends`, `expo/tsconfig.base`, `strict` to the rest of the system?**
  _476 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.10795454545454546 - nodes in this community are weakly interconnected._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._