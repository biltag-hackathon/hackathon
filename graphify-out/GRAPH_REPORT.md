# Graph Report - .  (2026-12-20)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 3159 nodes · 7388 edges · 181 communities (142 shown, 39 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 272 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5b399d8f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- screens/optical.tsx
- web-workshop.mjs
- screens/booklets.tsx
- main.py
- workshop.ts
- Uretici
- screens/optical-media.ts
- dependencies
- app/studio.tsx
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
- use-assistant.ts
- Aşama 10. Eğitim Erişim Asistanı
- evaluation.ts
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- start-supabase.mjs
- TK
- tts.py
- channels.py
- v1_hazirla.py
- screens/knowledge-map.tsx
- useLearning
- 1.7 | Türkçe veri kaynakları
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- student.tsx
- use-optical.ts
- devDependencies
- web-screens.mjs
- screens/covers.ts
- tanilama_ve_ayrim.py
- radar.ts
- team_calls.py
- package.json
- Aşama 11. Cihazsız eğitim sistemi
- general
- Çevrimdışı öncelikli çalışma planı
- Aşama 12. Erişilebilir eğitim
- booklets.mjs
- guidance
- access.ts
- public.courses
- page.tsx
- screens/workshop.tsx
- Aynı sınıfta tek kaynaktan farklı dersler
- dependencies
- model_istemci.py
- expo-image-manipulator
- telefon_servis.py
- expo
- src/index.ts
- compilerOptions
- esitai_rag/llm.py
- lab-figure.ts
- web-materials.mjs
- voice_tutor.py
- Kabul testi
- channel_assistant.py
- guvenlik.py
- optical.ts
- test_paper.py
- test_sms_asistani.py
- diyalog_uret.py
- screens/radar.tsx
- use-materials.ts
- CardStore
- react
- web-classes.mjs
- assistant.ts
- sms_asistani.py
- game-scene.tsx
- personalize.tsx
- telefon_asistani.py
- bookletPDF
- kesir_veri_uret.py
- voice-control.tsx
- knowledge.ts
- Receiver
- OpticalCamera
- EşitAI RAG servisi: büyük model (uygulama ve web asistanı)
- learning.ts
- materials.py
- metro.config.js
- test_team_calls.py
- sign-panel.tsx
- 20261219180000_radar.sql
- public.visible_course_library
- tid-video.ts
- test_telefon.py
- sms-telefon-asistani/README.md
- fraction-speech.ts
- Fraction
- courses.ts
- OpticalCamera
- summarize
- EşitAI
- mobile/package.json
- radar.mjs
- Aşama 15. Test ve optimizasyon
- expo-document-picker
- details
- Temel
- mobile/tsconfig.json
- Aşama 1. Proje analizi ve planlama
- @react-three/fiber
- materials.ts
- re
- screens/classrooms.tsx
- tid-player.tsx
- 20261219150000_skill_maps.sql
- courses.mjs
- Aşama 7. Kişisel Bilgi Haritası
- local-env.mjs
- esitai-api
- Öğretmen paneli ve Eşitsizlik Radarı
- expo
- expo-clipboard
- RagServisi
- expo-crypto
- BgeM3Embedder
- expo-camera
- expo-gl
- Teknoloji kararları ve paralel geliştirme
- web-reader.mjs
- mesajlari_hazirla
- expo-file-system
- 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)
- access-panel.tsx
- 4.7 Yetkilendirme sistemi
- expo-font
- @expo-google-fonts/plus-jakarta-sans
- expo-keep-awake
- json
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
- Hareketli QR ile çevrimdışı aktarım
- exampleFor
- Sunum demosu: çözülmüş testler ve beklenen sonuçlar
- 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)
- expo-secure-store
- Kişiselleştirilmiş eğitim asistanı
- three
- expo-asset
- react-native-url-polyfill
- expo-sms
- BaseModel
- post
- iOS öğrenci profili eşitleme testi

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
- `public.clear_skill_map()` --paylaşımı kaldırma--> `Bilgi haritasını paylaşma`  [EXTRACTED]
  supabase/migrations/20261219150000_skill_maps.sql → README.md
- `Puanlama kuralları` --references--> `sms()`  [INFERRED]
  veri/demo/README.md → backend/channels.py
- `Ham diyalog dosyaları buraya` --references--> `sms()`  [INFERRED]
  veri/v1/ham/BENIOKU.md → backend/channels.py
- `Kayıt alanları` --references--> `sms()`  [INFERRED]
  veri/1.9-ders-soru-ornekleri.md → backend/channels.py
- `read()` --uygulama kaydı--> `11.4 Çözülen kitapçığın fotoğrafını yükleme`  [EXTRACTED]
  apps/web/app/booklets.tsx → EsitAI-Ekip-Yol-Haritasi.md

