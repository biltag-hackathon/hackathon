# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 247 files · ~164,810 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: (none) 7, .jsonl 5, .xml 2)

## Summary
- 2309 nodes · 5899 edges · 98 communities (78 shown, 20 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 243 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a94a9a4e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- baseline.py
- test_sms_asistani.py
- app/booklets.tsx
- re
- workshop.ts
- student.tsx
- game-scene.tsx
- dependencies
- baglam.py
- test_baglam.py
- scripts
- supabase/README.md
- esitai_rag/servis.py
- veri.py
- Depo
- test_rag.py
- screens/radar.tsx
- 4. Biçim
- telefon_servis.py
- tts.py
- screens/reader.tsx
- RagServisi
- numpy
- assistant.ts
- .baglam
- useLab
- use-lab.ts
- 15.8 Uçtan uca öğrenci ve öğretmen senaryoları
- web-booklets.mjs
- use-materials.ts
- web-classes.mjs
- EşitAI | Ekip yol haritası
- page.tsx
- README.md
- ref_react
- app/courses.tsx
- test_channels.py
- useMapReview
- ses_araclari.py
- package.json
- materials.ts
- screens/lab.tsx
- Bolutleyici
- radar.ts
- channels.py
- booklets.ts
- useSource
- web-screens.mjs
- useWorkspace
- useAssistant
- useGames
- local-accounts.mjs
- main.py
- access.ts
- useDesk
- telefon_parcalari
- llm.py
- EşitAI RAG servisi: büyük model (uygulama ve web asistanı)
- courses.ts
- screens/studio.tsx
- calistir.sh
- useConsent
- kesirler_64582212.md
- Store
- compilerOptions
- Device
- listen
- Text
- Kesirler örnek dosyası DOCX
- evaluation.ts
- Kesirler örnek dosyası PDF
- Kesirler örnek dosyası PPTX
- createLearningApp
- knowledge.ts
- materials.py
- web-reader.mjs
- bookletPDF
- EşitAI
- EsitSmsModule.kt
- screens/booklets.tsx
- learning.ts
- Colab deneme 1: LoRA hattı (36 örnek, T4)
- expo
- radar.mjs
- pathlib
- EsitSmsModule.ts
- mobile/package.json
- mobile/tsconfig.json
- TelefonAsistani
- layout.tsx
- AGENTS.md
- esitai-api

## God Nodes (most connected - your core abstractions)
1. `Text()` - 77 edges
2. `scripts` - 41 edges
3. `Depo` - 36 edges
4. `useLab()` - 32 edges
5. `Student()` - 29 edges
6. `RagServisi` - 28 edges
7. `Student()` - 27 edges
8. `useAssistant()` - 25 edges
9. `useAccess()` - 24 edges
10. `react-native` - 23 edges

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

## Communities (98 total, 20 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.10
Nodes (22): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+14 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.08
Nodes (25): 10. Teknoloji kararları ve paralel geliştirme, 1. Eğitim Erişim Asistanı, 2. Kişiselleştirilmiş Eğitim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar (+17 more)

### Community 2 - "baseline.py"
Cohesion: 0.08
Nodes (19): calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Referans, veri_yukle() (+11 more)

### Community 3 - "test_sms_asistani.py"
Cohesion: 0.09
Nodes (32): gsm7_mi(), sms_parca_sayisi(), Cozum, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir() (+24 more)

### Community 4 - "app/booklets.tsx"
Cohesion: 0.18
Nodes (17): Booklets(), device, Panel(), read(), Review(), codeOf(), outcome(), summary() (+9 more)

### Community 5 - "re"
Cohesion: 0.09
Nodes (20): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), kisalt(), sms_metni(), _soz(), temizle() (+12 more)

### Community 6 - "workshop.ts"
Cohesion: 0.11
Nodes (35): useWorkshop(), filter(), mixAgain(), pour(), remove(), retry(), select(), update() (+27 more)

### Community 7 - "student.tsx"
Cohesion: 0.11
Nodes (22): useStudentAccess(), TeacherPanel(), App(), c, db, Session(), Student(), wash (+14 more)

### Community 8 - "game-scene.tsx"
Cohesion: 0.07
Nodes (59): GameCanvas(), LabCanvas(), FirstFrame(), Viewport(), GameCanvas(), LabCanvas(), Karışım atölyesi kapak görseli, Kütüphane kapak görseli (+51 more)

### Community 9 - "dependencies"
Cohesion: 0.07
Nodes (38): dependencies, @esitai/shared@*, @fontsource-variable/manrope@^5.2.0, @fontsource-variable/plus-jakarta-sans@^5.3.1, idb-keyval@^6.2.2, lucide-react@^1.0.0, next@16.5.3, react@19.3.0 (+30 more)

