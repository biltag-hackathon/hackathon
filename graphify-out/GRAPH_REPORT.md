# Graph Report - .  (2026-12-20)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2947 nodes · 6880 edges · 151 communities (131 shown, 20 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 275 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `889854ff`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- EşitAI
- screens/lab.tsx
- screens/booklets.tsx
- telefon_servis.py
- workshop.ts
- Uretici
- optical.ts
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
- Bolutleyici
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- start-supabase.mjs
- TK
- sms_asistani.py
- access.py
- json
- student.tsx
- public.shared_plans
- 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- account.ts
- public.profiles
- devDependencies
- web-reader.mjs
- screens/covers.ts
- tanilama_ve_ayrim.py
- radar.ts
- channels.py
- package.json
- Aşama 11. Cihazsız eğitim sistemi
- BaseModel
- Çevrimdışı öncelikli çalışma planı
- Aşama 12. Erişilebilir eğitim
- local-accounts.mjs
- lab.py
- screens/access.tsx
- public.courses
- page.tsx
- app/lab.tsx
- Aşama 7. Kişisel Bilgi Haritası
- dependencies
- library.ts
- expo-image-manipulator
- tts.py
- expo
- src/index.ts
- compilerOptions
- ses_araclari.py
- lab-figure.ts
- web-materials.mjs
- channel_assistant.py
- Student
- web/package.json
- guvenlik.py
- main.py
- test_paper.py
- test_telefon.py
- test_llm.py
- test_sms_asistani.py
- use-materials.ts
- studio-art.ts
- react
- web-classes.mjs
- Sunum demosu: çözülmüş testler ve beklenen sonuçlar
- SmsAsistani
- game-scene.tsx
- Aşama 9. Eğitim materyallerinin dönüştürülmesi
- model_istemci.py
- booklets.test.ts
- kesir_veri_uret.py
- 1.7 | Türkçe veri kaynakları
- knowledge.ts
- Aşama 15. Test ve optimizasyon
- OpticalCamera
- Baglam
- learning.ts
- materials.py
- metro.config.js
- web-screens.mjs
- 2.5 Android SMS geçidini ve Twilio Voice deneme bağlantısını kurma
- expo-image-picker
- public.visible_course_library
- test_team_calls.py
- web-workshop.mjs
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- esitai_rag/llm.py
- Fraction
- courses.ts
- OpticalCamera
- booklets.mjs
- Teknoloji kararları ve paralel geliştirme
- mobile/package.json
- radar.mjs
- screens/game-canvas.tsx
- expo-document-picker
- skill-maps.mjs
- Ekip yol haritası
- mobile/tsconfig.json
- poll
- @react-three/fiber
- materials.ts
- baseline.py
- public.my_classrooms
- public.lab_reports
- Kişisel bilgi haritası
- courses.mjs
- profiles.mjs
- local-env.mjs
- esitai-api
- art.ts
- web-studio.mjs
- RagServisi
- web/offline.mjs
- .kodla
- expo-camera
- expo-gl
- expo-secure-store
- @esitai/shared
- react-native-safe-area-context
- 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)
- post
- web-graphics.mjs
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
- `synced` --uygulama kaydı--> `12.1 Kişiselleştirilebilir arayüz`  [EXTRACTED]
  packages/shared/src/use-study.ts → EsitAI-Ekip-Yol-Haritasi.md
- `Puanlama kuralları` --references--> `sms()`  [INFERRED]
  veri/demo/README.md → backend/channels.py
- `Ham diyalog dosyaları buraya` --references--> `sms()`  [INFERRED]
  veri/v1/ham/BENIOKU.md → backend/channels.py
- `Kayıt alanları` --references--> `sms()`  [INFERRED]
  veri/1.9-ders-soru-ornekleri.md → backend/channels.py
- `EsitSmsModule` --uygulama kaydı--> `10.10 Android SMS izinlerini ve Google Play uygunluğunu gerçek cihaz prototipiyle değerlendirme`  [EXTRACTED]
  apps/mobile/modules/esit-sms/android/src/main/java/expo/modules/esitsms/EsitSmsModule.kt → EsitAI-Ekip-Yol-Haritasi.md

## Import Cycles
- 3-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/library.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/reader.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 4-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 4-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/evaluation.ts`
- 5-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 5-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`

