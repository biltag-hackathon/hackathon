# Graph Report - .  (2026-12-19)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2812 nodes · 6584 edges · 150 communities (128 shown, 22 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 265 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `352093da`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- test_paper.py
- test_telefon.py
- screens/booklets.tsx
- asistan/servis.py
- workshop.ts
- Uretici
- optical.ts
- dependencies
- pathlib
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
- Aşama 10. Eğitim Erişim Asistanı
- test_channels.py
- use-assistant.ts
- EşitAI RAG servisi: büyük model (uygulama ve web asistanı)
- public.lab_reports
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- start-supabase.mjs
- TK
- web-classes.mjs
- EşitAI
- public.my_classrooms
- screens/account.tsx
- poll
- Ekip yol haritası
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- Kişisel bilgi haritası
- public.profiles
- devDependencies
- Aşama 12. Erişilebilir eğitim
- screens/lab.tsx
- kesir
- radar.ts
- channels.py
- package.json
- public.booklets
- BaseModel
- Çevrimdışı öncelikli çalışma planı
- exampleFor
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
- Aşama 15. Test ve optimizasyon
- expo
- src/index.ts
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
- web-screens.mjs
- expo-file-system
- kesir_veri_uret.py
- 1.7 | Türkçe veri kaynakları
- Odev
- expo-crypto
- EsitSmsModule
- json
- learning.ts
- bookletPDF
- metro.config.js
- courses.mjs
- 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)
- expo-image-picker
- screens/covers.ts
- art.ts
- general
- sms-telefon-asistani/README.md
- channel_assistant.py
- Fraction
- courses.ts
- OpticalCamera
- expo
- Teknoloji kararları ve paralel geliştirme
- mobile/package.json
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- tts.py
- expo-document-picker
- tanilama_ve_ayrim.py
- screens/courses.tsx
- mobile/tsconfig.json
- esitai_rag/llm.py
- @react-three/fiber
- materials.py
- RagIstemci
- rag_sorusunu_cevir
- baseline.py
- Sunum demosu: çözülmüş testler ve beklenen sonuçlar
- EsitSmsModule.ts
- react-native-svg
- local-env.mjs
- esitai-api
- Cozum
- iOS hesap testi
- Bolutleyici
- .cevapla
- app/studio.tsx
- .kodla
- gsm7_mi
- ses_araclari.py
- .ogrenci
- @esitai/shared
- web-graphics.mjs
- fixture
- 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)
- post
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
9. `sms()` - 24 edges
10. `ham()` - 22 edges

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

## Communities (150 total, 22 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.11
Nodes (28): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+20 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 2 - "test_paper.py"
Cohesion: 0.24
Nodes (15): align(), digit_choice(), normalized(), post, In-memory reader for EşitAI's second A4 page. No automatic grade writes., scan(), teacher(), templates() (+7 more)

