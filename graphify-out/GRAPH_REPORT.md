# Graph Report - .  (2026-12-19)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2876 nodes · 6705 edges · 149 communities (121 shown, 28 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 273 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f353869d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- uygulama_olustur
- EşitAI | Ekip yol haritası
- test_paper.py
- Sanal laboratuvar
- knowledge.ts
- asistan/servis.py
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
- public.my_courses
- test_channels.py
- assistant.ts
- Aşama 10. Eğitim Erişim Asistanı
- telefon_servis.py
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- start-supabase.mjs
- TK
- screens/workshop.tsx
- access.py
- v1_hazirla.py
- student.tsx
- public.shared_plans
- Ekip yol haritası
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- screens/knowledge-map.tsx
- account.ts
- devDependencies
- 1.9-ders-soru-ornekleri.md
- app/lab.tsx
- tanilama_ve_ayrim.py
- radar.ts
- channels.py
- package.json
- public.booklets
- BaseModel
- Çevrimdışı öncelikli çalışma planı
- 20261219150000_skill_maps.sql
- local-accounts.mjs
- lab.py
- screens/access.tsx
- public.courses
- materials.py
- tts.py
- Aşama 11. Cihazsız eğitim sistemi
- dependencies
- screens/studio.tsx
- expo-image-manipulator
- api.py
- expo
- page.tsx
- compilerOptions
- BellekDeposu
- lab-figure.ts
- skill-maps.mjs
- channel_assistant.py
- materials.ts
- web/package.json
- guvenlik.py
- public.lab_reports
- model_istemci.py
- kesir_anlatim_ekle.py
- EsitSmsModule
- test_sms_asistani.py
- 11.4 Çözülen kitapçığın fotoğrafını yükleme
- src/index.ts
- react
- @expo-google-fonts/plus-jakarta-sans
- Kaynaktan kişiselleştirilmiş ders
- sms_asistani.py
- game-scene.tsx
- Belge servisi ve çevrimdışı kullanım
- telefon_asistani.py
- expo-file-system
- kesir_veri_uret.py
- 1.7 | Türkçe veri kaynakları
- Baglam
- expo-crypto
- EsitVideoModule
- OgretmenSorusu
- learning.ts
- bookletPDF
- metro.config.js
- profiles.mjs
- 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)
- expo-image-picker
- fixture
- test_team_calls.py
- parametrize
- sms-telefon-asistani/README.md
- backend/llm.py
- Fraction
- courses.ts
- OpticalCamera
- radar.mjs
- EşitAI
- mobile/package.json
- veri_hazirla.py
- test_telefon.py
- expo-document-picker
- poll
- analyze
- mobile/tsconfig.json
- @react-three/fiber
- screens/materials.tsx
- baseline.py
- puanla.py
- courses.mjs
- react-native-svg
- local-env.mjs
- esitai-api
- art.ts
- Aşama 15. Test ve optimizasyon
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- Odev
- Aşama 12. Erişilebilir eğitim
- .kodla
- HF
- LlamaCpp
- OpenAIUyumlu
- @esitai/shared
- Referans
- 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)
- post
- booklets.mjs
- app/classrooms.tsx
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
- `public.clear_skill_map()` --paylaşımı kaldırma--> `Bilgi haritasını paylaşma`  [EXTRACTED]
  supabase/migrations/20261219150000_skill_maps.sql → README.md
- `Puanlama kuralları` --references--> `sms()`  [INFERRED]
  veri/demo/README.md → backend/channels.py
- `Ham diyalog dosyaları buraya` --references--> `sms()`  [INFERRED]
  veri/v1/ham/BENIOKU.md → backend/channels.py
- `Kayıt alanları` --references--> `sms()`  [INFERRED]
  veri/1.9-ders-soru-ornekleri.md → backend/channels.py
- `EsitSmsModule` --uygulama kaydı--> `10.10 Android SMS izinlerini ve Google Play uygunluğunu gerçek cihaz prototipiyle değerlendirme`  [EXTRACTED]
  apps/mobile/modules/esit-sms/android/src/main/java/expo/modules/esitsms/EsitSmsModule.kt → EsitAI-Ekip-Yol-Haritasi.md

## Import Cycles
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/reader.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/library.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/evaluation.ts`
- 4-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 5-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 5-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`

## Communities (149 total, 28 thin omitted)

