# Graph Report - .  (2026-12-19)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2805 nodes · 6479 edges · 162 communities (122 shown, 40 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 247 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `58d69afe`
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
- json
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
- Aşama 15. Test ve optimizasyon
- test_channels.py
- use-assistant.ts
- EşitAI RAG servisi: büyük model (uygulama ve web asistanı)
- Sanal laboratuvar
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- start-supabase.mjs
- TK
- web-classes.mjs
- Teknoloji kararları ve paralel geliştirme
- public.my_classrooms
- art.ts
- useSharedPlans
- Aşama 1. Proje analizi ve planlama
- EşitAI
- screens/knowledge-map.tsx
- public.profiles
- devDependencies
- public.my_courses
- screens/lab.tsx
- Fraction
- radar.ts
- access.py
- package.json
- public.booklets
- channels.py
- Çevrimdışı öncelikli çalışma planı
- expo-gl
- radar.mjs
- lab.py
- screens/access.tsx
- public.courses
- web-workshop.mjs
- telefon_servis.py
- Aşama 11. Cihazsız eğitim sistemi
- dependencies
- screens/studio.tsx
- expo-image-manipulator
- expo-secure-store
- expo-sharing
- page.tsx
- compilerOptions
- lucide-react-native
- lab-figure.ts
- student.tsx
- evaluation.ts
- materials.ts
- react-native-url-polyfill
- guvenlik.py
- three
- sms_asistani.py
- Temel
- 10.6 Twilio Voice ile izinli ve planlı arama prototipi
- test_sms_asistani.py
- kesir_veri_uret.py
- src/index.ts
- react
- assistant.ts
- web-materials.mjs
- SmsAsistani
- game-scene.tsx
- web-reader.mjs
- web-screens.mjs
- expo-file-system
- expo-sqlite
- 1.7 | Türkçe veri kaynakları
- app/workshop.tsx
- expo-crypto
- EsitVideoModule
- model_istemci.py
- learning.ts
- bookletPDF
- metro.config.js
- Aşama 10. Eğitim Erişim Asistanı
- @expo-google-fonts/plus-jakarta-sans
- expo-image-picker
- expo-sms
- expo-speech
- main.py
- sms-telefon-asistani/README.md
- channel_assistant.py
- ondalik
- courses.ts
- OpticalCamera
- expo
- baseline.py
- mobile/package.json
- TelefonAsistani
- tts.py
- expo-document-picker
- expo-media-library
- expo-video
- mobile/tsconfig.json
- BellekDeposu
- @react-three/fiber
- @shopify/react-native-skia
- puanla.py
- app/lab.tsx
- veri_hazirla.py
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- EsitSmsModule.ts
- react-native-svg
- local-env.mjs
- esitai-api
- yeniden_ornekle
- EşitAI
- Bolutleyici
- ozetle
- web-graphics.mjs
- HF
- LlamaCpp
- ses_araclari.py
- Referans
- @esitai/shared
- BaseModel
- post
- 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)
- test_llm.py
- kesir_anlatim_ekle.py
- Ekip yol haritası
- upload
- esitai_rag/llm.py
- Kişiselleştirilmiş eğitim asistanı
- ek
- web-studio.mjs
- EşitAI veri v1 — sürüm notu
- calistir.sh
- setup
- OpenAIUyumlu
- expo-asset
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
- `Access()` --açıklar--> `Eğitim erişim asistanı`  [EXTRACTED]
  apps/web/app/access.tsx → README.md

## Import Cycles
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/library.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/reader.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 4-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 4-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/evaluation.ts`
- 5-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 5-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`

## Communities (162 total, 40 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.11
Nodes (28): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+20 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 2 - "test_paper.py"
Cohesion: 0.20
Nodes (17): local_auth(), require_role(), student(), align(), digit_choice(), normalized(), In-memory reader for EşitAI's second A4 page. No automatic grade writes., scan() (+9 more)

