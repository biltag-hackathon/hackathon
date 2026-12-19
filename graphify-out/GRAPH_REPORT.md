# Graph Report - .  (2026-12-19)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 2832 nodes · 6666 edges · 133 communities (111 shown, 22 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 268 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e9a614f6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- test_paper.py
- app/lab.tsx
- screens/booklets.tsx
- asistan/servis.py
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
- İzzet
- test_channels.py
- assistant.ts
- Baglam
- public.lab_reports
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- start-supabase.mjs
- TK
- web-classes.mjs
- EşitAI
- v1_hazirla.py
- screens/account.tsx
- useLearning
- Ekip yol haritası
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- screens/knowledge-map.tsx
- public.profiles
- devDependencies
- Aşama 12. Erişilebilir eğitim
- screens/lab.tsx
- public.my_courses
- radar.ts
- channels.py
- package.json
- Aşama 11. Cihazsız eğitim sistemi
- BaseModel
- Çevrimdışı öncelikli çalışma planı
- Access
- radar.mjs
- lab.py
- screens/access.tsx
- public.courses
- web-workshop.mjs
- telefon_servis.py
- Aşama 7. Kişisel Bilgi Haritası
- dependencies
- app/studio.tsx
- expo-image-manipulator
- src/index.ts
- expo
- page.tsx
- compilerOptions
- 1.9-ders-soru-ornekleri.md
- lab-figure.ts
- student.tsx
- channel_assistant.py
- materials.ts
- web/package.json
- guvenlik.py
- studio-art.ts
- sms_asistani.py
- kesir_anlatim_ekle.py
- 20261219150000_skill_maps.sql
- test_sms_asistani.py
- knowledge.ts
- react
- @expo-google-fonts/plus-jakarta-sans
- web-materials.mjs
- SmsAsistani
- game-scene.tsx
- web-reader.mjs
- expo-file-system
- kesir_veri_uret.py
- 1.7 | Türkçe veri kaynakları
- RagServisi
- expo-crypto
- EsitSmsModule
- learning.ts
- bookletPDF
- metro.config.js
- 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)
- expo-image-picker
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- test_team_calls.py
- Fraction
- screens/courses.tsx
- OpticalCamera
- Teknoloji kararları ve paralel geliştirme
- mobile/package.json
- test_telefon.py
- expo-document-picker
- tanilama_ve_ayrim.py
- mobile/tsconfig.json
- esitai_rag/llm.py
- @react-three/fiber
- Aşama 9. Eğitim materyallerinin dönüştürülmesi
- RagIstemci
- rag_sorusunu_cevir
- baseline.py
- Sunum demosu: çözülmüş testler ve beklenen sonuçlar
- react-native-svg
- local-env.mjs
- esitai-api
- Kabul testi
- .kodla
- .ogrenci
- @esitai/shared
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
- `measure()` --ölçüm modeli--> `Deneyler ve ölçümler`  [EXTRACTED]
  packages/shared/src/lab.ts → README.md
- `public.clear_skill_map()` --paylaşımı kaldırma--> `Bilgi haritasını paylaşma`  [EXTRACTED]
  supabase/migrations/20261219150000_skill_maps.sql → README.md
- `Puanlama kuralları` --references--> `sms()`  [INFERRED]
  veri/demo/README.md → backend/channels.py
- `Ham diyalog dosyaları buraya` --references--> `sms()`  [INFERRED]
  veri/v1/ham/BENIOKU.md → backend/channels.py
- `Kayıt alanları` --references--> `sms()`  [INFERRED]
  veri/1.9-ders-soru-ornekleri.md → backend/channels.py

## Import Cycles
- 3-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/reader.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/library.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 4-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 4-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/evaluation.ts`
- 5-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 5-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`

## Communities (133 total, 22 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.10
Nodes (29): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+21 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 2 - "test_paper.py"
Cohesion: 0.24
Nodes (15): align(), digit_choice(), normalized(), post, In-memory reader for EşitAI's second A4 page. No automatic grade writes., scan(), teacher(), templates() (+7 more)

