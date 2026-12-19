# Graph Report - .  (2026-12-19)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2892 nodes · 6731 edges · 156 communities (131 shown, 25 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 273 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `be9f7dad`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- Test ve optimizasyon
- app/lab.tsx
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
- public.my_courses
- test_channels.py
- evaluation.ts
- Aşama 10. Eğitim Erişim Asistanı
- Bolutleyici
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- start-supabase.mjs
- TK
- on_kontrol.py
- access.py
- re
- student.tsx
- useSharedPlans
- Aşama 1. Proje analizi ve planlama
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- knowledge.ts
- public.profiles
- devDependencies
- web-reader.mjs
- screens/lab.tsx
- tanilama_ve_ayrim.py
- radar.ts
- channels.py
- package.json
- public.booklets
- BaseModel
- Çevrimdışı öncelikli çalışma planı
- Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı
- booklets.mjs
- lab.py
- screens/access.tsx
- public.courses
- assistant.ts
- tts.py
- Aşama 11. Cihazsız eğitim sistemi
- dependencies
- app/studio.tsx
- expo-image-manipulator
- expo
- src/index.ts
- compilerOptions
- Temel
- lab-figure.ts
- .isle
- channel_assistant.py
- screens/account.tsx
- web/package.json
- guvenlik.py
- main.py
- test_paper.py
- ses_araclari.py
- test_llm.py
- test_sms_asistani.py
- test_telefon.py
- screens/classrooms.tsx
- react
- web-classes.mjs
- Sunum demosu: çözülmüş testler ve beklenen sonuçlar
- SmsAsistani
- game-scene.tsx
- json
- sms_asistani.py
- expo-file-system
- kesir_veri_uret.py
- 1.7 | Türkçe veri kaynakları
- poll
- expo-crypto
- EsitSmsModule
- Baglam
- learning.ts
- bookletPDF
- metro.config.js
- web-screens.mjs
- ModelHatasi
- expo-image-picker
- public.visible_course_library
- test_team_calls.py
- web-workshop.mjs
- sms-telefon-asistani/README.md
- pathlib
- Fraction
- screens/courses.tsx
- OpticalCamera
- radar.mjs
- EşitAI
- mobile/package.json
- veri_hazirla.py
- TelefonAsistani
- expo-document-picker
- ozetle
- Ekip yol haritası
- mobile/tsconfig.json
- BellekDeposu
- @react-three/fiber
- materials.ts
- baseline.py
- telefon_parcalari
- puanla.py
- 20261219150000_skill_maps.sql
- courses.mjs
- react-native-svg
- local-env.mjs
- esitai-api
- art.ts
- Cozum
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- RagServisi
- Aşama 12. Erişilebilir eğitim
- .kodla
- HF
- LlamaCpp
- OpenAIUyumlu
- @esitai/shared
- public.lab_reports
- profiles.mjs
- 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)
- post
- web-graphics.mjs
- public.my_classrooms
- setup
- Request
- Referans
- @expo-google-fonts/plus-jakarta-sans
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
- `measure()` --ölçüm modeli--> `Deneyler ve ölçümler`  [EXTRACTED]
  packages/shared/src/lab.ts → README.md
- `Puanlama kuralları` --references--> `sms()`  [INFERRED]
  veri/demo/README.md → backend/channels.py
- `Ham diyalog dosyaları buraya` --references--> `sms()`  [INFERRED]
  veri/v1/ham/BENIOKU.md → backend/channels.py
- `Kayıt alanları` --references--> `sms()`  [INFERRED]
  veri/1.9-ders-soru-ornekleri.md → backend/channels.py
- `EsitSmsModule` --uygulama kaydı--> `10.10 Android SMS izinlerini ve Google Play uygunluğunu gerçek cihaz prototipiyle değerlendirme`  [EXTRACTED]
  apps/mobile/modules/esit-sms/android/src/main/java/expo/modules/esitsms/EsitSmsModule.kt → EsitAI-Ekip-Yol-Haritasi.md

## Import Cycles
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/library.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/reader.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 4-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 4-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/evaluation.ts`
- 5-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 5-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`

## Communities (156 total, 25 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.10
Nodes (29): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+21 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 2 - "Test ve optimizasyon"
Cohesion: 0.18
Nodes (13): Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, cover, Test ve optimizasyon, Aşama 3. UI/UX tasarımı, 3.1 Logo ve kurumsal kimlik, 3.2 Renk paleti ve tipografi, 3.4 Öğretmen ekranları, 3.5 Yapay zekâ sohbet ekranı (+5 more)