## Import Cycles
- 3-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/reader.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/library.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 4-file cycle: `packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/evaluation.ts`
- 4-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 5-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 5-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`

## Communities (181 total, 39 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.11
Nodes (28): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+20 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 2 - "screens/optical.tsx"
Cohesion: 0.17
Nodes (16): c, nativeJournal(), Optical(), webJournal(), save(), boardPreset, bytes(), densities (+8 more)

### Community 3 - "web-workshop.mjs"
Cohesion: 0.50
Nodes (3): click(), errors, open()

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.15
Nodes (29): device, Props, s, Panel(), read(), Review(), b, p (+21 more)

### Community 5 - "main.py"
Cohesion: 0.10
Nodes (11): Expose only provider callbacks on the tunnel port. The student API stays local., Sample assistants. Account data and progress are handled by Supabase., _fetch(), Türk İşaret Dili videoları için köprü. Güncel TİD Sözlüğü (Aile ve Sosyal…, video(), FastAPI, fastapi_testclient, pydantic (+3 more)

### Community 6 - "workshop.ts"
Cohesion: 0.13
Nodes (32): add(), benchDrawing(), repeat(), star(), svg(), vial(), blend(), Contents (+24 more)

### Community 7 - "Uretici"
Cohesion: 0.09
Nodes (6): ascii_sms(), ham(), SMS için Türkçe karakterleri sadeleştirir (GSM-7, 160 karakter)., yanlislar: [(cevap, yanılgı_kodu)]. Tekrar ve çakışma varsa None döner., Seçenekleri soru gövdesinde karışık sırayla yazar: 'a, b ve c'., Uretici

### Community 8 - "screens/optical-media.ts"
Cohesion: 0.12
Nodes (30): plugins, encoder, Local, media(), nativeOpenPqr(), nativePrepare(), nativeSink(), savePqr() (+22 more)

### Community 9 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, @esitai/shared, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react (+33 more)

### Community 10 - "app/studio.tsx"
Cohesion: 0.06
Nodes (66): c, CourseCards(), Games(), GradePicker(), Library(), Overview(), Props, Shelf (+58 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.09
Nodes (23): BaglamSaglayici, DosyaEslemesi, kisa_mi(), OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, Temel'in RAG servisine ve TK'nin öğrenci eşlemesine bağlantı. 1. Öğrenci…, SMS'e (Musa'nın kısa `soru_sms` metniyle de olabilir) ve telefona sığıyor mu?… (+15 more)

### Community 12 - "scripts"
Cohesion: 0.04
Nodes (50): scripts, api, build:web, channels:api, channels:check, channels:init, channels:listen, channels:pilot (+42 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.10
Nodes (36): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o… (+28 more)

### Community 15 - "veri.py"
Cohesion: 0.10
Nodes (31): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, Belge, _ozet(), Ödevlerin ve vektör parçalarının SQLite deposu. Prototip için yerel SQLite…, Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, Metni değişmemiş belgeleri ayıklar; yeniden yüklemede boşuna embedding…, EşitAI RAG servisi: büyük modelin (uygulama ve web) bilgi tabanı ve öğretmen…, anlatim_belgeleri() (+23 more)

### Community 16 - "Depo"
Cohesion: 0.13
Nodes (11): Depo, date, ndarray, Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller., Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla…, Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu…, KokHashEmbedder, Testler için: kelime köklerini sabit boyutlu bir vektöre karma (hash) ile… (+3 more)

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
Cohesion: 0.10
Nodes (21): collections, cevapla(), kagit(), main(), oneriler(), Sunum demosu için örnek öğrenciler, çözülmüş ön-son testler ve beklenen…, Ön testten sonra önerilen çalışma: önce ön koşullar, sonra destek gereken,…, Öğrencinin bu soruya verdiği cevap: (secenek_harfi, deger). Profildeki… (+13 more)

### Community 22 - "cevap_kontrol.py"
Cohesion: 0.11
Nodes (29): unicodedata, Kayıt alanları, _bulunma(), deger_oku(), _devirli(), duzle(), esdeger_mi(), kesir_soz() (+21 more)

### Community 23 - "v1_soru_bankasi.py"
Cohesion: 0.10
Nodes (27): anlam(), bolunmus(), butunden(), cikar(), deger(), denetle(), denk(), k() (+19 more)

### Community 24 - "public.my_courses"
Cohesion: 0.31
Nodes (12): Ders, konu ve sınıfa atama, public.assign_course(), public.course_assignments, public.course_topics, public.courses, public.create_course(), public.my_courses(), public.class_members (+4 more)

### Community 25 - "test_channels.py"
Cohesion: 0.09
Nodes (32): call(), pin(), send(), setup(), sync(), test_adult_trial_consent_is_scoped_to_inbound_voice(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts() (+24 more)

### Community 26 - "use-assistant.ts"
Cohesion: 0.15
Nodes (24): c, c, Evaluation(), icons, Evaluation(), actions, levels, restore() (+16 more)

### Community 27 - "Aşama 10. Eğitim Erişim Asistanı"
Cohesion: 0.13
Nodes (32): Access(), 1. Eğitim Erişim Asistanı, Planlı telefon görüşmeleri, Uygulamada internetsiz SMS modu, Eğitim Erişim Asistanı, Birleşik öğrenme geçmişi, Planlı telefon görüşmeleri, Öğrenci ve veli onayı (+24 more)

### Community 28 - "evaluation.ts"
Cohesion: 0.21
Nodes (21): fresh(), mark(), pair(), prefs, Answer, begin(), correct(), delay (+13 more)

### Community 29 - "use-lab.ts"
Cohesion: 0.09
Nodes (48): device, Laboratory(), s, useGraphics(), device, Laboratory(), Canvas, Axis (+40 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.19
Nodes (14): 15.8 Uçtan uca öğrenci ve öğretmen senaryoları, account(), email(), id, ios(), see(), tap(), dir (+6 more)

### Community 32 - "TK"
Cohesion: 0.19
Nodes (19): TK, Kurulum, Web ve iOS simülatörü arasında eşitleme, Aşama 16. Hackathon hazırlığı, Aşama 4. Temel platform, 16.1 Demo öğrenci hesapları, 16.2 Örnek sınıf oluşturma, 16.3 Canlı demo senaryosu (+11 more)

### Community 33 - "tts.py"
Cohesion: 0.05
Nodes (40): io, AkisSeyreltici, _alcak_geciren(), Bolutleyici, mulaw_coz(), ndarray, Telefon sesi yardımcıları (yalnızca numpy): G.711 μ-law, yeniden örnekleme,…, Enerji tabanlı konuşma bölütleme (VAD). 20 ms'lik çerçevelerle beslenir, bitmiş… (+32 more)

### Community 34 - "channels.py"
Cohesion: 0.12
Nodes (54): access_reply(), blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event() (+46 more)

### Community 35 - "v1_hazirla.py"
Cohesion: 0.38
Nodes (9): bol(), cumle_sayisi(), denetle(), main(), oku(), ozet(), Path, EşitAI veri v1 | Diyalogları denetler, kümelere ayırır ve SURUM.md'yi yazar… (+1 more)

### Community 36 - "screens/knowledge-map.tsx"
Cohesion: 0.16
Nodes (19): button(), c, font(), KnowledgeMap(), MapReview(), states, icons, KnowledgeMap() (+11 more)

### Community 37 - "useLearning"
Cohesion: 0.38
Nodes (9): useLearning(), public.learning_profile(), public.learning_profiles, public.shared_plans(), public.update_shared_plan(), public.class_members, public.classrooms, public.profiles (+1 more)

### Community 38 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.12
Nodes (14): 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi, Sonraki görevler için notlar (+6 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.15
Nodes (21): 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, 9. Çevrimdışı öncelikli çalışma planı, EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu, Problem, Projenin Temel Farkı, Slogan (+13 more)

### Community 40 - "student.tsx"
Cohesion: 0.07
Nodes (30): useStudentAccess(), Account(), c, client, Props, storage, cache, Courses() (+22 more)

### Community 41 - "use-optical.ts"
Cohesion: 0.16
Nodes (14): fixture(), source(), calibratedWidth(), Config, density, broadcast(), drawCodes(), Pixels (+6 more)

### Community 42 - "devDependencies"
Cohesion: 0.11
Nodes (19): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode (+11 more)

### Community 43 - "web-screens.mjs"
Cohesion: 0.11
Nodes (18): cover, Test ve optimizasyon, Yerel doğrulama, Aşama 3. UI/UX tasarımı, 15.1 Fonksiyonel testler, 15.2 Yapay zekâ doğruluk testleri, 3.1 Logo ve kurumsal kimlik, 3.2 Renk paleti ve tipografi (+10 more)

### Community 44 - "screens/covers.ts"
Cohesion: 0.26
Nodes (11): covers, covers, Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli, Serbest düşüş kapak görseli, Yaprak ve ışık kapak görseli (+3 more)

### Community 45 - "tanilama_ve_ayrim.py"
Cohesion: 0.29
Nodes (11): ayrim_uygula(), _ciftler(), _kod_sira(), _madde(), Ön-son tanılama testleri ve eğitim / doğrulama / test ayrımı.…, Her kayda `ayrim` alanı ekler. Kazanım ve kaynak bazında %80 / %10 / %10;…, Aynı şablon ve zorlukta, daha önce kullanılmamış soru çiftleri seçer.…, _sira() (+3 more)

### Community 46 - "radar.ts"
Cohesion: 0.12
Nodes (25): Access, Field, fields, matches(), methodPairs(), Pair, Pairs, recommendations() (+17 more)

### Community 47 - "team_calls.py"
Cohesion: 0.17
Nodes (21): valid_pin(), Action, call_status(), dial(), provider(), BaseModel, post, Request (+13 more)

### Community 48 - "package.json"
Cohesion: 0.33
Nodes (5): name, private, workspaces, apps/*, packages/*

### Community 49 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.14
Nodes (20): Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Eğitim Materyallerinin Dönüştürülmesi, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Belirsiz yanıtları öğretmene iletme, Onaylı sonuçlarla harita güncelleme, useBookHistory(), Aşama 11. Cihazsız eğitim sistemi, public.book_desk() (+12 more)

### Community 50 - "general"
Cohesion: 0.26
Nodes (12): example(), ExampleRequest, general(), Gemini writes the explanation; the reviewed sample is the reference and…, teach(), TeachingRequest, TeachingResponse, BaseModel (+4 more)

### Community 52 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.10
Nodes (23): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+15 more)

### Community 53 - "Aşama 12. Erişilebilir eğitim"
Cohesion: 0.09
Nodes (32): LessonPanel(), ReaderSettings(), speaker, ui(), ReaderSettings(), speaker, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz (+24 more)

### Community 54 - "booklets.mjs"
Cohesion: 0.09
Nodes (22): 15.4 Güvenlik testleri, answers, args, mine(), ok(), paper, post, account() (+14 more)

### Community 55 - "guidance"
Cohesion: 0.20
Nodes (11): guide(), pack(), BaseModel, post, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally., get (+3 more)

### Community 56 - "access.ts"
Cohesion: 0.08
Nodes (37): direct(), EsitSmsModule, inbox, missed(), shares, Access(), c, device (+29 more)

### Community 58 - "page.tsx"
Cohesion: 0.09
Nodes (25): useStudentAccess(), Account(), Access, AccessPanel, AccessWelcome, ActiveContextStrip, Assistant, Classrooms (+17 more)

### Community 59 - "screens/workshop.tsx"
Cohesion: 0.11
Nodes (25): LabCanvas(), useTurntable(), Scene(), Loaded, Text(), s, Stage(), Workshop() (+17 more)

### Community 60 - "Aynı sınıfta tek kaynaktan farklı dersler"
Cohesion: 0.53
Nodes (6): 6. Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Aynı sınıfta tek kaynaktan farklı dersler, Ortak öğrenme hedefi, SMS ile soru ve cevap, 9.8 Aynı sınıfta farklı seviyelerde içerik üretimi

### Community 61 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, @esitai/shared, expo-image-picker, expo-media-library, react-native-safe-area-context, react-native-svg, @esitai/shared, expo-image-picker (+3 more)

### Community 62 - "model_istemci.py"
Cohesion: 0.11
Nodes (13): Exception, _env_dosyasi(), ModelHatasi, OpenAIIstemci, _ortam(), _ortam_anahtar(), OpenAI uyumlu sohbet uç noktası istemcisi (vLLM, llama.cpp llama-server,…, Sunucusuz deneme için: llama-cpp-python ile GGUF dosyasını süreç içinde… (+5 more)

### Community 64 - "telefon_servis.py"
Cohesion: 0.06
Nodes (46): argparse, asyncio, add_pilot(), Local pilot configuration. Never print credentials, phone numbers or PINs., pin_hash(), Run a developer-only Gemini check with fixed examples and no telephony or user…, create_app(), Voice-only origin. The public relay proves it has reached this machine before… (+38 more)

### Community 65 - "expo"
Cohesion: 0.22
Nodes (8): intentFilters, expo, android, name, scheme, slug, userInterfaceStyle, version

### Community 66 - "src/index.ts"
Cohesion: 0.12
Nodes (30): Props, s, Student(), boot(), addScores(), App, createLearningApp(), mergeScores() (+22 more)

### Community 67 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 68 - "esitai_rag/llm.py"
Cohesion: 0.17
Nodes (9): ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının…, varsayilan_servis(), _env_dosyasi(), LLM, ortamdan_llm(), OpenAI uyumlu sohbet istemcisi. Aynı istemci; yerelde Ollama…, Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri…, Ortam değişkenleri tanımlı değilse None döner; sistem LLM'siz modda çalışır.… (+1 more)

### Community 69 - "lab-figure.ts"
Cohesion: 0.10
Nodes (28): Sanal Laboratuvar, diagram(), sun(), times(), useFrameTime(), measure(), Run, LabScene() (+20 more)

### Community 70 - "web-materials.mjs"
Cohesion: 0.20
Nodes (13): send(), test_convert(), test_invalid(), test_scanned_and_encrypted(), library, Belge servisi ve çevrimdışı kullanım, Kaynaktan kişiselleştirilmiş ders, seq (+5 more)

### Community 71 - "voice_tutor.py"
Cohesion: 0.24
Nodes (10): chunks(), explanation(), generate(), lessons(), local_model(), Question-first telephone tutoring, using the team's local model and lesson bank., Reply, sensitive() (+2 more)

### Community 72 - "Kabul testi"
Cohesion: 0.40
Nodes (5): Form(), Hesap testleri, Kabul testi, iOS hesap testi, iOS ders testi

### Community 73 - "channel_assistant.py"
Cohesion: 0.20
Nodes (12): Düz SMS ve arama asistanı bağlantısı, context(), engines(), question(), Bridge to the team's local SMS and telephone dialogue engines, without a second…, One assistant turn, with the learning record the app and teacher need., sms_reply(), sms_turn() (+4 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.13
Nodes (23): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67). (+15 more)

### Community 75 - "optical.ts"
Cohesion: 0.24
Nodes (14): binaryPacket(), checksum(), crc(), crcTable, Equation, Ext, extensions, fountain() (+6 more)

### Community 76 - "test_paper.py"
Cohesion: 0.20
Nodes (17): local_auth(), require_role(), align(), digit_choice(), normalized(), post, In-memory reader for EşitAI's second A4 page. No automatic grade writes., scan() (+9 more)

### Community 77 - "test_sms_asistani.py"
Cohesion: 0.22
Nodes (18): KapaliModel, SMS asistanı testleri: python -m pytest testler -q, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla() (+10 more)

### Community 78 - "diyalog_uret.py"
Cohesion: 0.26
Nodes (13): Kural tabanlı eğitim diyalogları v1, diyalog(), gecerli_mi(), ilk_cumle(), ipucu_yanlis(), main(), ms_ogr(), ogrenci_cevabi() (+5 more)

### Community 79 - "screens/radar.tsx"
Cohesion: 0.23
Nodes (15): controls(), RadarConsent(), RoomPanel(), s, filters, Meter, percent(), rate() (+7 more)

### Community 80 - "use-materials.ts"
Cohesion: 0.13
Nodes (25): c, elements(), Layout, MaterialReader(), SourceEditor(), speech, MaterialReader(), SourceEditor() (+17 more)

### Community 81 - "CardStore"
Cohesion: 0.27
Nodes (5): CardReceiver, CardStore, Context, Intent, BroadcastReceiver

### Community 83 - "web-classes.mjs"
Cohesion: 0.22
Nodes (8): Sınıf oluşturma ve katılım, iOS sınıf oluşturma ve kodla katılım, env, id, ios(), password, register(), tap()

### Community 84 - "assistant.ts"
Cohesion: 0.22
Nodes (17): Action, difficulty(), exercise(), fractionReply(), interpret(), Journal, makePlan(), normalize() (+9 more)

### Community 85 - "sms_asistani.py"
Cohesion: 0.10
Nodes (13): main(), Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın…, varsayilan_model(), BellekDeposu, numara_ozeti(), Oturum, 10.2 SMS üzerinden yapay zekâ iletişimi: tek giriş noktası SmsAsistani.isle().…, ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı). (+5 more)

### Community 86 - "game-scene.tsx"
Cohesion: 0.08
Nodes (35): GameCanvas(), Viewport(), Confetti(), cube, GameScene(), GameSceneProps, Island(), Palm() (+27 more)

### Community 87 - "personalize.tsx"
Cohesion: 0.15
Nodes (24): AccessWelcome(), signupFlagKey, usePersonalContext(), ActiveContextStrip(), minuteChoices, needIcon(), PersonalOnboarding(), SupportProfileCard() (+16 more)

### Community 88 - "telefon_asistani.py"
Cohesion: 0.09
Nodes (27): degerlendir(), Degerlendirme, katla(), kesir_bul(), _ortak(), Öğrenci cevabını modelden önce kural tabanlı değerlendirir. Baseline'da model…, Sistem istemine eklenecek tek satırlık karar notu., Öğrenci mesajını soru bağlamında sınıflandırır. soru None ise yalnızca… (+19 more)

### Community 89 - "bookletPDF"
Cohesion: 0.15
Nodes (16): Booklets(), Panel(), pick(), Review(), ui(), Booklets(), device, Örnek kitapçık ve yanıt sayfası (+8 more)

### Community 90 - "kesir_veri_uret.py"
Cohesion: 0.11
Nodes (22): Random, dogrula(), dogrula_02(), ek(), _fr(), latex_duz(), mai_cek(), mai_donustur() (+14 more)

### Community 91 - "voice-control.tsx"
Cohesion: 0.22
Nodes (15): openAccessPanel(), articleText(), button(), label(), readable(), Recognition, recognitionClass(), visible() (+7 more)

### Community 92 - "knowledge.ts"
Cohesion: 0.19
Nodes (17): add(), analyze(), Assessment, byQuestion, Check, collect(), dependsOn(), Evidence (+9 more)

### Community 94 - "OpticalCamera"
Cohesion: 0.07
Nodes (23): AppContext, EsitSmsModule, Context, Intent, EsitVideoModule, Module, EsitVideoModule, OpticalCamera (+15 more)

### Community 95 - "EşitAI RAG servisi: büyük model (uygulama ve web asistanı)"
Cohesion: 0.15
Nodes (9): Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar (+1 more)

### Community 96 - "learning.ts"
Cohesion: 0.12
Nodes (32): Classrooms(), Choices(), LearnerProfile(), s, size(), Scores, allFields, chosen() (+24 more)

### Community 97 - "materials.py"
Cohesion: 0.27
Nodes (10): convert(), extract(), office(), paragraphs(), pdf(), post, Read text only. Uploaded documents are never written to a file., extractFile() (+2 more)

### Community 99 - "test_team_calls.py"
Cohesion: 0.25
Nodes (17): action(), live_call(), next_url(), proxy(), parametrize, test_homework_scoped_to_team_student(), test_manual_call_retries_status_and_callback(), test_only_team_can_reveal_pin() (+9 more)

### Community 100 - "sign-panel.tsx"
Cohesion: 0.27
Nodes (14): signPanel(), img(), OptionSignBadge(), SignHomeBanner(), SignLessonPanel(), VisualFeedbackCue(), signPanel(), signById() (+6 more)

### Community 101 - "20261219180000_radar.sql"
Cohesion: 0.14
Nodes (14): RadarConsent(), public.clear_radar, Öğrenci izni ve veri kapsamı, on_radar_plan_change, public.clear_radar(), public.radar_assignments, public.radar_share(), public.radar_shares (+6 more)

### Community 102 - "public.visible_course_library"
Cohesion: 0.29
Nodes (9): public.class_members, public.classrooms, public.course_assignments, public.course_topics, public.courses, public.profiles, public.assign_student_homework(), public.visible_course_library() (+1 more)

### Community 103 - "tid-video.ts"
Cohesion: 0.20
Nodes (14): Türk İşaret Dili video sözlüğü (tid-sozluk.json), aliases, blocked, lemmaFor(), lower(), numberSteps(), signStep(), soften (+6 more)

### Community 104 - "test_telefon.py"
Cohesion: 0.14
Nodes (18): EşitAI SMS (10.2) ve telefon (10.3) erişim asistanı çekirdeği., mulaw_kodla(), float32 [-1, 1] -> μ-law baytları (G.711)., Cozum, asistan(), _konusma_cerceveleri(), _konusmayi_al(), Telefon asistanı testleri (model, STT ve TTS sahte). (+10 more)

### Community 105 - "sms-telefon-asistani/README.md"
Cohesion: 0.08
Nodes (20): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+12 more)

### Community 106 - "fraction-speech.ts"
Cohesion: 0.27
Nodes (10): FractionWords(), MathText(), fractionWords(), locative(), MathPart, speakableMath(), splitFractions(), numberWords() (+2 more)

### Community 107 - "Fraction"
Cohesion: 0.13
Nodes (11): deger(), devirli(), dolgu_secenek(), kesir(), ondalik(), Fraction, Cevap metninin sayısal değeri (kesir, tam sayılı kesir, ondalık, yüzde,…, Sonlu ondalık gösterim, Türkçe virgülle. (+3 more)

### Community 108 - "courses.ts"
Cohesion: 0.15
Nodes (17): cache, Courses(), Library(), MaterialReader, Props, SourceEditor, blank(), Course (+9 more)

### Community 109 - "OpticalCamera"
Cohesion: 0.31
Nodes (5): ExpoView, OpticalCamera, Image, InputImage, Rect

### Community 110 - "summarize"
Cohesion: 0.28
Nodes (9): Bar(), room(), summarize(), useRadar(), Grafiklerin ve önerilerin yorumu, 13.3 Sınıf başarı grafikleri, 13.9 Eğitim Eşitsizliği Radarı, desk() (+1 more)

### Community 111 - "EşitAI"
Cohesion: 0.21
Nodes (18): SMS geçidi olarak Android telefon, 10. Teknoloji kararları ve paralel geliştirme, Henüz seçilmemiş hizmetler, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon, Android SMS geçidi, Eğitim erişim asistanı, EşitAI (+10 more)

### Community 112 - "mobile/package.json"
Cohesion: 0.29
Nodes (6): main, name, private, scripts, start, version

### Community 113 - "radar.mjs"
Cohesion: 0.31
Nodes (9): args, change(), deny(), first(), join(), ok(), post, read() (+1 more)

### Community 114 - "Aşama 15. Test ve optimizasyon"
Cohesion: 0.21
Nodes (13): Mobil testler ve kalan kontroller, Aşama 15. Test ve optimizasyon, 15.10 İzin reddi ve iOS senaryolarında elle gönderim ve içe aktarmayı deneme, 15.12 Bağlantısızken uygulamayı yeniden açma ve bağlantı döndüğünde tek kayıt, tek puan doğrulaması, 15.13 Uçak modunda ilk açılış, indirilen ders, erişilebilirlik, test ve laboratuvar kontrolü, 15.14 Her özellik için üç bağlantı modunu, ortak cihazda profil ayrımını ve taslakların korunmasını doğrulama, 15.15 Telefon ve SMS asistanı modelinin kısa yanıt, bağlam takibi ve anlaşılabilirlik sonuçlarını raporlama, 15.16 Genel asistan modelinin seviye uyumu, doğruluk ve geri bildirim sonuçlarını raporlama (+5 more)

### Community 116 - "details"
Cohesion: 0.22
Nodes (13): basic(), constrained(), details(), gaps(), methodLines(), status(), Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı, public.teacher_radar() (+5 more)

### Community 117 - "Temel"
Cohesion: 0.22
Nodes (15): Temel, Graphify, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Ekip yol haritası (+7 more)

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 119 - "Aşama 1. Proje analizi ve planlama"
Cohesion: 0.27
Nodes (10): Musa, Pilot kapsamı ve roller, Aşama 1. Proje analizi ve planlama, 1.1 Proje kapsamını kesinleştirme, 1.10 Tekrarları ayıklama, eğitim, doğrulama ve test kümelerini ayırıp sürümleme, 1.2 Kullanıcı rollerini belirleme, 1.3 Kullanıcı senaryolarını hazırlama, 1.7 İki asistan için Türkçe veri kaynaklarını, lisansları ve kullanım izinlerini listeleme (+2 more)

### Community 121 - "materials.ts"
Cohesion: 0.17
Nodes (18): material, topic, activities, draftFrom(), Extraction, fractionIndex(), ignore, instructions (+10 more)

### Community 123 - "re"
Cohesion: 0.08
Nodes (28): re, calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve… (+20 more)

### Community 124 - "screens/classrooms.tsx"
Cohesion: 0.11
Nodes (25): cache, s, SharedPlans(), client, cache, Classrooms(), SharedPlans(), files (+17 more)

### Community 125 - "tid-player.tsx"
Cohesion: 0.35
Nodes (10): savedSet(), savedSource(), saveVideos(), tidApi(), urls, Flat, loadDictionary(), speeds (+2 more)

### Community 126 - "20261219150000_skill_maps.sql"
Cohesion: 0.29
Nodes (7): public.clear_skill_map, public.learning_profiles, on_class_exit, on_plan_share_change, public.clear_skill_map(), public.skill_maps, public.classrooms

### Community 127 - "courses.mjs"
Cohesion: 0.25
Nodes (6): args, homework, list(), ok(), [room], topics

### Community 128 - "Aşama 7. Kişisel Bilgi Haritası"
Cohesion: 0.21
Nodes (13): 4. Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Kesirleri sadeleştirme örneği, Öğretmen düzeltmesi, misconceptions, Aşama 7. Kişisel Bilgi Haritası (+5 more)

### Community 134 - "Öğretmen paneli ve Eşitsizlik Radarı"
Cohesion: 0.22
Nodes (10): TeacherPanel(), TeacherPanel(), Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, Panelde çevrimdışı çalışma ve testler, Öğretmen paneli ve Eşitsizlik Radarı, public.radar_homework(), 13.1 Sınıf yönetimi, 3.4 Öğretmen ekranları (+2 more)

### Community 137 - "RagServisi"
Cohesion: 0.20
Nodes (10): Odev, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı., Cevap, date, RagServisi, Öğretmenin kaynağı: ödev ya da özel konu anlatımı (başlık + metin) ve isteğe…, SMS ve sesli özetler ödev yüklenirken bir kez hazırlanır. GSM-7 çevirisi ve son…, Her kazanım için bir anlatım: önce öğrencinin ilgi alanına uygun olan, yoksa… (+2 more)

### Community 139 - "BgeM3Embedder"
Cohesion: 0.25
Nodes (4): BgeM3Embedder, ndarray, Metinleri birim uzunluklu float32 vektörlere çevirir (satır başına bir metin)., BAAI/bge-m3: çok dilli, Türkçeyi destekler, 1024 boyutlu vektör üretir.

### Community 142 - "Teknoloji kararları ve paralel geliştirme"
Cohesion: 0.14
Nodes (14): Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, 1.5 Kullanılacak teknolojileri araştırma, 2.3 Yapay zekâ mimarisi, Teknoloji kararları ve paralel geliştirme, Mobil · React Native, Expo Development Build, TypeScript, NativeWind, Web · Next.js, TypeScript, Tailwind CSS, shadcn/ui, Ortak istemci mantığı · TypeScript, Zustand (+6 more)

### Community 143 - "web-reader.mjs"
Cohesion: 0.25
Nodes (4): button(), errors, tap(), violations

### Community 144 - "mesajlari_hazirla"
Cohesion: 0.29
Nodes (7): baglam_paketi(), mesajlari_hazirla(), Sistem istemleri ve bağlam paketi. Eğitim (Colab) ve değerlendirme aynı istemi…, Arama/SMS başında bir kez çekilen ders bağlamı (ortak RAG'dan gelecek kısmın…, Kaydın geçmişini chat şablonu biçiminde döndürür. son_dahil=False: son asistan…, egitim_konusmalari(), Her diyalog tek bir eğitim örneği olur; train_on_responses_only tüm asistan…

### Community 146 - "1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)"
Cohesion: 0.17
Nodes (12): 0.2'de eklenen yanılgı kodları, 0.3'te neler değişti, 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf), Bulunan sorun: Matematik.ai'de 6. sınıf kodları, Kaynaklar, Küme ayrımı, Nasıl doğrulandı, Sonraki adımlar (+4 more)

### Community 147 - "access-panel.tsx"
Cohesion: 0.31
Nodes (7): AccessTab, openAccessEvent, AccessPanel(), selectedText(), Tab, tabs, simplify()

### Community 148 - "4.7 Yetkilendirme sistemi"
Cohesion: 0.24
Nodes (8): auth.users, public.create_profile, create_profile_on_signup, public.lesson_scores, public.profiles, public.sync_scores(), 2.2 Veritabanı tasarımı, 4.7 Yetkilendirme sistemi

### Community 152 - "json"
Cohesion: 0.06
Nodes (31): Fill the SMS gateway fields of backend/.env.channels interactively. Values are…, ask(), load_env(), one_line(), Gemini API client (OpenAI-compatible endpoint) for the app's assistants.…, Read KEY=value lines from the repo-root .env without overriding real env vars.…, One chat turn. Returns None on any failure so callers fall back to samples., SMS cards keep the message on one line; cut at a sentence end when possible. (+23 more)

### Community 157 - "calistir.sh"
Cohesion: 0.50
Nodes (3): HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

### Community 167 - "Hareketli QR ile çevrimdışı aktarım"
Cohesion: 0.31
Nodes (7): Sınıfta çevrimdışı medya dağıtımı, EA1 paket biçimi, Hareketli QR ile çevrimdışı aktarım, errors, pqr(), press(), student()

### Community 168 - "exampleFor"
Cohesion: 0.29
Nodes (10): 2. Kişiselleştirilmiş Eğitim Asistanı, Dinamik öğrenci profili, Dinamik öğrenci profili, exampleFor(), Aşama 5. Dinamik öğrenci profili, 5.1 Öğrenciyi tanıma anketi, 5.2 İlgi alanları ve hobiler, 5.5 Akademik seviye belirleme (+2 more)

### Community 169 - "Sunum demosu: çözülmüş testler ve beklenen sonuçlar"
Cohesion: 0.25
Nodes (7): Akış, Dosyalar, Ekipten gereken, Kâğıt okuma çıktısı, Sunum demosu: çözülmüş testler ve beklenen sonuçlar, Yeniden üretme, Öğrenciler

### Community 170 - "7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)"
Cohesion: 0.29
Nodes (7): 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf), 7.1 | Öğrenme çıktıları, 7.2 | Ön koşullar, Ekip için notlar, Harita, Kaynak, Sonraki adımlar

### Community 172 - "Kişiselleştirilmiş eğitim asistanı"
Cohesion: 0.60
Nodes (5): Assistant(), Assistant(), Kişiselleştirilmiş eğitim asistanı, 3.5 Yapay zekâ sohbet ekranı, iOS eğitim asistanı testi

### Community 173 - "three"
Cohesion: 0.50
Nodes (4): three, dependencies, three, three

## Knowledge Gaps
- **510 isolated node(s):** `extends`, `expo/tsconfig.base`, `strict`, `cache`, `SourceEditor` (+505 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **39 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TK` connect `TK` to `Öğretmen paneli ve Eşitsizlik Radarı`, `Teknoloji kararları ve paralel geliştirme`, `4.7 Yetkilendirme sistemi`, `public.my_courses`, `use-assistant.ts`, `Aşama 10. Eğitim Erişim Asistanı`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `channels.py`, `screens/knowledge-map.tsx`, `useLearning`, `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`, `exampleFor`, `web-screens.mjs`, `Kişiselleştirilmiş eğitim asistanı`, `Aşama 11. Cihazsız eğitim sistemi`, `general`, `Çevrimdışı öncelikli çalışma planı`, `Aşama 12. Erişilebilir eğitim`, `booklets.mjs`, `screens/workshop.tsx`, `src/index.ts`, `lab-figure.ts`, `test_paper.py`, `use-materials.ts`, `bookletPDF`, `materials.py`, `20261219180000_radar.sql`, `summarize`, `EşitAI`, `Aşama 15. Test ve optimizasyon`, `details`, `Temel`, `Aşama 1. Proje analizi ve planlama`, `materials.ts`, `screens/classrooms.tsx`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Why does `EşitAI` connect `EşitAI` to `Öğretmen paneli ve Eşitsizlik Radarı`, `app/studio.tsx`, `public.my_courses`, `use-assistant.ts`, `TK`, `screens/knowledge-map.tsx`, `Hareketli QR ile çevrimdışı aktarım`, `web-screens.mjs`, `Kişiselleştirilmiş eğitim asistanı`, `Çevrimdışı öncelikli çalışma planı`, `Aşama 12. Erişilebilir eğitim`, `access.ts`, `lab-figure.ts`, `web-materials.mjs`, `Kabul testi`, `use-materials.ts`, `web-classes.mjs`, `bookletPDF`, `Aşama 1. Proje analizi ve planlama`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Why does `Twilio ve Android SMS pilotu` connect `EşitAI` to `telefon_servis.py`, `channels.py`, `main.py`, `channel_assistant.py`, `test_channels.py`, `Aşama 10. Eğitim Erişim Asistanı`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `extends`, `expo/tsconfig.base`, `strict` to the rest of the system?**
  _510 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.10795454545454546 - nodes in this community are weakly interconnected._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._