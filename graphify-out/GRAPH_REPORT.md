# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 296 files · ~253,644 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 41 file(s) not represented in the graph (top: .jsonl 22, (none) 7, .xml 3)

## Summary
- 2879 nodes · 7206 edges · 139 communities (114 shown, 25 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 278 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0c2c310c`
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
- app/optical.tsx
- Text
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
- screens/radar.tsx
- cevap_kontrol.py
- v1_soru_bankasi.py
- ses_kayit_listesi.md
- test_channels.py
- screens/assistant.tsx
- EşitAI RAG servisi: büyük model (uygulama ve web asistanı)
- app/lab.tsx
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- web-booklets.mjs
- EşitAI
- web-classes.mjs
- useLab
- account.ts
- art.ts
- screens/optical.tsx
- 1.9-ders-soru-ornekleri.md
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- screens/knowledge-map.tsx
- app/workshop.tsx
- package.json
- ref_react
- kesir
- radar.ts
- access.py
- screens/access.tsx
- useDesk
- channels.py
- use-optical.ts
- screens/materials.tsx
- local-accounts.mjs
- lab.py
- screens/access.tsx
- EsitSmsModule.kt
- README.md
- json
- useStudy
- mobile/package.json
- library.ts
- ondalik
- EsitVideoModule.kt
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
- time
- BellekDeposu
- materials.py
- radar.mjs
- test_sms_asistani.py
- useSource
- knowledge.ts
- screens/reader.tsx
- assistant.ts
- test_materials.py
- .baglam
- game-scene.tsx
- web-reader.mjs
- web-screens.mjs
- tanilama_ve_ayrim.py
- useLearning
- 1.7 | Türkçe veri kaynakları
- useAssistant
- useOptical
- EsitVideoModule.swift
- sms_asistani.py
- learning.ts
- bookletPDF
- useLibrary
- courses.mjs
- 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)
- useGames
- controls
- use-materials.ts
- main.py
- sms-telefon-asistani/README.md
- channel_assistant.py
- re
- app/courses.tsx
- OpticalCamera
- Receiver
- Listener
- EşitAI veri v1 — sürüm notu
- TelefonAsistani
- diyalog_uret.py
- kesirler_64582212.md
- listen
- AGENTS.md
- mobile/tsconfig.json
- anlam
- bolunmus
- karsilastir
- BENIOKU.md
- Kesirler örnek dosyası DOCX
- baseline.py
- Kesirler örnek dosyası PDF
- Kesirler örnek dosyası PPTX
- esitai-api
- numpy
- screens/account.tsx
- Bolutleyici
- app/studio.tsx
- 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)
- calistir.sh
- RagServisi

## God Nodes (most connected - your core abstractions)
1. `Text()` - 84 edges
2. `Uretici` - 76 edges
3. `scripts` - 50 edges
4. `Depo` - 36 edges
5. `Student()` - 32 edges
6. `useLab()` - 32 edges
7. `Student()` - 30 edges
8. `RagServisi` - 28 edges
9. `useAssistant()` - 25 edges
10. `react-native` - 24 edges

## Surprising Connections (you probably didn't know these)
- `4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`` --references--> `Odev`  [INFERRED]
  ai/VERI_ISTEGI_GENEL_ASISTAN.md → ai/rag/esitai_rag/depo.py
- `Henüz yok` --references--> `Depo`  [INFERRED]
  ai/rag/README.md → ai/rag/esitai_rag/depo.py
- `bookletPDF()` --ilgili uygulama--> `Örnek kitapçık ve yanıt sayfası`  [EXTRACTED]
  packages/shared/src/book-pdf.ts → output/pdf/EsitAI-ornek-kitapcik.pdf
- `Gerilemeler ve açık noktalar` --references--> `denetle()`  [INFERRED]
  sms-telefon-asistani/degerlendirme/COLAB_DENEME_1.md → sms-telefon-asistani/asistan/guvenlik.py
- `Puanlama kuralları` --references--> `esdeger_mi()`  [INFERRED]
  veri/demo/README.md → veri/araclar/cevap_kontrol.py

## Import Cycles
- None detected.

## Communities (139 total, 25 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.09
Nodes (24): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+16 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (22): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+14 more)

### Community 2 - "test_paper.py"
Cohesion: 0.23
Nodes (12): align(), digit_choice(), normalized(), scan(), teacher(), templates(), upload(), jpg() (+4 more)