### Community 3 - "app/lab.tsx"
Cohesion: 0.14
Nodes (22): Laboratory(), useGraphics(), useTurntable(), device, Laboratory(), Scene(), Canvas, describeLab() (+14 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.12
Nodes (35): device, Panel(), pick(), Props, Review(), s, ui(), Panel() (+27 more)

### Community 5 - "telefon_servis.py"
Cohesion: 0.08
Nodes (30): asyncio, Run a developer-only Gemini check with fixed examples and no telephony or user…, BackgroundTasks, base64, collections, hashlib, hmac, os (+22 more)

### Community 6 - "workshop.ts"
Cohesion: 0.12
Nodes (33): add(), benchDrawing(), repeat(), star(), svg(), vial(), blend(), Contents (+25 more)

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
Cohesion: 0.19
Nodes (17): Action, call_status(), dial(), provider(), BaseModel, post, Request, Authenticated, manually initiated Twilio trial calls for the adult demo group. (+9 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.09
Nodes (22): BaglamSaglayici, DosyaEslemesi, kisa_mi(), OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, SMS'e (Musa'nın kısa `soru_sms` metniyle de olabilir) ve telefona sığıyor mu?…, SMS ve telefon için ortak: öğrenci bilgisi, ödevler ve oturum/arama başında… (+14 more)

### Community 12 - "scripts"
Cohesion: 0.04
Nodes (50): scripts, api, build:web, channels:api, channels:check, channels:init, channels:listen, channels:pilot (+42 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.10
Nodes (35): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o… (+27 more)

### Community 15 - "veri.py"
Cohesion: 0.10
Nodes (31): ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının…, varsayilan_servis(), Belge, _ozet(), Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, Metni değişmemiş belgeleri ayıklar; yeniden yüklemede boşuna embedding…, BgeM3Embedder, BAAI/bge-m3: çok dilli, Türkçeyi destekler, 1024 boyutlu vektör üretir. (+23 more)

### Community 16 - "Depo"
Cohesion: 0.18
Nodes (6): Depo, date, ndarray, Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller., Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla…, Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu…

### Community 17 - "test_rag.py"
Cohesion: 0.05
Nodes (34): KokHashEmbedder, Testler için: kelime köklerini sabit boyutlu bir vektöre karma (hash) ile…, ascii_yap(), kisalt(), parcala(), SMS'in GSM-7 ile 160 karaktere sığması için Türkçe harfleri sadeleştirir., Metni cümle sınırından keserek `sinir` karaktere indirir., Metni paragraf sınırlarını koruyarak yaklaşık `hedef` karakterlik parçalara… (+26 more)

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
Cohesion: 0.08
Nodes (33): fractions, 0.3 anlatım metinleri: her kazanım için üç ilgi alanı ve iki seviye. kazanım:…, kontrol(), main(), 1.9 anlatımlarını bilgi haritasındaki eksik kazanımlar için tamamlar.…, Kontrol sorularının cevaplarını bağımsız olarak hesaplar., anlam(), bolunmus() (+25 more)

### Community 24 - "public.my_courses"
Cohesion: 0.31
Nodes (12): Ders, konu ve sınıfa atama, public.assign_course(), public.course_assignments, public.course_topics, public.courses, public.create_course(), public.my_courses(), public.class_members (+4 more)

### Community 25 - "test_channels.py"
Cohesion: 0.15
Nodes (24): call(), parametrize, send(), sync(), test_adult_trial_consent_is_scoped_to_inbound_voice(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts(), test_empty_gemini_response_keeps_voice_lesson_open() (+16 more)

### Community 26 - "evaluation.ts"
Cohesion: 0.10
Nodes (48): c, c, Evaluation(), Assistant(), icons, Evaluation(), fresh(), mark() (+40 more)

### Community 27 - "Aşama 10. Eğitim Erişim Asistanı"
Cohesion: 0.09
Nodes (40): Access(), Student(), access_reply(), model_lesson(), Provider boundary for İzzet. No phone number or student identity is passed., Uygulamada internetsiz SMS modu, gemini:demo, Kabul testi (+32 more)

### Community 28 - "Bolutleyici"
Cohesion: 0.22
Nodes (7): Bolutleyici, Enerji tabanlı konuşma bölütleme (VAD). 20 ms'lik çerçevelerle beslenir, bitmiş…, Konuşma bittiyse tüm konuşmayı (float32) döndürür, yoksa None., AramaOturumu, medya(), Metinleri sırayla seslendirir; sonunda bir işaret (mark) yollar., WebSocket

### Community 29 - "use-lab.ts"
Cohesion: 0.11
Nodes (33): Axis, comparison(), Control, decimal(), Experiment, feedback(), finish(), guidance() (+25 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.20
Nodes (14): 15.8 Uçtan uca öğrenci ve öğretmen senaryoları, account(), email(), id, ios(), see(), tap(), dir (+6 more)

### Community 32 - "TK"
Cohesion: 0.10
Nodes (28): TK, Kurulum, Web ve iOS simülatörü arasında eşitleme, Aşama 16. Hackathon hazırlığı, Aşama 4. Temel platform, Aşama 5. Dinamik öğrenci profili, 10.7 Otomatik soru gönderimi, 15.2 Yapay zekâ doğruluk testleri (+20 more)

### Community 33 - "on_kontrol.py"
Cohesion: 0.14
Nodes (19): parametrize, degerlendir(), Degerlendirme, katla(), kesir_bul(), _ortak(), Öğrenci cevabını modelden önce kural tabanlı değerlendirir. Baseline'da model…, Sistem istemine eklenecek tek satırlık karar notu. (+11 more)

### Community 34 - "access.py"
Cohesion: 0.12
Nodes (31): blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event(), Input (+23 more)

### Community 35 - "re"
Cohesion: 0.33
Nodes (10): re, bol(), cumle_sayisi(), denetle(), main(), oku(), ozet(), Path (+2 more)

### Community 36 - "student.tsx"
Cohesion: 0.14
Nodes (19): App(), c, db, Optical(), wash, c, CourseCards(), Games() (+11 more)

### Community 37 - "useSharedPlans"
Cohesion: 0.40
Nodes (9): SharedPlans(), useSharedPlans(), public.learning_profile(), public.learning_profiles, public.shared_plans(), public.update_shared_plan(), public.class_members, public.classrooms (+1 more)

### Community 38 - "Aşama 1. Proje analizi ve planlama"
Cohesion: 0.09
Nodes (23): Musa, Pilot kapsamı ve roller, Aşama 1. Proje analizi ve planlama, 1.1 Proje kapsamını kesinleştirme, 1.10 Tekrarları ayıklama, eğitim, doğrulama ve test kümelerini ayırıp sürümleme, 1.2 Kullanıcı rollerini belirleme, 1.3 Kullanıcı senaryolarını hazırlama, 1.8 Kısa SMS ve telefon konuşması örneklerini bulma, kişisel verileri ayıklama (+15 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.13
Nodes (28): 1. Eğitim Erişim Asistanı, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, 9. Çevrimdışı öncelikli çalışma planı, EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu, Planlı telefon görüşmeleri, Problem (+20 more)

### Community 40 - "knowledge.ts"
Cohesion: 0.11
Nodes (34): client, button(), c, font(), KnowledgeMap(), MapReview(), states, client (+26 more)

### Community 41 - "public.profiles"
Cohesion: 0.20
Nodes (10): auth.users, scoreSync(), useIdentity(), public.create_profile, create_profile_on_signup, public.lesson_scores, public.profiles, public.sync_scores() (+2 more)

### Community 42 - "devDependencies"
Cohesion: 0.11
Nodes (19): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode (+11 more)

### Community 43 - "web-reader.mjs"
Cohesion: 0.17
Nodes (10): Erişilebilirlik testleri, 15.3 Erişilebilirlik testleri, iOS sesli anlatım ve altyazı testi, iOS öğrenci profili eşitleme testi, iOS iki dilli erişilebilir ders testi, audit(), button(), errors (+2 more)

### Community 44 - "screens/lab.tsx"
Cohesion: 0.13
Nodes (23): covers, LabCanvas(), useTurntable(), device, s, Scene(), s, Stage() (+15 more)

### Community 45 - "tanilama_ve_ayrim.py"
Cohesion: 0.29
Nodes (11): ayrim_uygula(), _ciftler(), _kod_sira(), _madde(), Ön-son tanılama testleri ve eğitim / doğrulama / test ayrımı.…, Her kayda `ayrim` alanı ekler. Kazanım ve kaynak bazında %80 / %10 / %10;…, Aynı şablon ve zorlukta, daha önce kullanılmamış soru çiftleri seçer.…, _sira() (+3 more)

### Community 46 - "radar.ts"
Cohesion: 0.09
Nodes (50): s, Bar(), RadarConsent(), RoomPanel(), Access, basic(), constrained(), details() (+42 more)

### Community 47 - "channels.py"
Cohesion: 0.15
Nodes (27): ask(), base(), deliver(), dialogue(), digest(), end(), prepare_sms(), BaseModel (+19 more)

### Community 48 - "package.json"
Cohesion: 0.22
Nodes (8): dependencies, three, name, private, workspaces, apps/*, packages/*, three

### Community 49 - "public.booklets"
Cohesion: 0.23
Nodes (10): useBookHistory(), public.book_desk(), public.booklets, public.my_booklets(), public.paper_learners, public, public.class_members, public.classrooms (+2 more)

### Community 52 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.06
Nodes (36): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+28 more)

### Community 53 - "Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı"
Cohesion: 0.08
Nodes (30): controls(), RadarConsent(), RoomPanel(), TeacherPanel(), TeacherPanel(), public.clear_radar, Panelde çevrimdışı çalışma ve testler, Öğrenci izni ve veri kapsamı (+22 more)

### Community 54 - "booklets.mjs"
Cohesion: 0.11
Nodes (18): 15.4 Güvenlik testleri, answers, args, mine(), ok(), paper, post, account() (+10 more)

### Community 55 - "lab.py"
Cohesion: 0.22
Nodes (10): guide(), pack(), BaseModel, post, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally., get (+2 more)

### Community 56 - "screens/access.tsx"
Cohesion: 0.12
Nodes (28): direct(), EsitSmsModule, inbox, c, device, useStudentAccess(), Access(), device (+20 more)

### Community 58 - "assistant.ts"
Cohesion: 0.22
Nodes (18): Action, actions, difficulty(), exercise(), fractionReply(), interpret(), Journal, makePlan() (+10 more)

### Community 59 - "tts.py"
Cohesion: 0.18
Nodes (11): EmaTTS, kesir_soz(), konusma_metni(), 10.5 Metni konuşmaya çevirme: EMA Lightning (Apache 2.0, Türkçe, 8,6M…, 3, 12 -> 'on ikide üç' (Türkçede kesir paydadan başlayarak okunur)., Telefonda okunacak metin: kesirler ve sayılar sözle, şık harfleri ve işaretler…, 48 kHz float32 parçalar üretir (ilk parça ~1 sn)., Testler için: okunacak metnin yaklaşık süresi kadar sessizlik (saniyede ~14… (+3 more)

### Community 60 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.18
Nodes (21): 4. Öğrenme Eksikliklerinin Tespit Edilmesi, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Eğitim Materyallerinin Dönüştürülmesi, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Belirsiz yanıtları öğretmene iletme, Onaylı sonuçlarla harita güncelleme, Öğrenme Eksikliklerinin Tespit Edilmesi (+13 more)

### Community 61 - "dependencies"
Cohesion: 0.06
Nodes (35): dependencies, expo, expo-asset, expo-camera, expo-font, expo-gl, expo-keep-awake, expo-media-library (+27 more)

### Community 62 - "app/studio.tsx"
Cohesion: 0.07
Nodes (51): Canvas, Games(), img(), Overview(), Shelf, Stage(), Course, coursesFor() (+43 more)

### Community 65 - "expo"
Cohesion: 0.14
Nodes (13): expo, name, plugins, scheme, slug, userInterfaceStyle, version, expo-sharing (+5 more)

### Community 66 - "src/index.ts"
Cohesion: 0.07
Nodes (47): Props, ReaderSettings(), s, speaker, Assistant, Classrooms, KnowledgeMap, Laboratory (+39 more)

### Community 67 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 68 - "Temel"
Cohesion: 0.13
Nodes (27): Temel, Assistant(), 2. Kişiselleştirilmiş Eğitim Asistanı, 6. Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Dinamik öğrenci profili, Aynı sınıfta tek kaynaktan farklı dersler, Ortak öğrenme hedefi (+19 more)

### Community 69 - "lab-figure.ts"
Cohesion: 0.25
Nodes (13): Sanal Laboratuvar, diagram(), sun(), times(), useFrameTime(), measure(), Run, values() (+5 more)

### Community 70 - ".isle"
Cohesion: 0.22
Nodes (5): Arama, Bağlam burada BİR KEZ çekilir: öğrenci bilgisi (TK), soru planı (RAG + banka),…, Telefonda okunacak soru: şıklar kısa, sayılar TTS'te sözle okunur., ses_soru_metni(), SesYaniti

### Community 71 - "channel_assistant.py"
Cohesion: 0.15
Nodes (18): context(), engines(), Bridge to the team's local SMS and telephone dialogue engines, without a second…, sms_reply(), voice_command(), voice_reply(), VoiceTurn, chunks() (+10 more)

### Community 72 - "screens/account.tsx"
Cohesion: 0.16
Nodes (14): Account(), c, Form(), Props, storage, Account(), AccountDialog(), accountClient() (+6 more)

### Community 73 - "web/package.json"
Cohesion: 0.13
Nodes (14): devDependencies, serve, @types/node, @types/react-dom, name, private, scripts, build (+6 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.13
Nodes (23): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67). (+15 more)

### Community 75 - "main.py"
Cohesion: 0.35
Nodes (10): example(), ExampleRequest, general(), BaseModel, post, Sample assistants. Account data and progress are handled by Supabase., Gemini writes the explanation; the reviewed sample is the reference and…, teach() (+2 more)

### Community 76 - "test_paper.py"
Cohesion: 0.24
Nodes (15): align(), digit_choice(), normalized(), post, In-memory reader for EşitAI's second A4 page. No automatic grade writes., scan(), teacher(), templates() (+7 more)

### Community 77 - "ses_araclari.py"
Cohesion: 0.17
Nodes (13): numpy, _alcak_geciren(), mulaw_coz(), ndarray, Telefon sesi yardımcıları (yalnızca numpy): G.711 μ-law, yeniden örnekleme,…, μ-law baytları -> float32 [-1, 1]., Kaiser pencereli sinc alçak geçiren FIR. kesim: Nyquist'e oranla (0-1)., Örtüşmesiz (anti-aliasing) yeniden örnekleme: L katı ara örnek, FIR süzgeç, M… (+5 more)

### Community 78 - "test_llm.py"
Cohesion: 0.22
Nodes (4): Fake, gemini(), fixture, pytest

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.24
Nodes (17): KapaliModel, SMS asistanı testleri: python -m pytest testler -q, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla() (+9 more)

### Community 80 - "test_telefon.py"
Cohesion: 0.23
Nodes (13): asistan(), _konusma_cerceveleri(), _konusmayi_al(), Telefon asistanı testleri (model, STT ve TTS sahte)., Asistanın bir konuşmasını (media... mark) okur, mark adını döndürür., test_duyulamayinca_iki_denemede_kapatir(), test_karsilama_evet_soru_sorar(), test_ortak_telefonda_icerik_ve_kisisel_bilgi_yok() (+5 more)

### Community 81 - "screens/classrooms.tsx"
Cohesion: 0.26
Nodes (10): cache, s, SharedPlans(), cache, Classrooms(), Profile, ClassCache, Classroom (+2 more)

### Community 83 - "web-classes.mjs"
Cohesion: 0.22
Nodes (8): Sınıf oluşturma ve katılım, iOS sınıf oluşturma ve kodla katılım, env, id, ios(), password, register(), tap()

### Community 84 - "Sunum demosu: çözülmüş testler ve beklenen sonuçlar"
Cohesion: 0.25
Nodes (7): Akış, Dosyalar, Ekipten gereken, Kâğıt okuma çıktısı, Sunum demosu: çözülmüş testler ve beklenen sonuçlar, Yeniden üretme, Öğrenciler

### Community 85 - "SmsAsistani"
Cohesion: 0.19
Nodes (7): main(), numara_ozeti(), ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı)., Önce çözülmemiş, kolaydan zora. TK'nin bilgi haritası bağlanınca burası…, Oturum başında bir kez: öğrenci bilgisi (TK) + RAG'dan uygun sorular + yerel…, SmsAsistani, Yanit

### Community 86 - "game-scene.tsx"
Cohesion: 0.07
Nodes (46): GameCanvas(), Viewport(), covers, Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli, Serbest düşüş kapak görseli (+38 more)

### Community 87 - "json"
Cohesion: 0.19
Nodes (10): json, _gonder_http(), main(), ogrenci_sesleri(), Uçtan uca deneme: model sunucusu açıkken SMS ve telefon senaryolarını baştan…, sms(), dosya_denetle(), main() (+2 more)

### Community 88 - "sms_asistani.py"
Cohesion: 0.10
Nodes (23): dataclasses, logging, Temel'in RAG servisine ve TK'nin öğrenci eşlemesine bağlantı. 1. Öğrenci…, Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın…, EşitAI SMS (10.2) ve telefon (10.3) erişim asistanı çekirdeği., _env_dosyasi(), OpenAI uyumlu sohbet uç noktası istemcisi (vLLM, llama.cpp llama-server,…, Sunucusuz deneme için: llama-cpp-python ile GGUF dosyasını süreç içinde… (+15 more)

### Community 90 - "kesir_veri_uret.py"
Cohesion: 0.13
Nodes (16): Random, ek(), latex_duz(), mai_cek(), mai_donustur(), mai_kod(), mai_yanilgi(), main() (+8 more)

### Community 91 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.12
Nodes (15): 1.7 İki asistan için Türkçe veri kaynaklarını, lisansları ve kullanım izinlerini listeleme, 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi (+7 more)

### Community 92 - "poll"
Cohesion: 0.22
Nodes (10): files, hash, paths, canPoll(), poll(), setForeground(), useLearning(), Ağ ve eşitleme ölçümleri (+2 more)

### Community 94 - "EsitSmsModule"
Cohesion: 0.14
Nodes (10): EsitSmsModule, EsitVideoModule, Module, EsitVideoModule, AVFoundation, Context, EsitVideo Android ve iOS modül kaydı, ExpoModulesCore (+2 more)

### Community 95 - "Baglam"
Cohesion: 0.10
Nodes (16): Baglam, Bir öğrenci sorusu için modele verilecek bilgi paketi., Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma (+8 more)

### Community 96 - "learning.ts"
Cohesion: 0.13
Nodes (33): Classrooms(), Choices(), LearnerProfile(), s, size(), Choices(), LearnerProfile(), Scores (+25 more)

### Community 97 - "bookletPDF"
Cohesion: 0.19
Nodes (12): Booklets(), Booklets(), device, Örnek kitapçık ve yanıt sayfası, Manrope yazı tipi lisansı, bookletPDF(), Cihazsız eğitim ve çalışma kitapçıkları, Kitapçık kurulumu ve testleri (+4 more)

### Community 99 - "web-screens.mjs"
Cohesion: 0.22
Nodes (7): Yerel doğrulama, 15.1 Fonksiyonel testler, client(), config, signup(), errors, screens

### Community 100 - "ModelHatasi"
Cohesion: 0.18
Nodes (7): Exception, ModelHatasi, OpenAIIstemci, _ortam(), _ortam_anahtar(), ESITAI_MODEL_<ad> yoksa ESITAI_LLM_<ad karşılığı> (Temel'in adları)., test_bos_model_cevabi_yedege_duser()

### Community 102 - "public.visible_course_library"
Cohesion: 0.29
Nodes (9): public.class_members, public.classrooms, public.course_assignments, public.course_topics, public.courses, public.profiles, public.assign_student_homework(), public.visible_course_library() (+1 more)

### Community 103 - "test_team_calls.py"
Cohesion: 0.20
Nodes (21): team_calls(), action(), live_call(), next_url(), panel(), proxy(), fixture, parametrize (+13 more)

### Community 104 - "web-workshop.mjs"
Cohesion: 0.50
Nodes (3): click(), errors, open()

### Community 105 - "sms-telefon-asistani/README.md"
Cohesion: 0.17
Nodes (9): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+1 more)

### Community 106 - "pathlib"
Cohesion: 0.08
Nodes (23): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, _env_dosyasi(), OpenAIUyumluLLM, ortamdan_llm(), OpenAI uyumlu sohbet istemcisi. Aynı istemci; yerelde Ollama…, Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri…, `dusunme`: reasoning_effort değeri. Gemma 4 gibi düşünen modeller varsayılan…, Ortam değişkenleri tanımlı değilse None döner; sistem LLM'siz modda çalışır.… (+15 more)

### Community 107 - "Fraction"
Cohesion: 0.10
Nodes (20): Kayıt alanları, Nasıl doğrulandı, deger(), devirli(), dogrula(), dogrula_02(), dolgu_secenek(), _fr() (+12 more)

### Community 108 - "screens/courses.tsx"
Cohesion: 0.11
Nodes (21): cache, Courses(), Props, s, cache, Courses(), Library(), MaterialReader (+13 more)

### Community 110 - "radar.mjs"
Cohesion: 0.22
Nodes (12): room(), desk(), args, change(), deny(), first(), join(), ok() (+4 more)

### Community 111 - "EşitAI"
Cohesion: 0.18
Nodes (20): SMS geçidi olarak Android telefon, Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, 10. Teknoloji kararları ve paralel geliştirme, Henüz seçilmemiş hizmetler, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon, Android SMS geçidi (+12 more)

### Community 112 - "mobile/package.json"
Cohesion: 0.29
Nodes (6): main, name, private, scripts, start, version

### Community 113 - "veri_hazirla.py"
Cohesion: 0.18
Nodes (11): baseline, baglam_paketi(), mesajlari_hazirla(), Arama/SMS başında bir kez çekilen ders bağlamı (ortak RAG'dan gelecek kısmın…, Kaydın geçmişini chat şablonu biçiminde döndürür. son_dahil=False: son asistan…, bolum_var(), egitim_konusmalari(), kayitlari_yukle() (+3 more)

### Community 114 - "TelefonAsistani"
Cohesion: 0.27
Nodes (6): WhisperSTT, TelefonAsistani, Bilesenler, STT/TTS/asistan ağır nesneleri ilk aramada bir kez yüklenir; testlerde…, tts_yukle(), Telefon asistanı (10.3, 10.4, 10.5)

### Community 116 - "ozetle"
Cohesion: 0.67
Nodes (4): ozetle(), oran(), satir(), Sonuç listesinden kanal ve durum bazında oranlar.

### Community 117 - "Ekip yol haritası"
Cohesion: 0.43
Nodes (7): Graphify, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Ekip yol haritası

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 120 - "@react-three/fiber"
Cohesion: 0.50
Nodes (4): @react-three/fiber, @react-three/fiber, @react-three/fiber, @react-three/fiber

### Community 121 - "materials.ts"
Cohesion: 0.05
Nodes (65): c, elements(), Layout, MaterialReader(), SourceEditor(), speech, MaterialReader(), SourceEditor() (+57 more)

### Community 123 - "baseline.py"
Cohesion: 0.36
Nodes (9): calistir(), main(), oku(), Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve…, motor verilirse (uret(msgs, kayit) -> (metin, ilk_token_sn)) onu kullanır;…, Kaydedilmiş sonuçları modeli yeniden çalıştırmadan güncel kurallarla puanlar., veri_yukle(), yeniden_puanla() (+1 more)

### Community 124 - "telefon_parcalari"
Cohesion: 0.25
Nodes (7): AkisSeyreltici, mulaw_kodla(), float32 [-1, 1] -> μ-law baytları (G.711)., Akış hâlinde gelen parçalar için durumlu tam sayı oranlı aşağı örnekleme (ör.…, Twilio'ya gidecek 8 kHz μ-law bayt parçaları (örtüşmesiz, parça sınırında tık…, _seviye(), telefon_parcalari()

### Community 125 - "puanla.py"
Cohesion: 0.22
Nodes (10): chrf(), kesir_bicimleri(), norm(), Otomatik puanlama kuralları. Her kontrol True/False ya da uygulanamazsa None…, 3/12' -> ['3/12', 'üç bölü on iki', 'on ikide üç'], Basit karakter n-gram F-skoru (0-100). Referansa benzerlik; tek başına kalite…, soz(), e4b-q4-cpu değerlendirme özeti (+2 more)

### Community 126 - "20261219150000_skill_maps.sql"
Cohesion: 0.33
Nodes (6): public.clear_skill_map, public.learning_profiles, on_class_exit, on_plan_share_change, public.skill_maps, public.classrooms

### Community 127 - "courses.mjs"
Cohesion: 0.25
Nodes (6): args, homework, list(), ok(), [room], topics

### Community 134 - "art.ts"
Cohesion: 0.18
Nodes (5): metadata, art, levels, mark, sectors

### Community 135 - "Cozum"
Cohesion: 0.40
Nodes (3): Cozum, ndarray, SahteSTT

### Community 136 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.40
Nodes (5): Colab'da ince ayar (10.19), Klasörler, SMS ve Telefon Eğitim Erişim Asistanı (İzzet), Temel'in RAG'ı ve TK ile bağlantı (ödev, bağlam, sınıf), Çalıştırma

### Community 137 - "RagServisi"
Cohesion: 0.14
Nodes (13): Odev, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı., LLM, KazanimBilgisi, date, RagServisi, Öğretmenin kaynağı: ödev ya da özel konu anlatımı (başlık + metin) ve isteğe…, SMS ve sesli özetler ödev yüklenirken bir kez hazırlanır. GSM-7 çevirisi ve son… (+5 more)

### Community 138 - "Aşama 12. Erişilebilir eğitim"
Cohesion: 0.13
Nodes (24): LessonPanel(), ui(), img(), Student(), Guide(), 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz, Engelli Öğrenciler İçin Erişilebilir Eğitim (+16 more)

### Community 143 - "@esitai/shared"
Cohesion: 0.50
Nodes (4): @esitai/shared, @esitai/shared, @esitai/shared, @esitai/shared

### Community 144 - "public.lab_reports"
Cohesion: 0.40
Nodes (5): public.lab_reports(), public.lab_submissions, public, public.classrooms, public.profiles

### Community 145 - "profiles.mjs"
Cohesion: 0.40
Nodes (4): ok(), plan, read(), settings

### Community 146 - "1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)"
Cohesion: 0.18
Nodes (11): 0.2'de eklenen yanılgı kodları, 0.3'te neler değişti, 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf), Bulunan sorun: Matematik.ai'de 6. sınıf kodları, Kaynaklar, Küme ayrımı, Sonraki adımlar, Tanılama testleri (+3 more)

### Community 148 - "web-graphics.mjs"
Cohesion: 0.67
Nodes (3): checkpoint(), errors, open()

### Community 149 - "public.my_classrooms"
Cohesion: 0.62
Nodes (6): public.class_members, public.classrooms, public.create_classroom(), public.join_classroom(), public.my_classrooms(), public.profiles

### Community 150 - "setup"
Cohesion: 0.67
Nodes (3): pin(), fixture, setup()

### Community 157 - "calistir.sh"
Cohesion: 0.50
Nodes (3): HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

## Knowledge Gaps
- **470 isolated node(s):** `extends`, `expo/tsconfig.base`, `strict`, `device`, `icons` (+465 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `Test ve optimizasyon`, `app/lab.tsx`, `screens/booklets.tsx`, `workshop.ts`, `Aşama 12. Erişilebilir eğitim`, `public.my_courses`, `evaluation.ts`, `Aşama 10. Eğitim Erişim Asistanı`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `Aşama 1. Proje analizi ve planlama`, `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`, `public.profiles`, `web-reader.mjs`, `radar.ts`, `public.booklets`, `Çevrimdışı öncelikli çalışma planı`, `Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı`, `booklets.mjs`, `screens/access.tsx`, `Aşama 11. Cihazsız eğitim sistemi`, `src/index.ts`, `Temel`, `lab-figure.ts`, `test_paper.py`, `poll`, `bookletPDF`, `web-screens.mjs`, `EşitAI`, `Ekip yol haritası`, `materials.ts`?**
  _High betweenness centrality (0.188) - this node is a cross-community bridge._
- **Why does `Twilio ve Android SMS pilotu` connect `EşitAI` to `access.py`, `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`, `channel_assistant.py`, `channels.py`, `test_channels.py`, `Aşama 10. Eğitim Erişim Asistanı`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Why does `EşitAI` connect `EşitAI` to `TK`, `bookletPDF`, `src/index.ts`, `app/lab.tsx`, `Temel`, `Test ve optimizasyon`, `Aşama 1. Proje analizi ve planlama`, `optical.ts`, `knowledge.ts`, `web-classes.mjs`, `Çevrimdışı öncelikli çalışma planı`, `Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı`, `public.my_courses`, `materials.ts`, `evaluation.ts`, `Aşama 10. Eğitim Erişim Asistanı`, `app/studio.tsx`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `extends`, `expo/tsconfig.base`, `strict` to the rest of the system?**
  _470 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.10338680926916222 - nodes in this community are weakly interconnected._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._