### Community 3 - "test_telefon.py"
Cohesion: 0.18
Nodes (15): Cozum, asistan(), _konusma_cerceveleri(), _konusmayi_al(), Telefon asistanı testleri (model, STT ve TTS sahte)., Asistanın bir konuşmasını (media... mark) okur, mark adını döndürür., SahteSTT, test_duyulamayinca_iki_denemede_kapatir() (+7 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.14
Nodes (30): device, Props, s, Panel(), read(), Review(), b, p (+22 more)

### Community 5 - "on_kontrol.py"
Cohesion: 0.13
Nodes (20): parametrize, degerlendir(), Degerlendirme, katla(), kesir_bul(), _ortak(), Öğrenci cevabını modelden önce kural tabanlı değerlendirir. Baseline'da model…, Sistem istemine eklenecek tek satırlık karar notu. (+12 more)

### Community 6 - "workshop.ts"
Cohesion: 0.15
Nodes (26): add(), blend(), Contents, contentsText(), doses(), effectNames, emptyMass, fits() (+18 more)

### Community 7 - "Uretici"
Cohesion: 0.09
Nodes (6): ascii_sms(), ham(), SMS için Türkçe karakterleri sadeleştirir (GSM-7, 160 karakter)., yanlislar: [(cevap, yanılgı_kodu)]. Tekrar ve çakışma varsa None döner., Seçenekleri soru gövdesinde karışık sırayla yazar: 'a, b ve c'., Uretici

### Community 8 - "optical.ts"
Cohesion: 0.06
Nodes (63): expo, name, plugins, scheme, slug, userInterfaceStyle, version, c (+55 more)

### Community 9 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, @esitai/shared, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react (+33 more)

### Community 10 - "json"
Cohesion: 0.16
Nodes (15): collections, json, dosya_denetle(), main(), Path, Veri biçimi denetleyicisi (Musa'nın veri isteğindeki kurallar). Kullanım:…, bol(), cumle_sayisi() (+7 more)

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
Cohesion: 0.09
Nodes (37): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının…, varsayilan_servis(), Belge, _ozet(), Ödevlerin ve vektör parçalarının SQLite deposu. Prototip için yerel SQLite…, Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, Metni değişmemiş belgeleri ayıklar; yeniden yüklemede boşuna embedding… (+29 more)

### Community 16 - "Depo"
Cohesion: 0.08
Nodes (24): Depo, Odev, date, ndarray, Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller., Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla…, Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu…, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı. (+16 more)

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

### Community 22 - "cevap_kontrol.py"
Cohesion: 0.11
Nodes (29): unicodedata, Kayıt alanları, _bulunma(), deger_oku(), _devirli(), duzle(), esdeger_mi(), kesir_soz() (+21 more)

### Community 23 - "v1_soru_bankasi.py"
Cohesion: 0.10
Nodes (27): anlam(), bolunmus(), butunden(), cikar(), deger(), denetle(), denk(), k() (+19 more)

### Community 24 - "Aşama 15. Test ve optimizasyon"
Cohesion: 0.13
Nodes (16): Access(), Mobil testler ve kalan kontroller, Aşama 15. Test ve optimizasyon, 10.15 iOS ve SMS izni olmayan Android için onaylı gönderim ve yanıt yapıştırma akışı, 15.10 İzin reddi ve iOS senaryolarında elle gönderim ve içe aktarmayı deneme, 15.11 Eksik, sırasız, yinelenen ve sahte SMS ile Türkçe karakter ve ücret uyarısı testleri, 15.12 Bağlantısızken uygulamayı yeniden açma ve bağlantı döndüğünde tek kayıt, tek puan doğrulaması, 15.13 Uçak modunda ilk açılış, indirilen ders, erişilebilirlik, test ve laboratuvar kontrolü (+8 more)

### Community 25 - "test_channels.py"
Cohesion: 0.21
Nodes (18): call(), send(), sync(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts(), test_empty_gemini_response_keeps_voice_lesson_open(), test_gateway_port_only_serves_signed_webhooks(), test_gemini_sms_and_signed_voice_do_not_send_call_metadata() (+10 more)

### Community 26 - "use-assistant.ts"
Cohesion: 0.20
Nodes (19): c, c, Evaluation(), Assistant(), icons, Evaluation(), levels, topics (+11 more)

### Community 27 - "EşitAI RAG servisi: büyük model (uygulama ve web asistanı)"
Cohesion: 0.15
Nodes (9): Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar (+1 more)

### Community 28 - "Sanal laboratuvar"
Cohesion: 0.17
Nodes (17): Laboratory(), Laboratory(), dateLabel(), reportLine(), restoreLab(), useLab(), Deney defteri ve paylaşım, Laboratuvar testleri (+9 more)

### Community 29 - "use-lab.ts"
Cohesion: 0.11
Nodes (32): Axis, comparison(), Control, decimal(), Experiment, feedback(), finish(), guidance() (+24 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.25
Nodes (13): 15.8 Uçtan uca öğrenci ve öğretmen senaryoları, account(), email(), id, ios(), see(), tap(), iOS öğrenci profili eşitleme testi (+5 more)

### Community 32 - "TK"
Cohesion: 0.11
Nodes (31): TK, cover, Aşama 16. Hackathon hazırlığı, Aşama 3. UI/UX tasarımı, Aşama 4. Temel platform, Aşama 5. Dinamik öğrenci profili, 16.1 Demo öğrenci hesapları, 16.2 Örnek sınıf oluşturma (+23 more)

### Community 33 - "web-classes.mjs"
Cohesion: 0.22
Nodes (8): Sınıf oluşturma ve katılım, iOS sınıf oluşturma ve kodla katılım, env, id, ios(), password, register(), tap()

### Community 34 - "Teknoloji kararları ve paralel geliştirme"
Cohesion: 0.12
Nodes (17): Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, Ortak ders ve kayıt modeli, Servis sözleşmeleri, 2.1 Frontend ve backend mimarisi, 2.12 İki model için örnek istek, yanıt ve hata biçimini belirleme, deneme servislerini kurma, 2.3 Yapay zekâ mimarisi, Teknoloji kararları ve paralel geliştirme (+9 more)

### Community 35 - "public.my_classrooms"
Cohesion: 0.62
Nodes (6): public.class_members, public.classrooms, public.create_classroom(), public.join_classroom(), public.my_classrooms(), public.profiles

### Community 36 - "art.ts"
Cohesion: 0.18
Nodes (5): metadata, art, levels, mark, sectors

### Community 37 - "useSharedPlans"
Cohesion: 0.30
Nodes (11): SharedPlans(), useLearning(), useSharedPlans(), public.learning_profile(), public.learning_profiles, public.shared_plans(), public.update_shared_plan(), public.class_members (+3 more)

### Community 38 - "Aşama 1. Proje analizi ve planlama"
Cohesion: 0.11
Nodes (18): Musa, Aşama 1. Proje analizi ve planlama, 1.1 Proje kapsamını kesinleştirme, 1.10 Tekrarları ayıklama, eğitim, doğrulama ve test kümelerini ayırıp sürümleme, 1.2 Kullanıcı rollerini belirleme, 1.3 Kullanıcı senaryolarını hazırlama, 1.5 Kullanılacak teknolojileri araştırma, 1.8 Kısa SMS ve telefon konuşması örneklerini bulma, kişisel verileri ayıklama (+10 more)

### Community 39 - "EşitAI"
Cohesion: 0.08
Nodes (35): 1. Eğitim Erişim Asistanı, 2. Kişiselleştirilmiş Eğitim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, 9. Çevrimdışı öncelikli çalışma planı, Aynı sınıfta tek kaynaktan farklı dersler (+27 more)

### Community 40 - "screens/knowledge-map.tsx"
Cohesion: 0.10
Nodes (31): button(), c, font(), KnowledgeMap(), MapReview(), states, icons, KnowledgeMap() (+23 more)

### Community 41 - "public.profiles"
Cohesion: 0.18
Nodes (11): auth.users, scoreSync(), useIdentity(), public.create_profile, create_profile_on_signup, public.lesson_scores, public.profiles, public.sync_scores() (+3 more)

### Community 42 - "devDependencies"
Cohesion: 0.11
Nodes (19): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode (+11 more)

### Community 43 - "public.my_courses"
Cohesion: 0.35
Nodes (11): public.assign_course(), public.course_assignments, public.course_topics, public.courses, public.create_course(), public.my_courses(), public.class_members, public.classrooms (+3 more)

### Community 44 - "screens/lab.tsx"
Cohesion: 0.17
Nodes (16): covers, LabCanvas(), useTurntable(), device, s, Scene(), s, Stage() (+8 more)

### Community 45 - "Fraction"
Cohesion: 0.15
Nodes (10): Nasıl doğrulandı, devirli(), dogrula_02(), _fr(), kesir(), Fraction, -3/4', '5/6', '2' biçimlerini Fraction'a çevirir (dogrula_02 için, deger()'den…, 0.2 şablonlarının cevaplarını soru metninden yeniden hesaplar. Hatalı kayıt… (+2 more)

### Community 46 - "radar.ts"
Cohesion: 0.05
Nodes (81): controls(), RadarConsent(), RoomPanel(), s, TeacherPanel(), Bar(), RadarConsent(), RoomPanel() (+73 more)

### Community 47 - "access.py"
Cohesion: 0.12
Nodes (30): access_reply(), blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event() (+22 more)

### Community 48 - "package.json"
Cohesion: 0.22
Nodes (8): dependencies, three, name, private, workspaces, apps/*, packages/*, three

### Community 49 - "public.booklets"
Cohesion: 0.29
Nodes (8): useBookHistory(), public.booklets, public.my_booklets(), public.paper_learners, public, public.class_members, public.classrooms, 11.7 Sonuçları öğrenci profiline aktarma

### Community 50 - "channels.py"
Cohesion: 0.10
Nodes (39): ask(), base(), deliver(), dialogue(), digest(), end(), prepare_sms(), SMSGate and Twilio adapters. No delivery occurs in the API process. (+31 more)

### Community 52 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.12
Nodes (19): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+11 more)

### Community 54 - "radar.mjs"
Cohesion: 0.06
Nodes (38): room(), answers, args, desk(), mine(), ok(), paper, args (+30 more)

### Community 55 - "lab.py"
Cohesion: 0.22
Nodes (10): guide(), pack(), BaseModel, post, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally., get (+2 more)

### Community 56 - "screens/access.tsx"
Cohesion: 0.14
Nodes (27): c, device, useStudentAccess(), Access(), device, useStudentAccess(), learnerStore, AccessEvent (+19 more)

### Community 58 - "web-workshop.mjs"
Cohesion: 0.50
Nodes (3): click(), errors, open()

### Community 59 - "telefon_servis.py"
Cohesion: 0.05
Nodes (48): asyncio, ask(), load_env(), one_line(), Gemini API client (OpenAI-compatible endpoint) for the app's assistants.…, Read KEY=value lines from the repo-root .env without overriding real env vars.…, One chat turn. Returns None on any failure so callers fall back to samples., SMS cards keep the message on one line; cut at a sentence end when possible. (+40 more)

### Community 60 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.20
Nodes (18): 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 6. Eğitim Materyallerinin Dönüştürülmesi, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Belirsiz yanıtları öğretmene iletme, Onaylı sonuçlarla harita güncelleme, Öğrenme Eksikliklerinin Tespit Edilmesi (+10 more)

### Community 61 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, expo-camera, expo-font, expo-keep-awake, react-native, react-native-safe-area-context, expo-camera, expo-font (+3 more)

### Community 62 - "screens/studio.tsx"
Cohesion: 0.07
Nodes (56): c, Overview(), Props, Shelf, Canvas, Games(), img(), Overview() (+48 more)

### Community 66 - "page.tsx"
Cohesion: 0.06
Nodes (59): LessonPanel(), Props, ReaderSettings(), s, speaker, ui(), Assistant, Classrooms (+51 more)

### Community 67 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 69 - "lab-figure.ts"
Cohesion: 0.21
Nodes (15): Sanal Laboratuvar, diagram(), sun(), times(), useFrameTime(), measure(), Run, values() (+7 more)

### Community 70 - "student.tsx"
Cohesion: 0.07
Nodes (42): Account(), c, client, Props, storage, cache, s, cache (+34 more)

### Community 71 - "evaluation.ts"
Cohesion: 0.20
Nodes (22): fresh(), mark(), pair(), prefs, Answer, begin(), correct(), delay (+14 more)

### Community 72 - "materials.ts"
Cohesion: 0.06
Nodes (57): c, elements(), Layout, MaterialReader(), SourceEditor(), speech, MaterialReader(), SourceEditor() (+49 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.13
Nodes (22): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67). (+14 more)

### Community 76 - "sms_asistani.py"
Cohesion: 0.18
Nodes (11): main(), Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın…, EşitAI SMS (10.2) ve telefon (10.3) erişim asistanı çekirdeği., varsayilan_model(), 10.2 SMS üzerinden yapay zekâ iletişimi: tek giriş noktası SmsAsistani.isle().…, soru_bankasi_yukle(), 10.3 Telefonda sesli diyalog akışı ve bağlam takibi. Arama durumları: karsilama…, Yanılgı (yanlış türü) kodları: SMS/telefon asistanının kısa adları ↔ Musa'nın… (+3 more)

### Community 77 - "Temel"
Cohesion: 0.21
Nodes (17): Temel, exampleFor(), Aşama 6. Kişiselleştirilmiş Eğitim Asistanı, Aşama 8. Kendini değerlendiren yapay zekâ, 5.2 İlgi alanları ve hobiler, 6.10 Genel asistan modelini eğitme, doğrulama ve sürümünü TK’ye teslim etme, 6.2 Öğrenciye özel ders anlatımı, 6.3 İlgi alanlarına göre örnek oluşturma (+9 more)

### Community 78 - "10.6 Twilio Voice ile izinli ve planlı arama prototipi"
Cohesion: 0.24
Nodes (15): SMS geçidi olarak Android telefon, 10. Teknoloji kararları ve paralel geliştirme, Henüz seçilmemiş hizmetler, Planlı telefon görüşmeleri, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon, Planlı telefon görüşmeleri, Öğrenci ve veli onayı (+7 more)

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.24
Nodes (17): KapaliModel, SMS asistanı testleri: python -m pytest testler -q, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla() (+9 more)

### Community 80 - "kesir_veri_uret.py"
Cohesion: 0.18
Nodes (15): deger(), dogrula(), latex_duz(), mai_cek(), mai_donustur(), mai_kod(), mai_yanilgi(), main() (+7 more)

### Community 81 - "src/index.ts"
Cohesion: 0.15
Nodes (19): add(), Screen, State, Storage, analyze(), byQuestion, Check, collect() (+11 more)

### Community 83 - "assistant.ts"
Cohesion: 0.26
Nodes (15): Action, actions, difficulty(), exercise(), fractionReply(), interpret(), Journal, makePlan() (+7 more)

### Community 84 - "web-materials.mjs"
Cohesion: 0.36
Nodes (8): send(), test_convert(), test_invalid(), test_scanned_and_encrypted(), Kaynaktan kişiselleştirilmiş ders, Kesirler örnek dosyası DOCX, Kesirler örnek dosyası PDF, Kesirler örnek dosyası PPTX

### Community 85 - "SmsAsistani"
Cohesion: 0.21
Nodes (6): numara_ozeti(), ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı)., Önce çözülmemiş, kolaydan zora. TK'nin bilgi haritası bağlanınca burası…, Oturum başında bir kez: öğrenci bilgisi (TK) + RAG'dan uygun sorular + yerel…, SmsAsistani, Yanit

### Community 86 - "game-scene.tsx"
Cohesion: 0.07
Nodes (45): GameCanvas(), Viewport(), Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli, Serbest düşüş kapak görseli, Yaprak ve ışık kapak görseli (+37 more)

### Community 87 - "web-reader.mjs"
Cohesion: 0.20
Nodes (9): Erişilebilirlik testleri, 15.3 Erişilebilirlik testleri, iOS sesli anlatım ve altyazı testi, iOS iki dilli erişilebilir ders testi, audit(), button(), errors, tap() (+1 more)

### Community 88 - "web-screens.mjs"
Cohesion: 0.23
Nodes (9): Test ve optimizasyon, Yerel doğrulama, client(), config, signup(), errors, inspect(), layout() (+1 more)

### Community 91 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.12
Nodes (15): 1.7 İki asistan için Türkçe veri kaynaklarını, lisansları ve kullanım izinlerini listeleme, 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi (+7 more)

### Community 92 - "app/workshop.tsx"
Cohesion: 0.20
Nodes (14): covers, button(), Canvas, Stage(), svg(), Workshop(), WorkshopCard(), Action (+6 more)

### Community 94 - "EsitVideoModule"
Cohesion: 0.21
Nodes (8): EsitVideoModule, Module, EsitVideoModule, AVFoundation, EsitVideo Android ve iOS modül kaydı, ExpoModulesCore, Module, ModuleDefinition

### Community 95 - "model_istemci.py"
Cohesion: 0.11
Nodes (14): Exception, _env_dosyasi(), ModelHatasi, OpenAIIstemci, _ortam(), _ortam_anahtar(), OpenAI uyumlu sohbet uç noktası istemcisi (vLLM, llama.cpp llama-server,…, Sunucusuz deneme için: llama-cpp-python ile GGUF dosyasını süreç içinde… (+6 more)

### Community 96 - "learning.ts"
Cohesion: 0.13
Nodes (33): Classrooms(), Choices(), LearnerProfile(), s, size(), Choices(), LearnerProfile(), Scores (+25 more)

### Community 97 - "bookletPDF"
Cohesion: 0.21
Nodes (11): Booklets(), Booklets(), device, Örnek kitapçık ve yanıt sayfası, Manrope yazı tipi lisansı, bookletPDF(), Cihazsız eğitim ve çalışma kitapçıkları, Kitapçık kurulumu ve testleri (+3 more)

### Community 99 - "Aşama 10. Eğitim Erişim Asistanı"
Cohesion: 0.23
Nodes (10): EsitSmsModule, Context, Uygulamada internetsiz SMS modu, Aşama 10. Eğitim Erişim Asistanı, 10.10 Android SMS izinlerini ve Google Play uygunluğunu gerçek cihaz prototipiyle değerlendirme, 10.11 İnternet, SMS ve tamamen çevrimdışı modlar arasında geçiş, ücret uyarısı ve kullanıcı onayı, 10.12 Mesaj kimliği, kaynak doğrulama, Türkçe karakterler ve çok parçalı SMS biçimi, 10.13 Desteklenen Android cihazlarda EşitAI SMS’lerini otomatik alma ve yanıt gönderme (+2 more)

### Community 104 - "main.py"
Cohesion: 0.24
Nodes (14): main(), Run a developer-only Gemini check with fixed examples and no telephony or user…, example(), ExampleRequest, general(), BaseModel, post, Sample assistants. Account data and progress are handled by Supabase. (+6 more)

### Community 105 - "sms-telefon-asistani/README.md"
Cohesion: 0.15
Nodes (9): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+1 more)

### Community 106 - "channel_assistant.py"
Cohesion: 0.29
Nodes (7): context(), engines(), Bridge to the team's local SMS and telephone dialogue engines, without a second…, sms_reply(), voice_reply(), VoiceTurn, functools

### Community 107 - "ondalik"
Cohesion: 0.13
Nodes (6): Random, dolgu_secenek(), ondalik(), Sonlu ondalık gösterim, Türkçe virgülle., Doğru cevaba yakın, küçük bir hesap hatasıyla elde edilen bir yanlış seçenek…, sonlu_mu()

### Community 108 - "courses.ts"
Cohesion: 0.08
Nodes (30): cache, Courses(), Library(), MaterialReader, Props, SourceEditor, files, hash (+22 more)

### Community 111 - "baseline.py"
Cohesion: 0.36
Nodes (9): calistir(), main(), oku(), Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve…, motor verilirse (uret(msgs, kayit) -> (metin, ilk_token_sn)) onu kullanır;…, Kaydedilmiş sonuçları modeli yeniden çalıştırmadan güncel kurallarla puanlar., veri_yukle(), yeniden_puanla() (+1 more)

### Community 112 - "mobile/package.json"
Cohesion: 0.29
Nodes (6): main, name, private, scripts, start, version

### Community 113 - "TelefonAsistani"
Cohesion: 0.19
Nodes (7): Arama, Bağlam burada BİR KEZ çekilir: öğrenci bilgisi (TK), soru planı (RAG + banka),…, Telefonda okunacak soru: şıklar kısa, sayılar TTS'te sözle okunur., ses_soru_metni(), SesYaniti, TelefonAsistani, Telefon asistanı (10.3, 10.4, 10.5)

### Community 114 - "tts.py"
Cohesion: 0.18
Nodes (11): EmaTTS, kesir_soz(), konusma_metni(), 10.5 Metni konuşmaya çevirme: EMA Lightning (Apache 2.0, Türkçe, 8,6M…, 3, 12 -> 'on ikide üç' (Türkçede kesir paydadan başlayarak okunur)., Telefonda okunacak metin: kesirler ve sayılar sözle, şık harfleri ve işaretler…, 48 kHz float32 parçalar üretir (ilk parça ~1 sn)., Testler için: okunacak metnin yaklaşık süresi kadar sessizlik (saniyede ~14… (+3 more)

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 123 - "puanla.py"
Cohesion: 0.22
Nodes (10): chrf(), kesir_bicimleri(), norm(), Otomatik puanlama kuralları. Her kontrol True/False ya da uygulanamazsa None…, 3/12' -> ['3/12', 'üç bölü on iki', 'on ikide üç'], Basit karakter n-gram F-skoru (0-100). Referansa benzerlik; tek başına kalite…, soz(), e4b-q4-cpu değerlendirme özeti (+2 more)

### Community 124 - "app/lab.tsx"
Cohesion: 0.19
Nodes (11): useGraphics(), useTurntable(), device, Scene(), Canvas, describeLab(), ids, labs (+3 more)

### Community 125 - "veri_hazirla.py"
Cohesion: 0.18
Nodes (12): baseline, baglam_paketi(), mesajlari_hazirla(), Sistem istemleri ve bağlam paketi. Eğitim (Colab) ve değerlendirme aynı istemi…, Arama/SMS başında bir kez çekilen ders bağlamı (ortak RAG'dan gelecek kısmın…, Kaydın geçmişini chat şablonu biçiminde döndürür. son_dahil=False: son asistan…, bolum_var(), egitim_konusmalari() (+4 more)

### Community 126 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.40
Nodes (5): Colab'da ince ayar (10.19), Klasörler, SMS ve Telefon Eğitim Erişim Asistanı (İzzet), Temel'in RAG'ı ve TK ile bağlantı (ödev, bağlam, sınıf), Çalıştırma

### Community 127 - "EsitSmsModule.ts"
Cohesion: 0.33
Nodes (3): direct(), EsitSmsModule, inbox

### Community 134 - "yeniden_ornekle"
Cohesion: 0.17
Nodes (10): AkisSeyreltici, _alcak_geciren(), Kaiser pencereli sinc alçak geçiren FIR. kesim: Nyquist'e oranla (0-1)., Örtüşmesiz (anti-aliasing) yeniden örnekleme: L katı ara örnek, FIR süzgeç, M…, Akış hâlinde gelen parçalar için durumlu tam sayı oranlı aşağı örnekleme (ör.…, yeniden_ornekle(), ndarray, Twilio'ya gidecek 8 kHz μ-law bayt parçaları (örtüşmesiz, parça sınırında tık… (+2 more)

### Community 135 - "EşitAI"
Cohesion: 0.14
Nodes (14): Form(), Student(), Ders, konu ve sınıfa atama, EşitAI, Hesap testleri, İlk çalışan sürüm, Kabul testi, Kurulum (+6 more)

### Community 136 - "Bolutleyici"
Cohesion: 0.23
Nodes (6): Bolutleyici, Enerji tabanlı konuşma bölütleme (VAD). 20 ms'lik çerçevelerle beslenir, bitmiş…, Konuşma bittiyse tüm konuşmayı (float32) döndürür, yoksa None., AramaOturumu, Metinleri sırayla seslendirir; sonunda bir işaret (mark) yollar., WebSocket

### Community 137 - "ozetle"
Cohesion: 0.67
Nodes (4): ozetle(), oran(), satir(), Sonuç listesinden kanal ve durum bazında oranlar.

### Community 138 - "web-graphics.mjs"
Cohesion: 0.67
Nodes (3): checkpoint(), errors, open()

### Community 141 - "ses_araclari.py"
Cohesion: 0.24
Nodes (10): io, mulaw_coz(), mulaw_kodla(), ndarray, Telefon sesi yardımcıları (yalnızca numpy): G.711 μ-law, yeniden örnekleme,…, μ-law baytları -> float32 [-1, 1]., float32 [-1, 1] -> μ-law baytları (G.711)., wav_oku() (+2 more)

### Community 146 - "1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)"
Cohesion: 0.18
Nodes (11): 0.2'de eklenen yanılgı kodları, 0.3'te neler değişti, 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf), Bulunan sorun: Matematik.ai'de 6. sınıf kodları, Kaynaklar, Küme ayrımı, Sonraki adımlar, Tanılama testleri (+3 more)

### Community 147 - "test_llm.py"
Cohesion: 0.22
Nodes (4): Fake, gemini(), fixture, pytest

### Community 148 - "kesir_anlatim_ekle.py"
Cohesion: 0.25
Nodes (6): fractions, 0.3 anlatım metinleri: her kazanım için üç ilgi alanı ve iki seviye. kazanım:…, kontrol(), main(), 1.9 anlatımlarını bilgi haritasındaki eksik kazanımlar için tamamlar.…, Kontrol sorularının cevaplarını bağımsız olarak hesaplar.

### Community 149 - "Ekip yol haritası"
Cohesion: 0.39
Nodes (7): Graphify, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Ekip yol haritası

### Community 150 - "upload"
Cohesion: 0.29
Nodes (7): Panel(), pick(), Review(), ui(), post, upload(), 11.4 Çözülen kitapçığın fotoğrafını yükleme

### Community 151 - "esitai_rag/llm.py"
Cohesion: 0.33
Nodes (5): _env_dosyasi(), OpenAI uyumlu sohbet istemcisi. Aynı istemci; yerelde Ollama…, Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri…, httpx, typing

### Community 152 - "Kişiselleştirilmiş eğitim asistanı"
Cohesion: 0.40
Nodes (6): Assistant(), Birleşik öğrenme geçmişi, Kişiselleştirilmiş eğitim asistanı, 10.8 Ortak öğrenme geçmişi, 6.8 Öğrenme geçmişi, iOS eğitim asistanı testi

### Community 153 - "ek"
Cohesion: 0.33
Nodes (3): ek(), Sayıya kesme işaretli ek: tur='iyelik' (5'i, 20'si) veya 'ilgi' (5'in, 20'nin)., _son_sozcuk()

### Community 156 - "EşitAI veri v1 — sürüm notu"
Cohesion: 0.40
Nodes (5): Bilinen eksikler, Dosyalar, Düzeltme yaparken, EşitAI veri v1 — sürüm notu, İçerik

### Community 157 - "calistir.sh"
Cohesion: 0.50
Nodes (3): HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

### Community 158 - "setup"
Cohesion: 0.67
Nodes (3): pin(), fixture, setup()

## Knowledge Gaps
- **474 isolated node(s):** `extends`, `expo/tsconfig.base`, `strict`, `device`, `icons` (+469 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **40 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `test_paper.py`, `screens/booklets.tsx`, `Ekip yol haritası`, `upload`, `Kişiselleştirilmiş eğitim asistanı`, `Aşama 15. Test ve optimizasyon`, `Sanal laboratuvar`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `Teknoloji kararları ve paralel geliştirme`, `useSharedPlans`, `Aşama 1. Proje analizi ve planlama`, `EşitAI`, `screens/knowledge-map.tsx`, `public.profiles`, `public.my_courses`, `radar.ts`, `access.py`, `public.booklets`, `channels.py`, `Çevrimdışı öncelikli çalışma planı`, `Aşama 11. Cihazsız eğitim sistemi`, `page.tsx`, `lab-figure.ts`, `materials.ts`, `Temel`, `10.6 Twilio Voice ile izinli ve planlı arama prototipi`, `web-reader.mjs`, `bookletPDF`, `Aşama 10. Eğitim Erişim Asistanı`, `main.py`, `courses.ts`?**
  _High betweenness centrality (0.180) - this node is a cross-community bridge._
- **Why does `EşitAI` connect `EşitAI` to `bookletPDF`, `page.tsx`, `Teknoloji kararları ve paralel geliştirme`, `web-classes.mjs`, `materials.ts`, `optical.ts`, `screens/knowledge-map.tsx`, `radar.ts`, `channels.py`, `web-materials.mjs`, `Kişiselleştirilmiş eğitim asistanı`, `use-assistant.ts`, `web-screens.mjs`, `Sanal laboratuvar`, `screens/studio.tsx`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Why does `Twilio ve Android SMS pilotu` connect `channels.py` to `EşitAI`, `channel_assistant.py`, `10.6 Twilio Voice ile izinli ve planlı arama prototipi`, `access.py`, `test_channels.py`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `extends`, `expo/tsconfig.base`, `strict` to the rest of the system?**
  _474 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.10795454545454546 - nodes in this community are weakly interconnected._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._