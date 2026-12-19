# Graph Report - .  (2026-12-19)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2419 nodes · 5679 edges · 129 communities (97 shown, 32 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 202 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5928cfb0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı
- test_telefon.py
- screens/booklets.tsx
- on_kontrol.py
- workshop.ts
- Aşama 10. Eğitim Erişim Asistanı
- optical.ts
- dependencies
- sms_asistani.py
- test_baglam.py
- scripts
- supabase/README.md
- arama.py
- veri.py
- .sorular
- test_rag.py
- dependencies
- 4. Biçim
- BellekDeposu
- Aşama 12. Erişilebilir eğitim
- esitai_rag/servis.py
- Aşama 15. Test ve optimizasyon
- screens/lab.tsx
- assistant.ts
- Baglam
- Sanal laboratuvar
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- start-supabase.mjs
- TK
- EşitAI
- Teknoloji kararları ve paralel geliştirme
- account.ts
- art.ts
- poll
- Ekip yol haritası
- EşitAI
- screens/knowledge-map.tsx
- public.profiles
- devDependencies
- useCourses
- screens/workshop.tsx
- telefon_servis.py
- radar.ts
- channels.py
- package.json
- public.booklets
- 12.1 Kişiselleştirilebilir arayüz
- Çevrimdışı öncelikli çalışma planı
- expo-gl
- local-accounts.mjs
- guidance
- screens/access.tsx
- public.courses
- web-workshop.mjs
- Bolutleyici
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
- games.ts
- materials.ts
- react-native-url-polyfill
- guvenlik.py
- three
- reader.ts
- view
- 1.6 Ücretsiz servisleri ve maliyetleri değerlendirme
- test_sms_asistani.py
- expo-asset
- src/index.ts
- react
- use-materials.ts
- Kaynaktan kişiselleştirilmiş ders
- SmsAsistani
- game-scene.tsx
- web-reader.mjs
- studio-art.ts
- expo-file-system
- expo-sqlite
- materials.py
- depo.py
- expo-crypto
- EsitVideoModule
- ModelHatasi
- learning.ts
- Aşama 9. Eğitim materyallerinin dönüştürülmesi
- metro.config.js
- json
- @expo-google-fonts/plus-jakarta-sans
- expo-image-picker
- expo-sms
- expo-speech
- 15.1 Fonksiyonel testler
- baseline.py
- useClassrooms
- radar.mjs
- courses.ts
- OpticalCamera
- expo
- EsitSmsModule.ts
- mobile/package.json
- booklets.mjs
- expo-camera
- expo-document-picker
- expo-media-library
- expo-video
- mobile/tsconfig.json
- TelefonAsistani
- @react-three/fiber
- @shopify/react-native-skia
- react-native-svg
- local-env.mjs
- esitai-api

## God Nodes (most connected - your core abstractions)
1. `TK` - 116 edges
2. `scripts` - 42 edges
3. `Depo` - 35 edges
4. `RagServisi` - 28 edges
5. `15.8 Uçtan uca öğrenci ve öğretmen senaryoları` - 27 edges
6. `Temel` - 27 edges
7. `Ekip yol haritası` - 24 edges
8. `SmsAsistani` - 22 edges
9. `Çevrimdışı öncelikli çalışma planı` - 21 edges
10. `EşitAI` - 21 edges

## Surprising Connections (you probably didn't know these)
- `measure()` --ölçüm modeli--> `Deneyler ve ölçümler`  [EXTRACTED]
  packages/shared/src/lab.ts → README.md
- `Access()` --açıklar--> `Eğitim erişim asistanı`  [EXTRACTED]
  apps/web/app/access.tsx → README.md
- `Assistant()` --uygulama kaydı--> `3.5 Yapay zekâ sohbet ekranı`  [EXTRACTED]
  apps/web/app/assistant.tsx → EsitAI-Ekip-Yol-Haritasi.md
- `KnowledgeMap()` --açıklar--> `Kişisel bilgi haritası`  [EXTRACTED]
  apps/web/app/knowledge-map.tsx → README.md