### Community 3 - "app/lab.tsx"
Cohesion: 0.15
Nodes (20): Laboratory(), useGraphics(), useTurntable(), device, Laboratory(), Scene(), Canvas, finish() (+12 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.16
Nodes (26): device, Props, s, Panel(), read(), Review(), b, p (+18 more)

### Community 5 - "asistan/servis.py"
Cohesion: 0.12
Nodes (20): Run a developer-only Gemini check with fixed examples and no telephony or user…, BackgroundTasks, os, asistan_sms(), imza_dogru(), _isle_ve_gonder(), OgrenciGirdi, BaseModel (+12 more)

### Community 6 - "workshop.ts"
Cohesion: 0.12
Nodes (33): add(), benchDrawing(), repeat(), star(), svg(), vial(), blend(), Contents (+25 more)

### Community 7 - "Uretici"
Cohesion: 0.09
Nodes (6): ascii_sms(), ham(), SMS için Türkçe karakterleri sadeleştirir (GSM-7, 160 karakter)., yanlislar: [(cevap, yanılgı_kodu)]. Tekrar ve çakışma varsa None döner., Seçenekleri soru gövdesinde karışık sırayla yazar: 'a, b ve c'., Uretici

### Community 8 - "optical.ts"
Cohesion: 0.07
Nodes (55): c, encoder, Local, media(), nativePrepare(), nativeSink(), Optical(), Optical() (+47 more)

### Community 9 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react, react-dom (+15 more)

### Community 10 - "json"
Cohesion: 0.12
Nodes (15): add_pilot(), Local pilot configuration. Never print credentials, phone numbers or PINs., pin_hash(), baseline, json, pathlib, dosya_denetle(), main() (+7 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.18
Nodes (13): BaglamSaglayici, DosyaEslemesi, OgrenciBilgisi, SMS ve telefon için ortak: öğrenci bilgisi, ödevler ve oturum/arama başında…, Pilot için: anahtar (numara özeti ya da ogrenci_ref) -> öğrenci bilgisi.…, Temel'in RAG'ına (ödevler, /rag/baglam) ve öğrenci eşlemesine bağlantı testleri…, SahteRag, test_dosya_eslemesi() (+5 more)

### Community 12 - "scripts"
Cohesion: 0.04
Nodes (51): scripts, api, build:web, channels:api, channels:check, channels:init, channels:listen, channels:pilot (+43 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.10
Nodes (36): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o… (+28 more)

### Community 15 - "veri.py"
Cohesion: 0.09
Nodes (35): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının…, varsayilan_servis(), Belge, _ozet(), Ödevlerin ve vektör parçalarının SQLite deposu. Prototip için yerel SQLite…, Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, Metni değişmemiş belgeleri ayıklar; yeniden yüklemede boşuna embedding… (+27 more)

### Community 16 - "Depo"
Cohesion: 0.18
Nodes (6): Depo, date, ndarray, Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller., Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla…, Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu…

### Community 17 - "test_rag.py"
Cohesion: 0.05
Nodes (30): KokHashEmbedder, Testler için: kelime köklerini sabit boyutlu bir vektöre karma (hash) ile…, ascii_yap(), kisalt(), SMS'in GSM-7 ile 160 karaktere sığması için Türkçe harfleri sadeleştirir., Metni cümle sınırından keserek `sinir` karaktere indirir., BozukLLM, istemci() (+22 more)

### Community 18 - "dependencies"
Cohesion: 0.07
Nodes (28): base64-js, mediabunny, @noble/hashes, dependencies, base64-js, mediabunny, @noble/hashes, pdf-lib (+20 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 20 - "demo_uret.py"
Cohesion: 0.09
Nodes (21): Random, cevapla(), kagit(), main(), oneriler(), Sunum demosu için örnek öğrenciler, çözülmüş ön-son testler ve beklenen…, Ön testten sonra önerilen çalışma: önce ön koşullar, sonra destek gereken,…, Öğrencinin bu soruya verdiği cevap: (secenek_harfi, deger). Profildeki… (+13 more)

### Community 22 - "cevap_kontrol.py"
Cohesion: 0.11
Nodes (29): unicodedata, Kayıt alanları, _bulunma(), deger_oku(), _devirli(), duzle(), esdeger_mi(), kesir_soz() (+21 more)

### Community 23 - "v1_soru_bankasi.py"
Cohesion: 0.10
Nodes (27): anlam(), bolunmus(), butunden(), cikar(), deger(), denetle(), denk(), k() (+19 more)

### Community 24 - "İzzet"
Cohesion: 0.25
Nodes (7): 10.18 Telefon ve SMS asistanı modeli için kısa mesaj ve sesli diyalog örneklerini ve başlangıç performansını belirleme, 10.19 Telefon ve SMS asistanı modelini eğitme, doğrulama ve sürümünü TK’ye teslim etme, 10.4 Konuşmayı metne dönüştürme, 10.5 Metni sese dönüştürme, 15.15 Telefon ve SMS asistanı modelinin kısa yanıt, bağlam takibi ve anlaşılabilirlik sonuçlarını raporlama, D — ses kayıtları için okuma listesi (isteğe bağlı), İzzet

### Community 25 - "test_channels.py"
Cohesion: 0.17
Nodes (22): call(), pin(), send(), setup(), sync(), test_adult_trial_consent_is_scoped_to_inbound_voice(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts() (+14 more)

### Community 26 - "assistant.ts"
Cohesion: 0.06
Nodes (91): Temel, Assistant(), c, c, Evaluation(), Assistant(), icons, Evaluation() (+83 more)

### Community 27 - "Baglam"
Cohesion: 0.09
Nodes (17): Baglam, Bir öğrenci sorusu için modele verilecek bilgi paketi., Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, Model yokken (ya da cevap sızdırdığında): öğretmenin kuralına uygun hazır cevap., _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok (+9 more)

### Community 28 - "public.lab_reports"
Cohesion: 0.29
Nodes (7): restoreLab(), Deney defteri ve paylaşım, public.lab_reports(), public.lab_submissions, public, public.classrooms, public.profiles

### Community 29 - "use-lab.ts"
Cohesion: 0.10
Nodes (36): guide(), post, Axis, comparison(), Control, decimal(), describeLab(), Experiment (+28 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.19
Nodes (15): 15.8 Uçtan uca öğrenci ve öğretmen senaryoları, account(), email(), id, ios(), see(), tap(), iOS öğrenci profili eşitleme testi (+7 more)

### Community 32 - "TK"
Cohesion: 0.10
Nodes (41): TK, Uygulamada internetsiz SMS modu, Kurulum, Web ve iOS simülatörü arasında eşitleme, Uygulamada internetsiz SMS modu, Aşama 10. Eğitim Erişim Asistanı, Aşama 15. Test ve optimizasyon, Aşama 16. Hackathon hazırlığı (+33 more)

### Community 33 - "web-classes.mjs"
Cohesion: 0.22
Nodes (8): Sınıf oluşturma ve katılım, iOS sınıf oluşturma ve kodla katılım, env, id, ios(), password, register(), tap()

### Community 34 - "EşitAI"
Cohesion: 0.16
Nodes (26): SMS geçidi olarak Android telefon, 10. Teknoloji kararları ve paralel geliştirme, 1. Eğitim Erişim Asistanı, Henüz seçilmemiş hizmetler, Planlı telefon görüşmeleri, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon, Eğitim Erişim Asistanı (+18 more)

### Community 35 - "v1_hazirla.py"
Cohesion: 0.13
Nodes (15): collections, hashlib, hmac, BellekDeposu, Oturum, SMS oturumları. Telefon numarası saklanmaz; yalnızca anahtarlı özeti (HMAC)…, bol(), cumle_sayisi() (+7 more)

### Community 36 - "screens/account.tsx"
Cohesion: 0.08
Nodes (31): c, client, Props, cache, s, SharedPlans(), AccountDialog(), client (+23 more)

### Community 37 - "useLearning"
Cohesion: 0.38
Nodes (9): useLearning(), public.learning_profile(), public.learning_profiles, public.shared_plans(), public.update_shared_plan(), public.class_members, public.classrooms, public.profiles (+1 more)

### Community 38 - "Ekip yol haritası"
Cohesion: 0.17
Nodes (16): Musa, Graphify, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Pilot kapsamı ve roller (+8 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.10
Nodes (30): 2. Kişiselleştirilmiş Eğitim Asistanı, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, 9. Çevrimdışı öncelikli çalışma planı, Dinamik öğrenci profili, EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu, Problem (+22 more)

### Community 40 - "screens/knowledge-map.tsx"
Cohesion: 0.17
Nodes (19): button(), c, font(), KnowledgeMap(), MapReview(), states, icons, KnowledgeMap() (+11 more)

### Community 41 - "public.profiles"
Cohesion: 0.25
Nodes (7): auth.users, scoreSync(), useIdentity(), public.create_profile, create_profile_on_signup, public.profiles, public.sync_scores()

### Community 42 - "devDependencies"
Cohesion: 0.11
Nodes (19): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode (+11 more)

### Community 43 - "Aşama 12. Erişilebilir eğitim"
Cohesion: 0.13
Nodes (23): LessonPanel(), img(), Student(), Guide(), 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz, Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz (+15 more)

### Community 44 - "screens/lab.tsx"
Cohesion: 0.13
Nodes (23): LabCanvas(), useTurntable(), device, s, Scene(), s, Stage(), Workshop() (+15 more)

### Community 45 - "public.my_courses"
Cohesion: 0.27
Nodes (13): Ders, konu ve sınıfa atama, public.assign_course(), public.course_assignments, public.course_topics, public.courses, public.create_course(), public.my_courses(), public.class_members (+5 more)

### Community 46 - "radar.ts"
Cohesion: 0.05
Nodes (81): controls(), RadarConsent(), RoomPanel(), s, TeacherPanel(), Bar(), RadarConsent(), RoomPanel() (+73 more)

### Community 47 - "channels.py"
Cohesion: 0.08
Nodes (71): blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event(), Input (+63 more)

### Community 48 - "package.json"
Cohesion: 0.22
Nodes (8): dependencies, three, name, private, workspaces, apps/*, packages/*, three

### Community 49 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.14
Nodes (19): pick(), Review(), propose(), useBookHistory(), useDesk(), Aşama 11. Cihazsız eğitim sistemi, public.book_desk(), public.booklets (+11 more)

### Community 52 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.09
Nodes (25): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+17 more)

### Community 53 - "Access"
Cohesion: 0.40
Nodes (5): Access(), speech, speech, 9.5 Sesli materyal oluşturma, iOS SMS ve telefon provası

### Community 54 - "radar.mjs"
Cohesion: 0.05
Nodes (42): room(), 15.4 Güvenlik testleri, client(), config, signup(), answers, args, desk() (+34 more)

### Community 55 - "lab.py"
Cohesion: 0.29
Nodes (7): pack(), BaseModel, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally., get, saglik()

### Community 56 - "screens/access.tsx"
Cohesion: 0.11
Nodes (28): direct(), EsitSmsModule, inbox, c, device, useStudentAccess(), Access(), device (+20 more)

### Community 58 - "web-workshop.mjs"
Cohesion: 0.50
Nodes (3): click(), errors, open()

### Community 59 - "telefon_servis.py"
Cohesion: 0.09
Nodes (21): asyncio, Bolutleyici, Enerji tabanlı konuşma bölütleme (VAD). 20 ms'lik çerçevelerle beslenir, bitmiş…, Konuşma bittiyse tüm konuşmayı (float32) döndürür, yoksa None., ndarray, WhisperSTT, AramaOturumu, Bilesenler (+13 more)

### Community 60 - "Aşama 7. Kişisel Bilgi Haritası"
Cohesion: 0.16
Nodes (24): 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 6. Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Ortak öğrenme hedefi (+16 more)

### Community 61 - "dependencies"
Cohesion: 0.06
Nodes (35): dependencies, expo, expo-asset, expo-camera, expo-font, expo-gl, expo-keep-awake, expo-media-library (+27 more)

### Community 62 - "app/studio.tsx"
Cohesion: 0.08
Nodes (44): Canvas, Games(), img(), Overview(), Shelf, Stage(), Course, coursesFor() (+36 more)

### Community 64 - "src/index.ts"
Cohesion: 0.14
Nodes (18): files, hash, paths, boot(), App, createLearningApp(), mergeScores(), score() (+10 more)

### Community 65 - "expo"
Cohesion: 0.14
Nodes (13): expo, name, plugins, scheme, slug, userInterfaceStyle, version, expo-sharing (+5 more)

### Community 66 - "page.tsx"
Cohesion: 0.08
Nodes (36): Props, ReaderSettings(), s, speaker, ui(), Account(), Assistant, Classrooms (+28 more)

### Community 67 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 68 - "1.9-ders-soru-ornekleri.md"
Cohesion: 0.18
Nodes (8): 1.9 Sınıf ve kazanıma göre ders, soru, çözüm ve yanlış cevap örnekleri toplama, 7.1 Müfredat ve konu ilişkileri, Bilgi haritası: öğretmen onay listesi, Bilinen eksikler, Dosyalar, Düzeltme yaparken, EşitAI veri v1 — sürüm notu, İçerik

### Community 69 - "lab-figure.ts"
Cohesion: 0.25
Nodes (13): Sanal Laboratuvar, diagram(), sun(), times(), useFrameTime(), measure(), Run, values() (+5 more)

### Community 70 - "student.tsx"
Cohesion: 0.14
Nodes (20): Account(), storage, App(), c, db, wash, c, CourseCards() (+12 more)

### Community 71 - "channel_assistant.py"
Cohesion: 0.25
Nodes (8): context(), engines(), Bridge to the team's local SMS and telephone dialogue engines, without a second…, sms_reply(), voice_reply(), VoiceTurn, functools, threading

### Community 72 - "materials.ts"
Cohesion: 0.15
Nodes (26): c, Layout, material, topic, activities, draftFrom(), extractFile(), Extraction (+18 more)

### Community 73 - "web/package.json"
Cohesion: 0.13
Nodes (14): devDependencies, serve, @types/node, @types/react-dom, name, private, scripts, build (+6 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.18
Nodes (16): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, Öğrenciye gidecek son SMS metni: GSM-7'ye uygun ve tek SMS (160 septet)., 3/12' -> ['3/12', 'üç bölü on iki', 'on ikide üç'] (sızıntı kontrolü için). (+8 more)

### Community 75 - "studio-art.ts"
Cohesion: 0.21
Nodes (8): gameArt, gameDrawing(), labArt, libraryArt, repeat(), star(), svg(), vista

### Community 76 - "sms_asistani.py"
Cohesion: 0.07
Nodes (39): dataclasses, logging, re, Temel'in RAG servisine ve TK'nin öğrenci eşlemesine bağlantı. 1. Öğrenci…, main(), Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın…, EşitAI SMS (10.2) ve telefon (10.3) erişim asistanı çekirdeği., varsayilan_model() (+31 more)

### Community 77 - "kesir_anlatim_ekle.py"
Cohesion: 0.25
Nodes (6): fractions, 0.3 anlatım metinleri: her kazanım için üç ilgi alanı ve iki seviye. kazanım:…, kontrol(), main(), 1.9 anlatımlarını bilgi haritasındaki eksik kazanımlar için tamamlar.…, Kontrol sorularının cevaplarını bağımsız olarak hesaplar.

### Community 78 - "20261219150000_skill_maps.sql"
Cohesion: 0.29
Nodes (7): public.clear_skill_map, public.learning_profiles, on_class_exit, on_plan_share_change, public.clear_skill_map(), public.skill_maps, public.classrooms

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.07
Nodes (38): Exception, parametrize, gsm7_mi(), Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67)., sms_parca_sayisi(), _env_dosyasi(), ModelHatasi, OpenAIIstemci (+30 more)

### Community 81 - "knowledge.ts"
Cohesion: 0.18
Nodes (18): add(), AccessEvent, analyze(), Assessment, byQuestion, Check, collect(), dependsOn() (+10 more)

### Community 84 - "web-materials.mjs"
Cohesion: 0.19
Nodes (14): SourceEditor(), send(), test_convert(), test_invalid(), test_scanned_and_encrypted(), library, Belge servisi ve çevrimdışı kullanım, Kaynaktan kişiselleştirilmiş ders (+6 more)

### Community 85 - "SmsAsistani"
Cohesion: 0.21
Nodes (6): numara_ozeti(), ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı)., Önce çözülmemiş, kolaydan zora. TK'nin bilgi haritası bağlanınca burası…, Oturum başında bir kez: öğrenci bilgisi (TK) + RAG'dan uygun sorular + yerel…, SmsAsistani, Yanit

### Community 86 - "game-scene.tsx"
Cohesion: 0.06
Nodes (48): covers, GameCanvas(), Viewport(), covers, Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli (+40 more)

### Community 87 - "web-reader.mjs"
Cohesion: 0.09
Nodes (28): Student(), cover, Erişilebilirlik testleri, Mobil testler ve kalan kontroller, Test ve optimizasyon, Yerel doğrulama, Aşama 3. UI/UX tasarımı, 15.16 Genel asistan modelinin seviye uyumu, doğruluk ve geri bildirim sonuçlarını raporlama (+20 more)

### Community 90 - "kesir_veri_uret.py"
Cohesion: 0.15
Nodes (15): ek(), latex_duz(), mai_cek(), mai_donustur(), mai_kod(), mai_yanilgi(), main(), Path (+7 more)

### Community 91 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.12
Nodes (15): 1.7 İki asistan için Türkçe veri kaynaklarını, lisansları ve kullanım izinlerini listeleme, 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi (+7 more)

### Community 92 - "RagServisi"
Cohesion: 0.19
Nodes (11): Odev, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı., parcala(), Metni paragraf sınırlarını koruyarak yaklaşık `hedef` karakterlik parçalara…, date, RagServisi, Öğretmenin kaynağı: ödev ya da özel konu anlatımı (başlık + metin) ve isteğe…, SMS ve sesli özetler ödev yüklenirken bir kez hazırlanır. GSM-7 çevirisi ve son… (+3 more)

### Community 94 - "EsitSmsModule"
Cohesion: 0.14
Nodes (10): EsitSmsModule, EsitVideoModule, Module, EsitVideoModule, AVFoundation, Context, EsitVideo Android ve iOS modül kaydı, ExpoModulesCore (+2 more)

### Community 96 - "learning.ts"
Cohesion: 0.12
Nodes (35): Classrooms(), Choices(), LearnerProfile(), s, size(), Choices(), LearnerProfile(), SharedPlans() (+27 more)

### Community 97 - "bookletPDF"
Cohesion: 0.18
Nodes (13): Booklets(), Panel(), ui(), Booklets(), device, Örnek kitapçık ve yanıt sayfası, Manrope yazı tipi lisansı, bookletPDF() (+5 more)

### Community 100 - "7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)"
Cohesion: 0.29
Nodes (7): 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf), 7.1 | Öğrenme çıktıları, 7.2 | Ön koşullar, Ekip için notlar, Harita, Kaynak, Sonraki adımlar

### Community 105 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.12
Nodes (14): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+6 more)

### Community 106 - "test_team_calls.py"
Cohesion: 0.07
Nodes (24): access_reply(), model_lesson(), Provider boundary for İzzet. No phone number or student identity is passed., ask(), load_env(), one_line(), Gemini API client (OpenAI-compatible endpoint) for the app's assistants.…, Read KEY=value lines from the repo-root .env without overriding real env vars.… (+16 more)

### Community 107 - "Fraction"
Cohesion: 0.10
Nodes (18): Nasıl doğrulandı, deger(), devirli(), dogrula(), dogrula_02(), dolgu_secenek(), _fr(), kesir() (+10 more)

### Community 108 - "screens/courses.tsx"
Cohesion: 0.10
Nodes (23): cache, Courses(), Props, s, cache, Courses(), Library(), MaterialReader (+15 more)

### Community 111 - "Teknoloji kararları ve paralel geliştirme"
Cohesion: 0.15
Nodes (13): Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, 2.3 Yapay zekâ mimarisi, Teknoloji kararları ve paralel geliştirme, Mobil · React Native, Expo Development Build, TypeScript, NativeWind, Web · Next.js, TypeScript, Tailwind CSS, shadcn/ui, Ortak istemci mantığı · TypeScript, Zustand, Yerel veri · Mobilde SQLite, web’de IndexedDB (+5 more)

### Community 112 - "mobile/package.json"
Cohesion: 0.29
Nodes (6): main, name, private, scripts, start, version

### Community 114 - "test_telefon.py"
Cohesion: 0.06
Nodes (47): argparse, numpy, AkisSeyreltici, _alcak_geciren(), mulaw_coz(), mulaw_kodla(), ndarray, Telefon sesi yardımcıları (yalnızca numpy): G.711 μ-law, yeniden örnekleme,… (+39 more)

### Community 116 - "tanilama_ve_ayrim.py"
Cohesion: 0.29
Nodes (11): ayrim_uygula(), _ciftler(), _kod_sira(), _madde(), Ön-son tanılama testleri ve eğitim / doğrulama / test ayrımı.…, Her kayda `ayrim` alanı ekler. Kazanım ve kaynak bazında %80 / %10 / %10;…, Aynı şablon ve zorlukta, daha önce kullanılmamış soru çiftleri seçer.…, _sira() (+3 more)

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 119 - "esitai_rag/llm.py"
Cohesion: 0.13
Nodes (9): _env_dosyasi(), LLM, OpenAIUyumluLLM, OpenAI uyumlu sohbet istemcisi. Aynı istemci; yerelde Ollama…, Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri…, `dusunme`: reasoning_effort değeri. Gemma 4 gibi düşünen modeller varsayılan…, _llm_sunucusu(), test_llm_istemcisi_dusunmeyi_kapatir_ve_bos_cevabi_reddeder() (+1 more)

### Community 120 - "@react-three/fiber"
Cohesion: 0.50
Nodes (4): @react-three/fiber, @react-three/fiber, @react-three/fiber, @react-three/fiber

### Community 121 - "Aşama 9. Eğitim materyallerinin dönüştürülmesi"
Cohesion: 0.13
Nodes (21): elements(), MaterialReader(), SourceEditor(), MaterialReader(), convert(), extract(), office(), paragraphs() (+13 more)

### Community 124 - "rag_sorusunu_cevir"
Cohesion: 0.25
Nodes (8): kisa_mi(), rag_sorusunu_cevir(), SMS'e (Musa'nın kısa `soru_sms` metniyle de olabilir) ve telefona sığıyor mu?…, Temel'in /rag/baglam ornek_sorular öğesi (Musa 1.9 biçimi) -> asistanın soru…, SMS'teki soru: tam metin 160'a sığmazsa Musa'nın kısa `soru_sms` metni…, soru_metni(), test_rag_sorusu_cevrilir(), test_uzun_soru_kisa_sms_metniyle_alinir_cok_uzun_atlanir()

### Community 125 - "baseline.py"
Cohesion: 0.07
Nodes (34): calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve…, motor verilirse (uret(msgs, kayit) -> (metin, ilk_token_sn)) onu kullanır;… (+26 more)

### Community 126 - "Sunum demosu: çözülmüş testler ve beklenen sonuçlar"
Cohesion: 0.25
Nodes (7): Akış, Dosyalar, Ekipten gereken, Kâğıt okuma çıktısı, Sunum demosu: çözülmüş testler ve beklenen sonuçlar, Yeniden üretme, Öğrenciler

### Community 135 - "Kabul testi"
Cohesion: 0.40
Nodes (5): Form(), Hesap testleri, Kabul testi, iOS hesap testi, iOS ders testi

### Community 143 - "@esitai/shared"
Cohesion: 0.50
Nodes (4): @esitai/shared, @esitai/shared, @esitai/shared, @esitai/shared

### Community 146 - "1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)"
Cohesion: 0.18
Nodes (11): 0.2'de eklenen yanılgı kodları, 0.3'te neler değişti, 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf), Bulunan sorun: Matematik.ai'de 6. sınıf kodları, Kaynaklar, Küme ayrımı, Sonraki adımlar, Tanılama testleri (+3 more)

### Community 157 - "calistir.sh"
Cohesion: 0.50
Nodes (3): HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

## Knowledge Gaps
- **470 isolated node(s):** `extends`, `expo/tsconfig.base`, `strict`, `device`, `icons` (+465 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `test_paper.py`, `app/lab.tsx`, `workshop.ts`, `assistant.ts`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `EşitAI`, `useLearning`, `Ekip yol haritası`, `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`, `Aşama 12. Erişilebilir eğitim`, `public.my_courses`, `radar.ts`, `channels.py`, `Aşama 11. Cihazsız eğitim sistemi`, `Çevrimdışı öncelikli çalışma planı`, `Access`, `radar.mjs`, `Aşama 7. Kişisel Bilgi Haritası`, `src/index.ts`, `page.tsx`, `lab-figure.ts`, `web-reader.mjs`, `bookletPDF`, `Teknoloji kararları ve paralel geliştirme`, `Aşama 9. Eğitim materyallerinin dönüştürülmesi`?**
  _High betweenness centrality (0.172) - this node is a cross-community bridge._
- **Why does `EşitAI` connect `EşitAI` to `TK`, `bookletPDF`, `page.tsx`, `app/lab.tsx`, `web-classes.mjs`, `Ekip yol haritası`, `Kabul testi`, `optical.ts`, `screens/knowledge-map.tsx`, `public.my_courses`, `radar.ts`, `web-materials.mjs`, `Çevrimdışı öncelikli çalışma planı`, `web-reader.mjs`, `Aşama 9. Eğitim materyallerinin dönüştürülmesi`, `assistant.ts`, `app/studio.tsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Why does `Twilio ve Android SMS pilotu` connect `EşitAI` to `channel_assistant.py`, `test_team_calls.py`, `json`, `channels.py`, `test_channels.py`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `extends`, `expo/tsconfig.base`, `strict` to the rest of the system?**
  _470 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.10338680926916222 - nodes in this community are weakly interconnected._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._