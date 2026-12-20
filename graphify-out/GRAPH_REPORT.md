# Graph Report - .  (2026-12-20)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 3195 nodes · 7458 edges · 184 communities (145 shown, 39 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 277 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4674d55f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- OpticalCamera
- test_llm.py
- screens/booklets.tsx
- main.py
- workshop.ts
- Uretici
- screens/optical.tsx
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
- assistant.ts
- Aşama 10. Eğitim Erişim Asistanı
- art.ts
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- start-supabase.mjs
- TK
- telefon_servis.py
- channels.py
- re
- 20261219150000_skill_maps.sql
- public.shared_plans
- 1.7 | Türkçe veri kaynakları
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- student.tsx
- optical.ts
- devDependencies
- web-workshop.mjs
- screens/covers.ts
- tanilama_ve_ayrim.py
- radar.ts
- team_calls.py
- package.json
- Aşama 11. Cihazsız eğitim sistemi
- Temel
- Çevrimdışı öncelikli çalışma planı
- type.tsx
- local-accounts.mjs
- lab.py
- access.ts
- public.courses
- page.tsx
- screens/lab.tsx
- public.booklets
- dependencies
- EşitAI
- expo-image-manipulator
- asistan/servis.py
- expo
- src/index.ts
- compilerOptions
- esitai_rag/llm.py
- lab-figure.ts
- Kaynaktan kişiselleştirilmiş ders
- voice_tutor.py
- Kabul testi
- channel_assistant.py
- guvenlik.py
- kesir_anlatim_ekle.py
- test_paper.py
- test_sms_asistani.py
- diyalog_uret.py
- TelefonAsistani
- use-materials.ts
- CardStore
- react
- web-classes.mjs
- app/optical.tsx
- SmsAsistani
- game-scene.tsx
- personalize.tsx
- sms_asistani.py
- bookletPDF
- kesir_veri_uret.py
- voice-control.tsx
- knowledge.ts
- Receiver
- Ders videosu sıkıştırma
- Baglam
- learning.ts
- materials.py
- metro.config.js
- test_team_calls.py
- sign-panel.tsx
- Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı
- public.visible_course_library
- tid-video.ts
- test_telefon.py
- sms-telefon-asistani/README.md
- fraction-speech.ts
- Fraction
- screens/courses.tsx
- OpticalCamera
- use-assistant.ts
- 2.5 Android SMS geçidini ve Twilio Voice deneme bağlantısını kurma
- mobile/package.json
- radar.mjs
- Aşama 15. Test ve optimizasyon
- expo-document-picker
- screens/game-canvas.tsx
- evaluation.ts
- mobile/tsconfig.json
- Ekip yol haritası
- @react-three/fiber
- materials.ts
- baseline.py
- poll
- tid-player.tsx
- Hareketli QR ile çevrimdışı aktarım
- courses.mjs
- Aşama 7. Kişisel Bilgi Haritası
- local-env.mjs
- esitai-api
- channel_setup.py
- expo
- expo-clipboard
- RagServisi
- expo-crypto
- .kodla
- expo-camera
- expo-gl
- Teknoloji kararları ve paralel geliştirme
- web-reader.mjs
- booklets.mjs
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
- OpenAIIstemci
- LessonVideo
- expo-image-picker
- Sunum demosu: çözülmüş testler ve beklenen sonuçlar
- 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)
- react-native-safe-area-context
- Kişiselleştirilmiş eğitim asistanı
- three
- expo-asset
- EsitSmsModule
- expo-sms
- BaseModel
- post
- iOS öğrenci profili eşitleme testi
- public.lab_reports
- FastAPI
- profiles.mjs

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
- `SourceEditor()` --açıklar--> `Kaynaktan kişiselleştirilmiş ders`  [EXTRACTED]
  apps/web/app/materials.tsx → README.md
- `office()` --uygulama kaydı--> `9.2 Sunum ve ders notu analizi`  [EXTRACTED]
  backend/materials.py → EsitAI-Ekip-Yol-Haritasi.md

