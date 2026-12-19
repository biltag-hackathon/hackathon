# Graph Report - .  (2026-12-19)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2458 nodes · 5768 edges · 146 communities (108 shown, 38 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 215 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `17da92b0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- main.py
- test_telefon.py
- screens/booklets.tsx
- telefon_asistani.py
- workshop.ts
- channels.py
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
- depo.py
- Aşama 3. UI/UX tasarımı
- screens/courses.tsx
- Aşama 15. Test ve optimizasyon
- test_channels.py
- assistant.ts
- EşitAI RAG servisi: büyük model (uygulama ve web asistanı)
- Sanal laboratuvar
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- start-supabase.mjs
- TK
- web-classes.mjs
- Teknoloji kararları ve paralel geliştirme
- screens/classrooms.tsx
- art.ts
- useSharedPlans
- Ekip yol haritası
- EşitAI
- screens/knowledge-map.tsx
- public.profiles
- devDependencies
- public.my_courses
- screens/lab.tsx
- account.ts
- radar.ts
- access.py
- package.json
- propose
- EşitAI
- Çevrimdışı öncelikli çalışma planı
- expo-gl
- local-accounts.mjs
- lab.py
- access.ts
- public.courses
- web-workshop.mjs
- telefon_servis.py
- analyze
- dependencies
- app/studio.tsx
- expo-image-manipulator
- expo-secure-store
- expo-sharing
- page.tsx
- compilerOptions
- lucide-react-native
- lab-figure.ts
- student.tsx
- asistan/servis.py
- materials.ts
- react-native-url-polyfill
- guvenlik.py
- three
- src/index.ts
- poll
- 15.6 Gelen ve giden Twilio Voice çağrılarını ayrı test etme
- test_sms_asistani.py
- studio-art.ts
- knowledge.ts
- react
- use-materials.ts
- Kaynaktan kişiselleştirilmiş ders
- sms_asistani.py
- game-scene.tsx
- web-reader.mjs
- web-screens.mjs
- expo-file-system
- expo-sqlite
- materials.py
- screens/studio.tsx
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
- Aşama 9. Eğitim materyallerinin dönüştürülmesi
- Colab deneme 1: LoRA hattı (36 örnek, T4)
- channel_assistant.py
- radar.mjs
- courses.ts
- OpticalCamera
- expo
- baseline.py
- mobile/package.json
- booklets.mjs
- expo-camera
- expo-document-picker
- expo-media-library
- expo-video
- mobile/tsconfig.json
- BellekDeposu
- @react-three/fiber
- @shopify/react-native-skia
- puanla.py
- .kodla
- mesajlari_hazirla
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- EsitSmsModule.ts
- react-native-svg
- local-env.mjs
- esitai-api
- channel_setup.py
- Kabul testi
- Aşama 11. Cihazsız eğitim sistemi
- ozetle
- library.ts
- HF
- LlamaCpp
- size
- Referans
- @esitai/shared
- BaseModel
- post

## God Nodes (most connected - your core abstractions)
1. `TK` - 116 edges
2. `scripts` - 49 edges
3. `Depo` - 35 edges
4. `RagServisi` - 28 edges
5. `15.8 Uçtan uca öğrenci ve öğretmen senaryoları` - 27 edges
6. `Temel` - 27 edges
7. `Ekip yol haritası` - 24 edges
8. `SmsAsistani` - 22 edges
9. `EşitAI` - 22 edges
10. `Çevrimdışı öncelikli çalışma planı` - 21 edges

## Surprising Connections (you probably didn't know these)
- `measure()` --ölçüm modeli--> `Deneyler ve ölçümler`  [EXTRACTED]
  packages/shared/src/lab.ts → README.md
- `Access()` --açıklar--> `Eğitim erişim asistanı`  [EXTRACTED]
  apps/web/app/access.tsx → README.md
- `Assistant()` --uygulama kaydı--> `3.5 Yapay zekâ sohbet ekranı`  [EXTRACTED]
  apps/web/app/assistant.tsx → EsitAI-Ekip-Yol-Haritasi.md
- `read()` --uygulama kaydı--> `11.4 Çözülen kitapçığın fotoğrafını yükleme`  [EXTRACTED]
  apps/web/app/booklets.tsx → EsitAI-Ekip-Yol-Haritasi.md
- `MaterialReader()` --açıklar--> `Öğrenciye uyarlama`  [EXTRACTED]
  apps/web/app/materials.tsx → README.md