### Community 3 - "test_telefon.py"
Cohesion: 0.15
Nodes (14): Cozum, SessizTTS, asistan(), _konusma_cerceveleri(), _konusmayi_al(), SahteSTT, test_duyulamayinca_iki_denemede_kapatir(), test_karsilama_evet_soru_sorar() (+6 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.10
Nodes (35): Booklets(), device, Panel(), pick(), Props, Review(), s, ui() (+27 more)

### Community 5 - "on_kontrol.py"
Cohesion: 0.12
Nodes (12): degerlendir(), Degerlendirme, kesir_bul(), _ortak(), sadele(), _sayilastir(), _soz_sayi(), aciklama() (+4 more)

### Community 6 - "workshop.ts"
Cohesion: 0.12
Nodes (33): restoreLab(), useWorkshop(), filter(), mixAgain(), pour(), remove(), retry(), select() (+25 more)

### Community 7 - "Uretici"
Cohesion: 0.08
Nodes (3): ascii_sms(), ham(), Uretici

### Community 8 - "optical.ts"
Cohesion: 0.14
Nodes (21): fixture(), source(), Config, crc(), crcTable, density, broadcast(), tick() (+13 more)

### Community 9 - "app/optical.tsx"
Cohesion: 0.14
Nodes (12): reader(), source(), WebMedia, webPrepare(), webSink(), Optical(), zxing-wasm@^3.1.9, boardPreset (+4 more)

### Community 10 - "Text"
Cohesion: 0.13
Nodes (26): lucide-react-native@^1.94.0, cache, Courses(), Library(), action(), heading(), hint(), size() (+18 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.09
Nodes (15): BaglamSaglayici, DosyaEslemesi, kisa_mi(), OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, SahteRag, test_dosya_eslemesi() (+7 more)

### Community 12 - "scripts"
Cohesion: 0.04
Nodes (50): scripts, api, build:web, channels:api, channels:check, channels:init, channels:listen, channels:pilot (+42 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.09
Nodes (16): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), Sonuc, soru_ara(), soru_numarasi() (+8 more)

### Community 15 - "veri.py"
Cohesion: 0.11
Nodes (16): varsayilan_servis(), Belge, BgeM3Embedder, ortamdan_llm(), anlatim_belgeleri(), bilgi_tabanini_yukle(), BilgiHaritasi, harita_belgeleri() (+8 more)

### Community 16 - "Depo"
Cohesion: 0.13
Nodes (5): Depo, Odev, _odev(), _ozet(), Parca

### Community 17 - "test_rag.py"
Cohesion: 0.05
Nodes (26): OpenAIUyumluLLM, ascii_yap(), kisalt(), parcala(), BozukLLM, _jsonl(), _llm_sunucusu(), SahteLLM (+18 more)

### Community 18 - "dependencies"
Cohesion: 0.11
Nodes (23): dependencies, base64-js@^1.5.1, mediabunny@^1.66.8, @noble/hashes@^1.8.0, pdf-lib@^1.17.1, @pdf-lib/fontkit@^1.1.1, qrcode@^1.5.4, @supabase/supabase-js@^2.120.1 (+15 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 20 - "demo_uret.py"
Cohesion: 0.10
Nodes (18): cevapla(), kagit(), main(), oneriler(), rng_for(), yaz(), zor_durum(), durum() (+10 more)

### Community 21 - "screens/radar.tsx"
Cohesion: 0.13
Nodes (21): RadarConsent(), RoomPanel(), s, RoomPanel(), TeacherPanel(), lessons, details(), fields (+13 more)

### Community 22 - "cevap_kontrol.py"
Cohesion: 0.13
Nodes (10): _bulunma(), deger_oku(), _devirli(), duzle(), esdeger_mi(), kesir_soz(), _payda_eki(), sayi_soz() (+2 more)

### Community 23 - "v1_soru_bankasi.py"
Cohesion: 0.14
Nodes (14): butunden(), cikar(), deger(), denetle(), denk(), k(), kalan(), kayitlar() (+6 more)

### Community 25 - "test_channels.py"
Cohesion: 0.12
Nodes (23): transaction(), run_one(), call(), pin(), send(), setup(), sync(), test_call_context_pin_and_retries() (+15 more)

### Community 26 - "screens/assistant.tsx"
Cohesion: 0.17
Nodes (19): Assistant(), button(), font(), c, c, Evaluation(), go(), Assistant() (+11 more)

### Community 27 - "EşitAI RAG servisi: büyük model (uygulama ve web asistanı)"
Cohesion: 0.29
Nodes (6): EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar, Öğretmenin konu ve soru yüklemesi

### Community 28 - "app/lab.tsx"
Cohesion: 0.16
Nodes (23): Laboratory(), b(), f(), note(), p(), title(), useGraphics(), useTurntable() (+15 more)

### Community 29 - "use-lab.ts"
Cohesion: 0.12
Nodes (26): Axis, Control, Experiment, guidance(), ids, instruction(), Issue, LabId (+18 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.26
Nodes (11): account(), login(), email(), id, ios(), see(), tap(), errors (+3 more)

### Community 31 - "web-booklets.mjs"
Cohesion: 0.20
Nodes (4): [network], dir, errors, panel()

### Community 32 - "EşitAI"
Cohesion: 0.04
Nodes (48): Android SMS geçidi, Ağ ve eşitleme ölçümleri, Belge servisi ve çevrimdışı kullanım, Bilgi haritasını paylaşma, Cihazsız eğitim ve çalışma kitapçıkları, Deney defteri ve paylaşım, Deneyler ve ölçümler, Ders, konu ve sınıfa atama (+40 more)

### Community 33 - "web-classes.mjs"
Cohesion: 0.11
Nodes (12): files, hash, paths, status, client(), config, signup(), env (+4 more)

### Community 34 - "useLab"
Cohesion: 0.15
Nodes (16): finish(), start(), Device, same(), useLab(), answer(), changeSetting(), download() (+8 more)

### Community 35 - "account.ts"
Cohesion: 0.10
Nodes (24): cache, Classrooms(), s, AccountDialog(), client, Booklets(), cache, Classrooms() (+16 more)

### Community 36 - "art.ts"
Cohesion: 0.14
Nodes (6): metadata, art, cover, levels, sectors, svg()

### Community 37 - "screens/optical.tsx"
Cohesion: 0.13
Nodes (14): c, Code(), media(), nativePrepare(), nativeSink(), Optical(), button(), font() (+6 more)

### Community 38 - "1.9-ders-soru-ornekleri.md"
Cohesion: 0.21
Nodes (3): Bilgi haritası: öğretmen onay listesi, kontrol(), main()

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.08
Nodes (25): 10. Teknoloji kararları ve paralel geliştirme, 1. Eğitim Erişim Asistanı, 2. Kişiselleştirilmiş Eğitim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar (+17 more)

### Community 40 - "screens/knowledge-map.tsx"
Cohesion: 0.22
Nodes (12): expo-sqlite@~58.0.19, client, button(), c, font(), KnowledgeMap(), f(), p() (+4 more)

### Community 41 - "app/workshop.tsx"
Cohesion: 0.19
Nodes (15): button(), Canvas, Stage(), svg(), Workshop(), Action, useMixFrame(), benchDrawing() (+7 more)

### Community 42 - "package.json"
Cohesion: 0.11
Nodes (24): dependencies, three@0.180.0, devDependencies, axe-core@^4.14.1, playwright@^1.58.0, prettier@^3.6.0, supabase@^3.7.0, tsx@^4.20.0 (+16 more)

### Community 44 - "ref_react"
Cohesion: 0.12
Nodes (22): config, { getDefaultConfig }, expo@~58.1.4, covers, GameCanvas(), LabCanvas(), useTurntable(), device (+14 more)

### Community 45 - "kesir"
Cohesion: 0.19
Nodes (4): Kayıt alanları, devirli(), kesir(), yuzde()

### Community 46 - "radar.ts"
Cohesion: 0.09
Nodes (35): room(), Topic, methods, Access, basic(), constrained(), Field, gaps() (+27 more)

### Community 47 - "access.py"
Cohesion: 0.11
Nodes (19): consent(), disable(), Input, local_auth(), outbound_enabled(), pilot(), require_role(), Schedule (+11 more)

### Community 48 - "screens/access.tsx"
Cohesion: 0.16
Nodes (12): direct(), EsitSmsModule, inbox, Access(), b(), f(), p(), title() (+4 more)

### Community 50 - "channels.py"
Cohesion: 0.15
Nodes (26): blocked(), enabled(), enqueue(), exchange(), get_event(), latest(), normalize(), stop() (+18 more)

### Community 52 - "use-optical.ts"
Cohesion: 0.14
Nodes (10): encoder, Local, Info, Reading, Sink, Source, Asset, Engine (+2 more)

### Community 53 - "screens/materials.tsx"
Cohesion: 0.14
Nodes (12): c, Layout, speech, MaterialReader(), SourceEditor(), speech, formats, variants (+4 more)

### Community 54 - "local-accounts.mjs"
Cohesion: 0.09
Nodes (21): answers, args, mine(), ok(), paper, post, account(), client() (+13 more)

### Community 55 - "lab.py"
Cohesion: 0.18
Nodes (4): guide(), pack(), Query, question()

### Community 56 - "screens/access.tsx"
Cohesion: 0.09
Nodes (22): device, Channel, channels, Command, delays, empty, Feed, mergeEvents() (+14 more)

### Community 58 - "README.md"
Cohesion: 0.14
Nodes (11): Manrope yazı tipi lisansı, playwright, checkpoint(), errors, open(), errors, press(), student() (+3 more)

### Community 59 - "json"
Cohesion: 0.10
Nodes (18): valid_pin(), asistan_sms(), imza_dogru(), _isle_ve_gonder(), OgrenciGirdi, saglik(), sms_gonder(), SmsGirdi (+10 more)

### Community 60 - "useStudy"
Cohesion: 0.15
Nodes (7): Speaker, useNarration(), play(), advance(), useStudy(), apply(), toggle()

### Community 61 - "mobile/package.json"
Cohesion: 0.05
Nodes (54): dependencies, @esitai/shared@*, expo-asset@~58.0.21, expo-camera@~58.0.15, expo-crypto@~58.0.9, expo-document-picker@~58.0.5, expo-file-system@~58.0.18, expo-font@^58.0.12 (+46 more)

### Community 62 - "library.ts"
Cohesion: 0.12
Nodes (22): Course, coursesFor(), curriculum, gradeLevel(), grades, Item, [M, F, T, E, S, K, H, I], plan (+14 more)

### Community 63 - "ondalik"
Cohesion: 0.12
Nodes (4): ek(), ondalik(), _son_sozcuk(), sonlu_mu()

### Community 65 - "expo"
Cohesion: 0.25
Nodes (7): expo, name, plugins, scheme, slug, userInterfaceStyle, version

### Community 66 - "src/index.ts"
Cohesion: 0.12
Nodes (26): boot(), createLearningApp(), connect(), start(), sync(), mergeScores(), score(), Screen (+18 more)

### Community 67 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+9 more)

### Community 68 - "page.tsx"
Cohesion: 0.11
Nodes (26): Access(), useStudentAccess(), Account(), Assistant, Classrooms, Home(), img(), KnowledgeMap (+18 more)

### Community 69 - "lab-figure.ts"
Cohesion: 0.42
Nodes (7): diagram(), sun(), times(), useFrameTime(), measure(), Run, values()

### Community 70 - "student.tsx"
Cohesion: 0.16
Nodes (20): TeacherPanel(), App(), c, db, Optical(), Session(), Student(), wash (+12 more)

### Community 71 - "evaluation.ts"
Cohesion: 0.22
Nodes (20): fresh(), mark(), pair(), prefs, Answer, begin(), correct(), delay (+12 more)

### Community 72 - "materials.ts"
Cohesion: 0.23
Nodes (14): material, topic, activities, Extraction, fractionIndex(), ignore, instructions, levelForMaterial() (+6 more)

### Community 73 - "web/package.json"
Cohesion: 0.07
Nodes (38): dependencies, @esitai/shared@*, @fontsource-variable/manrope@^5.2.0, @fontsource-variable/plus-jakarta-sans@^5.3.1, idb-keyval@^6.2.2, lucide-react@^1.0.0, next@16.5.3, react@19.3.0 (+30 more)

### Community 74 - "guvenlik.py"
Cohesion: 0.09
Nodes (19): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), sms_metni(), sms_parca_sayisi() (+11 more)

### Community 75 - "time"
Cohesion: 0.20
Nodes (6): main(), EmaTTS, _gonder_http(), main(), ogrenci_sesleri(), sms()

### Community 77 - "materials.py"
Cohesion: 0.18
Nodes (5): convert(), extract(), office(), paragraphs(), pdf()

### Community 78 - "radar.mjs"
Cohesion: 0.29
Nodes (8): args, change(), first(), join(), ok(), post, read(), settings

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.25
Nodes (15): SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla(), test_ilk_mesaj_soru_verir(), test_model_kapaliyken_yedek_cevap() (+7 more)

### Community 80 - "useSource"
Cohesion: 0.19
Nodes (10): draftFrom(), extractFile(), sectionsFor(), sentences(), SourceFile, useSource(), load(), prepare() (+2 more)

### Community 81 - "knowledge.ts"
Cohesion: 0.08
Nodes (28): icons, KnowledgeMap(), MapReview(), store, RadarConsent(), add(), AccessEvent, analyze() (+20 more)

### Community 82 - "screens/reader.tsx"
Cohesion: 0.20
Nodes (10): LessonPanel(), p(), Props, ReaderSettings(), s, speaker, ui(), b() (+2 more)

### Community 83 - "assistant.ts"
Cohesion: 0.22
Nodes (15): Action, actions, difficulty(), exercise(), fractionReply(), interpret(), Journal, makePlan() (+7 more)

### Community 84 - "test_materials.py"
Cohesion: 0.16
Nodes (4): send(), test_convert(), test_invalid(), test_scanned_and_encrypted()

### Community 85 - ".baglam"
Cohesion: 0.17
Nodes (7): KazanimBilgisi, _soru_metni(), test_baglam_ilgi_alanina_uygun_anlatimi_secer(), test_baglam_kazanim_on_kosul_anlatim_ornek_ve_yanilgi_getirir(), test_baglam_sadece_kendi_sinifinin_odevini_ekler(), test_baglam_ust_sinif_icerigini_getirmez(), test_soru_yanilgiyi_dile_getirirse_yanilgi_dogrudan_gelir()

### Community 86 - "game-scene.tsx"
Cohesion: 0.08
Nodes (57): GameCanvas(), LabCanvas(), FirstFrame(), Viewport(), covers, GameCanvas(), LabCanvas(), Karışım atölyesi kapak görseli (+49 more)

### Community 87 - "web-reader.mjs"
Cohesion: 0.18
Nodes (5): key(), button(), errors, tap(), violations

### Community 88 - "web-screens.mjs"
Cohesion: 0.33
Nodes (5): errors, inspect(), layout(), screens, sizes

### Community 89 - "tanilama_ve_ayrim.py"
Cohesion: 0.27
Nodes (8): ayrim_uygula(), _ciftler(), _kod_sira(), _madde(), _sira(), tanilama_uret(), uygula(), _uygun()

### Community 90 - "useLearning"
Cohesion: 0.33
Nodes (4): Store, useLearning(), resolve(), save()

### Community 91 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.12
Nodes (14): 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi, Sonraki görevler için notlar (+6 more)

### Community 92 - "useAssistant"
Cohesion: 0.29
Nodes (10): restore(), Store, useAssistant(), answer(), changeTrial(), choose(), clear(), openReview() (+2 more)

### Community 93 - "useOptical"
Cohesion: 0.27
Nodes (8): eta(), inspect(), useOptical(), dispose(), fail(), prepare(), reset(), startScan()

### Community 94 - "EsitVideoModule.swift"
Cohesion: 0.29
Nodes (4): EsitVideoModule, AVFoundation, EsitVideo Android ve iOS modül kaydı, ExpoModulesCore

### Community 95 - "sms_asistani.py"
Cohesion: 0.06
Nodes (15): load_env(), main(), _env_dosyasi(), ModelHatasi, OpenAIIstemci, _ortam(), _ortam_anahtar(), varsayilan_model() (+7 more)

### Community 96 - "learning.ts"
Cohesion: 0.10
Nodes (37): Button(), Choices(), LearnerProfile(), s, SharedPlans(), size(), Choices(), LearnerProfile() (+29 more)

### Community 97 - "bookletPDF"
Cohesion: 0.28
Nodes (7): Örnek kitapçık ve yanıt sayfası, bookletPDF(), box(), paragraph(), text(), title(), Store

### Community 98 - "useLibrary"
Cohesion: 0.18
Nodes (3): useLibrary(), comparable(), fits()

### Community 99 - "courses.mjs"
Cohesion: 0.33
Nodes (5): args, list(), ok(), [room], topics

### Community 100 - "7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)"
Cohesion: 0.29
Nodes (7): 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf), 7.1 | Öğrenme çıktıları, 7.2 | Ön koşullar, Ekip için notlar, Harita, Kaynak, Sonraki adımlar

### Community 101 - "useGames"
Cohesion: 0.31
Nodes (7): useGames(), choose(), play(), reset(), run(), succeed(), visit()

### Community 102 - "controls"
Cohesion: 0.47
Nodes (9): controls(), b(), bar(), font(), h(), p(), Bar(), percent() (+1 more)

### Community 103 - "use-materials.ts"
Cohesion: 0.32
Nodes (6): Course, Library, Mode, Room, Material, Topic

### Community 104 - "main.py"
Cohesion: 0.09
Nodes (18): _env_dosyasi(), access_reply(), model_lesson(), ask(), enabled(), one_line(), example(), ExampleRequest (+10 more)

### Community 105 - "sms-telefon-asistani/README.md"
Cohesion: 0.10
Nodes (17): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+9 more)

### Community 106 - "channel_assistant.py"
Cohesion: 0.29
Nodes (6): call_lock(), context(), engines(), sms_reply(), voice_reply(), VoiceTurn

### Community 107 - "re"
Cohesion: 0.13
Nodes (16): acik_uclu_ekle(), cevap_bicimi(), deger(), dogrula(), dogrula_02(), dolgu_secenek(), _fr(), kabul_listesi() (+8 more)

### Community 108 - "app/courses.tsx"
Cohesion: 0.15
Nodes (12): cache, Courses(), Library(), MaterialReader, Props, SourceEditor, blank(), CourseCache (+4 more)

### Community 112 - "EşitAI veri v1 — sürüm notu"
Cohesion: 0.33
Nodes (5): Bilinen eksikler, Dosyalar, Düzeltme yaparken, EşitAI veri v1 — sürüm notu, İçerik

### Community 113 - "TelefonAsistani"
Cohesion: 0.21
Nodes (6): Arama, ses_soru_metni(), SesYaniti, TelefonAsistani, Telefon asistanı (10.3, 10.4, 10.5), test_telefon_odev_evetten_sonra_okunur_ve_rag_sorusu_sorulur()

### Community 114 - "diyalog_uret.py"
Cohesion: 0.15
Nodes (13): kesir_soz(), konusma_metni(), sayi_soz(), diyalog(), gecerli_mi(), ilk_cumle(), ipucu_yanlis(), main() (+5 more)

### Community 116 - "listen"
Cohesion: 1.00
Nodes (3): listen(), fail(), next()

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 125 - "baseline.py"
Cohesion: 0.06
Nodes (22): calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Referans, veri_yukle() (+14 more)

### Community 134 - "numpy"
Cohesion: 0.17
Nodes (12): AkisSeyreltici, _alcak_geciren(), mulaw_coz(), mulaw_kodla(), wav_oku(), wav_yaz(), yeniden_ornekle(), main() (+4 more)

### Community 135 - "screens/account.tsx"
Cohesion: 0.22
Nodes (8): react-native-safe-area-context@^5.6.2, Account(), c, Form(), Props, storage, mark, react-native-safe-area-context

### Community 136 - "Bolutleyici"
Cohesion: 0.15
Nodes (5): Bolutleyici, WhisperSTT, AramaOturumu, Bilesenler, medya()

### Community 138 - "app/studio.tsx"
Cohesion: 0.13
Nodes (23): Canvas, Games(), img(), Shelf, Stage(), arrows, Board, directions (+15 more)

### Community 146 - "1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)"
Cohesion: 0.17
Nodes (12): 0.2'de eklenen yanılgı kodları, 0.3'te neler değişti, 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf), Bulunan sorun: Matematik.ai'de 6. sınıf kodları, Kaynaklar, Küme ayrımı, Nasıl doğrulandı, Sonraki adımlar (+4 more)

### Community 157 - "calistir.sh"
Cohesion: 0.50
Nodes (3): HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

### Community 161 - "RagServisi"
Cohesion: 0.12
Nodes (12): KokHashEmbedder, LLM, Cevap, RagServisi, _tarih_yazisi(), ogretmenli_servis(), servis(), test_arama_baska_sinifin_odevini_asla_dondurmez() (+4 more)

## Knowledge Gaps
- **12 isolated node(s):** `ExpoModulesCore`, `AVFoundation`, `expo/tsconfig.base`, `esitai-api`, `HF_HUB_DISABLE_XET` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 970 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `playwright` connect `README.md` to `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `web-classes.mjs`, `package.json`, `web-reader.mjs`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **What connects `ExpoModulesCore`, `AVFoundation`, `expo/tsconfig.base` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.09041835357624832 - nodes in this community are weakly interconnected._
- **Why does `EşitAI` connect `EşitAI` to `README.md`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Should `screens/booklets.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10338164251207729 - nodes in this community are weakly interconnected._