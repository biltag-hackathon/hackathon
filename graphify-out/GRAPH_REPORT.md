# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 262 files · ~174,029 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 22 file(s) not represented in the graph (top: (none) 7, .jsonl 5, .xml 3)

## Summary
- 2494 nodes · 6276 edges · 115 communities (91 shown, 24 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 257 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f89fdd85`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- controls
- test_telefon.py
- knowledge.ts
- on_kontrol.py
- workshop.ts
- EsitSmsModule.kt
- optical.ts
- dependencies
- sms_asistani.py
- test_baglam.py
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
- useStudy
- RagServisi
- use-assistant.ts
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
- app/classrooms.tsx
- AGENTS.md
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- KnowledgeMap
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
- useWorkspace
- useGames
- screens/studio.tsx
- screens/optical-media.ts
- useLibrary
- useOptical
- view
- compilerOptions
- expo
- app/lab.tsx
- student.tsx
- games.ts
- materials.ts
- EşitAI RAG servisi: büyük model (uygulama ve web asistanı)
- guvenlik.py
- useLearning
- reader.ts
- src/index.ts
- RagIstemci
- test_sms_asistani.py
- calistir.sh
- app/knowledge-map.tsx
- Listener
- Text
- Kesirler örnek dosyası DOCX
- SmsAsistani
- game-scene.tsx
- web-reader.mjs
- studio-art.ts
- Workshop
- useConsent
- materials.py
- llm.py
- Props
- EsitVideoModule
- ModelHatasi
- learning.ts
- kesirler_64582212.md
- metro.config.js
- json
- Engine
- Kesirler örnek dosyası PDF
- Kesirler örnek dosyası PPTX
- web-booklets.mjs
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
9. `react-native` - 24 edges
10. `useAccess()` - 24 edges

## Surprising Connections (you probably didn't know these)
- `4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`` --references--> `Odev`  [INFERRED]
  ai/VERI_ISTEGI_GENEL_ASISTAN.md → ai/rag/esitai_rag/depo.py
- `Henüz yok` --references--> `Depo`  [INFERRED]
  ai/rag/README.md → ai/rag/esitai_rag/depo.py
- `bookletPDF()` --ilgili uygulama--> `Örnek kitapçık ve yanıt sayfası`  [EXTRACTED]
  packages/shared/src/book-pdf.ts → output/pdf/EsitAI-ornek-kitapcik.pdf
- `Gerilemeler ve açık noktalar` --references--> `denetle()`  [INFERRED]
  sms-telefon-asistani/degerlendirme/COLAB_DENEME_1.md → sms-telefon-asistani/asistan/guvenlik.py
- `8. Mevcut verinden ne işe yarıyor` --references--> `ascii_yap()`  [INFERRED]
  ai/VERI_ISTEGI_GENEL_ASISTAN.md → ai/rag/esitai_rag/metin.py

## Import Cycles
- None detected.

## Communities (115 total, 24 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.09
Nodes (22): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+14 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (22): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+14 more)

### Community 2 - "controls"
Cohesion: 0.67
Nodes (6): controls(), b(), bar(), font(), h(), p()

### Community 3 - "test_telefon.py"
Cohesion: 0.16
Nodes (14): Cozum, SessizTTS, asistan(), _konusma_cerceveleri(), _konusmayi_al(), SahteSTT, test_duyulamayinca_iki_denemede_kapatir(), test_karsilama_evet_soru_sorar() (+6 more)

### Community 4 - "knowledge.ts"
Cohesion: 0.05
Nodes (64): Booklets(), device, Panel(), pick(), Props, Review(), s, ui() (+56 more)

### Community 5 - "on_kontrol.py"
Cohesion: 0.14
Nodes (9): degerlendir(), Degerlendirme, kesir_bul(), _ortak(), sadele(), _sayilastir(), _soz_sayi(), test_on_kontrol() (+1 more)

### Community 6 - "workshop.ts"
Cohesion: 0.13
Nodes (33): useWorkshop(), filter(), mixAgain(), pour(), remove(), retry(), select(), update() (+25 more)