## Import Cycles
- 3-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/reader.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 3-file cycle: `packages/shared/src/index.ts -> packages/shared/src/library.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts`
- 4-file cycle: `packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/evaluation.ts`
- 4-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 4-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`
- 5-file cycle: `packages/shared/src/assistant.ts -> packages/shared/src/evaluation.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/assistant.ts`
- 5-file cycle: `packages/shared/src/access.ts -> packages/shared/src/assistant.ts -> packages/shared/src/learning.ts -> packages/shared/src/index.ts -> packages/shared/src/knowledge.ts -> packages/shared/src/access.ts`

## Communities (184 total, 39 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.11
Nodes (28): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+20 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 2 - "OpticalCamera"
Cohesion: 0.16
Nodes (10): AppContext, OpticalCamera, AVCaptureConnection, AVCaptureMetadataOutput, AVCaptureMetadataOutputObjectsDelegate, AVMetadataObject, Data, DispatchWorkItem (+2 more)

### Community 3 - "test_llm.py"
Cohesion: 0.22
Nodes (4): Fake, gemini(), fixture, pytest

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.12
Nodes (36): device, Panel(), pick(), Props, Review(), s, ui(), Panel() (+28 more)

### Community 5 - "main.py"
Cohesion: 0.20
Nodes (10): example(), ExampleRequest, general(), Sample assistants. Account data and progress are handled by Supabase., Gemini writes the explanation; the reviewed sample is the reference and…, teach(), TeachingRequest, TeachingResponse (+2 more)

### Community 6 - "workshop.ts"
Cohesion: 0.12
Nodes (34): WorkshopState, add(), benchDrawing(), repeat(), star(), svg(), vial(), blend() (+26 more)

### Community 7 - "Uretici"
Cohesion: 0.09
Nodes (6): ascii_sms(), ham(), SMS için Türkçe karakterleri sadeleştirir (GSM-7, 160 karakter)., yanlislar: [(cevap, yanılgı_kodu)]. Tekrar ve çakışma varsa None döner., Seçenekleri soru gövdesinde karışık sırayla yazar: 'a, b ve c'., Uretici

### Community 8 - "screens/optical.tsx"
Cohesion: 0.11
Nodes (27): plugins, c, encoder, Local, media(), nativeJournal(), nativeOpenPqr(), nativePrepare() (+19 more)

### Community 9 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, @esitai/shared, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react (+33 more)

### Community 10 - "app/studio.tsx"
Cohesion: 0.05
Nodes (69): c, CourseCards(), Games(), GradePicker(), Library(), Overview(), Props, Shelf (+61 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.09
Nodes (22): BaglamSaglayici, DosyaEslemesi, kisa_mi(), OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, SMS'e (Musa'nın kısa `soru_sms` metniyle de olabilir) ve telefona sığıyor mu?…, SMS ve telefon için ortak: öğrenci bilgisi, ödevler ve oturum/arama başında… (+14 more)

### Community 12 - "scripts"
Cohesion: 0.04
Nodes (50): scripts, api, build:web, channels:api, channels:check, channels:init, channels:listen, channels:pilot (+42 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.10
Nodes (36): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o… (+28 more)

### Community 15 - "veri.py"
Cohesion: 0.09
Nodes (34): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının…, varsayilan_servis(), Belge, _ozet(), Ödevlerin ve vektör parçalarının SQLite deposu. Prototip için yerel SQLite…, Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, Metni değişmemiş belgeleri ayıklar; yeniden yüklemede boşuna embedding… (+26 more)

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
Cohesion: 0.15
Nodes (21): _bulunma(), deger_oku(), _devirli(), duzle(), esdeger_mi(), kesir_soz(), _payda_eki(), Fraction (+13 more)

### Community 23 - "v1_soru_bankasi.py"
Cohesion: 0.08
Nodes (36): bol(), cumle_sayisi(), denetle(), main(), oku(), ozet(), Path, EşitAI veri v1 | Diyalogları denetler, kümelere ayırır ve SURUM.md'yi yazar… (+28 more)

### Community 24 - "public.my_courses"
Cohesion: 0.31
Nodes (12): Ders, konu ve sınıfa atama, public.assign_course(), public.course_assignments, public.course_topics, public.courses, public.create_course(), public.my_courses(), public.class_members (+4 more)

### Community 25 - "test_channels.py"
Cohesion: 0.13
Nodes (28): call(), pin(), send(), setup(), sync(), test_adult_trial_consent_is_scoped_to_inbound_voice(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts() (+20 more)

### Community 26 - "assistant.ts"
Cohesion: 0.22
Nodes (17): icons, Action, actions, difficulty(), exercise(), fractionReply(), interpret(), Journal (+9 more)

### Community 27 - "Aşama 10. Eğitim Erişim Asistanı"
Cohesion: 0.22
Nodes (22): 1. Eğitim Erişim Asistanı, Planlı telefon görüşmeleri, Uygulamada internetsiz SMS modu, Eğitim Erişim Asistanı, Birleşik öğrenme geçmişi, Planlı telefon görüşmeleri, Öğrenci ve veli onayı, Ortak telefonda öğrenci doğrulaması (+14 more)

### Community 28 - "art.ts"
Cohesion: 0.18
Nodes (5): metadata, art, levels, mark, sectors

### Community 29 - "use-lab.ts"
Cohesion: 0.11
Nodes (34): Axis, comparison(), Control, decimal(), describeLab(), Experiment, feedback(), finish() (+26 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.19
Nodes (14): 15.8 Uçtan uca öğrenci ve öğretmen senaryoları, account(), email(), id, ios(), see(), tap(), dir (+6 more)

### Community 32 - "TK"
Cohesion: 0.11
Nodes (33): TK, İlk çalışan sürüm, Pilot kapsamı ve roller, Öğrenci ve öğretmen hesapları, Aşama 1. Proje analizi ve planlama, Aşama 16. Hackathon hazırlığı, Aşama 4. Temel platform, Aşama 5. Dinamik öğrenci profili (+25 more)

### Community 33 - "telefon_servis.py"
Cohesion: 0.11
Nodes (17): asyncio, Bolutleyici, Enerji tabanlı konuşma bölütleme (VAD). 20 ms'lik çerçevelerle beslenir, bitmiş…, Konuşma bittiyse tüm konuşmayı (float32) döndürür, yoksa None., WhisperSTT, AramaOturumu, Bilesenler, medya() (+9 more)

### Community 34 - "channels.py"
Cohesion: 0.13
Nodes (49): blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event(), Input (+41 more)

### Community 35 - "re"
Cohesion: 0.12
Nodes (13): Fill the SMS gateway fields of backend/.env.channels interactively. Values are…, _fetch(), Türk İşaret Dili videoları için köprü. Güncel TİD Sözlüğü (Aile ve Sosyal…, video(), AdultDemo, available(), Experiment for PIN-verified calls from the private adult team dialer only., settings() (+5 more)

### Community 36 - "20261219150000_skill_maps.sql"
Cohesion: 0.33
Nodes (6): public.clear_skill_map, public.learning_profiles, on_class_exit, on_plan_share_change, public.skill_maps, public.classrooms

### Community 37 - "public.shared_plans"
Cohesion: 0.54
Nodes (7): public.learning_profile(), public.learning_profiles, public.shared_plans(), public.update_shared_plan(), public.class_members, public.classrooms, public.profiles

### Community 38 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.12
Nodes (15): 1.7 İki asistan için Türkçe veri kaynaklarını, lisansları ve kullanım izinlerini listeleme, 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi (+7 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.13
Nodes (24): 2. Kişiselleştirilmiş Eğitim Asistanı, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, 9. Çevrimdışı öncelikli çalışma planı, Dinamik öğrenci profili, EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu, Problem (+16 more)

### Community 40 - "student.tsx"
Cohesion: 0.10
Nodes (22): useStudentAccess(), Account(), c, client, Props, storage, cache, Classrooms() (+14 more)

### Community 41 - "optical.ts"
Cohesion: 0.10
Nodes (36): fixture(), source(), binaryPacket(), calibratedWidth(), checksum(), Config, copyChunks(), crc() (+28 more)

### Community 42 - "devDependencies"
Cohesion: 0.11
Nodes (19): axe-core, devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode (+11 more)

### Community 43 - "web-workshop.mjs"
Cohesion: 0.50
Nodes (3): click(), errors, open()

### Community 44 - "screens/covers.ts"
Cohesion: 0.29
Nodes (10): covers, Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli, Küp Atölyesi kapak görseli, Serbest düşüş kapak görseli, Yaprak ve ışık kapak görseli, Yörünge Pilotu kapak görseli (+2 more)

### Community 45 - "tanilama_ve_ayrim.py"
Cohesion: 0.29
Nodes (11): ayrim_uygula(), _ciftler(), _kod_sira(), _madde(), Ön-son tanılama testleri ve eğitim / doğrulama / test ayrımı.…, Her kayda `ayrim` alanı ekler. Kazanım ve kaynak bazında %80 / %10 / %10;…, Aynı şablon ve zorlukta, daha önce kullanılmamış soru çiftleri seçer.…, _sira() (+3 more)

### Community 46 - "radar.ts"
Cohesion: 0.07
Nodes (61): controls(), RadarConsent(), RoomPanel(), s, TeacherPanel(), RadarConsent(), Kendini Değerlendiren Yapay Zekâ Öğretmeni, Access (+53 more)

### Community 47 - "team_calls.py"
Cohesion: 0.15
Nodes (24): digest(), Learning records for one assistant turn: feedback or result, then a new…, sms_rows(), valid_pin(), Action, call_status(), dial(), provider() (+16 more)

### Community 48 - "package.json"
Cohesion: 0.33
Nodes (5): name, private, workspaces, apps/*, packages/*

### Community 49 - "Aşama 11. Cihazsız eğitim sistemi"
Cohesion: 0.22
Nodes (16): 6. Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Eğitim Materyallerinin Dönüştürülmesi, Aynı sınıfta tek kaynaktan farklı dersler, Ortak öğrenme hedefi, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Belirsiz yanıtları öğretmene iletme (+8 more)

### Community 50 - "Temel"
Cohesion: 0.17
Nodes (20): Temel, delay, exampleFor(), feedback(), Genel asistan servisi, Aşama 6. Kişiselleştirilmiş Eğitim Asistanı, Aşama 8. Kendini değerlendiren yapay zekâ, 5.2 İlgi alanları ve hobiler (+12 more)

### Community 52 - "Çevrimdışı öncelikli çalışma planı"
Cohesion: 0.10
Nodes (23): Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri, Öğretim yöntemini değerlendirme · bağlantı gereksinimleri, Erişilebilirlik · bağlantı gereksinimleri (+15 more)

### Community 53 - "type.tsx"
Cohesion: 0.22
Nodes (12): c, c, Evaluation(), Loaded, Text(), Evaluation(), methods, resultLine() (+4 more)

### Community 54 - "local-accounts.mjs"
Cohesion: 0.11
Nodes (16): 15.4 Güvenlik testleri, client(), config, signup(), post, account(), client(), env (+8 more)

### Community 55 - "lab.py"
Cohesion: 0.22
Nodes (10): guide(), pack(), BaseModel, post, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally., get (+2 more)

### Community 56 - "access.ts"
Cohesion: 0.08
Nodes (37): direct(), EsitSmsModule, inbox, missed(), shares, Access(), c, device (+29 more)

### Community 58 - "page.tsx"
Cohesion: 0.07
Nodes (36): speaker, device, useStudentAccess(), Account(), AccountDialog(), client, learnerStore, Access (+28 more)

### Community 59 - "screens/lab.tsx"
Cohesion: 0.09
Nodes (40): covers, GameCanvas(), LabCanvas(), useTurntable(), device, Laboratory(), s, Scene() (+32 more)

### Community 60 - "public.booklets"
Cohesion: 0.23
Nodes (10): useBookHistory(), public.book_desk(), public.booklets, public.my_booklets(), public.paper_learners, public, public.class_members, public.classrooms (+2 more)

### Community 61 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, @esitai/shared, expo-media-library, expo-secure-store, react-native-svg, react-native-url-polyfill, @esitai/shared, expo-media-library (+3 more)

### Community 62 - "EşitAI"
Cohesion: 0.17
Nodes (16): access_reply(), model_lesson(), Provider boundary for İzzet. No phone number or student identity is passed., gemini:demo, Android SMS geçidi, Eğitim erişim asistanı, EşitAI, İzinli test hatları (+8 more)

### Community 64 - "asistan/servis.py"
Cohesion: 0.12
Nodes (20): BackgroundTasks, base64, hmac, asistan_sms(), imza_dogru(), _isle_ve_gonder(), OgrenciGirdi, BaseModel (+12 more)

### Community 65 - "expo"
Cohesion: 0.22
Nodes (8): intentFilters, expo, android, name, scheme, slug, userInterfaceStyle, version

### Community 66 - "src/index.ts"
Cohesion: 0.07
Nodes (52): LessonPanel(), Props, ReaderSettings(), s, ui(), Student(), 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, Öğrenciye göre uyarlanan arayüz (+44 more)

### Community 67 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+17 more)

### Community 68 - "esitai_rag/llm.py"
Cohesion: 0.17
Nodes (9): _env_dosyasi(), OpenAIUyumluLLM, ortamdan_llm(), OpenAI uyumlu sohbet istemcisi. Aynı istemci; yerelde Ollama…, Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri…, `dusunme`: reasoning_effort değeri. Gemma 4 gibi düşünen modeller varsayılan…, Ortam değişkenleri tanımlı değilse None döner; sistem LLM'siz modda çalışır.…, _llm_sunucusu() (+1 more)

### Community 69 - "lab-figure.ts"
Cohesion: 0.23
Nodes (14): diagram(), sun(), times(), useFrameTime(), measure(), Run, values(), Deneyler ve ölçümler (+6 more)

### Community 70 - "Kaynaktan kişiselleştirilmiş ders"
Cohesion: 0.19
Nodes (13): send(), test_convert(), test_invalid(), test_scanned_and_encrypted(), library, Belge servisi ve çevrimdışı kullanım, Kaynaktan kişiselleştirilmiş ders, seq (+5 more)

### Community 71 - "voice_tutor.py"
Cohesion: 0.26
Nodes (9): chunks(), explanation(), generate(), lessons(), local_model(), Question-first telephone tutoring, using the team's local model and lesson bank., Reply, sensitive() (+1 more)

### Community 72 - "Kabul testi"
Cohesion: 0.40
Nodes (5): Form(), Hesap testleri, Kabul testi, iOS hesap testi, iOS ders testi

### Community 73 - "channel_assistant.py"
Cohesion: 0.17
Nodes (14): Düz SMS ve arama asistanı bağlantısı, context(), engines(), question(), Bridge to the team's local SMS and telephone dialogue engines, without a second…, One assistant turn, with the learning record the app and teacher need., sms_reply(), sms_turn() (+6 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.13
Nodes (23): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67). (+15 more)

### Community 75 - "kesir_anlatim_ekle.py"
Cohesion: 0.25
Nodes (6): fractions, 0.3 anlatım metinleri: her kazanım için üç ilgi alanı ve iki seviye. kazanım:…, kontrol(), main(), 1.9 anlatımlarını bilgi haritasındaki eksik kazanımlar için tamamlar.…, Kontrol sorularının cevaplarını bağımsız olarak hesaplar.

### Community 76 - "test_paper.py"
Cohesion: 0.22
Nodes (16): local_auth(), require_role(), align(), digit_choice(), normalized(), In-memory reader for EşitAI's second A4 page. No automatic grade writes., scan(), teacher() (+8 more)

### Community 77 - "test_sms_asistani.py"
Cohesion: 0.23
Nodes (17): SMS asistanı testleri: python -m pytest testler -q, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla(), test_ilk_mesaj_soru_verir() (+9 more)

### Community 78 - "diyalog_uret.py"
Cohesion: 0.26
Nodes (13): Kural tabanlı eğitim diyalogları v1, diyalog(), gecerli_mi(), ilk_cumle(), ipucu_yanlis(), main(), ms_ogr(), ogrenci_cevabi() (+5 more)

### Community 79 - "TelefonAsistani"
Cohesion: 0.19
Nodes (7): Arama, Bağlam burada BİR KEZ çekilir: öğrenci bilgisi (TK), soru planı (RAG + banka),…, Telefonda okunacak soru: şıklar kısa, sayılar TTS'te sözle okunur., ses_soru_metni(), SesYaniti, TelefonAsistani, Telefon asistanı (10.3, 10.4, 10.5)

### Community 80 - "use-materials.ts"
Cohesion: 0.13
Nodes (25): c, elements(), Layout, MaterialReader(), SourceEditor(), speech, MaterialReader(), SourceEditor() (+17 more)

### Community 81 - "CardStore"
Cohesion: 0.27
Nodes (5): CardReceiver, CardStore, Context, Intent, BroadcastReceiver

### Community 83 - "web-classes.mjs"
Cohesion: 0.22
Nodes (8): Sınıf oluşturma ve katılım, iOS sınıf oluşturma ve kodla katılım, env, id, ios(), password, register(), tap()

### Community 84 - "app/optical.tsx"
Cohesion: 0.17
Nodes (20): fit(), LoraSend(), prepareLoraPqr(), Props, serial(), SerialLike, SerialPortLike, buildPqr() (+12 more)

### Community 85 - "SmsAsistani"
Cohesion: 0.23
Nodes (5): ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı)., Önce çözülmemiş, kolaydan zora. TK'nin bilgi haritası bağlanınca burası…, Oturum başında bir kez: öğrenci bilgisi (TK) + RAG'dan uygun sorular + yerel…, SmsAsistani, Yanit

### Community 86 - "game-scene.tsx"
Cohesion: 0.10
Nodes (33): Confetti(), cube, Island(), Palm(), Towers(), palette, SceneProps, Ball() (+25 more)

### Community 87 - "personalize.tsx"
Cohesion: 0.15
Nodes (24): AccessWelcome(), signupFlagKey, usePersonalContext(), ActiveContextStrip(), minuteChoices, needIcon(), PersonalOnboarding(), SupportProfileCard() (+16 more)

### Community 88 - "sms_asistani.py"
Cohesion: 0.05
Nodes (44): Run a developer-only Gemini check with fixed examples and no telephony or user…, dataclasses, logging, os, Temel'in RAG servisine ve TK'nin öğrenci eşlemesine bağlantı. 1. Öğrenci…, EşitAI SMS (10.2) ve telefon (10.3) erişim asistanı çekirdeği., _env_dosyasi(), OpenAI uyumlu sohbet uç noktası istemcisi (vLLM, llama.cpp llama-server,… (+36 more)

### Community 89 - "bookletPDF"
Cohesion: 0.24
Nodes (11): Booklets(), Booklets(), device, Örnek kitapçık ve yanıt sayfası, Manrope yazı tipi lisansı, bookletPDF(), Cihazsız eğitim ve çalışma kitapçıkları, Kitapçık kurulumu ve testleri (+3 more)

### Community 90 - "kesir_veri_uret.py"
Cohesion: 0.12
Nodes (22): Kayıt alanları, acik_uclu_ekle(), cevap_bicimi(), ek(), kabul_listesi(), latex_duz(), mai_cek(), mai_donustur() (+14 more)

### Community 91 - "voice-control.tsx"
Cohesion: 0.22
Nodes (15): openAccessPanel(), articleText(), button(), label(), readable(), Recognition, recognitionClass(), visible() (+7 more)

### Community 92 - "knowledge.ts"
Cohesion: 0.10
Nodes (35): button(), c, font(), KnowledgeMap(), MapReview(), states, icons, KnowledgeMap() (+27 more)

### Community 94 - "Ders videosu sıkıştırma"
Cohesion: 0.12
Nodes (15): EsitVideoModule, Module, LessonVideo, EsitVideoModule, AVFoundation, Codec, Context, CoreImage (+7 more)

### Community 95 - "Baglam"
Cohesion: 0.09
Nodes (17): Baglam, Bir öğrenci sorusu için modele verilecek bilgi paketi., Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, Model yokken (ya da cevap sızdırdığında): öğretmenin kuralına uygun hazır cevap., _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok (+9 more)

### Community 96 - "learning.ts"
Cohesion: 0.13
Nodes (31): s, Client, Profile, Role, Scores, allFields, chosen(), defaults (+23 more)

### Community 97 - "materials.py"
Cohesion: 0.27
Nodes (10): convert(), extract(), office(), paragraphs(), pdf(), post, Read text only. Uploaded documents are never written to a file., extractFile() (+2 more)

### Community 99 - "test_team_calls.py"
Cohesion: 0.25
Nodes (17): action(), live_call(), next_url(), proxy(), parametrize, test_homework_scoped_to_team_student(), test_manual_call_retries_status_and_callback(), test_only_team_can_reveal_pin() (+9 more)

### Community 100 - "sign-panel.tsx"
Cohesion: 0.29
Nodes (13): signPanel(), img(), OptionSignBadge(), SignHomeBanner(), SignLessonPanel(), VisualFeedbackCue(), signById(), SignCue (+5 more)

### Community 101 - "Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı"
Cohesion: 0.11
Nodes (19): Bar(), TeacherPanel(), Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, public.clear_radar, Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı, on_radar_plan_change, public.radar_assignments, public.radar_homework() (+11 more)

### Community 102 - "public.visible_course_library"
Cohesion: 0.29
Nodes (9): public.class_members, public.classrooms, public.course_assignments, public.course_topics, public.courses, public.profiles, public.assign_student_homework(), public.visible_course_library() (+1 more)

### Community 103 - "tid-video.ts"
Cohesion: 0.20
Nodes (14): Türk İşaret Dili video sözlüğü (tid-sozluk.json), aliases, blocked, lemmaFor(), lower(), numberSteps(), signStep(), soften (+6 more)

### Community 104 - "test_telefon.py"
Cohesion: 0.05
Nodes (52): Exception, io, numpy, ModelHatasi, AkisSeyreltici, _alcak_geciren(), mulaw_coz(), mulaw_kodla() (+44 more)

### Community 105 - "sms-telefon-asistani/README.md"
Cohesion: 0.09
Nodes (19): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+11 more)

### Community 106 - "fraction-speech.ts"
Cohesion: 0.27
Nodes (10): FractionWords(), MathText(), fractionWords(), locative(), MathPart, speakableMath(), splitFractions(), numberWords() (+2 more)

### Community 107 - "Fraction"
Cohesion: 0.12
Nodes (13): deger(), devirli(), dogrula(), dolgu_secenek(), kesir(), ondalik(), Fraction, Şablon sorularında cevapları bağımsız olarak yeniden hesaplar. (+5 more)

### Community 108 - "screens/courses.tsx"
Cohesion: 0.10
Nodes (23): cache, Courses(), Props, s, cache, Courses(), Library(), MaterialReader (+15 more)

### Community 109 - "OpticalCamera"
Cohesion: 0.31
Nodes (5): ExpoView, OpticalCamera, Image, InputImage, Rect

### Community 110 - "use-assistant.ts"
Cohesion: 0.26
Nodes (11): restore(), Turn, historyLine(), readLesson(), Trial, validTrials(), AssistantProps, Store (+3 more)

### Community 111 - "2.5 Android SMS geçidini ve Twilio Voice deneme bağlantısını kurma"
Cohesion: 0.36
Nodes (11): SMS geçidi olarak Android telefon, 10. Teknoloji kararları ve paralel geliştirme, Henüz seçilmemiş hizmetler, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon, 10.1 Android SMS geçidi ile çift yönlü mesajlaşma, 15.6 Gelen ve giden Twilio Voice çağrılarını ayrı test etme, 15.9 Öğrenci telefonunda internet kapalıyken Android SMS geçidini uçtan uca sınama (+3 more)

### Community 112 - "mobile/package.json"
Cohesion: 0.29
Nodes (6): main, name, private, scripts, start, version

### Community 113 - "radar.mjs"
Cohesion: 0.31
Nodes (9): args, change(), deny(), first(), join(), ok(), post, read() (+1 more)

### Community 114 - "Aşama 15. Test ve optimizasyon"
Cohesion: 0.15
Nodes (13): Mobil testler ve kalan kontroller, Aşama 15. Test ve optimizasyon, 15.1 Fonksiyonel testler, 15.10 İzin reddi ve iOS senaryolarında elle gönderim ve içe aktarmayı deneme, 15.13 Uçak modunda ilk açılış, indirilen ders, erişilebilirlik, test ve laboratuvar kontrolü, 15.14 Her özellik için üç bağlantı modunu, ortak cihazda profil ayrımını ve taslakların korunmasını doğrulama, 15.15 Telefon ve SMS asistanı modelinin kısa yanıt, bağlam takibi ve anlaşılabilirlik sonuçlarını raporlama, 15.16 Genel asistan modelinin seviye uyumu, doğruluk ve geri bildirim sonuçlarını raporlama (+5 more)

### Community 116 - "screens/game-canvas.tsx"
Cohesion: 0.28
Nodes (3): Viewport(), GameScene(), GameSceneProps

### Community 117 - "evaluation.ts"
Cohesion: 0.22
Nodes (17): fresh(), mark(), pair(), prefs, Answer, begin(), correct(), evaluationView() (+9 more)

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 119 - "Ekip yol haritası"
Cohesion: 0.20
Nodes (12): Graphify, Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi, Ekip yol haritası, 10.18 Telefon ve SMS asistanı modeli için kısa mesaj ve sesli diyalog örneklerini ve başlangıç performansını belirleme (+4 more)

### Community 121 - "materials.ts"
Cohesion: 0.20
Nodes (16): material, topic, activities, draftFrom(), Extraction, fractionIndex(), ignore, instructions (+8 more)

### Community 123 - "baseline.py"
Cohesion: 0.07
Nodes (32): collections, calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve… (+24 more)

### Community 124 - "poll"
Cohesion: 0.12
Nodes (23): cache, Classrooms(), SharedPlans(), files, hash, paths, ClassCache, Classroom (+15 more)

### Community 125 - "tid-player.tsx"
Cohesion: 0.35
Nodes (10): savedSet(), savedSource(), saveVideos(), tidApi(), urls, Flat, loadDictionary(), speeds (+2 more)

### Community 126 - "Hareketli QR ile çevrimdışı aktarım"
Cohesion: 0.31
Nodes (7): Sınıfta çevrimdışı medya dağıtımı, EA1 paket biçimi, Hareketli QR ile çevrimdışı aktarım, errors, pqr(), press(), student()

### Community 127 - "courses.mjs"
Cohesion: 0.25
Nodes (6): args, homework, list(), ok(), [room], topics

### Community 128 - "Aşama 7. Kişisel Bilgi Haritası"
Cohesion: 0.16
Nodes (18): Musa, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Öğrenme Eksikliklerinin Tespit Edilmesi, Kişisel bilgi haritası ve eksikliğin kaynağını araştırma, Kesirleri sadeleştirme örneği, Öğretmen düzeltmesi, misconceptions (+10 more)

### Community 134 - "channel_setup.py"
Cohesion: 0.33
Nodes (5): add_pilot(), Local pilot configuration. Never print credentials, phone numbers or PINs., pin_hash(), secrets, urllib_parse

### Community 137 - "RagServisi"
Cohesion: 0.15
Nodes (13): Odev, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı., LLM, parcala(), Metni paragraf sınırlarını koruyarak yaklaşık `hedef` karakterlik parçalara…, date, RagServisi, Öğretmenin kaynağı: ödev ya da özel konu anlatımı (başlık + metin) ve isteğe… (+5 more)

### Community 142 - "Teknoloji kararları ve paralel geliştirme"
Cohesion: 0.15
Nodes (13): Barındırma adayları · Cloud Run, Supabase, Model sunucusu adayları · Runpod, 2.3 Yapay zekâ mimarisi, Teknoloji kararları ve paralel geliştirme, Mobil · React Native, Expo Development Build, TypeScript, NativeWind, Web · Next.js, TypeScript, Tailwind CSS, shadcn/ui, Ortak istemci mantığı · TypeScript, Zustand, Yerel veri · Mobilde SQLite, web’de IndexedDB (+5 more)

### Community 143 - "web-reader.mjs"
Cohesion: 0.11
Nodes (22): cover, Erişilebilirlik testleri, Test ve optimizasyon, Yerel doğrulama, Aşama 3. UI/UX tasarımı, 15.3 Erişilebilirlik testleri, 3.1 Logo ve kurumsal kimlik, 3.2 Renk paleti ve tipografi (+14 more)

### Community 144 - "booklets.mjs"
Cohesion: 0.25
Nodes (8): room(), answers, args, desk(), mine(), ok(), paper, share()

### Community 146 - "1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)"
Cohesion: 0.12
Nodes (16): 0.2'de eklenen yanılgı kodları, 0.3'te neler değişti, 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf), Bulunan sorun: Matematik.ai'de 6. sınıf kodları, Kaynaklar, Küme ayrımı, Nasıl doğrulandı, Sonraki adımlar (+8 more)

### Community 147 - "access-panel.tsx"
Cohesion: 0.31
Nodes (7): AccessTab, openAccessEvent, AccessPanel(), selectedText(), Tab, tabs, simplify()

### Community 148 - "4.7 Yetkilendirme sistemi"
Cohesion: 0.24
Nodes (8): auth.users, public.create_profile, create_profile_on_signup, public.lesson_scores, public.profiles, public.sync_scores(), 2.2 Veritabanı tasarımı, 4.7 Yetkilendirme sistemi

### Community 152 - "json"
Cohesion: 0.07
Nodes (27): ask(), load_env(), one_line(), Gemini API client (OpenAI-compatible endpoint) for the app's assistants.…, Read KEY=value lines from the repo-root .env without overriding real env vars.…, One chat turn. Returns None on any failure so callers fall back to samples., SMS cards keep the message on one line; cut at a sentence end when possible., baseline (+19 more)

### Community 157 - "calistir.sh"
Cohesion: 0.50
Nodes (3): HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

### Community 166 - "OpenAIIstemci"
Cohesion: 0.22
Nodes (5): OpenAIIstemci, _ortam(), _ortam_anahtar(), ESITAI_MODEL_<ad> yoksa ESITAI_LLM_<ad karşılığı> (Temel'in adları)., test_bos_model_cevabi_yedege_duser()

### Community 167 - "LessonVideo"
Cohesion: 0.23
Nodes (10): Failure, unsupported, LessonVideo, AVAsset, AVAssetReader, AVAssetWriter, Bool, Error (+2 more)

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

### Community 175 - "EsitSmsModule"
Cohesion: 0.36
Nodes (3): EsitSmsModule, Context, Intent

### Community 181 - "public.lab_reports"
Cohesion: 0.29
Nodes (7): restoreLab(), Deney defteri ve paylaşım, public.lab_reports(), public.lab_submissions, public, public.classrooms, public.profiles

### Community 182 - "FastAPI"
Cohesion: 0.29
Nodes (5): Expose only provider callbacks on the tunnel port. The student API stays local., create_app(), Voice-only origin. The public relay proves it has reached this machine before…, FastAPI, Path

### Community 183 - "profiles.mjs"
Cohesion: 0.40
Nodes (4): ok(), plan, read(), settings

## Knowledge Gaps
- **516 isolated node(s):** `extends`, `expo/tsconfig.base`, `strict`, `cache`, `SourceEditor` (+511 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **39 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `EşitAI` connect `EşitAI` to `TK`, `Hareketli QR ile çevrimdışı aktarım`, `Kaynaktan kişiselleştirilmiş ders`, `Kabul testi`, `app/studio.tsx`, `Kişiselleştirilmiş eğitim asistanı`, `radar.ts`, `web-reader.mjs`, `use-materials.ts`, `web-classes.mjs`, `Çevrimdışı öncelikli çalışma planı`, `type.tsx`, `access.ts`, `bookletPDF`, `page.tsx`, `screens/lab.tsx`, `knowledge.ts`, `public.my_courses`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Why does `TK` connect `TK` to `screens/booklets.tsx`, `workshop.ts`, `Teknoloji kararları ve paralel geliştirme`, `web-reader.mjs`, `4.7 Yetkilendirme sistemi`, `public.my_courses`, `Aşama 10. Eğitim Erişim Asistanı`, `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `channels.py`, `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`, `Kişiselleştirilmiş eğitim asistanı`, `radar.ts`, `Aşama 11. Cihazsız eğitim sistemi`, `Temel`, `Çevrimdışı öncelikli çalışma planı`, `local-accounts.mjs`, `screens/lab.tsx`, `public.booklets`, `src/index.ts`, `lab-figure.ts`, `test_paper.py`, `use-materials.ts`, `bookletPDF`, `materials.py`, `Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı`, `use-assistant.ts`, `2.5 Android SMS geçidini ve Twilio Voice deneme bağlantısını kurma`, `Aşama 15. Test ve optimizasyon`, `Ekip yol haritası`, `materials.ts`, `poll`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Why does `Twilio ve Android SMS pilotu` connect `EşitAI` to `channels.py`, `channel_setup.py`, `channel_assistant.py`, `2.5 Android SMS geçidini ve Twilio Voice deneme bağlantısını kurma`, `FastAPI`, `test_channels.py`, `Aşama 10. Eğitim Erişim Asistanı`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `extends`, `expo/tsconfig.base`, `strict` to the rest of the system?**
  _516 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.10795454545454546 - nodes in this community are weakly interconnected._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._