# Graph Report - .  (2026-12-19)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 1609 nodes · 3957 edges · 104 communities (78 shown, 26 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 115 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d9344927`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- compilerOptions
- expo
- mobile/tsconfig.json
- poll
- screens/booklets.tsx
- web-reader.mjs
- workshop.ts
- Aşama 10. Eğitim Erişim Asistanı
- game-scene.tsx
- dependencies
- mobile/package.json
- screens/access.tsx
- scripts
- supabase/README.md
- screens/learner.tsx
- screens/reader.tsx
- Sanal laboratuvar
- dependencies
- esitai-api
- Aşama 12. Erişilebilir eğitim
- local-env.mjs
- Aşama 15. Test ve optimizasyon
- main.py
- assistant.ts
- web-studio.mjs
- app/lab.tsx
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- start-supabase.mjs
- TK
- web-classes.mjs
- Teknoloji kararları ve paralel geliştirme
- page.tsx
- screens/account.tsx
- screens/classrooms.tsx
- Ekip yol haritası
- EşitAI
- screens/knowledge-map.tsx
- public.profiles
- devDependencies
- materials.ts
- screens/lab.tsx
- screens/courses.tsx
- radar.ts
- channels.py
- package.json
- useBookHistory
- web-screens.mjs
- Çevrimdışı öncelikli çalışma planı
- expo-gl
- radar.mjs
- lab.py
- public.shared_plans
- public.courses
- web-workshop.mjs
- Kabul testi
- Aşama 11. Cihazsız eğitim sistemi
- dependencies
- app/studio.tsx
- expo-image-manipulator
- expo-secure-store
- expo-sharing
- @esitai/shared
- public.my_courses
- lucide-react-native
- lab-figure.ts
- student.tsx
- react-native-safe-area-context
- screens/materials.tsx
- react-native-url-polyfill
- library.ts
- three
- src/index.ts
- test_channels.py
- sync
- expo
- expo-asset
- knowledge.ts
- react
- Aşama 9. Eğitim materyallerinin dönüştürülmesi
- web-materials.mjs
- studio-art.ts
- materials.py
- use-materials.ts
- Cihazsız eğitim ve çalışma kitapçıkları
- expo-file-system
- expo-sqlite
- EşitAI
- useClassrooms
- expo-crypto
- EsitSmsModule
- upload
- Aşama 5. Dinamik öğrenci profili
- Belge servisi ve çevrimdışı kullanım
- metro.config.js
- expo-font
- @expo-google-fonts/plus-jakarta-sans
- expo-image-picker
- expo-sms
- expo-speech

## God Nodes (most connected - your core abstractions)
1. `TK` - 116 edges
2. `scripts` - 41 edges
3. `15.8 Uçtan uca öğrenci ve öğretmen senaryoları` - 27 edges
4. `Temel` - 27 edges
5. `Ekip yol haritası` - 22 edges
6. `Aşama 10. Eğitim Erişim Asistanı` - 21 edges
7. `Çevrimdışı öncelikli çalışma planı` - 20 edges
8. `EşitAI` - 20 edges
9. `sms()` - 18 edges
10. `poll()` - 17 edges

## Surprising Connections (you probably didn't know these)
- `measure()` --ölçüm modeli--> `Deneyler ve ölçümler`  [EXTRACTED]
  packages/shared/src/lab.ts → README.md
- `EsitSmsModule` --uygulama kaydı--> `10.10 Android SMS izinlerini ve Google Play uygunluğunu gerçek cihaz prototipiyle değerlendirme`  [EXTRACTED]
  apps/mobile/modules/esit-sms/android/src/main/java/expo/modules/esitsms/EsitSmsModule.kt → EsitAI-Ekip-Yol-Haritasi.md
- `Access()` --açıklar--> `Eğitim erişim asistanı`  [EXTRACTED]
  apps/web/app/access.tsx → README.md