### Community 8 - "optical.ts"
Cohesion: 0.12
Nodes (24): capture(), fixture(), source(), Config, crc(), crcTable, density, broadcast() (+16 more)

### Community 9 - "dependencies"
Cohesion: 0.07
Nodes (39): dependencies, @esitai/shared@*, @fontsource-variable/manrope@^5.2.0, @fontsource-variable/plus-jakarta-sans@^5.3.1, idb-keyval@^6.2.2, lucide-react@^1.0.0, next@16.5.3, react@19.3.0 (+31 more)

### Community 10 - "sms_asistani.py"
Cohesion: 0.13
Nodes (5): BaglamSaglayici, main(), varsayilan_model(), YerelGGUF, soru_bankasi_yukle()

### Community 11 - "test_baglam.py"
Cohesion: 0.10
Nodes (11): DosyaEslemesi, kisa_mi(), OgrenciBilgisi, rag_sorusunu_cevir(), aciklama(), y_kodu(), test_dosya_eslemesi(), test_rag_sorusu_cevrilir() (+3 more)

### Community 12 - "scripts"
Cohesion: 0.05
Nodes (42): scripts, api, build:web, check, db:env, db:setup, db:start, mobile (+34 more)

### Community 14 - "arama.py"
Cohesion: 0.09
Nodes (17): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), Sonuc, soru_ara(), soru_numarasi() (+9 more)

### Community 15 - "veri.py"
Cohesion: 0.10
Nodes (16): varsayilan_servis(), Belge, _ozet(), BgeM3Embedder, anlatim_belgeleri(), bilgi_tabanini_yukle(), BilgiHaritasi, harita_belgeleri() (+8 more)

### Community 16 - "Depo"
Cohesion: 0.15
Nodes (3): Depo, Odev, _odev()

### Community 17 - "test_rag.py"
Cohesion: 0.05
Nodes (27): arama(), ascii_yap(), kisalt(), parcala(), BozukLLM, _jsonl(), _llm_sunucusu(), SahteLLM (+19 more)