### Community 3 - "test_telefon.py"
Cohesion: 0.23
Nodes (13): asistan(), _konusma_cerceveleri(), _konusmayi_al(), Telefon asistanı testleri (model, STT ve TTS sahte)., Asistanın bir konuşmasını (media... mark) okur, mark adını döndürür., test_duyulamayinca_iki_denemede_kapatir(), test_karsilama_evet_soru_sorar(), test_ortak_telefonda_icerik_ve_kisisel_bilgi_yok() (+5 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.12
Nodes (35): device, Panel(), pick(), Props, Review(), s, ui(), Panel() (+27 more)

### Community 5 - "asistan/servis.py"
Cohesion: 0.10
Nodes (18): Expose only provider callbacks on the tunnel port. The student API stays local., Sample assistants. Account data and progress are handled by Supabase., Voice-only origin. The public relay proves it has reached this machine before…, BackgroundTasks, base64, FastAPI, pydantic, asistan_sms() (+10 more)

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

### Community 10 - "pathlib"
Cohesion: 0.08
Nodes (26): baseline, fractions, pathlib, re, dosya_denetle(), main(), Path, Veri biçimi denetleyicisi (Musa'nın veri isteğindeki kurallar). Kullanım:… (+18 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.18
Nodes (13): BaglamSaglayici, DosyaEslemesi, OgrenciBilgisi, SMS ve telefon için ortak: öğrenci bilgisi, ödevler ve oturum/arama başında…, Pilot için: anahtar (numara özeti ya da ogrenci_ref) -> öğrenci bilgisi.…, Temel'in RAG'ına (ödevler, /rag/baglam) ve öğrenci eşlemesine bağlantı testleri…, SahteRag, test_dosya_eslemesi() (+5 more)

### Community 12 - "scripts"
Cohesion: 0.04
Nodes (51): scripts, api, build:web, channels:api, channels:check, channels:init, channels:listen, channels:pilot (+43 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.09
Nodes (39): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o… (+31 more)

### Community 15 - "veri.py"
Cohesion: 0.11
Nodes (29): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının…, varsayilan_servis(), Belge, Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, BgeM3Embedder, BAAI/bge-m3: çok dilli, Türkçeyi destekler, 1024 boyutlu vektör üretir., EşitAI RAG servisi: büyük modelin (uygulama ve web) bilgi tabanı ve öğretmen… (+21 more)

### Community 16 - "Depo"
Cohesion: 0.10
Nodes (18): Depo, _ozet(), date, ndarray, Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller., Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla…, Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu…, Metni değişmemiş belgeleri ayıklar; yeniden yüklemede boşuna embedding… (+10 more)

### Community 17 - "test_rag.py"
Cohesion: 0.05
Nodes (32): OpenAIUyumluLLM, `dusunme`: reasoning_effort değeri. Gemma 4 gibi düşünen modeller varsayılan…, ascii_yap(), SMS'in GSM-7 ile 160 karaktere sığması için Türkçe harfleri sadeleştirir., Baglam, Bir öğrenci sorusu için modele verilecek bilgi paketi., BozukLLM, istemci() (+24 more)

### Community 18 - "dependencies"
Cohesion: 0.07
Nodes (28): base64-js, mediabunny, @noble/hashes, dependencies, base64-js, mediabunny, @noble/hashes, pdf-lib (+20 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 20 - "demo_uret.py"
Cohesion: 0.10
Nodes (21): collections, cevapla(), kagit(), main(), oneriler(), Sunum demosu için örnek öğrenciler, çözülmüş ön-son testler ve beklenen…, Ön testten sonra önerilen çalışma: önce ön koşullar, sonra destek gereken,…, Öğrencinin bu soruya verdiği cevap: (secenek_harfi, deger). Profildeki… (+13 more)

### Community 22 - "cevap_kontrol.py"
Cohesion: 0.12
Nodes (26): _bulunma(), deger_oku(), _devirli(), duzle(), esdeger_mi(), kesir_soz(), _payda_eki(), Fraction (+18 more)

### Community 23 - "v1_soru_bankasi.py"
Cohesion: 0.10
Nodes (27): anlam(), bolunmus(), butunden(), cikar(), deger(), denetle(), denk(), k() (+19 more)

### Community 24 - "Aşama 10. Eğitim Erişim Asistanı"
Cohesion: 0.14
Nodes (24): Access(), Uygulamada internetsiz SMS modu, scoreSync(), Uygulamada internetsiz SMS modu, Aşama 10. Eğitim Erişim Asistanı, 10.10 Android SMS izinlerini ve Google Play uygunluğunu gerçek cihaz prototipiyle değerlendirme, 10.11 İnternet, SMS ve tamamen çevrimdışı modlar arasında geçiş, ücret uyarısı ve kullanıcı onayı, 10.12 Mesaj kimliği, kaynak doğrulama, Türkçe karakterler ve çok parçalı SMS biçimi (+16 more)

### Community 25 - "test_channels.py"
Cohesion: 0.10
Nodes (26): call(), pin(), send(), setup(), sync(), test_adult_trial_consent_is_scoped_to_inbound_voice(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts() (+18 more)

### Community 26 - "use-assistant.ts"
Cohesion: 0.15
Nodes (22): Assistant(), c, c, Evaluation(), Assistant(), icons, Evaluation(), levels (+14 more)

### Community 27 - "EşitAI RAG servisi: büyük model (uygulama ve web asistanı)"
Cohesion: 0.15
Nodes (9): Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar (+1 more)

### Community 28 - "public.lab_reports"
Cohesion: 0.29
Nodes (7): restoreLab(), Deney defteri ve paylaşım, public.lab_reports(), public.lab_submissions, public, public.classrooms, public.profiles

### Community 29 - "use-lab.ts"
Cohesion: 0.11
Nodes (34): Axis, comparison(), Control, decimal(), describeLab(), Experiment, feedback(), finish() (+26 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.19
Nodes (15): 15.8 Uçtan uca öğrenci ve öğretmen senaryoları, account(), email(), id, ios(), see(), tap(), iOS öğrenci profili eşitleme testi (+7 more)

### Community 32 - "TK"
Cohesion: 0.11
Nodes (33): TK, Kabul testi, Kurulum, Ortak ders ve kayıt modeli, Servis sözleşmeleri, Web ve iOS simülatörü arasında eşitleme, Aşama 16. Hackathon hazırlığı, Aşama 2. Sistem mimarisi (+25 more)

### Community 33 - "web-classes.mjs"
Cohesion: 0.22
Nodes (8): Sınıf oluşturma ve katılım, iOS sınıf oluşturma ve kodla katılım, env, id, ios(), password, register(), tap()

### Community 34 - "EşitAI"
Cohesion: 0.20
Nodes (19): SMS geçidi olarak Android telefon, 10. Teknoloji kararları ve paralel geliştirme, Henüz seçilmemiş hizmetler, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon, Android SMS geçidi, Eğitim erişim asistanı, EşitAI (+11 more)

### Community 35 - "public.my_classrooms"
Cohesion: 0.62
Nodes (6): public.class_members, public.classrooms, public.create_classroom(), public.join_classroom(), public.my_classrooms(), public.profiles

### Community 36 - "screens/account.tsx"
Cohesion: 0.12
Nodes (23): Account(), c, client, Props, storage, cache, s, Account() (+15 more)

### Community 37 - "poll"
Cohesion: 0.21
Nodes (14): SharedPlans(), canPoll(), poll(), setForeground(), useLearning(), useSharedPlans(), public.learning_profile(), public.learning_profiles (+6 more)

### Community 38 - "Ekip yol haritası"
Cohesion: 0.11
Nodes (22): Musa, Graphify, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Pilot kapsamı ve roller (+14 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.12
Nodes (30): 1. Eğitim Erişim Asistanı, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, 9. Çevrimdışı öncelikli çalışma planı, EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu, Planlı telefon görüşmeleri, Problem (+22 more)

### Community 40 - "Kişisel bilgi haritası"
Cohesion: 0.15
Nodes (18): button(), font(), KnowledgeMap(), MapReview(), MapReview(), useMapReview(), public.clear_skill_map, public.learning_profiles (+10 more)

### Community 41 - "public.profiles"
Cohesion: 0.24
Nodes (8): auth.users, useIdentity(), public.create_profile, create_profile_on_signup, public.lesson_scores, public.profiles, public.sync_scores(), 4.7 Yetkilendirme sistemi

### Community 42 - "devDependencies"
Cohesion: 0.11
Nodes (19): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode (+11 more)

### Community 43 - "Aşama 12. Erişilebilir eğitim"
Cohesion: 0.12
Nodes (25): LessonPanel(), Student(), img(), Student(), Guide(), 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz, Engelli Öğrenciler İçin Erişilebilir Eğitim (+17 more)

### Community 44 - "screens/lab.tsx"
Cohesion: 0.09
Nodes (40): GameCanvas(), LabCanvas(), useTurntable(), device, Laboratory(), s, Scene(), s (+32 more)

### Community 45 - "kesir"
Cohesion: 0.22
Nodes (3): devirli(), kesir(), Devirli ondalık gösterim: devreden kısım tekrarlanıp '...' ile biter (2/3 ->…

### Community 46 - "radar.ts"
Cohesion: 0.05
Nodes (82): controls(), RadarConsent(), RoomPanel(), s, TeacherPanel(), Bar(), RadarConsent(), RoomPanel() (+74 more)

### Community 47 - "channels.py"
Cohesion: 0.12
Nodes (52): access_reply(), blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event() (+44 more)

### Community 48 - "package.json"
Cohesion: 0.22
Nodes (8): dependencies, three, name, private, workspaces, apps/*, packages/*, three

### Community 49 - "public.booklets"
Cohesion: 0.25
Nodes (9): useBookHistory(), public.booklets, public.my_booklets(), public.paper_learners, public, public.class_members, public.classrooms, 11.1 Kişiselleştirilmiş çalışma kitapçığı (+1 more)

### Community 52 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.15
Nodes (13): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+5 more)

### Community 53 - "exampleFor"
Cohesion: 0.11
Nodes (27): speech, speech, 2. Kişiselleştirilmiş Eğitim Asistanı, Aynı sınıfta tek kaynaktan farklı dersler, Dinamik öğrenci profili, Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Ortak öğrenme hedefi (+19 more)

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

### Community 59 - "telefon_servis.py"
Cohesion: 0.09
Nodes (17): asyncio, hashlib, hmac, BellekDeposu, Oturum, SMS oturumları. Telefon numarası saklanmaz; yalnızca anahtarlı özeti (HMAC)…, WhisperSTT, Bilesenler (+9 more)

### Community 60 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.19
Nodes (20): 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 6. Eğitim Materyallerinin Dönüştürülmesi, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Belirsiz yanıtları öğretmene iletme, Onaylı sonuçlarla harita güncelleme, Öğrenme Eksikliklerinin Tespit Edilmesi (+12 more)

### Community 61 - "dependencies"
Cohesion: 0.06
Nodes (35): dependencies, expo-asset, expo-camera, expo-font, expo-gl, @expo-google-fonts/plus-jakarta-sans, expo-keep-awake, expo-media-library (+27 more)

### Community 62 - "library.ts"
Cohesion: 0.14
Nodes (22): Course, coursesFor(), curriculum, gradeLevel(), grades, Item, [M, F, T, E, S, K, H, I], plan (+14 more)

### Community 64 - "Aşama 15. Test ve optimizasyon"
Cohesion: 0.11
Nodes (17): files, hash, paths, Ağ ve eşitleme ölçümleri, Mobil testler ve kalan kontroller, Aşama 15. Test ve optimizasyon, 15.1 Fonksiyonel testler, 15.11 Eksik, sırasız, yinelenen ve sahte SMS ile Türkçe karakter ve ücret uyarısı testleri (+9 more)

### Community 65 - "expo"
Cohesion: 0.14
Nodes (13): expo, name, plugins, scheme, slug, userInterfaceStyle, version, expo-sharing (+5 more)

### Community 66 - "src/index.ts"
Cohesion: 0.10
Nodes (35): Props, ReaderSettings(), s, speaker, ui(), ReaderSettings(), speaker, boot() (+27 more)

### Community 67 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 68 - "page.tsx"
Cohesion: 0.17
Nodes (10): Assistant, Classrooms, KnowledgeMap, Laboratory, LearnerProfile, Optical, TeacherPanel, CourseCards() (+2 more)

### Community 69 - "lab-figure.ts"
Cohesion: 0.21
Nodes (15): Sanal Laboratuvar, diagram(), sun(), times(), useFrameTime(), measure(), Run, values() (+7 more)

### Community 70 - "student.tsx"
Cohesion: 0.14
Nodes (20): App(), c, db, Optical(), wash, c, CourseCards(), Games() (+12 more)

### Community 71 - "evaluation.ts"
Cohesion: 0.20
Nodes (23): fresh(), mark(), pair(), prefs, Answer, begin(), correct(), delay (+15 more)

### Community 72 - "materials.ts"
Cohesion: 0.12
Nodes (31): c, Layout, MaterialReader(), material, topic, Preferences, Question, activities (+23 more)

### Community 73 - "web/package.json"
Cohesion: 0.13
Nodes (14): devDependencies, serve, @types/node, @types/react-dom, name, private, scripts, build (+6 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.22
Nodes (13): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, 3/12' -> ['3/12', 'üç bölü on iki', 'on ikide üç'] (sızıntı kontrolü için)., Sınırı aşarsa cümle sınırından keser; tek cümle de uzunsa kelime sınırından. (+5 more)

### Community 75 - "studio-art.ts"
Cohesion: 0.21
Nodes (8): gameArt, gameDrawing(), labArt, libraryArt, repeat(), star(), svg(), vista

### Community 76 - "sms_asistani.py"
Cohesion: 0.06
Nodes (42): Exception, logging, Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın…, EşitAI SMS (10.2) ve telefon (10.3) erişim asistanı çekirdeği., ModelHatasi, OpenAIIstemci, varsayilan_model(), degerlendir() (+34 more)

### Community 77 - "Temel"
Cohesion: 0.23
Nodes (16): Temel, Eğitime dönüş için telafi programı, Aşama 6. Kişiselleştirilmiş Eğitim Asistanı, Aşama 8. Kendini değerlendiren yapay zekâ, 6.10 Genel asistan modelini eğitme, doğrulama ve sürümünü TK’ye teslim etme, 6.2 Öğrenciye özel ders anlatımı, 6.4 Seviyeye göre soru oluşturma, 6.5 Cevap değerlendirme (+8 more)

### Community 78 - "radar.mjs"
Cohesion: 0.31
Nodes (9): args, change(), deny(), first(), join(), ok(), post, read() (+1 more)

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.22
Nodes (17): KapaliModel, SMS asistanı testleri: python -m pytest testler -q, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla() (+9 more)

### Community 80 - "booklets.mjs"
Cohesion: 0.25
Nodes (8): room(), answers, args, desk(), mine(), ok(), paper, share()

### Community 81 - "knowledge.ts"
Cohesion: 0.14
Nodes (26): c, states, icons, KnowledgeMap(), store, add(), AccessEvent, analyze() (+18 more)

### Community 83 - "assistant.ts"
Cohesion: 0.28
Nodes (14): Action, actions, difficulty(), exercise(), fractionReply(), interpret(), Journal, makePlan() (+6 more)

### Community 84 - "web-materials.mjs"
Cohesion: 0.16
Nodes (16): SourceEditor(), send(), test_convert(), test_invalid(), test_scanned_and_encrypted(), library, parametrize, Belge servisi ve çevrimdışı kullanım (+8 more)

### Community 85 - "SmsAsistani"
Cohesion: 0.19
Nodes (7): main(), numara_ozeti(), ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı)., Önce çözülmemiş, kolaydan zora. TK'nin bilgi haritası bağlanınca burası…, Oturum başında bir kez: öğrenci bilgisi (TK) + RAG'dan uygun sorular + yerel…, SmsAsistani, Yanit

### Community 86 - "game-scene.tsx"
Cohesion: 0.08
Nodes (35): Viewport(), Confetti(), cube, GameScene(), GameSceneProps, Island(), Palm(), Towers() (+27 more)

### Community 87 - "web-reader.mjs"
Cohesion: 0.20
Nodes (9): Erişilebilirlik testleri, 15.3 Erişilebilirlik testleri, iOS sesli anlatım ve altyazı testi, iOS iki dilli erişilebilir ders testi, audit(), button(), errors, tap() (+1 more)

### Community 88 - "web-screens.mjs"
Cohesion: 0.14
Nodes (17): cover, Test ve optimizasyon, Yerel doğrulama, Aşama 3. UI/UX tasarımı, 3.1 Logo ve kurumsal kimlik, 3.2 Renk paleti ve tipografi, 3.6 Erişilebilirlik tasarımları, 3.7 Mobil ve masaüstü uyumluluğu (+9 more)

### Community 90 - "kesir_veri_uret.py"
Cohesion: 0.13
Nodes (16): Random, ek(), latex_duz(), mai_cek(), mai_donustur(), mai_kod(), mai_yanilgi(), main() (+8 more)

### Community 91 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.22
Nodes (9): 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi, Sonraki görevler için notlar (+1 more)

### Community 92 - "Odev"
Cohesion: 0.17
Nodes (12): Odev, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı., kisalt(), parcala(), Metni cümle sınırından keserek `sinir` karaktere indirir., Metni paragraf sınırlarını koruyarak yaklaşık `hedef` karakterlik parçalara…, date, Öğretmenin kaynağı: ödev ya da özel konu anlatımı (başlık + metin) ve isteğe… (+4 more)

### Community 94 - "EsitSmsModule"
Cohesion: 0.14
Nodes (10): EsitSmsModule, EsitVideoModule, Module, EsitVideoModule, AVFoundation, Context, EsitVideo Android ve iOS modül kaydı, ExpoModulesCore (+2 more)

### Community 95 - "json"
Cohesion: 0.07
Nodes (27): argparse, add_pilot(), Local pilot configuration. Never print credentials, phone numbers or PINs., pin_hash(), Run a developer-only Gemini check with fixed examples and no telephony or user…, json, os, secrets (+19 more)

### Community 96 - "learning.ts"
Cohesion: 0.13
Nodes (32): Classrooms(), Choices(), LearnerProfile(), s, SharedPlans(), size(), Choices(), LearnerProfile() (+24 more)

### Community 97 - "bookletPDF"
Cohesion: 0.21
Nodes (11): Booklets(), Booklets(), device, Örnek kitapçık ve yanıt sayfası, Manrope yazı tipi lisansı, bookletPDF(), Cihazsız eğitim ve çalışma kitapçıkları, Kitapçık kurulumu ve testleri (+3 more)

### Community 99 - "courses.mjs"
Cohesion: 0.33
Nodes (5): args, list(), ok(), [room], topics

### Community 100 - "7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)"
Cohesion: 0.17
Nodes (10): 1.9 Sınıf ve kazanıma göre ders, soru, çözüm ve yanlış cevap örnekleri toplama, 7.1 Müfredat ve konu ilişkileri, 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf), 7.1 | Öğrenme çıktıları, 7.2 | Ön koşullar, Ekip için notlar, Harita, Kaynak (+2 more)

### Community 102 - "screens/covers.ts"
Cohesion: 0.26
Nodes (11): covers, covers, Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli, Serbest düşüş kapak görseli, Yaprak ve ışık kapak görseli (+3 more)

### Community 103 - "art.ts"
Cohesion: 0.18
Nodes (5): metadata, art, levels, mark, sectors

### Community 104 - "general"
Cohesion: 0.29
Nodes (11): example(), ExampleRequest, general(), BaseModel, post, Gemini writes the explanation; the reviewed sample is the reference and…, teach(), TeachingRequest (+3 more)

### Community 105 - "sms-telefon-asistani/README.md"
Cohesion: 0.11
Nodes (14): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+6 more)

### Community 106 - "channel_assistant.py"
Cohesion: 0.10
Nodes (19): context(), engines(), Bridge to the team's local SMS and telephone dialogue engines, without a second…, sms_reply(), voice_reply(), VoiceTurn, ask(), load_env() (+11 more)

### Community 107 - "Fraction"
Cohesion: 0.14
Nodes (14): Nasıl doğrulandı, deger(), dogrula(), dogrula_02(), dolgu_secenek(), _fr(), ondalik(), Fraction (+6 more)

### Community 108 - "courses.ts"
Cohesion: 0.10
Nodes (31): cache, Courses(), Library(), MaterialReader, Props, SourceEditor, blank(), Course (+23 more)

### Community 111 - "Teknoloji kararları ve paralel geliştirme"
Cohesion: 0.17
Nodes (12): Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, Teknoloji kararları ve paralel geliştirme, Mobil · React Native, Expo Development Build, TypeScript, NativeWind, Web · Next.js, TypeScript, Tailwind CSS, shadcn/ui, Ortak istemci mantığı · TypeScript, Zustand, Yerel veri · Mobilde SQLite, web’de IndexedDB, Sunucu · Python, FastAPI, Docker (+4 more)

### Community 112 - "mobile/package.json"
Cohesion: 0.29
Nodes (6): main, name, private, scripts, start, version

### Community 113 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.25
Nodes (8): Öğrenciye gidecek son SMS metni: GSM-7'ye uygun ve tek SMS (160 septet)., sms_metni(), Colab'da ince ayar (10.19), Klasörler, SMS asistanı (10.2), SMS ve Telefon Eğitim Erişim Asistanı (İzzet), Temel'in RAG'ı ve TK ile bağlantı (ödev, bağlam, sınıf), Çalıştırma

### Community 114 - "tts.py"
Cohesion: 0.13
Nodes (16): AkisSeyreltici, Akış hâlinde gelen parçalar için durumlu tam sayı oranlı aşağı örnekleme (ör.…, EmaTTS, kesir_soz(), konusma_metni(), 10.5 Metni konuşmaya çevirme: EMA Lightning (Apache 2.0, Türkçe, 8,6M…, Twilio'ya gidecek 8 kHz μ-law bayt parçaları (örtüşmesiz, parça sınırında tık…, 3, 12 -> 'on ikide üç' (Türkçede kesir paydadan başlayarak okunur). (+8 more)

### Community 116 - "tanilama_ve_ayrim.py"
Cohesion: 0.29
Nodes (11): ayrim_uygula(), _ciftler(), _kod_sira(), _madde(), Ön-son tanılama testleri ve eğitim / doğrulama / test ayrımı.…, Her kayda `ayrim` alanı ekler. Kazanım ve kaynak bazında %80 / %10 / %10;…, Aynı şablon ve zorlukta, daha önce kullanılmamış soru çiftleri seçer.…, _sira() (+3 more)

### Community 117 - "screens/courses.tsx"
Cohesion: 0.24
Nodes (8): cache, Courses(), Props, s, elements(), MaterialReader(), SourceEditor(), iOS kaynak düzenleme ve okuma testi

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 119 - "esitai_rag/llm.py"
Cohesion: 0.25
Nodes (6): _env_dosyasi(), LLM, OpenAI uyumlu sohbet istemcisi. Aynı istemci; yerelde Ollama…, Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri…, Protocol, typing

### Community 120 - "@react-three/fiber"
Cohesion: 0.50
Nodes (4): @react-three/fiber, @react-three/fiber, @react-three/fiber, @react-three/fiber

### Community 121 - "materials.py"
Cohesion: 0.39
Nodes (7): convert(), extract(), office(), paragraphs(), pdf(), post, Read text only. Uploaded documents are never written to a file.

### Community 124 - "rag_sorusunu_cevir"
Cohesion: 0.25
Nodes (8): kisa_mi(), rag_sorusunu_cevir(), SMS'e (Musa'nın kısa `soru_sms` metniyle de olabilir) ve telefona sığıyor mu?…, Temel'in /rag/baglam ornek_sorular öğesi (Musa 1.9 biçimi) -> asistanın soru…, SMS'teki soru: tam metin 160'a sığmazsa Musa'nın kısa `soru_sms` metni…, soru_metni(), test_rag_sorusu_cevrilir(), test_uzun_soru_kisa_sms_metniyle_alinir_cok_uzun_atlanir()

### Community 125 - "baseline.py"
Cohesion: 0.07
Nodes (33): calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve…, motor verilirse (uret(msgs, kayit) -> (metin, ilk_token_sn)) onu kullanır;… (+25 more)

### Community 126 - "Sunum demosu: çözülmüş testler ve beklenen sonuçlar"
Cohesion: 0.25
Nodes (7): Akış, Dosyalar, Ekipten gereken, Kâğıt okuma çıktısı, Sunum demosu: çözülmüş testler ve beklenen sonuçlar, Yeniden üretme, Öğrenciler

### Community 127 - "EsitSmsModule.ts"
Cohesion: 0.33
Nodes (3): direct(), EsitSmsModule, inbox

### Community 134 - "Cozum"
Cohesion: 0.40
Nodes (3): Cozum, ndarray, SahteSTT

### Community 135 - "iOS hesap testi"
Cohesion: 0.67
Nodes (3): Form(), Hesap testleri, iOS hesap testi

### Community 136 - "Bolutleyici"
Cohesion: 0.23
Nodes (6): Bolutleyici, Enerji tabanlı konuşma bölütleme (VAD). 20 ms'lik çerçevelerle beslenir, bitmiş…, Konuşma bittiyse tüm konuşmayı (float32) döndürür, yoksa None., AramaOturumu, Metinleri sırayla seslendirir; sonunda bir işaret (mark) yollar., WebSocket

### Community 137 - ".cevapla"
Cohesion: 0.33
Nodes (4): Cevap, cevap_sizdi_mi(), Model yokken (ya da cevap sızdırdığında): öğretmenin kuralına uygun hazır cevap., Gizli cevap modelin cevabında geçiyor mu? Öğrenci aynı cevabı kendisi yazdıysa…

### Community 138 - "app/studio.tsx"
Cohesion: 0.18
Nodes (20): Canvas, Games(), img(), Overview(), Shelf, Stage(), arrows, Board (+12 more)

### Community 140 - "gsm7_mi"
Cohesion: 0.50
Nodes (5): gsm7_mi(), Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67)., sms_parca_sayisi(), test_sms_odev_komutu_rag_ozetini_gonderir(), test_sms_gsm7_tek_parca()

### Community 141 - "ses_araclari.py"
Cohesion: 0.17
Nodes (14): io, _alcak_geciren(), mulaw_coz(), mulaw_kodla(), ndarray, Telefon sesi yardımcıları (yalnızca numpy): G.711 μ-law, yeniden örnekleme,…, μ-law baytları -> float32 [-1, 1]., float32 [-1, 1] -> μ-law baytları (G.711). (+6 more)

### Community 143 - "@esitai/shared"
Cohesion: 0.50
Nodes (4): @esitai/shared, @esitai/shared, @esitai/shared, @esitai/shared

### Community 144 - "web-graphics.mjs"
Cohesion: 0.67
Nodes (3): checkpoint(), errors, open()

### Community 146 - "1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)"
Cohesion: 0.13
Nodes (14): 0.2'de eklenen yanılgı kodları, 0.3'te neler değişti, 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf), Bulunan sorun: Matematik.ai'de 6. sınıf kodları, Kaynaklar, Kayıt alanları, Küme ayrımı, Sonraki adımlar (+6 more)

### Community 157 - "calistir.sh"
Cohesion: 0.50
Nodes (3): HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

## Knowledge Gaps
- **470 isolated node(s):** `extends`, `expo/tsconfig.base`, `strict`, `device`, `icons` (+465 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `test_paper.py`, `screens/booklets.tsx`, `workshop.ts`, `Aşama 10. Eğitim Erişim Asistanı`, `use-assistant.ts`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `EşitAI`, `poll`, `Ekip yol haritası`, `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`, `Kişisel bilgi haritası`, `public.profiles`, `Aşama 12. Erişilebilir eğitim`, `screens/lab.tsx`, `radar.ts`, `public.booklets`, `exampleFor`, `Aşama 11. Cihazsız eğitim sistemi`, `Aşama 15. Test ve optimizasyon`, `src/index.ts`, `lab-figure.ts`, `evaluation.ts`, `materials.ts`, `web-reader.mjs`, `web-screens.mjs`, `bookletPDF`, `general`, `courses.ts`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Why does `EşitAI` connect `EşitAI` to `TK`, `bookletPDF`, `src/index.ts`, `web-classes.mjs`, `Ekip yol haritası`, `optical.ts`, `Kişisel bilgi haritası`, `app/studio.tsx`, `courses.ts`, `screens/lab.tsx`, `radar.ts`, `web-materials.mjs`, `exampleFor`, `web-screens.mjs`, `use-assistant.ts`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Why does `Twilio ve Android SMS pilotu` connect `EşitAI` to `asistan/servis.py`, `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`, `channel_assistant.py`, `channels.py`, `test_channels.py`, `json`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `extends`, `expo/tsconfig.base`, `strict` to the rest of the system?**
  _470 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.10795454545454546 - nodes in this community are weakly interconnected._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._