- `Access()` --uygulama kaydı--> `10.15 iOS ve SMS izni olmayan Android için onaylı gönderim ve yanıt yapıştırma akışı`  [EXTRACTED]
  apps/web/app/access.tsx → EsitAI-Ekip-Yol-Haritasi.md
- `Assistant()` --uygulama kaydı--> `3.5 Yapay zekâ sohbet ekranı`  [EXTRACTED]
  apps/web/app/assistant.tsx → EsitAI-Ekip-Yol-Haritasi.md

## Import Cycles
- 3-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/library.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/reader.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 4-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 4-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/evaluation.ts`
- 5-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 5-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`

## Communities (104 total, 26 thin omitted)

### Community 0 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 1 - "expo"
Cohesion: 0.20
Nodes (9): expo, name, plugins, scheme, slug, userInterfaceStyle, version, expo-sharing (+1 more)

### Community 2 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 3 - "poll"
Cohesion: 0.15
Nodes (14): files, hash, paths, Öğrenciye göre uyarlanan arayüz, Düşük veri tüketimli görünüm, canPoll(), poll(), setForeground() (+6 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.15
Nodes (29): device, Props, s, device, Panel(), read(), Review(), b (+21 more)

### Community 5 - "web-reader.mjs"
Cohesion: 0.21
Nodes (8): Erişilebilirlik testleri, 15.3 Erişilebilirlik testleri, iOS iki dilli erişilebilir ders testi, audit(), button(), errors, tap(), violations

### Community 6 - "workshop.ts"
Cohesion: 0.13
Nodes (32): add(), benchDrawing(), repeat(), star(), svg(), vial(), blend(), Contents (+24 more)

### Community 7 - "Aşama 10. Eğitim Erişim Asistanı"
Cohesion: 0.10
Nodes (36): SMS geçidi olarak Android telefon, Access(), access_reply(), Provider boundary for İzzet. No phone number or student identity is passed., ask(), Eğitim Erişim Asistanı, SMS ile soru ve cevap, Birleşik öğrenme geçmişi (+28 more)

### Community 8 - "game-scene.tsx"
Cohesion: 0.07
Nodes (46): GameCanvas(), Viewport(), covers, Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli, Serbest düşüş kapak görseli (+38 more)

### Community 9 - "dependencies"
Cohesion: 0.05
Nodes (39): dependencies, @esitai/shared, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react (+31 more)

### Community 10 - "mobile/package.json"
Cohesion: 0.29
Nodes (6): main, name, private, scripts, start, version

### Community 11 - "screens/access.tsx"
Cohesion: 0.12
Nodes (23): direct(), EsitSmsModule, inbox, c, device, Channel, channels, Command (+15 more)

### Community 12 - "scripts"
Cohesion: 0.05
Nodes (41): scripts, api, build:web, check, db:env, db:setup, db:start, mobile (+33 more)

### Community 14 - "screens/learner.tsx"
Cohesion: 0.12
Nodes (27): Classrooms(), Choices(), LearnerProfile(), s, size(), Choices(), LearnerProfile(), SharedPlans() (+19 more)

### Community 15 - "screens/reader.tsx"
Cohesion: 0.20
Nodes (12): Props, ReaderSettings(), s, speaker, ui(), ReaderSettings(), speaker, Speaker (+4 more)

### Community 16 - "Sanal laboratuvar"
Cohesion: 0.15
Nodes (15): restoreLab(), Deney defteri ve paylaşım, Deneyler ve ölçümler, Laboratuvar testleri, Sanal laboratuvar, public.lab_reports(), public.lab_submissions, public (+7 more)

### Community 18 - "dependencies"
Cohesion: 0.09
Nodes (22): base64-js, dependencies, base64-js, pdf-lib, @pdf-lib/fontkit, @supabase/supabase-js, three, tweetnacl (+14 more)

### Community 22 - "Aşama 12. Erişilebilir eğitim"
Cohesion: 0.18
Nodes (14): LessonPanel(), Guide(), english, simple, Aşama 12. Erişilebilir eğitim, 12.10 Çoklu dil desteği, 12.2 Ekran okuyucu uyumluluğu, 12.3 Sesli yönlendirme (+6 more)

### Community 24 - "Aşama 15. Test ve optimizasyon"
Cohesion: 0.29
Nodes (11): Mobil testler ve kalan kontroller, Aşama 15. Test ve optimizasyon, 15.10 İzin reddi ve iOS senaryolarında elle gönderim ve içe aktarmayı deneme, 15.12 Bağlantısızken uygulamayı yeniden açma ve bağlantı döndüğünde tek kayıt, tek puan doğrulaması, 15.13 Uçak modunda ilk açılış, indirilen ders, erişilebilirlik, test ve laboratuvar kontrolü, 15.15 Telefon ve SMS asistanı modelinin kısa yanıt, bağlam takibi ve anlaşılabilirlik sonuçlarını raporlama, 15.16 Genel asistan modelinin seviye uyumu, doğruluk ve geri bildirim sonuçlarını raporlama, 15.9 Öğrenci telefonunda internet kapalıyken Android SMS geçidini uçtan uca sınama (+3 more)

### Community 25 - "main.py"
Cohesion: 0.10
Nodes (28): local_auth(), require_role(), example(), ExampleRequest, general(), BaseModel, post, Sample assistants. Account data and progress are handled by Supabase. (+20 more)

### Community 26 - "assistant.ts"
Cohesion: 0.06
Nodes (87): Temel, Assistant(), c, c, Evaluation(), Assistant(), icons, Evaluation() (+79 more)

### Community 27 - "web-studio.mjs"
Cohesion: 0.13
Nodes (8): Yerel doğrulama, 15.1 Fonksiyonel testler, 15.2 Yapay zekâ doğruluk testleri, client(), config, signup(), errors, nav()

### Community 28 - "app/lab.tsx"
Cohesion: 0.21
Nodes (14): Laboratory(), useGraphics(), useTurntable(), device, Laboratory(), Scene(), Canvas, describeLab() (+6 more)

### Community 29 - "use-lab.ts"
Cohesion: 0.11
Nodes (31): Axis, comparison(), Control, decimal(), Experiment, feedback(), finish(), guidance() (+23 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.25
Nodes (13): 15.8 Uçtan uca öğrenci ve öğretmen senaryoları, account(), email(), id, ios(), see(), tap(), iOS öğrenci profili eşitleme testi (+5 more)

### Community 32 - "TK"
Cohesion: 0.19
Nodes (19): TK, Ortak telefonda öğrenci doğrulaması, Aşama 16. Hackathon hazırlığı, Aşama 4. Temel platform, 16.1 Demo öğrenci hesapları, 16.2 Örnek sınıf oluşturma, 16.3 Canlı demo senaryosu, 16.4 Proje sunumu (+11 more)

### Community 33 - "web-classes.mjs"
Cohesion: 0.22
Nodes (8): Sınıf oluşturma ve katılım, iOS sınıf oluşturma ve kodla katılım, env, id, ios(), password, register(), tap()

### Community 34 - "Teknoloji kararları ve paralel geliştirme"
Cohesion: 0.14
Nodes (15): Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, 1.5 Kullanılacak teknolojileri araştırma, 1.6 Ücretsiz servisleri ve maliyetleri değerlendirme, 2.3 Yapay zekâ mimarisi, Teknoloji kararları ve paralel geliştirme, Mobil · React Native, Expo Development Build, TypeScript, NativeWind, Web · Next.js, TypeScript, Tailwind CSS, shadcn/ui (+7 more)

### Community 35 - "page.tsx"
Cohesion: 0.13
Nodes (21): Access(), device, useStudentAccess(), Account(), client, learnerStore, Assistant, Classrooms (+13 more)

### Community 36 - "screens/account.tsx"
Cohesion: 0.13
Nodes (13): Account(), c, Props, storage, AccountDialog(), accountClient(), Client, Role (+5 more)

### Community 37 - "screens/classrooms.tsx"
Cohesion: 0.24
Nodes (9): cache, s, SharedPlans(), cache, Classrooms(), Profile, ClassCache, Classroom (+1 more)

### Community 38 - "Ekip yol haritası"
Cohesion: 0.19
Nodes (14): Musa, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Ekip yol haritası, Aşama 1. Proje analizi ve planlama (+6 more)

### Community 39 - "EşitAI"
Cohesion: 0.12
Nodes (17): EşitAI, Çözüm, Sanal Laboratuvar, Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, Slogan, Problem, Engelli Öğrenciler İçin Erişilebilir Eğitim, Eğitimde fırsat eşitsizliği (+9 more)

### Community 40 - "screens/knowledge-map.tsx"
Cohesion: 0.11
Nodes (26): button(), c, font(), KnowledgeMap(), MapReview(), states, icons, KnowledgeMap() (+18 more)

### Community 41 - "public.profiles"
Cohesion: 0.28
Nodes (7): auth.users, public.create_profile, create_profile_on_signup, public.lesson_scores, public.profiles, public.sync_scores(), 2.2 Veritabanı tasarımı

### Community 42 - "devDependencies"
Cohesion: 0.12
Nodes (17): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/react (+9 more)

### Community 43 - "materials.ts"
Cohesion: 0.18
Nodes (17): material, topic, Question, activities, draftFrom(), Extraction, fractionIndex(), ignore (+9 more)

### Community 44 - "screens/lab.tsx"
Cohesion: 0.12
Nodes (26): covers, LabCanvas(), useTurntable(), device, s, Scene(), s, Stage() (+18 more)

### Community 45 - "screens/courses.tsx"
Cohesion: 0.11
Nodes (18): client, cache, Courses(), Props, s, Loaded, Text(), Typography() (+10 more)

### Community 46 - "radar.ts"
Cohesion: 0.05
Nodes (81): controls(), RadarConsent(), RoomPanel(), s, TeacherPanel(), Bar(), RadarConsent(), RoomPanel() (+73 more)

### Community 47 - "channels.py"
Cohesion: 0.20
Nodes (26): blocked(), disable(), enqueue(), exchange(), get_event(), latest(), normalize(), Account-scoped lesson events, SMS cards and scheduled work for the pilot. (+18 more)

### Community 48 - "package.json"
Cohesion: 0.22
Nodes (8): dependencies, three, three, name, private, workspaces, apps/*, packages/*

### Community 49 - "useBookHistory"
Cohesion: 0.29
Nodes (8): useBookHistory(), public.booklets, public.my_booklets(), public.paper_learners, public, public.class_members, public.classrooms, 11.7 Sonuçları öğrenci profiline aktarma

### Community 50 - "web-screens.mjs"
Cohesion: 0.38
Nodes (6): 3.7 Mobil ve masaüstü uyumluluğu, errors, inspect(), layout(), screens, sizes

### Community 52 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.10
Nodes (24): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+16 more)

### Community 54 - "radar.mjs"
Cohesion: 0.05
Nodes (41): Projenin Temel Farkı, Kişisel verilerin korunması, room(), 15.4 Güvenlik testleri, answers, args, desk(), mine() (+33 more)

### Community 55 - "lab.py"
Cohesion: 0.24
Nodes (9): guide(), pack(), BaseModel, post, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally., get (+1 more)

### Community 56 - "public.shared_plans"
Cohesion: 0.54
Nodes (7): public.learning_profile(), public.learning_profiles, public.shared_plans(), public.update_shared_plan(), public.class_members, public.classrooms, public.profiles

### Community 58 - "web-workshop.mjs"
Cohesion: 0.50
Nodes (3): click(), errors, open()

### Community 59 - "Kabul testi"
Cohesion: 0.40
Nodes (5): Form(), Hesap testleri, Kabul testi, iOS hesap testi, iOS ders testi

### Community 60 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.15
Nodes (20): Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Belirsiz yanıtları öğretmene iletme, Onaylı sonuçlarla harita güncelleme, Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Kesirleri sadeleştirme örneği, misconceptions, useDesk() (+12 more)

### Community 61 - "dependencies"
Cohesion: 0.22
Nodes (9): dependencies, expo-document-picker, react-native, react-native-svg, @react-three/fiber, @react-three/fiber, expo-document-picker, react-native (+1 more)

### Community 62 - "app/studio.tsx"
Cohesion: 0.15
Nodes (20): metadata, Canvas, Games(), img(), Overview(), Shelf, Stage(), arrows (+12 more)

### Community 67 - "public.my_courses"
Cohesion: 0.35
Nodes (11): public.assign_course(), public.course_assignments, public.course_topics, public.courses, public.create_course(), public.my_courses(), public.class_members, public.classrooms (+3 more)

### Community 69 - "lab-figure.ts"
Cohesion: 0.25
Nodes (13): diagram(), sun(), times(), useFrameTime(), measure(), Run, values(), Aşama 14. Sanal laboratuvar (+5 more)

### Community 70 - "student.tsx"
Cohesion: 0.14
Nodes (19): useStudentAccess(), App(), c, db, Student(), wash, c, Games() (+11 more)

### Community 72 - "screens/materials.tsx"
Cohesion: 0.18
Nodes (16): c, elements(), Layout, MaterialReader(), SourceEditor(), speech, MaterialReader(), speech (+8 more)

### Community 74 - "library.ts"
Cohesion: 0.22
Nodes (14): Preferences, blankPractice(), Card, catalogue, Challenge, learningOverview(), Practice, respond() (+6 more)

### Community 76 - "src/index.ts"
Cohesion: 0.18
Nodes (21): boot(), createLearningApp(), mergeScores(), score(), Screen, State, Storage, view() (+13 more)

### Community 77 - "test_channels.py"
Cohesion: 0.24
Nodes (13): call(), pin(), send(), setup(), sync(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts(), test_invalid_telephony_setup_disables_channel() (+5 more)

### Community 78 - "sync"
Cohesion: 0.24
Nodes (14): consent(), enabled(), Input, pilot(), BaseModel, post, Schedule, signer() (+6 more)

### Community 81 - "knowledge.ts"
Cohesion: 0.19
Nodes (17): add(), AccessEvent, analyze(), Assessment, byQuestion, Check, collect(), dependsOn() (+9 more)

### Community 83 - "Aşama 9. Eğitim materyallerinin dönüştürülmesi"
Cohesion: 0.18
Nodes (13): Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Ortak öğrenme hedefi, levelForMaterial(), variants, Dinamik öğrenci profili, Öğrenciye uyarlama, Aşama 9. Eğitim materyallerinin dönüştürülmesi (+5 more)

### Community 84 - "web-materials.mjs"
Cohesion: 0.29
Nodes (10): SourceEditor(), send(), test_convert(), test_invalid(), test_scanned_and_encrypted(), parametrize, Kaynaktan kişiselleştirilmiş ders, Kesirler örnek dosyası DOCX (+2 more)

### Community 85 - "studio-art.ts"
Cohesion: 0.21
Nodes (8): gameArt, gameDrawing(), labArt, libraryArt, repeat(), star(), svg(), vista

### Community 86 - "materials.py"
Cohesion: 0.27
Nodes (10): convert(), extract(), office(), paragraphs(), pdf(), post, Read text only. Uploaded documents are never written to a file., extractFile() (+2 more)

### Community 87 - "use-materials.ts"
Cohesion: 0.24
Nodes (9): Course, Library, Mode, Room, Material, Topic, useSource(), toggle() (+1 more)

### Community 88 - "Cihazsız eğitim ve çalışma kitapçıkları"
Cohesion: 0.22
Nodes (9): Booklets(), Booklets(), Örnek kitapçık ve yanıt sayfası, Manrope yazı tipi lisansı, Cihazsız eğitim ve çalışma kitapçıkları, Kitapçık kurulumu ve testleri, 11.1 Kişiselleştirilmiş çalışma kitapçığı, 11.2 Yazdırılabilir PDF oluşturma (+1 more)

### Community 91 - "EşitAI"
Cohesion: 0.20
Nodes (10): Ders, konu ve sınıfa atama, EşitAI, İlk çalışan sürüm, Kurulum, Pilot kapsamı ve roller, Web ve iOS simülatörü arasında eşitleme, Öğrenci ve öğretmen hesapları, 1.2 Kullanıcı rollerini belirleme (+2 more)

### Community 92 - "useClassrooms"
Cohesion: 0.57
Nodes (7): useClassrooms(), public.class_members, public.classrooms, public.create_classroom(), public.join_classroom(), public.my_classrooms(), public.profiles

### Community 94 - "EsitSmsModule"
Cohesion: 0.38
Nodes (3): EsitSmsModule, Context, Module

### Community 95 - "upload"
Cohesion: 0.29
Nodes (7): Panel(), pick(), Review(), ui(), post, upload(), 11.4 Çözülen kitapçığın fotoğrafını yükleme

### Community 96 - "Aşama 5. Dinamik öğrenci profili"
Cohesion: 0.33
Nodes (7): guidance(), studyPlan(), Aşama 5. Dinamik öğrenci profili, 5.3 Teknolojik imkânlar, 5.5 Akademik seviye belirleme, 5.6 Günlük çalışma kapasitesi, 5.7 Otomatik profil güncelleme

### Community 97 - "Belge servisi ve çevrimdışı kullanım"
Cohesion: 0.40
Nodes (5): library, Belge servisi ve çevrimdışı kullanım, seq, public.create_material_course(), public.my_courses()

## Knowledge Gaps
- **346 isolated node(s):** `name`, `slug`, `scheme`, `version`, `userInterfaceStyle` (+341 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `poll`, `web-reader.mjs`, `Aşama 10. Eğitim Erişim Asistanı`, `screens/access.tsx`, `screens/learner.tsx`, `Sanal laboratuvar`, `Aşama 12. Erişilebilir eğitim`, `Aşama 15. Test ve optimizasyon`, `main.py`, `assistant.ts`, `web-studio.mjs`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `Teknoloji kararları ve paralel geliştirme`, `Ekip yol haritası`, `EşitAI`, `public.profiles`, `materials.ts`, `radar.ts`, `useBookHistory`, `web-screens.mjs`, `Çevrimdışı öncelikli çalışma planı`, `radar.mjs`, `Aşama 11. Cihazsız eğitim sistemi`, `public.my_courses`, `lab-figure.ts`, `student.tsx`, `screens/materials.tsx`, `sync`, `Aşama 9. Eğitim materyallerinin dönüştürülmesi`, `materials.py`, `Cihazsız eğitim ve çalışma kitapçıkları`, `EşitAI`, `upload`, `Aşama 5. Dinamik öğrenci profili`?**
  _High betweenness centrality (0.234) - this node is a cross-community bridge._
- **Why does `15.8 Uçtan uca öğrenci ve öğretmen senaryoları` connect `15.8 Uçtan uca öğrenci ve öğretmen senaryoları` to `TK`, `web-classes.mjs`, `screens/booklets.tsx`, `screens/account.tsx`, `Ekip yol haritası`, `Cihazsız eğitim ve çalışma kitapçıkları`, `screens/knowledge-map.tsx`, `screens/materials.tsx`, `radar.ts`, `web-materials.mjs`, `radar.mjs`, `Aşama 15. Test ve optimizasyon`, `main.py`, `assistant.ts`, `Kabul testi`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Why does `Kütüphane ve oyun odası` connect `library.ts` to `student.tsx`, `game-scene.tsx`, `web-studio.mjs`, `Sanal laboratuvar`, `studio-art.ts`, `EşitAI`, `app/studio.tsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **What connects `name`, `slug`, `scheme` to the rest of the system?**
  _346 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._
- **Should `screens/booklets.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1495798319327731 - nodes in this community are weakly interconnected._
- **Should `workshop.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12660028449502134 - nodes in this community are weakly interconnected._