- `MapReview()` --açıklar--> `Bilgi haritasını paylaşma`  [EXTRACTED]
  apps/web/app/knowledge-map.tsx → README.md

## Import Cycles
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/library.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/reader.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 4-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/evaluation.ts`
- 5-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 5-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`

## Communities (129 total, 32 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.10
Nodes (30): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+22 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 2 - "Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı"
Cohesion: 0.08
Nodes (29): controls(), RadarConsent(), RoomPanel(), TeacherPanel(), TeacherPanel(), public.clear_radar, Panelde çevrimdışı çalışma ve testler, Öğrenci izni ve veri kapsamı (+21 more)

### Community 3 - "test_telefon.py"
Cohesion: 0.11
Nodes (24): Cozum, kesir_soz(), konusma_metni(), 3, 12 -> 'on ikide üç' (Türkçede kesir paydadan başlayarak okunur)., Telefonda okunacak metin: kesirler ve sayılar sözle, şık harfleri ve işaretler…, 48 kHz float32 parçalar üretir (ilk parça ~1 sn)., Testler için: okunacak metnin yaklaşık süresi kadar sessizlik (saniyede ~14…, sayi_soz() (+16 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.09
Nodes (47): Booklets(), device, Panel(), pick(), Props, Review(), s, ui() (+39 more)

### Community 5 - "on_kontrol.py"
Cohesion: 0.13
Nodes (20): fractions, parametrize, degerlendir(), Degerlendirme, katla(), kesir_bul(), _ortak(), Öğrenci cevabını modelden önce kural tabanlı değerlendirir. Baseline'da model… (+12 more)

### Community 6 - "workshop.ts"
Cohesion: 0.15
Nodes (26): add(), blend(), Contents, contentsText(), doses(), effectNames, emptyMass, fits() (+18 more)

### Community 7 - "Aşama 10. Eğitim Erişim Asistanı"
Cohesion: 0.11
Nodes (29): EsitSmsModule, access_reply(), Provider boundary for İzzet. No phone number or student identity is passed., Context, 1. Eğitim Erişim Asistanı, Planlı telefon görüşmeleri, Uygulamada internetsiz SMS modu, Eğitim Erişim Asistanı (+21 more)

### Community 8 - "optical.ts"
Cohesion: 0.06
Nodes (63): expo, name, plugins, scheme, slug, userInterfaceStyle, version, c (+55 more)

### Community 9 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, @esitai/shared, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react (+33 more)

### Community 10 - "sms_asistani.py"
Cohesion: 0.08
Nodes (26): baseline, pathlib, Temel'in RAG servisine ve TK'nin öğrenci eşlemesine bağlantı. 1. Öğrenci…, EşitAI SMS (10.2) ve telefon (10.3) erişim asistanı çekirdeği., OpenAI uyumlu sohbet uç noktası istemcisi (vLLM, llama.cpp llama-server,…, Sunucusuz deneme için: llama-cpp-python ile GGUF dosyasını süreç içinde…, varsayilan_model(), YerelGGUF (+18 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.08
Nodes (26): BaglamSaglayici, DosyaEslemesi, OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, SMS ve telefon için ortak: öğrenci bilgisi, ödevler ve oturum/arama başında…, Öncelik: istekte gelen bilgi (TK) > eşleme dosyası., RAG'dan öğrenciye uygun sorular + yerel bankadan tamamlama (sınıf düzeyini… (+18 more)

### Community 12 - "scripts"
Cohesion: 0.05
Nodes (42): scripts, api, build:web, check, db:env, db:setup, db:start, mobile (+34 more)

### Community 14 - "arama.py"
Cohesion: 0.10
Nodes (28): ara(), belge_ara(), BelgeSonucu, kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o…, Sorudaki köklerin ne kadarı parçada geçiyor (0-1). (+20 more)

### Community 15 - "veri.py"
Cohesion: 0.17
Nodes (19): Belge, _ozet(), Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, Metni değişmemiş belgeleri ayıklar; yeniden yüklemede boşuna embedding…, anlatim_belgeleri(), harita_belgeleri(), _jsonl(), Path (+11 more)

### Community 16 - ".sorular"
Cohesion: 0.22
Nodes (5): Parca, date, ndarray, Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla…, Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu…

### Community 17 - "test_rag.py"
Cohesion: 0.05
Nodes (34): Depo, Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller., KokHashEmbedder, Testler için: kelime köklerini sabit boyutlu bir vektöre karma (hash) ile…, ascii_yap(), parcala(), SMS'in GSM-7 ile 160 karaktere sığması için Türkçe harfleri sadeleştirir., Metni paragraf sınırlarını koruyarak yaklaşık `hedef` karakterlik parçalara… (+26 more)

### Community 18 - "dependencies"
Cohesion: 0.07
Nodes (28): base64-js, mediabunny, @noble/hashes, dependencies, base64-js, mediabunny, @noble/hashes, pdf-lib (+20 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 22 - "Aşama 12. Erişilebilir eğitim"
Cohesion: 0.18
Nodes (15): LessonPanel(), ReaderSettings(), ui(), img(), Student(), Guide(), simple, Aşama 12. Erişilebilir eğitim (+7 more)

### Community 23 - "esitai_rag/servis.py"
Cohesion: 0.07
Nodes (34): ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının…, varsayilan_servis(), en_iyi_odevler(), Sonuçlardaki ödev kimliklerini puan sırasına göre tekrarsız döndürür., Sonuc, Odev, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı., EşitAI RAG servisi: büyük modelin (uygulama ve web) bilgi tabanı ve öğretmen… (+26 more)

### Community 24 - "Aşama 15. Test ve optimizasyon"
Cohesion: 0.24
Nodes (12): Mobil testler ve kalan kontroller, Aşama 15. Test ve optimizasyon, 15.10 İzin reddi ve iOS senaryolarında elle gönderim ve içe aktarmayı deneme, 15.11 Eksik, sırasız, yinelenen ve sahte SMS ile Türkçe karakter ve ücret uyarısı testleri, 15.12 Bağlantısızken uygulamayı yeniden açma ve bağlantı döndüğünde tek kayıt, tek puan doğrulaması, 15.13 Uçak modunda ilk açılış, indirilen ders, erişilebilirlik, test ve laboratuvar kontrolü, 15.14 Her özellik için üç bağlantı modunu, ortak cihazda profil ayrımını ve taslakların korunmasını doğrulama, 15.15 Telefon ve SMS asistanı modelinin kısa yanıt, bağlam takibi ve anlaşılabilirlik sonuçlarını raporlama (+4 more)

### Community 25 - "screens/lab.tsx"
Cohesion: 0.13
Nodes (16): GameCanvas(), LabCanvas(), useTurntable(), device, s, Scene(), useTurntable(), device (+8 more)

### Community 26 - "assistant.ts"
Cohesion: 0.05
Nodes (89): Temel, Assistant(), c, c, Evaluation(), Assistant(), icons, Evaluation() (+81 more)

### Community 27 - "Baglam"
Cohesion: 0.10
Nodes (16): Baglam, Bir öğrenci sorusu için modele verilecek bilgi paketi., Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma (+8 more)

### Community 28 - "Sanal laboratuvar"
Cohesion: 0.14
Nodes (18): Laboratory(), Laboratory(), dateLabel(), reportLine(), restoreLab(), useLab(), Deney defteri ve paylaşım, Deneyler ve ölçümler (+10 more)

### Community 29 - "use-lab.ts"
Cohesion: 0.10
Nodes (33): Axis, comparison(), Control, decimal(), Experiment, feedback(), finish(), ids (+25 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.19
Nodes (15): 15.8 Uçtan uca öğrenci ve öğretmen senaryoları, account(), email(), id, ios(), see(), tap(), iOS öğrenci profili eşitleme testi (+7 more)

### Community 32 - "TK"
Cohesion: 0.11
Nodes (31): TK, Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, cover, Aşama 16. Hackathon hazırlığı, Aşama 3. UI/UX tasarımı, Aşama 4. Temel platform, Aşama 5. Dinamik öğrenci profili, 13.5 Teknolojik erişim analizi (+23 more)

### Community 33 - "EşitAI"
Cohesion: 0.10
Nodes (20): Form(), Ders, konu ve sınıfa atama, EşitAI, Hesap testleri, İlk çalışan sürüm, Kabul testi, Kurulum, Sınıf oluşturma ve katılım (+12 more)

### Community 34 - "Teknoloji kararları ve paralel geliştirme"
Cohesion: 0.17
Nodes (12): 1.5 Kullanılacak teknolojileri araştırma, 2.3 Yapay zekâ mimarisi, Teknoloji kararları ve paralel geliştirme, Mobil · React Native, Expo Development Build, TypeScript, NativeWind, Web · Next.js, TypeScript, Tailwind CSS, shadcn/ui, Ortak istemci mantığı · TypeScript, Zustand, Yerel veri · Mobilde SQLite, web’de IndexedDB, Sunucu · Python, FastAPI, Docker (+4 more)

### Community 35 - "account.ts"
Cohesion: 0.12
Nodes (20): Account(), AccountDialog(), client, cache, Classrooms(), cache, Courses(), MaterialReader (+12 more)

### Community 36 - "art.ts"
Cohesion: 0.18
Nodes (5): metadata, art, levels, mark, sectors

### Community 37 - "poll"
Cohesion: 0.21
Nodes (14): SharedPlans(), canPoll(), poll(), setForeground(), useLearning(), useSharedPlans(), public.learning_profile(), public.learning_profiles (+6 more)

### Community 38 - "Ekip yol haritası"
Cohesion: 0.16
Nodes (17): Musa, Graphify, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Pilot kapsamı ve roller (+9 more)

### Community 39 - "EşitAI"
Cohesion: 0.09
Nodes (33): 2. Kişiselleştirilmiş Eğitim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, 9. Çevrimdışı öncelikli çalışma planı (+25 more)

### Community 40 - "screens/knowledge-map.tsx"
Cohesion: 0.13
Nodes (20): button(), c, font(), KnowledgeMap(), MapReview(), states, labels, Status (+12 more)

### Community 41 - "public.profiles"
Cohesion: 0.18
Nodes (11): auth.users, scoreSync(), useIdentity(), public.create_profile, create_profile_on_signup, public.lesson_scores, public.profiles, public.sync_scores() (+3 more)

### Community 42 - "devDependencies"
Cohesion: 0.11
Nodes (19): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode (+11 more)

### Community 43 - "useCourses"
Cohesion: 0.19
Nodes (18): Library(), blank(), CourseCache, useCourses(), useSource(), public.assign_course(), public.course_assignments, public.course_topics (+10 more)

### Community 44 - "screens/workshop.tsx"
Cohesion: 0.14
Nodes (23): s, Stage(), Workshop(), WorkshopCard(), covers, button(), Canvas, Stage() (+15 more)

### Community 45 - "telefon_servis.py"
Cohesion: 0.06
Nodes (57): argparse, asyncio, BackgroundTasks, base64, dataclasses, hashlib, hmac, io (+49 more)

### Community 46 - "radar.ts"
Cohesion: 0.09
Nodes (50): s, Bar(), RadarConsent(), RoomPanel(), Access, basic(), constrained(), details() (+42 more)

### Community 47 - "channels.py"
Cohesion: 0.07
Nodes (73): blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event(), Input (+65 more)

### Community 48 - "package.json"
Cohesion: 0.22
Nodes (8): dependencies, three, three, name, private, workspaces, apps/*, packages/*

### Community 49 - "public.booklets"
Cohesion: 0.23
Nodes (10): useBookHistory(), public.book_desk(), public.booklets, public.my_booklets(), public.paper_learners, public, public.class_members, public.classrooms (+2 more)

### Community 50 - "12.1 Kişiselleştirilebilir arayüz"
Cohesion: 0.31
Nodes (9): Öğrenciye göre uyarlanan arayüz, Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz, Düşük veri tüketimli görünüm, controls, synced, 12.1 Kişiselleştirilebilir arayüz, 15.5 Düşük internet hızında çalışma testleri (+1 more)

### Community 52 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.10
Nodes (24): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+16 more)

### Community 54 - "local-accounts.mjs"
Cohesion: 0.09
Nodes (20): args, list(), ok(), [room], topics, account(), client(), env (+12 more)

### Community 55 - "guidance"
Cohesion: 0.20
Nodes (11): guide(), pack(), BaseModel, post, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally., get (+3 more)

### Community 56 - "screens/access.tsx"
Cohesion: 0.15
Nodes (26): Access(), c, device, useStudentAccess(), Access(), device, useStudentAccess(), Channel (+18 more)

### Community 58 - "web-workshop.mjs"
Cohesion: 0.50
Nodes (3): click(), errors, open()

### Community 59 - "Bolutleyici"
Cohesion: 0.14
Nodes (11): Bolutleyici, Enerji tabanlı konuşma bölütleme (VAD). 20 ms'lik çerçevelerle beslenir, bitmiş…, Konuşma bittiyse tüm konuşmayı (float32) döndürür, yoksa None., ndarray, WhisperSTT, AramaOturumu, Bilesenler, medya() (+3 more)

### Community 60 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.19
Nodes (19): Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Belirsiz yanıtları öğretmene iletme, Onaylı sonuçlarla harita güncelleme, Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Kesirleri sadeleştirme örneği (+11 more)

### Community 61 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, @esitai/shared, expo-font, expo-keep-awake, react-native, react-native-safe-area-context, @esitai/shared, expo-font (+3 more)

### Community 62 - "screens/studio.tsx"
Cohesion: 0.13
Nodes (21): c, Games(), Library(), Overview(), Props, Shelf, style(), Card (+13 more)

### Community 66 - "page.tsx"
Cohesion: 0.16
Nodes (15): useGraphics(), Assistant, Classrooms, KnowledgeMap, Laboratory, LearnerProfile, Optical, TeacherPanel (+7 more)

### Community 67 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 69 - "lab-figure.ts"
Cohesion: 0.25
Nodes (13): Sanal Laboratuvar, diagram(), sun(), times(), useFrameTime(), measure(), Run, values() (+5 more)

### Community 70 - "student.tsx"
Cohesion: 0.11
Nodes (23): Account(), c, client, Props, storage, cache, Classrooms(), s (+15 more)

### Community 71 - "games.ts"
Cohesion: 0.25
Nodes (13): arrows, Board, directions, GameId, games, move(), puzzle(), rounds (+5 more)

### Community 72 - "materials.ts"
Cohesion: 0.25
Nodes (13): material, topic, activities, draftFrom(), Extraction, fractionIndex(), ignore, instructions (+5 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.13
Nodes (22): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67). (+14 more)

### Community 76 - "reader.ts"
Cohesion: 0.14
Nodes (23): Props, s, speaker, ReaderSettings(), speaker, Lesson, defaults, description() (+15 more)

### Community 77 - "view"
Cohesion: 0.18
Nodes (12): Student(), files, hash, paths, boot(), App, createLearningApp(), mergeScores() (+4 more)

### Community 78 - "1.6 Ücretsiz servisleri ve maliyetleri değerlendirme"
Cohesion: 0.26
Nodes (13): SMS geçidi olarak Android telefon, Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, 10. Teknoloji kararları ve paralel geliştirme, Henüz seçilmemiş hizmetler, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon, 10.1 Android SMS geçidi ile çift yönlü mesajlaşma (+5 more)

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.25
Nodes (16): SMS asistanı testleri: python -m pytest testler -q, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla(), test_ilk_mesaj_soru_verir() (+8 more)

### Community 81 - "src/index.ts"
Cohesion: 0.12
Nodes (28): icons, KnowledgeMap(), MapReview(), store, add(), AccessEvent, Screen, State (+20 more)

### Community 83 - "use-materials.ts"
Cohesion: 0.17
Nodes (19): c, elements(), Layout, MaterialReader(), SourceEditor(), MaterialReader(), Ortak öğrenme hedefi, formats (+11 more)

### Community 84 - "Kaynaktan kişiselleştirilmiş ders"
Cohesion: 0.17
Nodes (14): SourceEditor(), send(), test_convert(), test_invalid(), test_scanned_and_encrypted(), library, Belge servisi ve çevrimdışı kullanım, Kaynaktan kişiselleştirilmiş ders (+6 more)

### Community 85 - "SmsAsistani"
Cohesion: 0.17
Nodes (8): main(), Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın…, numara_ozeti(), ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı)., Önce çözülmemiş, kolaydan zora. TK'nin bilgi haritası bağlanınca burası…, Oturum başında bir kez: öğrenci bilgisi (TK) + RAG'dan uygun sorular + yerel…, SmsAsistani, Yanit

### Community 86 - "game-scene.tsx"
Cohesion: 0.07
Nodes (46): covers, Viewport(), Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli, Serbest düşüş kapak görseli, Yaprak ve ışık kapak görseli (+38 more)

### Community 87 - "web-reader.mjs"
Cohesion: 0.13
Nodes (16): Erişilebilirlik testleri, Test ve optimizasyon, 15.3 Erişilebilirlik testleri, 3.7 Mobil ve masaüstü uyumluluğu, iOS sesli anlatım ve altyazı testi, iOS iki dilli erişilebilir ders testi, audit(), button() (+8 more)

### Community 88 - "studio-art.ts"
Cohesion: 0.21
Nodes (8): gameArt, gameDrawing(), labArt, libraryArt, repeat(), star(), svg(), vista

### Community 91 - "materials.py"
Cohesion: 0.27
Nodes (10): convert(), extract(), office(), paragraphs(), pdf(), post, Read text only. Uploaded documents are never written to a file., extractFile() (+2 more)

### Community 92 - "depo.py"
Cohesion: 0.12
Nodes (14): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, Ödevlerin ve vektör parçalarının SQLite deposu. Prototip için yerel SQLite…, OpenAIUyumluLLM, ortamdan_llm(), OpenAI uyumlu sohbet istemcisi. Aynı istemci; yerelde Ollama…, `dusunme`: reasoning_effort değeri. Gemma 4 gibi düşünen modeller varsayılan…, Ortam değişkenleri tanımlı değilse None döner; sistem LLM'siz modda çalışır.…, _llm_sunucusu() (+6 more)

### Community 94 - "EsitVideoModule"
Cohesion: 0.21
Nodes (8): EsitVideoModule, Module, EsitVideoModule, AVFoundation, EsitVideo Android ve iOS modül kaydı, ExpoModulesCore, Module, ModuleDefinition

### Community 95 - "ModelHatasi"
Cohesion: 0.20
Nodes (6): Exception, ModelHatasi, OpenAIIstemci, _ortam(), ESITAI_MODEL_<ad> yoksa ESITAI_LLM_<ad karşılığı> (Temel'in adları)., test_bos_model_cevabi_yedege_duser()

### Community 96 - "learning.ts"
Cohesion: 0.14
Nodes (32): Choices(), LearnerProfile(), s, size(), Choices(), LearnerProfile(), Scores, allFields (+24 more)

### Community 97 - "Aşama 9. Eğitim materyallerinin dönüştürülmesi"
Cohesion: 0.22
Nodes (9): speech, speech, sectionsFor(), Aşama 9. Eğitim materyallerinin dönüştürülmesi, 9.2 Sunum ve ders notu analizi, 9.3 Kaynaklara dayalı ders anlatımı, 9.5 Sesli materyal oluşturma, 9.6 Görsel materyal oluşturma (+1 more)

### Community 99 - "json"
Cohesion: 0.25
Nodes (6): collections, json, dosya_denetle(), main(), Path, Veri biçimi denetleyicisi (Musa'nın veri isteğindeki kurallar). Kullanım:…

### Community 104 - "15.1 Fonksiyonel testler"
Cohesion: 0.14
Nodes (10): Laboratuvar testleri, Yerel doğrulama, 15.1 Fonksiyonel testler, 15.2 Yapay zekâ doğruluk testleri, 15.4 Güvenlik testleri, client(), config, signup() (+2 more)

### Community 105 - "baseline.py"
Cohesion: 0.05
Nodes (40): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, calistir(), HF, İnce ayar sonrası hedef (10.19), LlamaCpp, main(), oku() (+32 more)

### Community 106 - "useClassrooms"
Cohesion: 0.57
Nodes (7): useClassrooms(), public.class_members, public.classrooms, public.create_classroom(), public.join_classroom(), public.my_classrooms(), public.profiles

### Community 107 - "radar.mjs"
Cohesion: 0.31
Nodes (9): args, change(), deny(), first(), join(), ok(), post, read() (+1 more)

### Community 108 - "courses.ts"
Cohesion: 0.29
Nodes (6): Course, Library, Mode, Room, Material, Topic

### Community 111 - "EsitSmsModule.ts"
Cohesion: 0.33
Nodes (3): direct(), EsitSmsModule, inbox

### Community 112 - "mobile/package.json"
Cohesion: 0.29
Nodes (6): main, name, private, scripts, start, version

### Community 113 - "booklets.mjs"
Cohesion: 0.25
Nodes (8): room(), answers, args, desk(), mine(), ok(), paper, share()

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 119 - "TelefonAsistani"
Cohesion: 0.19
Nodes (7): Arama, Bağlam burada BİR KEZ çekilir: öğrenci bilgisi (TK), soru planı (RAG + banka),…, Telefonda okunacak soru: şıklar kısa, sayılar TTS'te sözle okunur., ses_soru_metni(), SesYaniti, TelefonAsistani, Telefon asistanı (10.3, 10.4, 10.5)

## Knowledge Gaps
- **418 isolated node(s):** `extends`, `expo/tsconfig.base`, `strict`, `device`, `icons` (+413 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **32 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı`, `screens/booklets.tsx`, `Aşama 10. Eğitim Erişim Asistanı`, `Aşama 12. Erişilebilir eğitim`, `Aşama 15. Test ve optimizasyon`, `assistant.ts`, `Sanal laboratuvar`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `Teknoloji kararları ve paralel geliştirme`, `poll`, `Ekip yol haritası`, `EşitAI`, `screens/knowledge-map.tsx`, `public.profiles`, `useCourses`, `screens/workshop.tsx`, `radar.ts`, `channels.py`, `public.booklets`, `12.1 Kişiselleştirilebilir arayüz`, `Çevrimdışı öncelikli çalışma planı`, `screens/access.tsx`, `Aşama 11. Cihazsız eğitim sistemi`, `lab-figure.ts`, `reader.ts`, `view`, `1.6 Ücretsiz servisleri ve maliyetleri değerlendirme`, `web-reader.mjs`, `materials.py`, `Aşama 9. Eğitim materyallerinin dönüştürülmesi`, `15.1 Fonksiyonel testler`?**
  _High betweenness centrality (0.215) - this node is a cross-community bridge._
- **Why does `setup()` connect `channels.py` to `test_rag.py`?**
  _High betweenness centrality (0.169) - this node is a cross-community bridge._
- **Why does `test_convert()` connect `Kaynaktan kişiselleştirilmiş ders` to `on_kontrol.py`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **Are the 10 inferred relationships involving `RagServisi` (e.g. with `Sonuc` and `Embedder`) actually correct?**
  _`RagServisi` has 10 INFERRED edges - model-reasoned connections that need verification._
- **What connects `extends`, `expo/tsconfig.base`, `strict` to the rest of the system?**
  _418 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.10084033613445378 - nodes in this community are weakly interconnected._