### Community 0 - "uygulama_olustur"
Cohesion: 0.13
Nodes (19): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), _kaynak(), KaynakCikti (+11 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 2 - "test_paper.py"
Cohesion: 0.19
Nodes (18): local_auth(), require_role(), student(), align(), digit_choice(), normalized(), post, In-memory reader for EşitAI's second A4 page. No automatic grade writes. (+10 more)

### Community 3 - "Sanal laboratuvar"
Cohesion: 0.18
Nodes (15): GameCanvas(), LabCanvas(), Laboratory(), Laboratory(), assessment(), dateLabel(), reportLine(), useLab() (+7 more)

### Community 4 - "knowledge.ts"
Cohesion: 0.14
Nodes (32): device, Props, s, Panel(), Review(), b, p, Book (+24 more)

### Community 5 - "asistan/servis.py"
Cohesion: 0.11
Nodes (22): Run a developer-only Gemini check with fixed examples and no telephony or user…, BackgroundTasks, os, asistan_sms(), imza_dogru(), _isle_ve_gonder(), OgrenciGirdi, BaseModel (+14 more)

### Community 6 - "workshop.ts"
Cohesion: 0.13
Nodes (28): restoreLab(), Action, WorkshopState, add(), blend(), Contents, contentsText(), doses() (+20 more)

### Community 7 - "Uretici"
Cohesion: 0.09
Nodes (6): ascii_sms(), ham(), SMS için Türkçe karakterleri sadeleştirir (GSM-7, 160 karakter)., yanlislar: [(cevap, yanılgı_kodu)]. Tekrar ve çakışma varsa None döner., Seçenekleri soru gövdesinde karışık sırayla yazar: 'a, b ve c'., Uretici

### Community 8 - "optical.ts"
Cohesion: 0.07
Nodes (55): c, encoder, Local, media(), nativePrepare(), nativeSink(), Optical(), Optical() (+47 more)

### Community 9 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react, react-dom (+15 more)

### Community 10 - "team_calls.py"
Cohesion: 0.19
Nodes (20): valid_pin(), Action, call_status(), dial(), provider(), BaseModel, post, Request (+12 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.09
Nodes (22): BaglamSaglayici, DosyaEslemesi, kisa_mi(), OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, SMS'e (Musa'nın kısa `soru_sms` metniyle de olabilir) ve telefona sığıyor mu?…, SMS ve telefon için ortak: öğrenci bilgisi, ödevler ve oturum/arama başında… (+14 more)

### Community 12 - "scripts"
Cohesion: 0.04
Nodes (50): scripts, api, build:web, channels:api, channels:check, channels:init, channels:listen, channels:pilot (+42 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.11
Nodes (34): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o… (+26 more)

### Community 15 - "veri.py"
Cohesion: 0.08
Nodes (35): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının…, varsayilan_servis(), Ödevlerin ve vektör parçalarının SQLite deposu. Prototip için yerel SQLite…, BgeM3Embedder, Embedding modelleri. Gerçek kullanımda bge-m3, testlerde hızlı ve deterministik…, BAAI/bge-m3: çok dilli, Türkçeyi destekler, 1024 boyutlu vektör üretir., anlatim_belgeleri() (+27 more)

### Community 16 - "Depo"
Cohesion: 0.09
Nodes (21): Belge, Depo, _ozet(), date, ndarray, Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller., Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla… (+13 more)

### Community 17 - "test_rag.py"
Cohesion: 0.05
Nodes (25): ascii_yap(), kisalt(), SMS'in GSM-7 ile 160 karaktere sığması için Türkçe harfleri sadeleştirir., Metni cümle sınırından keserek `sinir` karaktere indirir., BozukLLM, istemci(), _jsonl(), _llm_sunucusu() (+17 more)

### Community 18 - "dependencies"
Cohesion: 0.07
Nodes (28): base64-js, mediabunny, @noble/hashes, dependencies, base64-js, mediabunny, @noble/hashes, pdf-lib (+20 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 20 - "demo_uret.py"
Cohesion: 0.07
Nodes (28): Random, cevapla(), kagit(), main(), oneriler(), Sunum demosu için örnek öğrenciler, çözülmüş ön-son testler ve beklenen…, Ön testten sonra önerilen çalışma: önce ön koşullar, sonra destek gereken,…, Öğrencinin bu soruya verdiği cevap: (secenek_harfi, deger). Profildeki… (+20 more)

### Community 22 - "cevap_kontrol.py"
Cohesion: 0.11
Nodes (28): Kayıt alanları, _bulunma(), deger_oku(), _devirli(), duzle(), esdeger_mi(), kesir_soz(), _payda_eki() (+20 more)

### Community 23 - "v1_soru_bankasi.py"
Cohesion: 0.10
Nodes (27): anlam(), bolunmus(), butunden(), cikar(), deger(), denetle(), denk(), k() (+19 more)

### Community 24 - "public.my_courses"
Cohesion: 0.27
Nodes (13): Ders, konu ve sınıfa atama, public.assign_course(), public.course_assignments, public.course_topics, public.courses, public.create_course(), public.my_courses(), public.class_members (+5 more)

### Community 25 - "test_channels.py"
Cohesion: 0.09
Nodes (29): call(), pin(), fixture, parametrize, send(), setup(), sync(), test_adult_trial_consent_is_scoped_to_inbound_voice() (+21 more)

### Community 26 - "assistant.ts"
Cohesion: 0.06
Nodes (89): Temel, Assistant(), c, c, Evaluation(), Assistant(), icons, Evaluation() (+81 more)

### Community 27 - "Aşama 10. Eğitim Erişim Asistanı"
Cohesion: 0.14
Nodes (30): Access(), 1. Eğitim Erişim Asistanı, Planlı telefon görüşmeleri, Uygulamada internetsiz SMS modu, Eğitim Erişim Asistanı, Birleşik öğrenme geçmişi, Planlı telefon görüşmeleri, Öğrenci ve veli onayı (+22 more)

### Community 28 - "telefon_servis.py"
Cohesion: 0.07
Nodes (30): argparse, asyncio, Voice-only origin. The public relay proves it has reached this machine before…, base64, io, numpy, Bolutleyici, mulaw_coz() (+22 more)

### Community 29 - "use-lab.ts"
Cohesion: 0.11
Nodes (34): Axis, comparison(), Control, decimal(), describeLab(), Experiment, feedback(), finish() (+26 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.05
Nodes (48): Erişilebilirlik testleri, Sınıf oluşturma ve katılım, Test ve optimizasyon, Yerel doğrulama, 15.1 Fonksiyonel testler, 15.2 Yapay zekâ doğruluk testleri, 15.3 Erişilebilirlik testleri, 15.8 Uçtan uca öğrenci ve öğretmen senaryoları (+40 more)

### Community 32 - "TK"
Cohesion: 0.11
Nodes (33): TK, 2. Kişiselleştirilmiş Eğitim Asistanı, Dinamik öğrenci profili, Ortak telefonda öğrenci doğrulaması, Dinamik öğrenci profili, Kurulum, Web ve iOS simülatörü arasında eşitleme, Aşama 16. Hackathon hazırlığı (+25 more)

### Community 33 - "screens/workshop.tsx"
Cohesion: 0.26
Nodes (11): useTurntable(), Scene(), s, Stage(), benchDrawing(), repeat(), star(), svg() (+3 more)

### Community 34 - "access.py"
Cohesion: 0.12
Nodes (31): access_reply(), blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event() (+23 more)

### Community 35 - "v1_hazirla.py"
Cohesion: 0.38
Nodes (9): bol(), cumle_sayisi(), denetle(), main(), oku(), ozet(), Path, EşitAI veri v1 | Diyalogları denetler, kümelere ayırır ve SURUM.md'yi yazar… (+1 more)

### Community 36 - "student.tsx"
Cohesion: 0.10
Nodes (30): Account(), c, client, Props, storage, cache, Classrooms(), s (+22 more)

### Community 37 - "public.shared_plans"
Cohesion: 0.54
Nodes (7): public.learning_profile(), public.learning_profiles, public.shared_plans(), public.update_shared_plan(), public.class_members, public.classrooms, public.profiles

### Community 38 - "Ekip yol haritası"
Cohesion: 0.17
Nodes (16): Musa, Graphify, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Pilot kapsamı ve roller (+8 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.16
Nodes (20): 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, 9. Çevrimdışı öncelikli çalışma planı, EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu, Problem, Projenin Temel Farkı, Slogan (+12 more)

### Community 40 - "screens/knowledge-map.tsx"
Cohesion: 0.16
Nodes (22): button(), c, font(), KnowledgeMap(), MapReview(), states, icons, KnowledgeMap() (+14 more)

### Community 41 - "account.ts"
Cohesion: 0.09
Nodes (21): Account(), AccountDialog(), cache, Courses(), MaterialReader, Props, SourceEditor, auth.users (+13 more)

### Community 42 - "devDependencies"
Cohesion: 0.11
Nodes (19): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode (+11 more)

### Community 43 - "1.9-ders-soru-ornekleri.md"
Cohesion: 0.18
Nodes (8): 1.9 Sınıf ve kazanıma göre ders, soru, çözüm ve yanlış cevap örnekleri toplama, 7.1 Müfredat ve konu ilişkileri, Bilgi haritası: öğretmen onay listesi, Bilinen eksikler, Dosyalar, Düzeltme yaparken, EşitAI veri v1 — sürüm notu, İçerik

### Community 44 - "app/lab.tsx"
Cohesion: 0.13
Nodes (19): Workshop(), useGraphics(), useTurntable(), device, Scene(), Canvas, button(), Canvas (+11 more)

### Community 45 - "tanilama_ve_ayrim.py"
Cohesion: 0.29
Nodes (11): ayrim_uygula(), _ciftler(), _kod_sira(), _madde(), Ön-son tanılama testleri ve eğitim / doğrulama / test ayrımı.…, Her kayda `ayrim` alanı ekler. Kazanım ve kaynak bazında %80 / %10 / %10;…, Aynı şablon ve zorlukta, daha önce kullanılmamış soru çiftleri seçer.…, _sira() (+3 more)

### Community 46 - "radar.ts"
Cohesion: 0.05
Nodes (81): controls(), RadarConsent(), RoomPanel(), s, TeacherPanel(), Bar(), RadarConsent(), RoomPanel() (+73 more)

### Community 47 - "channels.py"
Cohesion: 0.18
Nodes (25): ask(), base(), deliver(), dialogue(), digest(), end(), prepare_sms(), BaseModel (+17 more)

### Community 48 - "package.json"
Cohesion: 0.22
Nodes (8): dependencies, three, name, private, workspaces, apps/*, packages/*, three

### Community 49 - "public.booklets"
Cohesion: 0.23
Nodes (10): useBookHistory(), public.book_desk(), public.booklets, public.my_booklets(), public.paper_learners, public, public.class_members, public.classrooms (+2 more)

### Community 52 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.06
Nodes (36): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+28 more)

### Community 53 - "20261219150000_skill_maps.sql"
Cohesion: 0.25
Nodes (8): public.clear_skill_map, public.learning_profiles, on_class_exit, on_plan_share_change, public.clear_skill_map(), public.skill_map(), public.skill_maps, public.classrooms

### Community 54 - "local-accounts.mjs"
Cohesion: 0.22
Nodes (9): 15.4 Güvenlik testleri, post, account(), client(), env, args, material, ok() (+1 more)

### Community 55 - "lab.py"
Cohesion: 0.22
Nodes (10): guide(), pack(), BaseModel, post, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally., get (+2 more)

### Community 56 - "screens/access.tsx"
Cohesion: 0.11
Nodes (28): direct(), EsitSmsModule, inbox, c, device, useStudentAccess(), Access(), device (+20 more)

### Community 58 - "materials.py"
Cohesion: 0.39
Nodes (7): convert(), extract(), office(), paragraphs(), pdf(), post, Read text only. Uploaded documents are never written to a file.

### Community 59 - "tts.py"
Cohesion: 0.09
Nodes (24): AkisSeyreltici, _alcak_geciren(), mulaw_kodla(), float32 [-1, 1] -> μ-law baytları (G.711)., Kaiser pencereli sinc alçak geçiren FIR. kesim: Nyquist'e oranla (0-1)., Örtüşmesiz (anti-aliasing) yeniden örnekleme: L katı ara örnek, FIR süzgeç, M…, Akış hâlinde gelen parçalar için durumlu tam sayı oranlı aşağı örnekleme (ör.…, yeniden_ornekle() (+16 more)

### Community 60 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.24
Nodes (15): 6. Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Ortak öğrenme hedefi, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Belirsiz yanıtları öğretmene iletme (+7 more)

### Community 61 - "dependencies"
Cohesion: 0.06
Nodes (35): dependencies, expo, expo-asset, expo-camera, expo-font, expo-gl, expo-keep-awake, expo-media-library (+27 more)

### Community 62 - "screens/studio.tsx"
Cohesion: 0.06
Nodes (63): covers, c, CourseCards(), Games(), GradePicker(), Library(), Overview(), Props (+55 more)

### Community 64 - "api.py"
Cohesion: 0.07
Nodes (21): FastAPI uç noktaları. Çalıştırma (ai/rag klasöründe): uvicorn…, _env_dosyasi(), OpenAIUyumluLLM, ortamdan_llm(), OpenAI uyumlu sohbet istemcisi. Aynı istemci; yerelde Ollama…, Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri…, `dusunme`: reasoning_effort değeri. Gemma 4 gibi düşünen modeller varsayılan…, Ortam değişkenleri tanımlı değilse None döner; sistem LLM'siz modda çalışır.… (+13 more)

### Community 65 - "expo"
Cohesion: 0.14
Nodes (13): expo, name, plugins, scheme, slug, userInterfaceStyle, version, expo-sharing (+5 more)

### Community 66 - "page.tsx"
Cohesion: 0.09
Nodes (35): Props, ReaderSettings(), s, speaker, ui(), Assistant, Classrooms, KnowledgeMap (+27 more)

### Community 67 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 69 - "lab-figure.ts"
Cohesion: 0.19
Nodes (16): Sanal Laboratuvar, diagram(), sun(), times(), useFrameTime(), measure(), Run, values() (+8 more)

### Community 70 - "skill-maps.mjs"
Cohesion: 0.25
Nodes (4): args, edit, marks, settings

### Community 71 - "channel_assistant.py"
Cohesion: 0.11
Nodes (23): context(), engines(), Bridge to the team's local SMS and telephone dialogue engines, without a second…, sms_reply(), voice_reply(), VoiceTurn, AdultDemo, available() (+15 more)

### Community 72 - "materials.ts"
Cohesion: 0.19
Nodes (19): material, topic, activities, draftFrom(), extractFile(), Extraction, fractionIndex(), ignore (+11 more)

### Community 73 - "web/package.json"
Cohesion: 0.13
Nodes (14): devDependencies, serve, @types/node, @types/react-dom, name, private, scripts, build (+6 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.13
Nodes (23): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67). (+15 more)

### Community 75 - "public.lab_reports"
Cohesion: 0.33
Nodes (6): Deney defteri ve paylaşım, public.lab_reports(), public.lab_submissions, public, public.classrooms, public.profiles

### Community 76 - "model_istemci.py"
Cohesion: 0.13
Nodes (12): _env_dosyasi(), OpenAIIstemci, _ortam(), _ortam_anahtar(), OpenAI uyumlu sohbet uç noktası istemcisi (vLLM, llama.cpp llama-server,…, Sunucusuz deneme için: llama-cpp-python ile GGUF dosyasını süreç içinde…, ESITAI_MODEL_<ad> yoksa ESITAI_LLM_<ad karşılığı> (Temel'in adları)., Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri… (+4 more)

### Community 77 - "kesir_anlatim_ekle.py"
Cohesion: 0.25
Nodes (6): fractions, 0.3 anlatım metinleri: her kazanım için üç ilgi alanı ve iki seviye. kazanım:…, kontrol(), main(), 1.9 anlatımlarını bilgi haritasındaki eksik kazanımlar için tamamlar.…, Kontrol sorularının cevaplarını bağımsız olarak hesaplar.

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.17
Nodes (21): Exception, ModelHatasi, KapaliModel, SMS asistanı testleri: python -m pytest testler -q, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz() (+13 more)

### Community 80 - "11.4 Çözülen kitapçığın fotoğrafını yükleme"
Cohesion: 0.33
Nodes (6): Panel(), pick(), Review(), ui(), read(), 11.4 Çözülen kitapçığın fotoğrafını yükleme

### Community 81 - "src/index.ts"
Cohesion: 0.24
Nodes (8): add(), Screen, State, Storage, Check, probe(), Progress, validChecks()

### Community 84 - "Kaynaktan kişiselleştirilmiş ders"
Cohesion: 0.31
Nodes (9): SourceEditor(), send(), test_convert(), test_invalid(), test_scanned_and_encrypted(), Kaynaktan kişiselleştirilmiş ders, Kesirler örnek dosyası DOCX, Kesirler örnek dosyası PDF (+1 more)

### Community 85 - "sms_asistani.py"
Cohesion: 0.14
Nodes (11): main(), Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın…, numara_ozeti(), 10.2 SMS üzerinden yapay zekâ iletişimi: tek giriş noktası SmsAsistani.isle().…, ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı)., Önce çözülmemiş, kolaydan zora. TK'nin bilgi haritası bağlanınca burası…, Oturum başında bir kez: öğrenci bilgisi (TK) + RAG'dan uygun sorular + yerel…, SmsAsistani (+3 more)

### Community 86 - "game-scene.tsx"
Cohesion: 0.07
Nodes (45): Viewport(), covers, Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli, Serbest düşüş kapak görseli, Yaprak ve ışık kapak görseli (+37 more)

### Community 87 - "Belge servisi ve çevrimdışı kullanım"
Cohesion: 0.40
Nodes (5): library, Belge servisi ve çevrimdışı kullanım, seq, public.create_material_course(), public.my_courses()

### Community 88 - "telefon_asistani.py"
Cohesion: 0.08
Nodes (29): degerlendir(), Degerlendirme, katla(), kesir_bul(), _ortak(), Öğrenci cevabını modelden önce kural tabanlı değerlendirir. Baseline'da model…, Sistem istemine eklenecek tek satırlık karar notu., Öğrenci mesajını soru bağlamında sınıflandırır. soru None ise yalnızca… (+21 more)

### Community 90 - "kesir_veri_uret.py"
Cohesion: 0.15
Nodes (15): ek(), latex_duz(), mai_cek(), mai_donustur(), mai_kod(), mai_yanilgi(), main(), Path (+7 more)

### Community 91 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.12
Nodes (15): 1.7 İki asistan için Türkçe veri kaynaklarını, lisansları ve kullanım izinlerini listeleme, 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi (+7 more)

### Community 92 - "Baglam"
Cohesion: 0.15
Nodes (10): EşitAI RAG servisi: büyük modelin (uygulama ve web) bilgi tabanı ve öğretmen…, Baglam, Cevap, Bir öğrenci sorusu için modele verilecek bilgi paketi., Model yokken (ya da cevap sızdırdığında): öğretmenin kuralına uygun hazır cevap., test_baglam_ilgi_alanina_uygun_anlatimi_secer(), test_baglam_kazanim_on_kosul_anlatim_ornek_ve_yanilgi_getirir(), test_baglam_sadece_kendi_sinifinin_odevini_ekler() (+2 more)

### Community 94 - "EsitVideoModule"
Cohesion: 0.21
Nodes (8): EsitVideoModule, Module, EsitVideoModule, AVFoundation, EsitVideo Android ve iOS modül kaydı, ExpoModulesCore, Module, ModuleDefinition

### Community 95 - "OgretmenSorusu"
Cohesion: 0.11
Nodes (14): EslesenSoruCikti, Bağlam paketinde: cevap ve çözüm yalnızca yardım düzeyi "cevap" ise gelir., OgretmenSorusu, Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu…, Öğretmenin yüklediği soru; cevap ve çözüm yalnızca yardım düzeyi izin verirse…, Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, _soru_metni() (+6 more)

### Community 96 - "learning.ts"
Cohesion: 0.14
Nodes (28): Choices(), LearnerProfile(), SharedPlans(), allFields, chosen(), defaults, describe(), examples (+20 more)

### Community 97 - "bookletPDF"
Cohesion: 0.19
Nodes (12): Booklets(), Booklets(), device, Örnek kitapçık ve yanıt sayfası, Manrope yazı tipi lisansı, bookletPDF(), Cihazsız eğitim ve çalışma kitapçıkları, Kitapçık kurulumu ve testleri (+4 more)

### Community 99 - "profiles.mjs"
Cohesion: 0.40
Nodes (4): ok(), plan, read(), settings

### Community 100 - "7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)"
Cohesion: 0.29
Nodes (7): 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf), 7.1 | Öğrenme çıktıları, 7.2 | Ön koşullar, Ekip için notlar, Harita, Kaynak, Sonraki adımlar

### Community 103 - "test_team_calls.py"
Cohesion: 0.22
Nodes (19): action(), live_call(), next_url(), proxy(), test_homework_scoped_to_team_student(), test_manual_call_retries_status_and_callback(), test_only_team_can_reveal_pin(), test_paid_or_blocked_lines_never_dial() (+11 more)

### Community 105 - "sms-telefon-asistani/README.md"
Cohesion: 0.17
Nodes (9): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+1 more)

### Community 106 - "backend/llm.py"
Cohesion: 0.20
Nodes (8): ask(), load_env(), one_line(), Gemini API client (OpenAI-compatible endpoint) for the app's assistants.…, Read KEY=value lines from the repo-root .env without overriding real env vars.…, One chat turn. Returns None on any failure so callers fall back to samples., SMS cards keep the message on one line; cut at a sentence end when possible., logging

### Community 107 - "Fraction"
Cohesion: 0.10
Nodes (18): Nasıl doğrulandı, deger(), devirli(), dogrula(), dogrula_02(), dolgu_secenek(), _fr(), kesir() (+10 more)

### Community 108 - "courses.ts"
Cohesion: 0.19
Nodes (13): Library(), blank(), Course, CourseCache, Library, Mode, Room, useCourses() (+5 more)

### Community 110 - "radar.mjs"
Cohesion: 0.31
Nodes (9): args, change(), deny(), first(), join(), ok(), post, read() (+1 more)

### Community 111 - "EşitAI"
Cohesion: 0.17
Nodes (21): SMS geçidi olarak Android telefon, Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, 10. Teknoloji kararları ve paralel geliştirme, Henüz seçilmemiş hizmetler, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon, Android SMS geçidi (+13 more)

### Community 112 - "mobile/package.json"
Cohesion: 0.29
Nodes (6): main, name, private, scripts, start, version

### Community 113 - "veri_hazirla.py"
Cohesion: 0.29
Nodes (7): baseline, bolum_var(), egitim_konusmalari(), kayitlari_yukle(), Diyalog JSONL kayıtlarını ince ayar için sohbet (conversations) biçimine…, Bölünmüş dosya yoksa bölünmemiş dosyalara düşer., Her diyalog tek bir eğitim örneği olur; train_on_responses_only tüm asistan…

### Community 114 - "test_telefon.py"
Cohesion: 0.16
Nodes (16): EşitAI SMS (10.2) ve telefon (10.3) erişim asistanı çekirdeği., Cozum, asistan(), _konusma_cerceveleri(), _konusmayi_al(), Telefon asistanı testleri (model, STT ve TTS sahte)., Asistanın bir konuşmasını (media... mark) okur, mark adını döndürür., SahteSTT (+8 more)

### Community 116 - "poll"
Cohesion: 0.17
Nodes (13): files, hash, paths, boot(), createLearningApp(), mergeScores(), canPoll(), poll() (+5 more)

### Community 117 - "analyze"
Cohesion: 0.23
Nodes (16): 4. Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Kesirleri sadeleştirme örneği, Öğretmen düzeltmesi, analyze(), collect() (+8 more)

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 120 - "@react-three/fiber"
Cohesion: 0.50
Nodes (4): @react-three/fiber, @react-three/fiber, @react-three/fiber, @react-three/fiber

### Community 121 - "screens/materials.tsx"
Cohesion: 0.13
Nodes (24): c, elements(), Layout, MaterialReader(), SourceEditor(), speech, MaterialReader(), speech (+16 more)

### Community 123 - "baseline.py"
Cohesion: 0.18
Nodes (16): calistir(), main(), oku(), Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve…, motor verilirse (uret(msgs, kayit) -> (metin, ilk_token_sn)) onu kullanır;…, Kaydedilmiş sonuçları modeli yeniden çalıştırmadan güncel kurallarla puanlar., veri_yukle(), yeniden_puanla() (+8 more)

### Community 125 - "puanla.py"
Cohesion: 0.23
Nodes (11): chrf(), kesir_bicimleri(), kontroller(), norm(), Otomatik puanlama kuralları. Her kontrol True/False ya da uygulanamazsa None…, 3/12' -> ['3/12', 'üç bölü on iki', 'on ikide üç'], Basit karakter n-gram F-skoru (0-100). Referansa benzerlik; tek başına kalite…, soz() (+3 more)

### Community 127 - "courses.mjs"
Cohesion: 0.33
Nodes (5): args, list(), ok(), [room], topics

### Community 134 - "art.ts"
Cohesion: 0.18
Nodes (5): metadata, art, levels, mark, sectors

### Community 135 - "Aşama 15. Test ve optimizasyon"
Cohesion: 0.15
Nodes (16): Form(), Student(), Hesap testleri, Kabul testi, Mobil testler ve kalan kontroller, Aşama 15. Test ve optimizasyon, 15.12 Bağlantısızken uygulamayı yeniden açma ve bağlantı döndüğünde tek kayıt, tek puan doğrulaması, 15.13 Uçak modunda ilk açılış, indirilen ders, erişilebilirlik, test ve laboratuvar kontrolü (+8 more)

### Community 136 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.40
Nodes (5): Colab'da ince ayar (10.19), Klasörler, SMS ve Telefon Eğitim Erişim Asistanı (İzzet), Temel'in RAG'ı ve TK ile bağlantı (ödev, bağlam, sınıf), Çalıştırma

### Community 137 - "Odev"
Cohesion: 0.16
Nodes (12): OdevCikti, Öğrenciye de gösterilebilir: cevaplar burada yok., odev_listesi(), Odev, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı., parcala(), Metni paragraf sınırlarını koruyarak yaklaşık `hedef` karakterlik parçalara…, date (+4 more)

### Community 138 - "Aşama 12. Erişilebilir eğitim"
Cohesion: 0.09
Nodes (31): LessonPanel(), img(), Student(), Guide(), 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz, Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz (+23 more)

### Community 143 - "@esitai/shared"
Cohesion: 0.50
Nodes (4): @esitai/shared, @esitai/shared, @esitai/shared, @esitai/shared

### Community 146 - "1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)"
Cohesion: 0.18
Nodes (11): 0.2'de eklenen yanılgı kodları, 0.3'te neler değişti, 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf), Bulunan sorun: Matematik.ai'de 6. sınıf kodları, Kaynaklar, Küme ayrımı, Sonraki adımlar, Tanılama testleri (+3 more)

### Community 148 - "booklets.mjs"
Cohesion: 0.25
Nodes (8): room(), answers, args, desk(), mine(), ok(), paper, share()

### Community 149 - "app/classrooms.tsx"
Cohesion: 0.23
Nodes (13): client, cache, Classrooms(), ClassCache, Classroom, displayCode(), useClassrooms(), public.class_members (+5 more)

### Community 157 - "calistir.sh"
Cohesion: 0.50
Nodes (3): HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

## Knowledge Gaps
- **469 isolated node(s):** `extends`, `expo/tsconfig.base`, `strict`, `device`, `icons` (+464 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `test_paper.py`, `Sanal laboratuvar`, `Aşama 15. Test ve optimizasyon`, `Aşama 12. Erişilebilir eğitim`, `public.my_courses`, `assistant.ts`, `Aşama 10. Eğitim Erişim Asistanı`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `Ekip yol haritası`, `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`, `screens/knowledge-map.tsx`, `radar.ts`, `public.booklets`, `Çevrimdışı öncelikli çalışma planı`, `local-accounts.mjs`, `Aşama 11. Cihazsız eğitim sistemi`, `lab-figure.ts`, `materials.ts`, `11.4 Çözülen kitapçığın fotoğrafını yükleme`, `bookletPDF`, `EşitAI`, `poll`, `screens/materials.tsx`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Why does `EşitAI` connect `EşitAI` to `TK`, `bookletPDF`, `page.tsx`, `Sanal laboratuvar`, `Ekip yol haritası`, `Aşama 15. Test ve optimizasyon`, `optical.ts`, `screens/knowledge-map.tsx`, `radar.ts`, `Kaynaktan kişiselleştirilmiş ders`, `Çevrimdışı öncelikli çalışma planı`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `public.my_courses`, `screens/materials.tsx`, `assistant.ts`, `screens/studio.tsx`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Why does `Twilio ve Android SMS pilotu` connect `EşitAI` to `api.py`, `access.py`, `channel_assistant.py`, `channels.py`, `test_channels.py`, `Aşama 10. Eğitim Erişim Asistanı`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `extends`, `expo/tsconfig.base`, `strict` to the rest of the system?**
  _469 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `uygulama_olustur` be split into smaller, more focused modules?**
  _Cohesion score 0.12857142857142856 - nodes in this community are weakly interconnected._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._