## Communities (151 total, 20 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.11
Nodes (28): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+20 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 2 - "EşitAI"
Cohesion: 0.13
Nodes (21): gemini:demo, Android SMS geçidi, Eğitim erişim asistanı, EşitAI, İlk çalışan sürüm, İzinli test hatları, Kurulum, Twilio ve Android SMS pilotu (+13 more)

### Community 3 - "screens/lab.tsx"
Cohesion: 0.23
Nodes (14): device, Laboratory(), s, BannerFill(), Completion(), Laboratory(), assessment(), dateLabel() (+6 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.14
Nodes (27): device, Panel(), pick(), Props, Review(), s, ui(), Panel() (+19 more)

### Community 5 - "telefon_servis.py"
Cohesion: 0.05
Nodes (41): argparse, asyncio, Run a developer-only Gemini check with fixed examples and no telephony or user…, BackgroundTasks, hashlib, hmac, os, pydantic (+33 more)

### Community 6 - "workshop.ts"
Cohesion: 0.13
Nodes (32): add(), benchDrawing(), repeat(), star(), svg(), vial(), blend(), Contents (+24 more)

### Community 7 - "Uretici"
Cohesion: 0.09
Nodes (6): ascii_sms(), ham(), SMS için Türkçe karakterleri sadeleştirir (GSM-7, 160 karakter)., yanlislar: [(cevap, yanılgı_kodu)]. Tekrar ve çakışma varsa None döner., Seçenekleri soru gövdesinde karışık sırayla yazar: 'a, b ve c'., Uretici

### Community 8 - "optical.ts"
Cohesion: 0.06
Nodes (81): c, encoder, Local, media(), nativeJournal(), nativeOpenPqr(), nativePrepare(), nativeSink() (+73 more)

### Community 9 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react, react-dom (+15 more)

### Community 10 - "screens/studio.tsx"
Cohesion: 0.16
Nodes (21): c, CourseCards(), Games(), GradePicker(), Library(), Overview(), Props, Shelf (+13 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.09
Nodes (24): BaglamSaglayici, DosyaEslemesi, kisa_mi(), OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, Temel'in RAG servisine ve TK'nin öğrenci eşlemesine bağlantı. 1. Öğrenci…, SMS'e (Musa'nın kısa `soru_sms` metniyle de olabilir) ve telefona sığıyor mu?… (+16 more)

### Community 12 - "scripts"
Cohesion: 0.04
Nodes (50): scripts, api, build:web, channels:api, channels:check, channels:init, channels:listen, channels:pilot (+42 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.09
Nodes (39): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o… (+31 more)

### Community 15 - "veri.py"
Cohesion: 0.11
Nodes (31): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının…, varsayilan_servis(), Belge, Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, BgeM3Embedder, BAAI/bge-m3: çok dilli, Türkçeyi destekler, 1024 boyutlu vektör üretir., EşitAI RAG servisi: büyük modelin (uygulama ve web) bilgi tabanı ve öğretmen… (+23 more)

### Community 16 - "Depo"
Cohesion: 0.14
Nodes (8): Depo, _ozet(), date, ndarray, Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller., Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla…, Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu…, Metni değişmemiş belgeleri ayıklar; yeniden yüklemede boşuna embedding…

### Community 17 - "test_rag.py"
Cohesion: 0.04
Nodes (37): KokHashEmbedder, Testler için: kelime köklerini sabit boyutlu bir vektöre karma (hash) ile…, OpenAIUyumluLLM, `dusunme`: reasoning_effort değeri. Gemma 4 gibi düşünen modeller varsayılan…, ascii_yap(), kisalt(), parcala(), SMS'in GSM-7 ile 160 karaktere sığması için Türkçe harfleri sadeleştirir. (+29 more)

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
Nodes (22): fractions, _bulunma(), deger_oku(), _devirli(), duzle(), esdeger_mi(), kesir_soz(), _payda_eki() (+14 more)

### Community 23 - "v1_soru_bankasi.py"
Cohesion: 0.10
Nodes (27): anlam(), bolunmus(), butunden(), cikar(), deger(), denetle(), denk(), k() (+19 more)

### Community 24 - "public.my_courses"
Cohesion: 0.31
Nodes (12): Ders, konu ve sınıfa atama, public.assign_course(), public.course_assignments, public.course_topics, public.courses, public.create_course(), public.my_courses(), public.class_members (+4 more)

### Community 25 - "test_channels.py"
Cohesion: 0.13
Nodes (27): call(), pin(), fixture, parametrize, send(), setup(), sync(), test_adult_trial_consent_is_scoped_to_inbound_voice() (+19 more)

### Community 26 - "assistant.ts"
Cohesion: 0.07
Nodes (77): Temel, Assistant(), c, c, Evaluation(), Assistant(), icons, Evaluation() (+69 more)

### Community 27 - "Aşama 10. Eğitim Erişim Asistanı"
Cohesion: 0.23
Nodes (21): 1. Eğitim Erişim Asistanı, Planlı telefon görüşmeleri, Uygulamada internetsiz SMS modu, Eğitim Erişim Asistanı, Birleşik öğrenme geçmişi, Planlı telefon görüşmeleri, Öğrenci ve veli onayı, Ortak telefonda öğrenci doğrulaması (+13 more)

### Community 28 - "Bolutleyici"
Cohesion: 0.23
Nodes (6): Bolutleyici, Enerji tabanlı konuşma bölütleme (VAD). 20 ms'lik çerçevelerle beslenir, bitmiş…, Konuşma bittiyse tüm konuşmayı (float32) döndürür, yoksa None., AramaOturumu, Metinleri sırayla seslendirir; sonunda bir işaret (mark) yollar., WebSocket

### Community 29 - "use-lab.ts"
Cohesion: 0.09
Nodes (39): guide(), post, Axis, comparison(), Control, decimal(), describeLab(), Experiment (+31 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.23
Nodes (13): 15.8 Uçtan uca öğrenci ve öğretmen senaryoları, account(), email(), id, ios(), see(), tap(), iOS öğrenci profili eşitleme testi (+5 more)

### Community 32 - "TK"
Cohesion: 0.16
Nodes (22): TK, Aşama 16. Hackathon hazırlığı, Aşama 4. Temel platform, Aşama 5. Dinamik öğrenci profili, 16.1 Demo öğrenci hesapları, 16.2 Örnek sınıf oluşturma, 16.3 Canlı demo senaryosu, 16.4 Proje sunumu (+14 more)

### Community 33 - "sms_asistani.py"
Cohesion: 0.06
Nodes (39): dataclasses, Exception, logging, Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın…, EşitAI SMS (10.2) ve telefon (10.3) erişim asistanı çekirdeği., ModelHatasi, degerlendir(), Degerlendirme (+31 more)

### Community 34 - "access.py"
Cohesion: 0.11
Nodes (34): access_reply(), blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event() (+26 more)

### Community 35 - "json"
Cohesion: 0.06
Nodes (33): ask(), load_env(), one_line(), Gemini API client (OpenAI-compatible endpoint) for the app's assistants.…, Read KEY=value lines from the repo-root .env without overriding real env vars.…, One chat turn. Returns None on any failure so callers fall back to samples., SMS cards keep the message on one line; cut at a sentence end when possible., baseline (+25 more)

### Community 36 - "student.tsx"
Cohesion: 0.10
Nodes (28): Account(), c, client, Props, storage, cache, Courses(), Props (+20 more)

### Community 37 - "public.shared_plans"
Cohesion: 0.54
Nodes (7): public.learning_profile(), public.learning_profiles, public.shared_plans(), public.update_shared_plan(), public.class_members, public.classrooms, public.profiles

### Community 38 - "7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)"
Cohesion: 0.11
Nodes (15): 1.9 Sınıf ve kazanıma göre ders, soru, çözüm ve yanlış cevap örnekleri toplama, 7.1 Müfredat ve konu ilişkileri, 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf), 7.1 | Öğrenme çıktıları, 7.2 | Ön koşullar, Ekip için notlar, Harita, Kaynak (+7 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.11
Nodes (31): 2. Kişiselleştirilmiş Eğitim Asistanı, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, 9. Çevrimdışı öncelikli çalışma planı, Aynı sınıfta tek kaynaktan farklı dersler, Dinamik öğrenci profili (+23 more)

### Community 40 - "account.ts"
Cohesion: 0.16
Nodes (18): cache, s, AccountDialog(), client, cache, Classrooms(), accountClient(), Client (+10 more)

### Community 41 - "public.profiles"
Cohesion: 0.24
Nodes (8): auth.users, public.create_profile, create_profile_on_signup, public.lesson_scores, public.profiles, public.sync_scores(), 2.2 Veritabanı tasarımı, 4.7 Yetkilendirme sistemi

### Community 42 - "devDependencies"
Cohesion: 0.11
Nodes (19): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode (+11 more)

### Community 43 - "web-reader.mjs"
Cohesion: 0.20
Nodes (9): Erişilebilirlik testleri, 15.3 Erişilebilirlik testleri, iOS sesli anlatım ve altyazı testi, iOS iki dilli erişilebilir ders testi, audit(), button(), errors, tap() (+1 more)

### Community 44 - "screens/covers.ts"
Cohesion: 0.26
Nodes (11): covers, covers, Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli, Serbest düşüş kapak görseli, Yaprak ve ışık kapak görseli (+3 more)

### Community 45 - "tanilama_ve_ayrim.py"
Cohesion: 0.29
Nodes (11): ayrim_uygula(), _ciftler(), _kod_sira(), _madde(), Ön-son tanılama testleri ve eğitim / doğrulama / test ayrımı.…, Her kayda `ayrim` alanı ekler. Kazanım ve kaynak bazında %80 / %10 / %10;…, Aynı şablon ve zorlukta, daha önce kullanılmamış soru çiftleri seçer.…, _sira() (+3 more)

### Community 46 - "radar.ts"
Cohesion: 0.05
Nodes (81): controls(), RadarConsent(), RoomPanel(), s, TeacherPanel(), Bar(), RadarConsent(), RoomPanel() (+73 more)

### Community 47 - "channels.py"
Cohesion: 0.09
Nodes (48): ask(), base(), deliver(), dialogue(), digest(), end(), prepare_sms(), BaseModel (+40 more)

### Community 48 - "package.json"
Cohesion: 0.22
Nodes (8): dependencies, three, name, private, workspaces, apps/*, packages/*, three

### Community 49 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.15
Nodes (20): Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Belirsiz yanıtları öğretmene iletme, Onaylı sonuçlarla harita güncelleme, propose(), useBookHistory(), useDesk(), Aşama 11. Cihazsız eğitim sistemi (+12 more)

### Community 52 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.10
Nodes (23): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+15 more)

### Community 53 - "Aşama 12. Erişilebilir eğitim"
Cohesion: 0.13
Nodes (22): LessonPanel(), img(), Student(), Guide(), 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz, Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz (+14 more)

### Community 54 - "local-accounts.mjs"
Cohesion: 0.22
Nodes (9): 15.4 Güvenlik testleri, post, account(), client(), env, args, material, ok() (+1 more)

### Community 55 - "lab.py"
Cohesion: 0.29
Nodes (7): pack(), BaseModel, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally., get, saglik()

### Community 56 - "screens/access.tsx"
Cohesion: 0.10
Nodes (31): direct(), EsitSmsModule, inbox, Access(), c, device, useStudentAccess(), Access() (+23 more)

### Community 58 - "page.tsx"
Cohesion: 0.14
Nodes (18): Account(), Assistant, Classrooms, KnowledgeMap, Laboratory, LearnerProfile, Optical, TeacherPanel (+10 more)

### Community 59 - "app/lab.tsx"
Cohesion: 0.10
Nodes (29): GameCanvas(), LabCanvas(), useTurntable(), Scene(), s, Stage(), Workshop(), WorkshopCard() (+21 more)

### Community 60 - "Aşama 7. Kişisel Bilgi Haritası"
Cohesion: 0.27
Nodes (13): 4. Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Kesirleri sadeleştirme örneği, Öğretmen düzeltmesi, misconceptions, Aşama 7. Kişisel Bilgi Haritası (+5 more)

### Community 61 - "dependencies"
Cohesion: 0.06
Nodes (35): dependencies, expo, expo-asset, expo-crypto, expo-file-system, expo-font, @expo-google-fonts/plus-jakarta-sans, expo-keep-awake (+27 more)

### Community 62 - "library.ts"
Cohesion: 0.14
Nodes (22): Course, coursesFor(), curriculum, gradeLevel(), grades, Item, [M, F, T, E, S, K, H, I], plan (+14 more)

### Community 64 - "tts.py"
Cohesion: 0.13
Nodes (16): AkisSeyreltici, Akış hâlinde gelen parçalar için durumlu tam sayı oranlı aşağı örnekleme (ör.…, EmaTTS, kesir_soz(), konusma_metni(), 10.5 Metni konuşmaya çevirme: EMA Lightning (Apache 2.0, Türkçe, 8,6M…, Twilio'ya gidecek 8 kHz μ-law bayt parçaları (örtüşmesiz, parça sınırında tık…, 3, 12 -> 'on ikide üç' (Türkçede kesir paydadan başlayarak okunur). (+8 more)

### Community 65 - "expo"
Cohesion: 0.15
Nodes (12): expo, name, plugins, scheme, slug, userInterfaceStyle, version, expo-sharing (+4 more)

### Community 66 - "src/index.ts"
Cohesion: 0.10
Nodes (35): ReaderSettings(), speaker, boot(), App, createLearningApp(), mergeScores(), score(), Screen (+27 more)

### Community 67 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 68 - "ses_araclari.py"
Cohesion: 0.14
Nodes (15): io, _alcak_geciren(), mulaw_coz(), mulaw_kodla(), ndarray, Telefon sesi yardımcıları (yalnızca numpy): G.711 μ-law, yeniden örnekleme,…, μ-law baytları -> float32 [-1, 1]., float32 [-1, 1] -> μ-law baytları (G.711). (+7 more)

### Community 69 - "lab-figure.ts"
Cohesion: 0.25
Nodes (13): Sanal Laboratuvar, diagram(), sun(), times(), useFrameTime(), measure(), values(), Deneyler ve ölçümler (+5 more)

### Community 70 - "web-materials.mjs"
Cohesion: 0.20
Nodes (13): send(), test_convert(), test_invalid(), test_scanned_and_encrypted(), library, Belge servisi ve çevrimdışı kullanım, Kaynaktan kişiselleştirilmiş ders, seq (+5 more)

### Community 71 - "channel_assistant.py"
Cohesion: 0.15
Nodes (18): context(), engines(), Bridge to the team's local SMS and telephone dialogue engines, without a second…, sms_reply(), voice_command(), voice_reply(), VoiceTurn, chunks() (+10 more)

### Community 72 - "Student"
Cohesion: 0.33
Nodes (6): Form(), Student(), Hesap testleri, Kabul testi, iOS hesap testi, iOS ders testi

### Community 73 - "web/package.json"
Cohesion: 0.13
Nodes (14): devDependencies, serve, @types/node, @types/react-dom, name, private, scripts, build (+6 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.13
Nodes (23): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67). (+15 more)

### Community 75 - "main.py"
Cohesion: 0.29
Nodes (12): example(), ExampleRequest, general(), BaseModel, post, Sample assistants. Account data and progress are handled by Supabase., Gemini writes the explanation; the reviewed sample is the reference and…, teach() (+4 more)

### Community 76 - "test_paper.py"
Cohesion: 0.20
Nodes (17): local_auth(), require_role(), student(), align(), digit_choice(), normalized(), In-memory reader for EşitAI's second A4 page. No automatic grade writes., scan() (+9 more)

### Community 77 - "test_telefon.py"
Cohesion: 0.16
Nodes (16): Cozum, SahteModel, asistan(), _konusma_cerceveleri(), _konusmayi_al(), Telefon asistanı testleri (model, STT ve TTS sahte)., Asistanın bir konuşmasını (media... mark) okur, mark adını döndürür., SahteSTT (+8 more)

### Community 78 - "test_llm.py"
Cohesion: 0.22
Nodes (4): Fake, gemini(), fixture, pytest

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.22
Nodes (17): parametrize, KapaliModel, SMS asistanı testleri: python -m pytest testler -q, _soruya_getir(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla(), test_ilk_mesaj_soru_verir() (+9 more)

### Community 80 - "use-materials.ts"
Cohesion: 0.23
Nodes (13): c, Layout, speech, MaterialReader(), SourceEditor(), speech, formats, variants (+5 more)

### Community 81 - "studio-art.ts"
Cohesion: 0.21
Nodes (8): gameArt, gameDrawing(), labArt, libraryArt, repeat(), star(), svg(), vista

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
Cohesion: 0.10
Nodes (33): Confetti(), cube, Island(), Palm(), Towers(), palette, SceneProps, Ball() (+25 more)

### Community 87 - "Aşama 9. Eğitim materyallerinin dönüştürülmesi"
Cohesion: 0.22
Nodes (11): elements(), MaterialReader(), SourceEditor(), Dinamik öğrenci profili, Öğrenciye uyarlama, Aşama 9. Eğitim materyallerinin dönüştürülmesi, 9.3 Kaynaklara dayalı ders anlatımı, 9.4 Kişiselleştirilmiş materyal üretimi (+3 more)

### Community 88 - "model_istemci.py"
Cohesion: 0.11
Nodes (14): _env_dosyasi(), OpenAIIstemci, _ortam(), _ortam_anahtar(), OpenAI uyumlu sohbet uç noktası istemcisi (vLLM, llama.cpp llama-server,…, Sunucusuz deneme için: llama-cpp-python ile GGUF dosyasını süreç içinde…, ESITAI_MODEL_<ad> yoksa ESITAI_LLM_<ad karşılığı> (Temel'in adları)., Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri… (+6 more)

### Community 89 - "booklets.test.ts"
Cohesion: 0.17
Nodes (13): Booklets(), Booklets(), device, Örnek kitapçık ve yanıt sayfası, b, p, Manrope yazı tipi lisansı, bookletPDF() (+5 more)

### Community 90 - "kesir_veri_uret.py"
Cohesion: 0.12
Nodes (22): Kayıt alanları, acik_uclu_ekle(), cevap_bicimi(), ek(), kabul_listesi(), latex_duz(), mai_cek(), mai_donustur() (+14 more)

### Community 91 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.12
Nodes (15): 1.7 İki asistan için Türkçe veri kaynaklarını, lisansları ve kullanım izinlerini listeleme, 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi (+7 more)

### Community 92 - "knowledge.ts"
Cohesion: 0.11
Nodes (29): icons, KnowledgeMap(), MapReview(), store, add(), AccessEvent, results(), analyze() (+21 more)

### Community 93 - "Aşama 15. Test ve optimizasyon"
Cohesion: 0.19
Nodes (11): Mobil testler ve kalan kontroller, Aşama 15. Test ve optimizasyon, 15.1 Fonksiyonel testler, 15.10 İzin reddi ve iOS senaryolarında elle gönderim ve içe aktarmayı deneme, 15.13 Uçak modunda ilk açılış, indirilen ders, erişilebilirlik, test ve laboratuvar kontrolü, 15.14 Her özellik için üç bağlantı modunu, ortak cihazda profil ayrımını ve taslakların korunmasını doğrulama, 15.16 Genel asistan modelinin seviye uyumu, doğruluk ve geri bildirim sonuçlarını raporlama, 15.2 Yapay zekâ doğruluk testleri (+3 more)

### Community 94 - "OpticalCamera"
Cohesion: 0.07
Nodes (22): AppContext, EsitSmsModule, EsitVideoModule, Module, EsitVideoModule, OpticalCamera, AVCaptureConnection, AVCaptureMetadataOutput (+14 more)

### Community 95 - "Baglam"
Cohesion: 0.10
Nodes (16): Baglam, Bir öğrenci sorusu için modele verilecek bilgi paketi., Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma (+8 more)

### Community 96 - "learning.ts"
Cohesion: 0.12
Nodes (38): Classrooms(), Choices(), LearnerProfile(), s, SharedPlans(), size(), Choices(), LearnerProfile() (+30 more)

### Community 97 - "materials.py"
Cohesion: 0.27
Nodes (10): convert(), extract(), office(), paragraphs(), pdf(), post, Read text only. Uploaded documents are never written to a file., extractFile() (+2 more)

### Community 99 - "web-screens.mjs"
Cohesion: 0.14
Nodes (17): cover, Test ve optimizasyon, Yerel doğrulama, Aşama 3. UI/UX tasarımı, 3.1 Logo ve kurumsal kimlik, 3.2 Renk paleti ve tipografi, 3.5 Yapay zekâ sohbet ekranı, 3.6 Erişilebilirlik tasarımları (+9 more)

### Community 100 - "2.5 Android SMS geçidini ve Twilio Voice deneme bağlantısını kurma"
Cohesion: 0.36
Nodes (11): SMS geçidi olarak Android telefon, 10. Teknoloji kararları ve paralel geliştirme, Henüz seçilmemiş hizmetler, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon, 10.1 Android SMS geçidi ile çift yönlü mesajlaşma, 15.6 Gelen ve giden Twilio Voice çağrılarını ayrı test etme, 15.9 Öğrenci telefonunda internet kapalıyken Android SMS geçidini uçtan uca sınama (+3 more)

### Community 102 - "public.visible_course_library"
Cohesion: 0.29
Nodes (9): public.class_members, public.classrooms, public.course_assignments, public.course_topics, public.courses, public.profiles, public.assign_student_homework(), public.visible_course_library() (+1 more)

### Community 103 - "test_team_calls.py"
Cohesion: 0.25
Nodes (17): action(), live_call(), next_url(), proxy(), parametrize, test_homework_scoped_to_team_student(), test_manual_call_retries_status_and_callback(), test_only_team_can_reveal_pin() (+9 more)

### Community 104 - "web-workshop.mjs"
Cohesion: 0.40
Nodes (4): 14.9 Karışım atölyesi, click(), errors, open()

### Community 105 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.12
Nodes (14): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+6 more)

### Community 106 - "esitai_rag/llm.py"
Cohesion: 0.20
Nodes (9): _env_dosyasi(), OpenAI uyumlu sohbet istemcisi. Aynı istemci; yerelde Ollama…, Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri…, AdultDemo, available(), Experiment for PIN-verified calls from the private adult team dialer only., settings(), httpx (+1 more)

### Community 107 - "Fraction"
Cohesion: 0.12
Nodes (13): deger(), devirli(), dogrula(), dolgu_secenek(), kesir(), ondalik(), Fraction, Şablon sorularında cevapları bağımsız olarak yeniden hesaplar. (+5 more)

### Community 108 - "courses.ts"
Cohesion: 0.13
Nodes (19): cache, Courses(), Library(), MaterialReader, Props, SourceEditor, blank(), Course (+11 more)

### Community 109 - "OpticalCamera"
Cohesion: 0.31
Nodes (5): ExpoView, OpticalCamera, Image, InputImage, Rect

### Community 110 - "booklets.mjs"
Cohesion: 0.25
Nodes (8): room(), answers, args, desk(), mine(), ok(), paper, share()

### Community 111 - "Teknoloji kararları ve paralel geliştirme"
Cohesion: 0.15
Nodes (13): Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, 2.3 Yapay zekâ mimarisi, Teknoloji kararları ve paralel geliştirme, Mobil · React Native, Expo Development Build, TypeScript, NativeWind, Web · Next.js, TypeScript, Tailwind CSS, shadcn/ui, Ortak istemci mantığı · TypeScript, Zustand, Yerel veri · Mobilde SQLite, web’de IndexedDB (+5 more)

### Community 112 - "mobile/package.json"
Cohesion: 0.29
Nodes (6): main, name, private, scripts, start, version

### Community 113 - "radar.mjs"
Cohesion: 0.31
Nodes (9): args, change(), deny(), first(), join(), ok(), post, read() (+1 more)

### Community 114 - "screens/game-canvas.tsx"
Cohesion: 0.28
Nodes (3): Viewport(), GameScene(), GameSceneProps

### Community 116 - "skill-maps.mjs"
Cohesion: 0.25
Nodes (4): args, edit, marks, settings

### Community 117 - "Ekip yol haritası"
Cohesion: 0.17
Nodes (16): Musa, Graphify, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Pilot kapsamı ve roller (+8 more)

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 119 - "poll"
Cohesion: 0.43
Nodes (5): canPoll(), poll(), setForeground(), useLearning(), 5.7 Otomatik profil güncelleme

### Community 120 - "@react-three/fiber"
Cohesion: 0.50
Nodes (4): @react-three/fiber, @react-three/fiber, @react-three/fiber, @react-three/fiber

### Community 121 - "materials.ts"
Cohesion: 0.19
Nodes (17): material, topic, activities, draftFrom(), Extraction, fractionIndex(), ignore, instructions (+9 more)

### Community 123 - "baseline.py"
Cohesion: 0.07
Nodes (33): calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve…, motor verilirse (uret(msgs, kayit) -> (metin, ilk_token_sn)) onu kullanır;… (+25 more)

### Community 124 - "public.my_classrooms"
Cohesion: 0.62
Nodes (6): public.class_members, public.classrooms, public.create_classroom(), public.join_classroom(), public.my_classrooms(), public.profiles

### Community 125 - "public.lab_reports"
Cohesion: 0.40
Nodes (5): public.lab_reports(), public.lab_submissions, public, public.classrooms, public.profiles

### Community 126 - "Kişisel bilgi haritası"
Cohesion: 0.19
Nodes (12): public.clear_skill_map, public.learning_profiles, Bilgi haritasını paylaşma, Kişisel bilgi haritası, on_class_exit, on_plan_share_change, public.clear_skill_map(), public.skill_map() (+4 more)

### Community 127 - "courses.mjs"
Cohesion: 0.25
Nodes (6): args, homework, list(), ok(), [room], topics

### Community 128 - "profiles.mjs"
Cohesion: 0.40
Nodes (4): ok(), plan, read(), settings

### Community 134 - "art.ts"
Cohesion: 0.18
Nodes (5): metadata, art, levels, mark, sectors

### Community 137 - "RagServisi"
Cohesion: 0.15
Nodes (12): Odev, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı., LLM, Cevap, date, RagServisi, Öğretmenin kaynağı: ödev ya da özel konu anlatımı (başlık + metin) ve isteğe…, SMS ve sesli özetler ödev yüklenirken bir kez hazırlanır. GSM-7 çevirisi ve son… (+4 more)

### Community 138 - "web/offline.mjs"
Cohesion: 0.50
Nodes (3): files, hash, paths

### Community 143 - "@esitai/shared"
Cohesion: 0.50
Nodes (4): @esitai/shared, @esitai/shared, @esitai/shared, @esitai/shared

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
- **471 isolated node(s):** `extends`, `expo/tsconfig.base`, `strict`, `device`, `icons` (+466 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `EşitAI`, `screens/lab.tsx`, `screens/booklets.tsx`, `public.my_courses`, `assistant.ts`, `Aşama 10. Eğitim Erişim Asistanı`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `access.py`, `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`, `public.profiles`, `web-reader.mjs`, `radar.ts`, `Aşama 11. Cihazsız eğitim sistemi`, `Çevrimdışı öncelikli çalışma planı`, `Aşama 12. Erişilebilir eğitim`, `local-accounts.mjs`, `screens/access.tsx`, `src/index.ts`, `lab-figure.ts`, `main.py`, `test_paper.py`, `use-materials.ts`, `Aşama 9. Eğitim materyallerinin dönüştürülmesi`, `booklets.test.ts`, `knowledge.ts`, `Aşama 15. Test ve optimizasyon`, `materials.py`, `web-screens.mjs`, `2.5 Android SMS geçidini ve Twilio Voice deneme bağlantısını kurma`, `web-workshop.mjs`, `Teknoloji kararları ve paralel geliştirme`, `Ekip yol haritası`, `poll`, `materials.ts`, `Kişisel bilgi haritası`?**
  _High betweenness centrality (0.179) - this node is a cross-community bridge._
- **Why does `EşitAI` connect `EşitAI` to `src/index.ts`, `screens/lab.tsx`, `web-screens.mjs`, `web-materials.mjs`, `optical.ts`, `Student`, `screens/studio.tsx`, `radar.ts`, `web-classes.mjs`, `Çevrimdışı öncelikli çalışma planı`, `Ekip yol haritası`, `Aşama 9. Eğitim materyallerinin dönüştürülmesi`, `public.my_courses`, `booklets.test.ts`, `assistant.ts`, `Kişisel bilgi haritası`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Why does `Twilio ve Android SMS pilotu` connect `EşitAI` to `access.py`, `2.5 Android SMS geçidini ve Twilio Voice deneme bağlantısını kurma`, `channel_assistant.py`, `channels.py`, `test_channels.py`, `Aşama 10. Eğitim Erişim Asistanı`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `extends`, `expo/tsconfig.base`, `strict` to the rest of the system?**
  _471 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.10795454545454546 - nodes in this community are weakly interconnected._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._