## Import Cycles
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/library.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/reader.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/evaluation.ts`
- 4-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 5-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 5-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`

## Communities (146 total, 38 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.08
Nodes (36): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+28 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 2 - "main.py"
Cohesion: 0.10
Nodes (29): local_auth(), require_role(), student(), example(), ExampleRequest, general(), BaseModel, post (+21 more)

### Community 3 - "test_telefon.py"
Cohesion: 0.11
Nodes (24): Cozum, kesir_soz(), konusma_metni(), 3, 12 -> 'on ikide üç' (Türkçede kesir paydadan başlayarak okunur)., Telefonda okunacak metin: kesirler ve sayılar sözle, şık harfleri ve işaretler…, 48 kHz float32 parçalar üretir (ilk parça ~1 sn)., Testler için: okunacak metnin yaklaşık süresi kadar sessizlik (saniyede ~14…, sayi_soz() (+16 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.16
Nodes (24): device, Props, s, Panel(), read(), Review(), b, p (+16 more)

### Community 5 - "telefon_asistani.py"
Cohesion: 0.07
Nodes (33): fractions, parametrize, EşitAI SMS (10.2) ve telefon (10.3) erişim asistanı çekirdeği., degerlendir(), Degerlendirme, katla(), kesir_bul(), _ortak() (+25 more)

### Community 6 - "workshop.ts"
Cohesion: 0.12
Nodes (33): add(), benchDrawing(), repeat(), star(), svg(), vial(), blend(), Contents (+25 more)

### Community 7 - "channels.py"
Cohesion: 0.18
Nodes (24): ask(), base(), deliver(), dialogue(), digest(), end(), prepare_sms(), SMSGate and Twilio adapters. No delivery occurs in the API process. (+16 more)

### Community 8 - "optical.ts"
Cohesion: 0.06
Nodes (64): expo, name, plugins, scheme, slug, userInterfaceStyle, version, c (+56 more)

### Community 9 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, @esitai/shared, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react (+33 more)

### Community 10 - "json"
Cohesion: 0.14
Nodes (12): baseline, json, pathlib, dosya_denetle(), main(), Path, Veri biçimi denetleyicisi (Musa'nın veri isteğindeki kurallar). Kullanım:…, Sistem istemleri ve bağlam paketi. Eğitim (Colab) ve değerlendirme aynı istemi… (+4 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.08
Nodes (27): BaglamSaglayici, DosyaEslemesi, OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, Temel'in RAG servisine ve TK'nin öğrenci eşlemesine bağlantı. 1. Öğrenci…, SMS ve telefon için ortak: öğrenci bilgisi, ödevler ve oturum/arama başında…, Öncelik: istekte gelen bilgi (TK) > eşleme dosyası. (+19 more)

### Community 12 - "scripts"
Cohesion: 0.04
Nodes (49): scripts, api, build:web, channels:api, channels:check, channels:init, channels:listen, channels:pilot (+41 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.09
Nodes (38): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o… (+30 more)

### Community 15 - "veri.py"
Cohesion: 0.10
Nodes (29): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının…, varsayilan_servis(), Belge, _ozet(), Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, Metni değişmemiş belgeleri ayıklar; yeniden yüklemede boşuna embedding…, BgeM3Embedder (+21 more)

### Community 16 - "Depo"
Cohesion: 0.08
Nodes (26): Depo, Odev, date, ndarray, Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller., Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla…, Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu…, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı. (+18 more)

### Community 17 - "test_rag.py"
Cohesion: 0.04
Nodes (37): ascii_yap(), kisalt(), parcala(), SMS'in GSM-7 ile 160 karaktere sığması için Türkçe harfleri sadeleştirir., Metni cümle sınırından keserek `sinir` karaktere indirir., Metni paragraf sınırlarını koruyarak yaklaşık `hedef` karakterlik parçalara…, Baglam, Bir öğrenci sorusu için modele verilecek bilgi paketi. (+29 more)

### Community 18 - "dependencies"
Cohesion: 0.07
Nodes (28): base64-js, mediabunny, @noble/hashes, dependencies, base64-js, mediabunny, @noble/hashes, pdf-lib (+20 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 20 - "depo.py"
Cohesion: 0.21
Nodes (9): Ödevlerin ve vektör parçalarının SQLite deposu. Prototip için yerel SQLite…, collections, dataclasses, hashlib, hmac, numpy, SMS oturumları. Telefon numarası saklanmaz; yalnızca anahtarlı özeti (HMAC)…, 10.4 Konuşmayı metne çevirme: Whisper large-v3-turbo + faster-whisper… (+1 more)

### Community 22 - "Aşama 3. UI/UX tasarımı"
Cohesion: 0.15
Nodes (17): Öğrenciye göre uyarlanan arayüz, Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz, Düşük veri tüketimli görünüm, cover, controls, synced (+9 more)

### Community 23 - "screens/courses.tsx"
Cohesion: 0.18
Nodes (11): cache, Courses(), Props, s, elements(), MaterialReader(), SourceEditor(), Personalization (+3 more)

### Community 24 - "Aşama 15. Test ve optimizasyon"
Cohesion: 0.13
Nodes (19): EsitSmsModule, Context, Uygulamada internetsiz SMS modu, Mobil testler ve kalan kontroller, Aşama 15. Test ve optimizasyon, 10.10 Android SMS izinlerini ve Google Play uygunluğunu gerçek cihaz prototipiyle değerlendirme, 10.13 Desteklenen Android cihazlarda EşitAI SMS’lerini otomatik alma ve yanıt gönderme, 10.14 SMS içeriğini sohbet mesajına veya etkileşimli test kartına dönüştürme (+11 more)

### Community 25 - "test_channels.py"
Cohesion: 0.19
Nodes (19): call(), pin(), send(), setup(), sync(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts(), test_gateway_port_only_serves_signed_webhooks() (+11 more)

### Community 26 - "assistant.ts"
Cohesion: 0.06
Nodes (80): Temel, Assistant(), c, c, Evaluation(), Assistant(), icons, Evaluation() (+72 more)

### Community 27 - "EşitAI RAG servisi: büyük model (uygulama ve web asistanı)"
Cohesion: 0.15
Nodes (9): Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar (+1 more)

### Community 28 - "Sanal laboratuvar"
Cohesion: 0.18
Nodes (16): Laboratory(), Laboratory(), dateLabel(), reportLine(), restoreLab(), useLab(), Deney defteri ve paylaşım, Deneyler ve ölçümler (+8 more)

### Community 29 - "use-lab.ts"
Cohesion: 0.09
Nodes (37): guide(), post, Axis, comparison(), Control, decimal(), Experiment, feedback() (+29 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.19
Nodes (15): 15.8 Uçtan uca öğrenci ve öğretmen senaryoları, account(), email(), id, ios(), see(), tap(), iOS öğrenci profili eşitleme testi (+7 more)

### Community 32 - "TK"
Cohesion: 0.10
Nodes (34): TK, Guide(), english, simple, Kurulum, Web ve iOS simülatörü arasında eşitleme, Aşama 12. Erişilebilir eğitim, Aşama 16. Hackathon hazırlığı (+26 more)

### Community 33 - "web-classes.mjs"
Cohesion: 0.22
Nodes (8): Sınıf oluşturma ve katılım, iOS sınıf oluşturma ve kodla katılım, env, id, ios(), password, register(), tap()

### Community 34 - "Teknoloji kararları ve paralel geliştirme"
Cohesion: 0.17
Nodes (12): 1.5 Kullanılacak teknolojileri araştırma, 2.3 Yapay zekâ mimarisi, Teknoloji kararları ve paralel geliştirme, Mobil · React Native, Expo Development Build, TypeScript, NativeWind, Web · Next.js, TypeScript, Tailwind CSS, shadcn/ui, Ortak istemci mantığı · TypeScript, Zustand, Yerel veri · Mobilde SQLite, web’de IndexedDB, Sunucu · Python, FastAPI, Docker (+4 more)

### Community 35 - "screens/classrooms.tsx"
Cohesion: 0.20
Nodes (15): cache, s, SharedPlans(), cache, Classrooms(), SharedPlans(), ClassCache, displayCode() (+7 more)

### Community 36 - "art.ts"
Cohesion: 0.18
Nodes (5): metadata, art, levels, mark, sectors

### Community 37 - "useSharedPlans"
Cohesion: 0.35
Nodes (10): useLearning(), useSharedPlans(), public.learning_profile(), public.learning_profiles, public.shared_plans(), public.update_shared_plan(), public.class_members, public.classrooms (+2 more)

### Community 38 - "Ekip yol haritası"
Cohesion: 0.15
Nodes (18): Musa, Graphify, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Pilot kapsamı ve roller (+10 more)

### Community 39 - "EşitAI"
Cohesion: 0.09
Nodes (33): 1. Eğitim Erişim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, 9. Çevrimdışı öncelikli çalışma planı, EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu (+25 more)

### Community 40 - "screens/knowledge-map.tsx"
Cohesion: 0.11
Nodes (27): button(), c, font(), KnowledgeMap(), MapReview(), states, icons, KnowledgeMap() (+19 more)

### Community 41 - "public.profiles"
Cohesion: 0.20
Nodes (10): auth.users, scoreSync(), useIdentity(), public.create_profile, create_profile_on_signup, public.lesson_scores, public.profiles, public.sync_scores() (+2 more)

### Community 42 - "devDependencies"
Cohesion: 0.11
Nodes (19): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode (+11 more)

### Community 43 - "public.my_courses"
Cohesion: 0.35
Nodes (11): public.assign_course(), public.course_assignments, public.course_topics, public.courses, public.create_course(), public.my_courses(), public.class_members, public.classrooms (+3 more)

### Community 44 - "screens/lab.tsx"
Cohesion: 0.11
Nodes (30): LabCanvas(), useTurntable(), device, s, Scene(), s, Stage(), Workshop() (+22 more)

### Community 45 - "account.ts"
Cohesion: 0.22
Nodes (10): Account(), AccountDialog(), accountClient(), Client, Profile, Role, roles, useCredentials() (+2 more)

### Community 46 - "radar.ts"
Cohesion: 0.05
Nodes (80): controls(), RadarConsent(), RoomPanel(), s, TeacherPanel(), Bar(), RadarConsent(), RoomPanel() (+72 more)

### Community 47 - "access.py"
Cohesion: 0.16
Nodes (25): blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event(), Input (+17 more)

### Community 48 - "package.json"
Cohesion: 0.22
Nodes (8): dependencies, three, name, private, workspaces, apps/*, packages/*, three

### Community 49 - "propose"
Cohesion: 0.19
Nodes (13): propose(), useBookHistory(), useDesk(), public.book_desk(), public.booklets, public.my_booklets(), public.paper_learners, public (+5 more)

### Community 50 - "EşitAI"
Cohesion: 0.23
Nodes (11): Expose only provider callbacks on the tunnel port. The student API stays local., Android SMS geçidi, Ders, konu ve sınıfa atama, Eğitim erişim asistanı, EşitAI, İlk çalışan sürüm, İzinli test hatları, Twilio ve Android SMS pilotu (+3 more)

### Community 52 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.10
Nodes (23): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+15 more)

### Community 54 - "local-accounts.mjs"
Cohesion: 0.08
Nodes (21): args, list(), ok(), [room], topics, post, account(), client() (+13 more)

### Community 55 - "lab.py"
Cohesion: 0.29
Nodes (7): pack(), BaseModel, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally., get, saglik()

### Community 56 - "access.ts"
Cohesion: 0.14
Nodes (25): Access(), device, useStudentAccess(), learnerStore, Channel, channels, Command, delayLabel() (+17 more)

### Community 58 - "web-workshop.mjs"
Cohesion: 0.22
Nodes (5): Laboratuvar testleri, 15.2 Yapay zekâ doğruluk testleri, click(), errors, open()

### Community 59 - "telefon_servis.py"
Cohesion: 0.06
Nodes (44): asyncio, io, logging, AkisSeyreltici, _alcak_geciren(), Bolutleyici, mulaw_coz(), mulaw_kodla() (+36 more)

### Community 60 - "analyze"
Cohesion: 0.23
Nodes (16): Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Kesirleri sadeleştirme örneği, Öğretmen düzeltmesi, analyze(), collect(), dependsOn() (+8 more)

### Community 61 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, expo-asset, expo-font, expo-keep-awake, react-native, react-native-safe-area-context, expo-asset, expo-font (+3 more)

### Community 62 - "app/studio.tsx"
Cohesion: 0.18
Nodes (19): useGraphics(), Canvas, Games(), img(), Overview(), Shelf, Stage(), arrows (+11 more)

### Community 66 - "page.tsx"
Cohesion: 0.10
Nodes (25): LessonPanel(), Props, ReaderSettings(), s, speaker, ui(), Assistant, Classrooms (+17 more)

### Community 67 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 69 - "lab-figure.ts"
Cohesion: 0.28
Nodes (12): diagram(), sun(), times(), useFrameTime(), measure(), Run, values(), Aşama 14. Sanal laboratuvar (+4 more)

### Community 70 - "student.tsx"
Cohesion: 0.13
Nodes (18): Access(), c, device, useStudentAccess(), Account(), c, client, Props (+10 more)

### Community 71 - "asistan/servis.py"
Cohesion: 0.19
Nodes (14): BackgroundTasks, base64, pydantic, asistan_sms(), imza_dogru(), _isle_ve_gonder(), OgrenciGirdi, BaseModel (+6 more)

### Community 72 - "materials.ts"
Cohesion: 0.20
Nodes (16): material, topic, Question, activities, draftFrom(), Extraction, fractionIndex(), ignore (+8 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.14
Nodes (21): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67). (+13 more)

### Community 76 - "src/index.ts"
Cohesion: 0.15
Nodes (25): Student(), boot(), App, createLearningApp(), mergeScores(), score(), Screen, State (+17 more)

### Community 77 - "poll"
Cohesion: 0.21
Nodes (9): files, hash, paths, Classroom, canPoll(), poll(), setForeground(), Ağ ve eşitleme ölçümleri (+1 more)

### Community 78 - "15.6 Gelen ve giden Twilio Voice çağrılarını ayrı test etme"
Cohesion: 0.26
Nodes (13): SMS geçidi olarak Android telefon, Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, 10. Teknoloji kararları ve paralel geliştirme, Henüz seçilmemiş hizmetler, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon, 10.1 Android SMS geçidi ile çift yönlü mesajlaşma (+5 more)

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.25
Nodes (16): SMS asistanı testleri: python -m pytest testler -q, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla(), test_ilk_mesaj_soru_verir() (+8 more)

### Community 80 - "studio-art.ts"
Cohesion: 0.21
Nodes (8): gameArt, gameDrawing(), labArt, libraryArt, repeat(), star(), svg(), vista

### Community 81 - "knowledge.ts"
Cohesion: 0.24
Nodes (11): add(), AccessEvent, Assessment, byQuestion, Check, Evidence, probe(), Progress (+3 more)

### Community 83 - "use-materials.ts"
Cohesion: 0.35
Nodes (9): c, Layout, MaterialReader(), formats, variants, ReaderProps, Source, useReader() (+1 more)

### Community 84 - "Kaynaktan kişiselleştirilmiş ders"
Cohesion: 0.17
Nodes (14): SourceEditor(), send(), test_convert(), test_invalid(), test_scanned_and_encrypted(), library, Belge servisi ve çevrimdışı kullanım, Kaynaktan kişiselleştirilmiş ders (+6 more)

### Community 85 - "sms_asistani.py"
Cohesion: 0.16
Nodes (10): main(), Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın…, numara_ozeti(), 10.2 SMS üzerinden yapay zekâ iletişimi: tek giriş noktası SmsAsistani.isle().…, ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı)., Önce çözülmemiş, kolaydan zora. TK'nin bilgi haritası bağlanınca burası…, Oturum başında bir kez: öğrenci bilgisi (TK) + RAG'dan uygun sorular + yerel…, SmsAsistani (+2 more)

### Community 86 - "game-scene.tsx"
Cohesion: 0.07
Nodes (47): covers, GameCanvas(), Viewport(), covers, Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli (+39 more)

### Community 87 - "web-reader.mjs"
Cohesion: 0.20
Nodes (9): Erişilebilirlik testleri, 15.3 Erişilebilirlik testleri, iOS sesli anlatım ve altyazı testi, iOS iki dilli erişilebilir ders testi, audit(), button(), errors, tap() (+1 more)

### Community 88 - "web-screens.mjs"
Cohesion: 0.18
Nodes (12): Test ve optimizasyon, Yerel doğrulama, 15.1 Fonksiyonel testler, 3.7 Mobil ve masaüstü uyumluluğu, client(), config, signup(), errors (+4 more)

### Community 91 - "materials.py"
Cohesion: 0.27
Nodes (10): convert(), extract(), office(), paragraphs(), pdf(), post, Read text only. Uploaded documents are never written to a file., extractFile() (+2 more)

### Community 92 - "screens/studio.tsx"
Cohesion: 0.27
Nodes (8): c, Games(), Library(), Overview(), Props, Shelf, style(), subjects

### Community 94 - "EsitVideoModule"
Cohesion: 0.21
Nodes (8): EsitVideoModule, Module, EsitVideoModule, AVFoundation, EsitVideo Android ve iOS modül kaydı, ExpoModulesCore, Module, ModuleDefinition

### Community 95 - "model_istemci.py"
Cohesion: 0.14
Nodes (10): Exception, ModelHatasi, OpenAIIstemci, _ortam(), OpenAI uyumlu sohbet uç noktası istemcisi (vLLM, llama.cpp llama-server,…, ESITAI_MODEL_<ad> yoksa ESITAI_LLM_<ad karşılığı> (Temel'in adları)., Sunucusuz deneme için: llama-cpp-python ile GGUF dosyasını süreç içinde…, varsayilan_model() (+2 more)

### Community 96 - "learning.ts"
Cohesion: 0.15
Nodes (31): s, Choices(), LearnerProfile(), outcome(), summary(), Scores, allFields, chosen() (+23 more)

### Community 97 - "bookletPDF"
Cohesion: 0.13
Nodes (17): Booklets(), Panel(), pick(), Review(), ui(), Booklets(), device, post (+9 more)

### Community 99 - "Aşama 10. Eğitim Erişim Asistanı"
Cohesion: 0.33
Nodes (10): access_reply(), Provider boundary for İzzet. No phone number or student identity is passed., Aşama 10. Eğitim Erişim Asistanı, 10.18 Telefon ve SMS asistanı modeli için kısa mesaj ve sesli diyalog örneklerini ve başlangıç performansını belirleme, 10.19 Telefon ve SMS asistanı modelini eğitme, doğrulama ve sürümünü TK’ye teslim etme, 10.2 SMS üzerinden yapay zekâ ile iletişim, 10.3 Telefon görüşmesinde yapay zekânın sesli diyalog akışı ve bağlam takibi, 10.4 Konuşmayı metne dönüştürme (+2 more)

### Community 104 - "Aşama 9. Eğitim materyallerinin dönüştürülmesi"
Cohesion: 0.22
Nodes (9): speech, speech, sectionsFor(), Aşama 9. Eğitim materyallerinin dönüştürülmesi, 9.2 Sunum ve ders notu analizi, 9.3 Kaynaklara dayalı ders anlatımı, 9.5 Sesli materyal oluşturma, 9.6 Görsel materyal oluşturma (+1 more)

### Community 105 - "Colab deneme 1: LoRA hattı (36 örnek, T4)"
Cohesion: 0.18
Nodes (8): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme)

### Community 106 - "channel_assistant.py"
Cohesion: 0.29
Nodes (7): context(), engines(), Bridge to the team's local SMS and telephone dialogue engines, without a second…, sms_reply(), voice_reply(), VoiceTurn, functools

### Community 107 - "radar.mjs"
Cohesion: 0.31
Nodes (9): args, change(), deny(), first(), join(), ok(), post, read() (+1 more)

### Community 108 - "courses.ts"
Cohesion: 0.12
Nodes (19): client, cache, Courses(), Library(), MaterialReader, Props, SourceEditor, blank() (+11 more)

### Community 111 - "baseline.py"
Cohesion: 0.24
Nodes (9): calistir(), main(), oku(), OpenAIUyumlu, Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve…, motor verilirse (uret(msgs, kayit) -> (metin, ilk_token_sn)) onu kullanır;…, Kaydedilmiş sonuçları modeli yeniden çalıştırmadan güncel kurallarla puanlar., veri_yukle() (+1 more)

### Community 112 - "mobile/package.json"
Cohesion: 0.29
Nodes (6): main, name, private, scripts, start, version

### Community 113 - "booklets.mjs"
Cohesion: 0.25
Nodes (8): room(), answers, args, desk(), mine(), ok(), paper, share()

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 123 - "puanla.py"
Cohesion: 0.31
Nodes (8): kesir_bicimleri(), kontroller(), norm(), Otomatik puanlama kuralları. Her kontrol True/False ya da uygulanamazsa None…, 3/12' -> ['3/12', 'üç bölü on iki', 'on ikide üç'], soz(), e4b-q4-cpu değerlendirme özeti, referans değerlendirme özeti

### Community 125 - "mesajlari_hazirla"
Cohesion: 0.33
Nodes (6): baglam_paketi(), mesajlari_hazirla(), Arama/SMS başında bir kez çekilen ders bağlamı (ortak RAG'dan gelecek kısmın…, Kaydın geçmişini chat şablonu biçiminde döndürür. son_dahil=False: son asistan…, egitim_konusmalari(), Her diyalog tek bir eğitim örneği olur; train_on_responses_only tüm asistan…

### Community 126 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.25
Nodes (8): chrf(), Basit karakter n-gram F-skoru (0-100). Referansa benzerlik; tek başına kalite…, Colab'da ince ayar (10.19), Klasörler, Puanlama, SMS ve Telefon Eğitim Erişim Asistanı (İzzet), Temel'in RAG'ı ve TK ile bağlantı (ödev, bağlam, sınıf), Çalıştırma

### Community 127 - "EsitSmsModule.ts"
Cohesion: 0.33
Nodes (3): direct(), EsitSmsModule, inbox

### Community 134 - "channel_setup.py"
Cohesion: 0.33
Nodes (5): add_pilot(), Local pilot configuration. Never print credentials, phone numbers or PINs., pin_hash(), secrets, urllib_parse

### Community 135 - "Kabul testi"
Cohesion: 0.40
Nodes (5): Form(), Hesap testleri, Kabul testi, iOS hesap testi, iOS ders testi

### Community 136 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.18
Nodes (17): 2. Kişiselleştirilmiş Eğitim Asistanı, 6. Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Dinamik öğrenci profili, Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Ortak öğrenme hedefi (+9 more)

### Community 137 - "ozetle"
Cohesion: 0.67
Nodes (4): ozetle(), oran(), satir(), Sonuç listesinden kanal ve durum bazında oranlar.

### Community 138 - "library.ts"
Cohesion: 0.18
Nodes (15): blankPractice(), Card, catalogue, Challenge, learningOverview(), respond(), restorePractice(), suggestions() (+7 more)

### Community 141 - "size"
Cohesion: 0.50
Nodes (4): Classrooms(), Choices(), LearnerProfile(), size()

## Knowledge Gaps
- **426 isolated node(s):** `extends`, `expo/tsconfig.base`, `strict`, `device`, `icons` (+421 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **38 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `main.py`, `workshop.ts`, `channels.py`, `Aşama 11. Cihazsız eğitim sistemi`, `Aşama 3. UI/UX tasarımı`, `Aşama 15. Test ve optimizasyon`, `assistant.ts`, `Sanal laboratuvar`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `Teknoloji kararları ve paralel geliştirme`, `useSharedPlans`, `Ekip yol haritası`, `EşitAI`, `screens/knowledge-map.tsx`, `public.profiles`, `public.my_courses`, `account.ts`, `radar.ts`, `access.py`, `propose`, `Çevrimdışı öncelikli çalışma planı`, `access.ts`, `web-workshop.mjs`, `page.tsx`, `lab-figure.ts`, `src/index.ts`, `poll`, `15.6 Gelen ve giden Twilio Voice çağrılarını ayrı test etme`, `web-reader.mjs`, `web-screens.mjs`, `materials.py`, `bookletPDF`, `Aşama 9. Eğitim materyallerinin dönüştürülmesi`?**
  _High betweenness centrality (0.173) - this node is a cross-community bridge._
- **Why does `Twilio ve Android SMS pilotu` connect `EşitAI` to `Aşama 10. Eğitim Erişim Asistanı`, `channel_setup.py`, `EşitAI`, `channels.py`, `channel_assistant.py`, `15.6 Gelen ve giden Twilio Voice çağrılarını ayrı test etme`, `test_channels.py`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Why does `EşitAI` connect `EşitAI` to `TK`, `bookletPDF`, `page.tsx`, `web-classes.mjs`, `Ekip yol haritası`, `Kabul testi`, `optical.ts`, `screens/knowledge-map.tsx`, `library.ts`, `radar.ts`, `Kaynaktan kişiselleştirilmiş ders`, `Çevrimdışı öncelikli çalışma planı`, `screens/courses.tsx`, `web-screens.mjs`, `assistant.ts`, `Sanal laboratuvar`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **Are the 10 inferred relationships involving `RagServisi` (e.g. with `Sonuc` and `Embedder`) actually correct?**
  _`RagServisi` has 10 INFERRED edges - model-reasoned connections that need verification._
- **What connects `extends`, `expo/tsconfig.base`, `strict` to the rest of the system?**
  _426 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.07716701902748414 - nodes in this community are weakly interconnected._