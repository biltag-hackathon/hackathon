# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 262 files · ~174,169 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 23 file(s) not represented in the graph (top: (none) 7, .jsonl 5, .xml 3)

## Summary
- 2495 nodes · 6277 edges · 114 communities (89 shown, 25 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 257 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e2c6351a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- student.tsx
- test_telefon.py
- screens/booklets.tsx
- useAccess
- workshop.ts
- EsitSmsModule.kt
- optical.ts
- dependencies
- sms_asistani.py
- RagIstemci
- scripts
- supabase/README.md
- arama.py
- veri.py
- Depo
- test_rag.py
- dependencies
- 4. Biçim
- BellekDeposu
- tts.py
- reader.ts
- RagServisi
- AssistantProps
- screens/lab.tsx
- evaluation.ts
- .baglam
- useLab
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- screens/optical.tsx
- test_channels.py
- EşitAI
- app/optical.tsx
- page.tsx
- art.ts
- account.ts
- AGENTS.md
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- ses_araclari.py
- numpy
- package.json
- web-screens.mjs
- screens/workshop.tsx
- telefon_servis.py
- radar.ts
- channels.py
- dependencies
- assistant.ts
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- EsitVideoModule.kt
- local-accounts.mjs
- main.py
- screens/access.tsx
- useAssistant
- README.md
- Bolutleyici
- useGames
- src/index.ts
- Sink
- useLibrary
- useOptical
- useStudy
- compilerOptions
- expo
- app/lab.tsx
- screens/account.tsx
- time
- materials.ts
- EşitAI RAG servisi: büyük model (uygulama ve web asistanı)
- re
- poll
- bookletPDF
- createLearningApp
- courses.mjs
- test_sms_asistani.py
- calistir.sh
- knowledge.ts
- Listener
- Text
- Kesirler örnek dosyası DOCX
- test_baglam.py
- game-scene.tsx
- web-reader.mjs
- studio-art.ts
- Workshop
- web-booklets.mjs
- materials.py
- access.py
- Storage
- EsitVideoModule
- Store
- learning.ts
- kesirler_64582212.md
- json
- Engine
- Kesirler örnek dosyası PDF
- Kesirler örnek dosyası PPTX
- @supabase/supabase-js
- baseline.py
- radar.mjs
- OpticalCamera
- mobile/package.json
- mobile/tsconfig.json
- TelefonAsistani
- esitai-api

## God Nodes (most connected - your core abstractions)
1. `Text()` - 82 edges
2. `scripts` - 42 edges
3. `Depo` - 36 edges
4. `useLab()` - 32 edges
5. `Student()` - 30 edges
6. `RagServisi` - 28 edges
7. `Student()` - 28 edges
8. `useAssistant()` - 25 edges
9. `useAccess()` - 24 edges
10. `react-native` - 24 edges

## Surprising Connections (you probably didn't know these)
- `Henüz yok` --references--> `Depo`  [INFERRED]
  ai/rag/README.md → ai/rag/esitai_rag/depo.py
- `4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`` --references--> `Odev`  [INFERRED]
  ai/VERI_ISTEGI_GENEL_ASISTAN.md → ai/rag/esitai_rag/depo.py
- `bookletPDF()` --ilgili uygulama--> `Örnek kitapçık ve yanıt sayfası`  [EXTRACTED]
  packages/shared/src/book-pdf.ts → output/pdf/EsitAI-ornek-kitapcik.pdf
- `Gerilemeler ve açık noktalar` --references--> `denetle()`  [INFERRED]
  sms-telefon-asistani/degerlendirme/COLAB_DENEME_1.md → sms-telefon-asistani/asistan/guvenlik.py
- `SMS asistanı (10.2)` --references--> `sms_metni()`  [INFERRED]
  sms-telefon-asistani/README.md → sms-telefon-asistani/asistan/guvenlik.py

## Import Cycles
- None detected.

## Communities (114 total, 25 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.09
Nodes (24): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+16 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (22): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+14 more)

### Community 2 - "student.tsx"
Cohesion: 0.14
Nodes (22): TeacherPanel(), ReaderSettings(), App(), c, db, Optical(), Session(), Student() (+14 more)

### Community 3 - "test_telefon.py"
Cohesion: 0.16
Nodes (13): Cozum, asistan(), _konusma_cerceveleri(), _konusmayi_al(), SahteSTT, test_duyulamayinca_iki_denemede_kapatir(), test_karsilama_evet_soru_sorar(), test_ortak_telefonda_icerik_ve_kisisel_bilgi_yok() (+5 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.09
Nodes (38): Booklets(), device, Panel(), pick(), Props, Review(), s, ui() (+30 more)

### Community 5 - "useAccess"
Cohesion: 0.13
Nodes (4): useStudentAccess(), Device, useAccess(), openSms()

### Community 6 - "workshop.ts"
Cohesion: 0.12
Nodes (33): useWorkshop(), filter(), mixAgain(), pour(), remove(), retry(), select(), update() (+25 more)

### Community 8 - "optical.ts"
Cohesion: 0.11
Nodes (28): capture(), fixture(), source(), Config, crc(), crcTable, density, broadcast() (+20 more)

### Community 9 - "dependencies"
Cohesion: 0.07
Nodes (39): dependencies, @esitai/shared@*, @fontsource-variable/manrope@^5.2.0, @fontsource-variable/plus-jakarta-sans@^5.3.1, idb-keyval@^6.2.2, lucide-react@^1.0.0, next@16.5.3, react@19.3.0 (+31 more)

### Community 10 - "sms_asistani.py"
Cohesion: 0.08
Nodes (9): kisa_mi(), main(), ModelHatasi, OpenAIIstemci, _ortam(), varsayilan_model(), YerelGGUF, soru_bankasi_yukle() (+1 more)

### Community 11 - "RagIstemci"
Cohesion: 0.15
Nodes (4): DosyaEslemesi, OgrenciBilgisi, RagIstemci, test_dosya_eslemesi()

### Community 12 - "scripts"
Cohesion: 0.05
Nodes (42): scripts, api, build:web, check, db:env, db:setup, db:start, mobile (+34 more)

### Community 14 - "arama.py"
Cohesion: 0.10
Nodes (17): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), Sonuc, soru_ara(), soru_numarasi() (+9 more)

### Community 15 - "veri.py"
Cohesion: 0.09
Nodes (17): varsayilan_servis(), Belge, _ozet(), BgeM3Embedder, ortamdan_llm(), anlatim_belgeleri(), bilgi_tabanini_yukle(), BilgiHaritasi (+9 more)

### Community 16 - "Depo"
Cohesion: 0.17
Nodes (3): Depo, Odev, _odev()

### Community 17 - "test_rag.py"
Cohesion: 0.06
Nodes (21): OpenAIUyumluLLM, ascii_yap(), kisalt(), parcala(), BozukLLM, _jsonl(), _llm_sunucusu(), test_api_soru_yukleme_ve_cevap_gizliligi() (+13 more)

### Community 18 - "dependencies"
Cohesion: 0.11
Nodes (21): dependencies, base64-js@^1.5.1, @noble/hashes@^1.8.0, pdf-lib@^1.17.1, @pdf-lib/fontkit@^1.1.1, qrcode@^1.5.4, @supabase/supabase-js@^2.120.1, three@0.180.0 (+13 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 21 - "tts.py"
Cohesion: 0.12
Nodes (9): AkisSeyreltici, _alcak_geciren(), kesir_soz(), konusma_metni(), sayi_soz(), SessizTTS, _seviye(), telefon_parcalari() (+1 more)

### Community 22 - "reader.ts"
Cohesion: 0.09
Nodes (25): LessonPanel(), p(), Props, s, speaker, ui(), b(), font() (+17 more)

### Community 23 - "RagServisi"
Cohesion: 0.09
Nodes (17): KokHashEmbedder, LLM, Cevap, RagServisi, _tarih_yazisi(), ogretmenli_servis(), SahteLLM, servis() (+9 more)

### Community 25 - "screens/lab.tsx"
Cohesion: 0.13
Nodes (17): config, { getDefaultConfig }, covers, GameCanvas(), LabCanvas(), useTurntable(), device, s (+9 more)

### Community 26 - "evaluation.ts"
Cohesion: 0.16
Nodes (27): Evaluation(), fresh(), mark(), pair(), prefs, levels, topics, Turn (+19 more)

### Community 27 - ".baglam"
Cohesion: 0.17
Nodes (7): KazanimBilgisi, _soru_metni(), test_baglam_ilgi_alanina_uygun_anlatimi_secer(), test_baglam_kazanim_on_kosul_anlatim_ornek_ve_yanilgi_getirir(), test_baglam_sadece_kendi_sinifinin_odevini_ekler(), test_baglam_ust_sinif_icerigini_getirmez(), test_soru_yanilgiyi_dile_getirirse_yanilgi_dogrudan_gelir()

### Community 28 - "useLab"
Cohesion: 0.14
Nodes (21): finish(), guidance(), problem(), start(), validPack(), validRun(), validSetting(), restoreLab() (+13 more)

### Community 29 - "use-lab.ts"
Cohesion: 0.10
Nodes (23): Axis, Control, Experiment, ids, instruction(), Issue, LabId, labs (+15 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.26
Nodes (11): account(), login(), email(), id, ios(), see(), tap(), errors (+3 more)

### Community 31 - "screens/optical.tsx"
Cohesion: 0.11
Nodes (20): expo-image-picker@~58.0.10, c, Code(), encoder, Local, media(), nativePrepare(), nativeSink() (+12 more)

### Community 32 - "test_channels.py"
Cohesion: 0.13
Nodes (13): call(), pin(), send(), setup(), sync(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts(), test_invalid_telephony_setup_disables_channel() (+5 more)

### Community 33 - "EşitAI"
Cohesion: 0.04
Nodes (46): Android SMS geçidi, Ağ ve eşitleme ölçümleri, Belge servisi ve çevrimdışı kullanım, Bilgi haritasını paylaşma, Cihazsız eğitim ve çalışma kitapçıkları, Deney defteri ve paylaşım, Deneyler ve ölçümler, Ders, konu ve sınıfa atama (+38 more)

### Community 34 - "app/optical.tsx"
Cohesion: 0.13
Nodes (13): reader(), source(), WebMedia, webPrepare(), webSink(), Optical(), mediabunny@^1.66.8, boardPreset (+5 more)

### Community 35 - "page.tsx"
Cohesion: 0.11
Nodes (26): icons, cache, Courses(), Library(), MaterialReader, Props, SourceEditor, learnerStore (+18 more)

### Community 36 - "art.ts"
Cohesion: 0.14
Nodes (6): metadata, art, cover, levels, sectors, svg()

### Community 37 - "account.ts"
Cohesion: 0.11
Nodes (21): Classrooms(), Account(), AccountDialog(), client, Booklets(), cache, Classrooms(), SharedPlans() (+13 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.08
Nodes (25): 10. Teknoloji kararları ve paralel geliştirme, 1. Eğitim Erişim Asistanı, 2. Kişiselleştirilmiş Eğitim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar (+17 more)

### Community 40 - "ses_araclari.py"
Cohesion: 0.24
Nodes (8): mulaw_coz(), mulaw_kodla(), wav_oku(), wav_yaz(), yeniden_ornekle(), main(), dinle(), tts_yukle()

### Community 41 - "numpy"
Cohesion: 0.27
Nodes (12): align(), digit_choice(), normalized(), scan(), teacher(), templates(), upload(), jpg() (+4 more)

### Community 42 - "package.json"
Cohesion: 0.13
Nodes (21): devDependencies, axe-core@^4.14.1, playwright@^1.58.0, prettier@^3.6.0, supabase@^3.7.0, tsx@^4.20.0, @types/qrcode@^1.5.6, @types/react@~19.3.0 (+13 more)

### Community 43 - "web-screens.mjs"
Cohesion: 0.33
Nodes (5): errors, inspect(), layout(), screens, sizes

### Community 44 - "screens/workshop.tsx"
Cohesion: 0.16
Nodes (16): covers, useTurntable(), button(), Canvas, Stage(), svg(), Workshop(), Action (+8 more)

### Community 45 - "telefon_servis.py"
Cohesion: 0.09
Nodes (12): numara_ozeti(), Oturum, asistan_sms(), imza_dogru(), _isle_ve_gonder(), OgrenciGirdi, saglik(), sms_gonder() (+4 more)

### Community 46 - "radar.ts"
Cohesion: 0.06
Nodes (62): controls(), b(), bar(), font(), h(), p(), RoomPanel(), s (+54 more)

### Community 47 - "channels.py"
Cohesion: 0.16
Nodes (21): blocked(), enqueue(), exchange(), get_event(), latest(), normalize(), stop(), ask() (+13 more)

### Community 48 - "dependencies"
Cohesion: 0.67
Nodes (3): dependencies, three@0.180.0, three

### Community 49 - "assistant.ts"
Cohesion: 0.27
Nodes (12): Action, actions, difficulty(), exercise(), fractionReply(), interpret(), Journal, makePlan() (+4 more)

### Community 50 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.11
Nodes (16): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+8 more)

### Community 54 - "local-accounts.mjs"
Cohesion: 0.09
Nodes (21): answers, args, mine(), ok(), paper, post, account(), client() (+13 more)

### Community 55 - "main.py"
Cohesion: 0.13
Nodes (10): guide(), pack(), Query, question(), example(), ExampleRequest, general(), teach() (+2 more)

### Community 56 - "screens/access.tsx"
Cohesion: 0.11
Nodes (27): direct(), EsitSmsModule, inbox, c, device, useStudentAccess(), Access(), device (+19 more)

### Community 57 - "useAssistant"
Cohesion: 0.29
Nodes (10): restore(), Store, useAssistant(), answer(), changeTrial(), choose(), clear(), openReview() (+2 more)

### Community 58 - "README.md"
Cohesion: 0.15
Nodes (10): playwright, checkpoint(), errors, open(), errors, press(), student(), click() (+2 more)

### Community 59 - "Bolutleyici"
Cohesion: 0.15
Nodes (5): Bolutleyici, WhisperSTT, AramaOturumu, Bilesenler, medya()

### Community 61 - "useGames"
Cohesion: 0.31
Nodes (7): useGames(), choose(), play(), reset(), run(), succeed(), visit()

### Community 62 - "src/index.ts"
Cohesion: 0.09
Nodes (40): c, Props, Shelf, useGraphics(), Canvas, Games(), img(), Overview() (+32 more)

### Community 65 - "useOptical"
Cohesion: 0.31
Nodes (6): useOptical(), dispose(), fail(), prepare(), reset(), startScan()

### Community 66 - "useStudy"
Cohesion: 0.31
Nodes (3): useStudy(), apply(), toggle()

### Community 67 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+9 more)

### Community 68 - "expo"
Cohesion: 0.25
Nodes (7): expo, name, plugins, scheme, slug, userInterfaceStyle, version

### Community 69 - "app/lab.tsx"
Cohesion: 0.19
Nodes (22): Laboratory(), b(), f(), note(), p(), title(), device, Drawing() (+14 more)

### Community 70 - "screens/account.tsx"
Cohesion: 0.12
Nodes (21): Account(), c, client, Form(), Props, storage, Assistant(), button() (+13 more)

### Community 71 - "time"
Cohesion: 0.36
Nodes (5): EmaTTS, _gonder_http(), main(), ogrenci_sesleri(), sms()

### Community 72 - "materials.ts"
Cohesion: 0.05
Nodes (48): MaterialReader(), SourceEditor(), speech, material, topic, blank(), Course, CourseCache (+40 more)

### Community 73 - "EşitAI RAG servisi: büyük model (uygulama ve web asistanı)"
Cohesion: 0.29
Nodes (6): EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar, Öğretmenin konu ve soru yüklemesi

### Community 74 - "re"
Cohesion: 0.10
Nodes (18): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), kisalt(), sms_metni(), _soz(), temizle() (+10 more)

### Community 75 - "poll"
Cohesion: 0.23
Nodes (7): canPoll(), poll(), setForeground(), Store, useLearning(), resolve(), save()

### Community 76 - "bookletPDF"
Cohesion: 0.43
Nodes (7): Örnek kitapçık ve yanıt sayfası, Manrope yazı tipi lisansı, bookletPDF(), box(), paragraph(), text(), title()

### Community 77 - "createLearningApp"
Cohesion: 0.42
Nodes (8): boot(), createLearningApp(), connect(), start(), sync(), mergeScores(), validChecks(), restoreReader()

### Community 78 - "courses.mjs"
Cohesion: 0.33
Nodes (5): args, list(), ok(), [room], topics

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.15
Nodes (21): gsm7_mi(), sms_parca_sayisi(), SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla() (+13 more)

### Community 80 - "calistir.sh"
Cohesion: 0.29
Nodes (6): ESITAI_MODEL_ADI, ESITAI_MODEL_URL, ESITAI_MODEL_ZAMAN_ASIMI, HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

### Community 81 - "knowledge.ts"
Cohesion: 0.07
Nodes (38): button(), c, font(), KnowledgeMap(), f(), p(), MapReview(), f() (+30 more)

### Community 83 - "Text"
Cohesion: 0.12
Nodes (28): Access(), b(), f(), p(), title(), cache, Courses(), Library() (+20 more)

### Community 85 - "test_baglam.py"
Cohesion: 0.09
Nodes (17): BaglamSaglayici, rag_sorusunu_cevir(), soru_metni(), SmsAsistani, Yanit, aciklama(), y_kodu(), SahteRag (+9 more)

### Community 86 - "game-scene.tsx"
Cohesion: 0.07
Nodes (61): GameCanvas(), LabCanvas(), FirstFrame(), Viewport(), GameCanvas(), LabCanvas(), Karışım atölyesi kapak görseli, Kütüphane kapak görseli (+53 more)

### Community 87 - "web-reader.mjs"
Cohesion: 0.18
Nodes (5): key(), button(), errors, tap(), violations

### Community 88 - "studio-art.ts"
Cohesion: 0.24
Nodes (7): gameArt, gameDrawing(), labArt, libraryArt, repeat(), star(), svg()

### Community 89 - "Workshop"
Cohesion: 0.53
Nodes (5): Workshop(), button(), font(), note(), title()

### Community 90 - "web-booklets.mjs"
Cohesion: 0.33
Nodes (3): dir, errors, panel()

### Community 91 - "materials.py"
Cohesion: 0.14
Nodes (9): convert(), extract(), office(), paragraphs(), pdf(), send(), test_convert(), test_invalid() (+1 more)

### Community 92 - "access.py"
Cohesion: 0.14
Nodes (17): access_reply(), consent(), disable(), enabled(), Input, local_auth(), pilot(), require_role() (+9 more)

### Community 94 - "EsitVideoModule"
Cohesion: 0.29
Nodes (4): EsitVideoModule, AVFoundation, EsitVideo Android ve iOS modül kaydı, ExpoModulesCore

### Community 96 - "learning.ts"
Cohesion: 0.10
Nodes (37): Button(), Choices(), LearnerProfile(), s, SharedPlans(), size(), Choices(), LearnerProfile() (+29 more)

### Community 99 - "json"
Cohesion: 0.33
Nodes (3): diyalog_denetle(), dosya_denetle(), main()

### Community 104 - "@supabase/supabase-js"
Cohesion: 0.09
Nodes (14): files, hash, paths, @supabase/supabase-js, status, [network], client(), config (+6 more)

### Community 105 - "baseline.py"
Cohesion: 0.06
Nodes (22): calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Referans, veri_yukle() (+14 more)

### Community 107 - "radar.mjs"
Cohesion: 0.29
Nodes (8): args, change(), first(), join(), ok(), post, read(), settings

### Community 112 - "mobile/package.json"
Cohesion: 0.05
Nodes (56): dependencies, @esitai/shared@*, expo@~58.1.4, expo-asset@~58.0.21, expo-camera@~58.0.15, expo-crypto@~58.0.9, expo-document-picker@~58.0.5, expo-file-system@~58.0.18 (+48 more)

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 119 - "TelefonAsistani"
Cohesion: 0.21
Nodes (6): Arama, ses_soru_metni(), SesYaniti, TelefonAsistani, Telefon asistanı (10.3, 10.4, 10.5), test_telefon_odev_evetten_sonra_okunur_ve_rag_sorusu_sorulur()

## Knowledge Gaps
- **14 isolated node(s):** `RAG servis bağımlılıkları`, `expo/tsconfig.base`, `esitai-api`, `ESITAI_MODEL_ADI`, `ESITAI_MODEL_URL` (+9 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 841 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Text()` connect `Text` to `student.tsx`, `screens/booklets.tsx`, `reader.ts`, `screens/lab.tsx`, `screens/optical.tsx`, `account.ts`, `radar.ts`, `screens/access.tsx`, `src/index.ts`, `app/lab.tsx`, `screens/account.tsx`, `knowledge.ts`, `Workshop`, `learning.ts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **What connects `RAG servis bağımlılıkları`, `expo/tsconfig.base`, `esitai-api` to the rest of the system?**
  _14 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.08717948717948718 - nodes in this community are weakly interconnected._
- **Why does `playwright` connect `README.md` to `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `package.json`, `web-reader.mjs`, `@supabase/supabase-js`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `page.tsx` to `screens/booklets.tsx`, `dependencies`, `evaluation.ts`, `app/optical.tsx`, `account.ts`, `screens/workshop.tsx`, `radar.ts`, `screens/access.tsx`, `src/index.ts`, `app/lab.tsx`, `materials.ts`, `knowledge.ts`, `learning.ts`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `student.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14461538461538462 - nodes in this community are weakly interconnected._