### Community 18 - "dependencies"
Cohesion: 0.11
Nodes (24): dependencies, base64-js@^1.5.1, @noble/hashes@^1.8.0, pdf-lib@^1.17.1, @pdf-lib/fontkit@^1.1.1, qrcode@^1.5.4, @supabase/supabase-js@^2.120.1, three@0.180.0 (+16 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 21 - "tts.py"
Cohesion: 0.10
Nodes (12): AkisSeyreltici, _alcak_geciren(), mulaw_kodla(), wav_oku(), wav_yaz(), yeniden_ornekle(), kesir_soz(), konusma_metni() (+4 more)

### Community 22 - "useStudy"
Cohesion: 0.11
Nodes (13): LessonPanel(), p(), ui(), b(), font(), spoken(), Speaker, useNarration() (+5 more)

### Community 23 - "RagServisi"
Cohesion: 0.13
Nodes (12): KokHashEmbedder, LLM, Cevap, RagServisi, _tarih_yazisi(), istemci(), ogretmenli_servis(), servis() (+4 more)

### Community 24 - "use-assistant.ts"
Cohesion: 0.20
Nodes (17): Assistant(), button(), font(), c, c, Evaluation(), Assistant(), icons (+9 more)

### Community 25 - "screens/lab.tsx"
Cohesion: 0.16
Nodes (14): LabCanvas(), useTurntable(), device, s, s, Stage(), WorkshopCard(), LabBoundary (+6 more)

### Community 26 - "evaluation.ts"
Cohesion: 0.18
Nodes (23): fresh(), mark(), pair(), prefs, Topic, Turn, Answer, begin() (+15 more)

### Community 27 - ".baglam"
Cohesion: 0.16
Nodes (7): KazanimBilgisi, _soru_metni(), test_baglam_ilgi_alanina_uygun_anlatimi_secer(), test_baglam_kazanim_on_kosul_anlatim_ornek_ve_yanilgi_getirir(), test_baglam_sadece_kendi_sinifinin_odevini_ekler(), test_baglam_ust_sinif_icerigini_getirmez(), test_soru_yanilgiyi_dile_getirirse_yanilgi_dogrudan_gelir()

### Community 28 - "useLab"
Cohesion: 0.16
Nodes (14): Device, same(), useLab(), answer(), changeSetting(), download(), help(), navigate() (+6 more)

### Community 29 - "use-lab.ts"
Cohesion: 0.12
Nodes (28): Axis, Control, Experiment, finish(), guidance(), ids, instruction(), Issue (+20 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.26
Nodes (11): account(), login(), email(), id, ios(), see(), tap(), errors (+3 more)

### Community 31 - "screens/optical.tsx"
Cohesion: 0.12
Nodes (15): c, Code(), media(), nativePrepare(), nativeSink(), Optical(), button(), font() (+7 more)

### Community 32 - "test_channels.py"
Cohesion: 0.13
Nodes (13): call(), pin(), send(), setup(), sync(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts(), test_invalid_telephony_setup_disables_channel() (+5 more)

### Community 33 - "EşitAI"
Cohesion: 0.04
Nodes (46): Android SMS geçidi, Ağ ve eşitleme ölçümleri, Belge servisi ve çevrimdışı kullanım, Bilgi haritasını paylaşma, Cihazsız eğitim ve çalışma kitapçıkları, Deney defteri ve paylaşım, Deneyler ve ölçümler, Ders, konu ve sınıfa atama (+38 more)

### Community 34 - "app/optical.tsx"
Cohesion: 0.13
Nodes (14): reader(), source(), WebMedia, webPrepare(), webSink(), Optical(), mediabunny@^1.66.8, boardPreset (+6 more)

### Community 35 - "page.tsx"
Cohesion: 0.08
Nodes (37): Account(), AccountDialog(), cache, Courses(), Library(), MaterialReader, Props, SourceEditor (+29 more)

### Community 36 - "art.ts"
Cohesion: 0.14
Nodes (7): metadata, art, cover, levels, mark, sectors, svg()

### Community 37 - "app/classrooms.tsx"
Cohesion: 0.19
Nodes (12): cache, Classrooms(), Profile, ClassCache, Classroom, displayCode(), normalizeCode(), useClassrooms() (+4 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.08
Nodes (25): 10. Teknoloji kararları ve paralel geliştirme, 1. Eğitim Erişim Asistanı, 2. Kişiselleştirilmiş Eğitim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar (+17 more)

### Community 40 - "KnowledgeMap"
Cohesion: 0.33
Nodes (8): button(), font(), KnowledgeMap(), f(), p(), MapReview(), f(), RadarConsent()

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
Nodes (14): useGraphics(), useTurntable(), button(), Canvas, Stage(), svg(), Workshop(), Action (+6 more)

### Community 45 - "telefon_servis.py"
Cohesion: 0.08
Nodes (21): valid_pin(), numara_ozeti(), asistan_sms(), imza_dogru(), _isle_ve_gonder(), OgrenciGirdi, saglik(), sms_gonder() (+13 more)

### Community 46 - "radar.ts"
Cohesion: 0.10
Nodes (43): RoomPanel(), s, Bar(), RoomPanel(), TeacherPanel(), Access, basic(), constrained() (+35 more)

### Community 47 - "channels.py"
Cohesion: 0.10
Nodes (37): access_reply(), blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event() (+29 more)

### Community 48 - "dependencies"
Cohesion: 0.67
Nodes (3): dependencies, three@0.180.0, three

### Community 49 - "assistant.ts"
Cohesion: 0.22
Nodes (15): Action, actions, difficulty(), exercise(), fractionReply(), interpret(), Journal, makePlan() (+7 more)

### Community 50 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.11
Nodes (16): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+8 more)

### Community 54 - "local-accounts.mjs"
Cohesion: 0.07
Nodes (26): answers, args, mine(), ok(), paper, args, list(), ok() (+18 more)

### Community 55 - "main.py"
Cohesion: 0.09
Nodes (10): guide(), pack(), Query, question(), example(), ExampleRequest, general(), teach() (+2 more)

### Community 56 - "screens/access.tsx"
Cohesion: 0.08
Nodes (28): direct(), EsitSmsModule, inbox, c, device, Access(), device, useStudentAccess() (+20 more)

### Community 57 - "useAssistant"
Cohesion: 0.29
Nodes (10): restore(), Store, useAssistant(), answer(), changeTrial(), choose(), clear(), openReview() (+2 more)

### Community 58 - "README.md"
Cohesion: 0.15
Nodes (10): playwright, checkpoint(), errors, open(), errors, press(), student(), click() (+2 more)

### Community 59 - "Bolutleyici"
Cohesion: 0.15
Nodes (5): Bolutleyici, WhisperSTT, AramaOturumu, Bilesenler, medya()

### Community 60 - "useWorkspace"
Cohesion: 0.25
Nodes (7): teachingExample(), Store, useWorkspace(), edit(), persist(), publish(), suggest()

### Community 61 - "useGames"
Cohesion: 0.31
Nodes (7): useGames(), choose(), play(), reset(), run(), succeed(), visit()

### Community 62 - "screens/studio.tsx"
Cohesion: 0.19
Nodes (13): Shelf, App, Preferences, Card, catalogue, Challenge, learningOverview(), Practice (+5 more)

### Community 63 - "screens/optical-media.ts"
Cohesion: 0.12
Nodes (13): expo-crypto@~58.0.9, expo-file-system@~58.0.18, expo-image-manipulator@~58.0.16, expo-image-picker@~58.0.10, encoder, Local, Info, Sink (+5 more)

### Community 65 - "useOptical"
Cohesion: 0.31
Nodes (6): useOptical(), dispose(), fail(), prepare(), reset(), startScan()

### Community 66 - "view"
Cohesion: 0.40
Nodes (3): Overview(), score(), view()

### Community 67 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+9 more)

### Community 68 - "expo"
Cohesion: 0.25
Nodes (7): expo, name, plugins, scheme, slug, userInterfaceStyle, version

### Community 69 - "app/lab.tsx"
Cohesion: 0.21
Nodes (23): Laboratory(), Scene(), device, Drawing(), Laboratory(), Scene(), Canvas, WorkshopCard() (+15 more)

### Community 70 - "student.tsx"
Cohesion: 0.09
Nodes (36): useStudentAccess(), Account(), c, client, Form(), Props, storage, cache (+28 more)

### Community 71 - "games.ts"
Cohesion: 0.22
Nodes (14): c, Props, Shelf, arrows, Board, directions, GameId, games (+6 more)

### Community 72 - "materials.ts"
Cohesion: 0.05
Nodes (50): c, Layout, speech, MaterialReader(), SourceEditor(), speech, material, topic (+42 more)

### Community 73 - "EşitAI RAG servisi: büyük model (uygulama ve web asistanı)"
Cohesion: 0.29
Nodes (6): EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar, Öğretmenin konu ve soru yüklemesi

### Community 74 - "guvenlik.py"
Cohesion: 0.12
Nodes (16): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), sms_metni(), sms_parca_sayisi() (+8 more)

### Community 75 - "useLearning"
Cohesion: 0.33
Nodes (4): Store, useLearning(), resolve(), save()

### Community 76 - "reader.ts"
Cohesion: 0.23
Nodes (11): Lesson, controls, defaults, description(), english, Flag, flags, Reader (+3 more)

### Community 77 - "src/index.ts"
Cohesion: 0.19
Nodes (13): boot(), createLearningApp(), connect(), start(), sync(), mergeScores(), Screen, State (+5 more)

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.25
Nodes (15): SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla(), test_ilk_mesaj_soru_verir(), test_model_kapaliyken_yedek_cevap() (+7 more)

### Community 80 - "calistir.sh"
Cohesion: 0.29
Nodes (6): ESITAI_MODEL_ADI, ESITAI_MODEL_URL, ESITAI_MODEL_ZAMAN_ASIMI, HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

### Community 81 - "app/knowledge-map.tsx"
Cohesion: 0.12
Nodes (11): client, icons, KnowledgeMap(), MapReview(), store, RadarConsent(), labels, Status (+3 more)

### Community 83 - "Text"
Cohesion: 0.10
Nodes (34): Access(), b(), f(), p(), title(), b(), p(), Library() (+26 more)

### Community 85 - "SmsAsistani"
Cohesion: 0.18
Nodes (7): SmsAsistani, Yanit, SahteRag, test_sms_odev_komutu_rag_ozetini_gonderir(), test_sms_plan_rag_sorusuyla_baslar_ve_yanilgi_kaydedilir(), test_sms_sinif_yoksa_ve_rag_kapaliysa_durmaz(), KapaliModel

### Community 86 - "game-scene.tsx"
Cohesion: 0.07
Nodes (58): covers, GameCanvas(), GameCanvas(), LabCanvas(), FirstFrame(), Viewport(), covers, GameCanvas() (+50 more)

### Community 87 - "web-reader.mjs"
Cohesion: 0.20
Nodes (4): button(), errors, tap(), violations

### Community 88 - "studio-art.ts"
Cohesion: 0.17
Nodes (12): Canvas, Games(), img(), Stage(), gameArt, gameDrawing(), labArt, libraryArt (+4 more)

### Community 89 - "Workshop"
Cohesion: 0.53
Nodes (5): Workshop(), button(), font(), note(), title()

### Community 91 - "materials.py"
Cohesion: 0.14
Nodes (9): convert(), extract(), office(), paragraphs(), pdf(), send(), test_convert(), test_invalid() (+1 more)

### Community 94 - "EsitVideoModule"
Cohesion: 0.29
Nodes (4): EsitVideoModule, AVFoundation, EsitVideo Android ve iOS modül kaydı, ExpoModulesCore

### Community 95 - "ModelHatasi"
Cohesion: 0.24
Nodes (4): ModelHatasi, OpenAIIstemci, _ortam(), test_bos_model_cevabi_yedege_duser()

### Community 96 - "learning.ts"
Cohesion: 0.11
Nodes (35): Button(), Choices(), LearnerProfile(), s, SharedPlans(), size(), Choices(), LearnerProfile() (+27 more)

### Community 98 - "metro.config.js"
Cohesion: 0.40
Nodes (4): config, { getDefaultConfig }, expo@~58.1.4, expo

### Community 99 - "json"
Cohesion: 0.33
Nodes (3): diyalog_denetle(), dosya_denetle(), main()

### Community 104 - "web-booklets.mjs"
Cohesion: 0.08
Nodes (16): files, hash, paths, status, [network], client(), config, signup() (+8 more)

### Community 105 - "baseline.py"
Cohesion: 0.06
Nodes (22): calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Referans, veri_yukle() (+14 more)

### Community 107 - "radar.mjs"
Cohesion: 0.21
Nodes (11): room(), desk(), args, change(), first(), join(), ok(), post (+3 more)

### Community 112 - "mobile/package.json"
Cohesion: 0.05
Nodes (50): dependencies, @esitai/shared@*, expo-asset@~58.0.21, expo-camera@~58.0.15, expo-document-picker@~58.0.5, expo-font@^58.0.12, expo-gl@~58.0.4, @expo-google-fonts/plus-jakarta-sans@^0.4.2 (+42 more)

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 119 - "TelefonAsistani"
Cohesion: 0.23
Nodes (6): Arama, ses_soru_metni(), SesYaniti, TelefonAsistani, test_telefon_odev_evetten_sonra_okunur_ve_rag_sorusu_sorulur(), test_telefonda_ortak_telefona_odev_okunmaz()

## Knowledge Gaps
- **14 isolated node(s):** `ExpoModulesCore`, `AVFoundation`, `expo/tsconfig.base`, `esitai-api`, `HF_HUB_DISABLE_XET` (+9 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 840 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `playwright` connect `README.md` to `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `package.json`, `web-reader.mjs`, `web-booklets.mjs`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **What connects `ExpoModulesCore`, `AVFoundation`, `expo/tsconfig.base` to the rest of the system?**
  _14 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.09246088193456614 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Why does `EşitAI` connect `EşitAI` to `README.md`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `knowledge.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05207835642618251 - nodes in this community are weakly interconnected._