### Community 10 - "baglam.py"
Cohesion: 0.06
Nodes (11): DosyaEslemesi, kisa_mi(), OgrenciBilgisi, RagIstemci, ModelHatasi, OpenAIIstemci, _ortam(), varsayilan_model() (+3 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.06
Nodes (21): BaglamSaglayici, rag_sorusunu_cevir(), main(), soru_metni(), BellekDeposu, numara_ozeti(), Oturum, SmsAsistani (+13 more)

### Community 12 - "scripts"
Cohesion: 0.05
Nodes (41): scripts, api, build:web, check, db:env, db:setup, db:start, mobile (+33 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.09
Nodes (17): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), Sonuc, soru_ara(), soru_numarasi() (+9 more)

### Community 15 - "veri.py"
Cohesion: 0.11
Nodes (15): varsayilan_servis(), Belge, BgeM3Embedder, anlatim_belgeleri(), bilgi_tabanini_yukle(), BilgiHaritasi, harita_belgeleri(), _jsonl() (+7 more)

### Community 16 - "Depo"
Cohesion: 0.12
Nodes (4): Depo, Odev, _odev(), _ozet()

### Community 17 - "test_rag.py"
Cohesion: 0.05
Nodes (27): arama(), ascii_yap(), kisalt(), parcala(), BozukLLM, _jsonl(), _llm_sunucusu(), SahteLLM (+19 more)

### Community 18 - "screens/radar.tsx"
Cohesion: 0.14
Nodes (25): controls(), b(), bar(), font(), h(), p(), RoomPanel(), s (+17 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 20 - "telefon_servis.py"
Cohesion: 0.13
Nodes (10): asistan_sms(), imza_dogru(), _isle_ve_gonder(), OgrenciGirdi, saglik(), sms_gonder(), SmsGirdi, webhook_sms() (+2 more)

### Community 21 - "tts.py"
Cohesion: 0.14
Nodes (11): EmaTTS, kesir_soz(), konusma_metni(), sayi_soz(), SessizTTS, tts_yukle(), _gonder_http(), main() (+3 more)

### Community 22 - "screens/reader.tsx"
Cohesion: 0.11
Nodes (16): LessonPanel(), p(), Props, ReaderSettings(), s, speaker, ui(), b() (+8 more)

### Community 23 - "RagServisi"
Cohesion: 0.13
Nodes (12): KokHashEmbedder, LLM, Cevap, RagServisi, _tarih_yazisi(), istemci(), ogretmenli_servis(), servis() (+4 more)

### Community 25 - "numpy"
Cohesion: 0.25
Nodes (12): align(), digit_choice(), normalized(), scan(), teacher(), templates(), upload(), jpg() (+4 more)

### Community 26 - "assistant.ts"
Cohesion: 0.12
Nodes (29): Assistant(), icons, Evaluation(), Action, actions, difficulty(), exercise(), fractionReply() (+21 more)

### Community 27 - ".baglam"
Cohesion: 0.17
Nodes (7): KazanimBilgisi, _soru_metni(), test_baglam_ilgi_alanina_uygun_anlatimi_secer(), test_baglam_kazanim_on_kosul_anlatim_ornek_ve_yanilgi_getirir(), test_baglam_sadece_kendi_sinifinin_odevini_ekler(), test_baglam_ust_sinif_icerigini_getirmez(), test_soru_yanilgiyi_dile_getirirse_yanilgi_dogrudan_gelir()

### Community 28 - "useLab"
Cohesion: 0.18
Nodes (14): start(), same(), useLab(), answer(), changeSetting(), download(), help(), navigate() (+6 more)

### Community 29 - "use-lab.ts"
Cohesion: 0.12
Nodes (31): Axis, comparison(), Control, decimal(), Experiment, finish(), guidance(), ids (+23 more)

### Community 30 - "15.8 Uçtan uca öğrenci ve öğretmen senaryoları"
Cohesion: 0.26
Nodes (11): account(), login(), email(), id, ios(), see(), tap(), errors (+3 more)

### Community 31 - "web-booklets.mjs"
Cohesion: 0.20
Nodes (4): [network], dir, errors, panel()

### Community 32 - "use-materials.ts"
Cohesion: 0.16
Nodes (12): c, Layout, speech, MaterialReader(), SourceEditor(), speech, formats, variants (+4 more)

### Community 33 - "web-classes.mjs"
Cohesion: 0.11
Nodes (12): files, hash, paths, status, client(), config, signup(), env (+4 more)

### Community 34 - "EşitAI | Ekip yol haritası"
Cohesion: 0.10
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 35 - "page.tsx"
Cohesion: 0.10
Nodes (26): Access(), useStudentAccess(), Assistant, Classrooms, Home(), img(), KnowledgeMap, Laboratory (+18 more)

### Community 36 - "README.md"
Cohesion: 0.10
Nodes (14): playwright@^1.58.0, Manrope yazı tipi lisansı, art, cover, levels, sectors, svg(), playwright (+6 more)

### Community 37 - "ref_react"
Cohesion: 0.10
Nodes (26): Account(), c, Form(), Props, storage, cache, Classrooms(), s (+18 more)

### Community 38 - "app/courses.tsx"
Cohesion: 0.15
Nodes (12): cache, Courses(), Library(), MaterialReader, Props, SourceEditor, blank(), CourseCache (+4 more)

### Community 39 - "test_channels.py"
Cohesion: 0.16
Nodes (12): call(), pin(), send(), setup(), sync(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts(), test_invalid_telephony_setup_disables_channel() (+4 more)

### Community 41 - "ses_araclari.py"
Cohesion: 0.22
Nodes (7): mulaw_coz(), mulaw_kodla(), wav_oku(), wav_yaz(), yeniden_ornekle(), main(), dinle()

### Community 42 - "package.json"
Cohesion: 0.13
Nodes (21): dependencies, three@0.180.0, devDependencies, axe-core@^4.14.1, prettier@^3.6.0, supabase@^3.7.0, tsx@^4.20.0, @types/react@~19.3.0 (+13 more)

### Community 43 - "materials.ts"
Cohesion: 0.21
Nodes (15): material, topic, Scores, activities, Extraction, fractionIndex(), ignore, instructions (+7 more)

### Community 44 - "screens/lab.tsx"
Cohesion: 0.07
Nodes (54): config, { getDefaultConfig }, covers, GameCanvas(), LabCanvas(), useTurntable(), device, Laboratory() (+46 more)

### Community 45 - "Bolutleyici"
Cohesion: 0.15
Nodes (5): Bolutleyici, WhisperSTT, AramaOturumu, Bilesenler, medya()

### Community 46 - "radar.ts"
Cohesion: 0.12
Nodes (28): room(), Access, basic(), constrained(), details(), Field, gaps(), matches() (+20 more)

### Community 47 - "channels.py"
Cohesion: 0.09
Nodes (39): access_reply(), blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event() (+31 more)

### Community 48 - "booklets.ts"
Cohesion: 0.23
Nodes (11): b, p, Book, Draft, exercises(), notes, propose(), Pupil (+3 more)

### Community 49 - "useSource"
Cohesion: 0.19
Nodes (10): draftFrom(), extractFile(), sectionsFor(), sentences(), SourceFile, useSource(), load(), prepare() (+2 more)

### Community 50 - "web-screens.mjs"
Cohesion: 0.33
Nodes (5): errors, inspect(), layout(), screens, sizes

### Community 51 - "useWorkspace"
Cohesion: 0.25
Nodes (7): teachingExample(), Store, useWorkspace(), edit(), persist(), publish(), suggest()

### Community 52 - "useAssistant"
Cohesion: 0.31
Nodes (9): Store, useAssistant(), answer(), changeTrial(), choose(), clear(), openReview(), send() (+1 more)

### Community 53 - "useGames"
Cohesion: 0.31
Nodes (7): useGames(), choose(), play(), reset(), run(), succeed(), visit()

### Community 54 - "local-accounts.mjs"
Cohesion: 0.07
Nodes (26): answers, args, mine(), ok(), paper, args, list(), ok() (+18 more)

### Community 55 - "main.py"
Cohesion: 0.14
Nodes (10): guide(), pack(), Query, question(), example(), ExampleRequest, general(), teach() (+2 more)

### Community 56 - "access.ts"
Cohesion: 0.06
Nodes (40): device, dependencies, base64-js@^1.5.1, pdf-lib@^1.17.1, @pdf-lib/fontkit@^1.1.1, @supabase/supabase-js@^2.120.1, three@0.180.0, tweetnacl@^1.0.3 (+32 more)

### Community 58 - "telefon_parcalari"
Cohesion: 0.25
Nodes (4): AkisSeyreltici, _alcak_geciren(), _seviye(), telefon_parcalari()

### Community 60 - "EşitAI RAG servisi: büyük model (uygulama ve web asistanı)"
Cohesion: 0.29
Nodes (6): EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar, Öğretmenin konu ve soru yüklemesi

### Community 61 - "courses.ts"
Cohesion: 0.29
Nodes (6): Course, Library, Mode, Room, Material, Topic

### Community 62 - "screens/studio.tsx"
Cohesion: 0.06
Nodes (53): c, Games(), Props, Shelf, Canvas, Games(), img(), Shelf (+45 more)

### Community 63 - "calistir.sh"
Cohesion: 0.29
Nodes (6): ESITAI_MODEL_ADI, ESITAI_MODEL_URL, ESITAI_MODEL_ZAMAN_ASIMI, HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

### Community 67 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+9 more)

### Community 69 - "listen"
Cohesion: 1.00
Nodes (3): listen(), fail(), next()

### Community 70 - "Text"
Cohesion: 0.06
Nodes (55): direct(), inbox, Access(), b(), f(), p(), title(), c (+47 more)

### Community 72 - "evaluation.ts"
Cohesion: 0.21
Nodes (21): fresh(), mark(), pair(), prefs, Answer, begin(), correct(), delay (+13 more)

### Community 76 - "createLearningApp"
Cohesion: 0.23
Nodes (12): boot(), createLearningApp(), connect(), start(), sync(), mergeScores(), validChecks(), blankPractice() (+4 more)

### Community 81 - "knowledge.ts"
Cohesion: 0.09
Nodes (26): icons, KnowledgeMap(), store, RadarConsent(), add(), AccessEvent, analyze(), add() (+18 more)

### Community 84 - "materials.py"
Cohesion: 0.14
Nodes (9): convert(), extract(), office(), paragraphs(), pdf(), send(), test_convert(), test_invalid() (+1 more)

### Community 87 - "web-reader.mjs"
Cohesion: 0.18
Nodes (5): key(), button(), errors, tap(), violations

### Community 88 - "bookletPDF"
Cohesion: 0.53
Nodes (6): Örnek kitapçık ve yanıt sayfası, bookletPDF(), box(), paragraph(), text(), title()

### Community 91 - "EşitAI"
Cohesion: 0.04
Nodes (45): Android SMS geçidi, Ağ ve eşitleme ölçümleri, Belge servisi ve çevrimdışı kullanım, Bilgi haritasını paylaşma, Cihazsız eğitim ve çalışma kitapçıkları, Deney defteri ve paylaşım, Deneyler ve ölçümler, Ders, konu ve sınıfa atama (+37 more)

### Community 95 - "screens/booklets.tsx"
Cohesion: 0.26
Nodes (10): Booklets(), device, Panel(), pick(), Props, Review(), s, ui() (+2 more)

### Community 96 - "learning.ts"
Cohesion: 0.09
Nodes (38): Button(), Choices(), LearnerProfile(), s, SharedPlans(), size(), MapReview(), Choices() (+30 more)

### Community 105 - "Colab deneme 1: LoRA hattı (36 örnek, T4)"
Cohesion: 0.11
Nodes (15): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+7 more)

### Community 106 - "expo"
Cohesion: 0.25
Nodes (7): expo, name, plugins, scheme, slug, userInterfaceStyle, version

### Community 107 - "radar.mjs"
Cohesion: 0.29
Nodes (8): args, change(), first(), join(), ok(), post, read(), settings

### Community 109 - "pathlib"
Cohesion: 0.12
Nodes (6): diyalog_denetle(), dosya_denetle(), main(), baglam_paketi(), mesajlari_hazirla(), egitim_konusmalari()

### Community 112 - "mobile/package.json"
Cohesion: 0.06
Nodes (48): dependencies, @esitai/shared@*, expo@~58.1.4, expo-asset@~58.0.21, expo-crypto@~58.0.9, expo-document-picker@~58.0.5, expo-file-system@~58.0.18, expo-font@^58.0.12 (+40 more)

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 119 - "TelefonAsistani"
Cohesion: 0.21
Nodes (7): Arama, ses_soru_metni(), SesYaniti, TelefonAsistani, Telefon asistanı (10.3, 10.4, 10.5), test_telefon_odev_evetten_sonra_okunur_ve_rag_sorusu_sorulur(), test_telefonda_ortak_telefona_odev_okunmaz()

## Knowledge Gaps
- **12 isolated node(s):** `expo/tsconfig.base`, `esitai-api`, `HF_HUB_DISABLE_XET`, `NO_PROXY`, `ESITAI_MODEL_URL` (+7 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 769 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `playwright` connect `README.md` to `15.8 Uçtan uca öğrenci ve öğretmen senaryoları`, `web-classes.mjs`, `package.json`, `web-reader.mjs`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **What connects `expo/tsconfig.base`, `esitai-api`, `HF_HUB_DISABLE_XET` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.0960960960960961 - nodes in this community are weakly interconnected._
- **Why does `Text()` connect `Text` to `student.tsx`, `screens/radar.tsx`, `screens/reader.tsx`, `use-materials.ts`, `ref_react`, `screens/lab.tsx`, `screens/studio.tsx`, `screens/booklets.tsx`, `learning.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Should `baseline.py` be split into smaller, more focused modules?**
  _Cohesion score 0.08108108108108109 - nodes in this community are weakly interconnected._