# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 291 files · ~248,320 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 27 file(s) not represented in the graph (top: .jsonl 8, (none) 7, .xml 3)

## Summary
- 2641 nodes · 6380 edges · 116 communities (93 shown, 23 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 226 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f5b9eb8c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- screens/booklets.tsx
- test_telefon.py
- knowledge.ts
- telefon_asistani.py
- workshop.ts
- EsitSmsModule.kt
- optical.ts
- web/package.json
- sms_asistani.py
- test_baglam.py
- scripts
- supabase/README.md
- esitai_rag/servis.py
- veri.py
- Depo
- test_rag.py
- dependencies
- 4. Biçim
- asistan/servis.py
- Uretici
- hashlib
- RagServisi
- kesir_veri_uret.py
- app/lab.tsx
- use-assistant.ts
- Baglam
- ref_node_assert
- use-lab.ts
- browser-accounts.mjs
- access.py
- screens/optical.tsx
- EşitAI
- assistant.ts
- account.ts
- art.ts
- paper.py
- AGENTS.md
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- test_channels.py
- kesir
- devDependencies
- web-screens.mjs
- screens/workshop.tsx
- tts.py
- radar.ts
- channels.py
- package.json
- ondalik
- EsitVideoModule.kt
- json
- local-accounts.mjs
- main.py
- screens/access.tsx
- shared/package.json
- v1_hazirla.py
- studio-art.ts
- use-optical.ts
- dependencies
- page.tsx
- tanilama_ve_ayrim.py
- 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)
- useLibrary
- app/optical.tsx
- compilerOptions
- app/studio.tsx
- student.tsx
- games.ts
- lab.py
- useGames
- guvenlik.py
- 1.7 | Türkçe veri kaynakları
- src/index.ts
- use-library.ts
- web-booklets.mjs
- test_sms_asistani.py
- expo
- KnowledgeMap
- BENIOKU.md
- materials.ts
- Kesirler örnek dosyası DOCX
- SmsAsistani
- ref_react
- web-reader.mjs
- useOptical
- tanilama_puanla.py
- materials.py
- 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)
- EsitVideoModule.swift
- cevap_kontrol.py
- screens/learner.tsx
- Listener
- v1_soru_bankasi.py
- EşitAI veri v1 — sürüm notu
- web-booklets.mjs
- baseline.py
- radar.mjs
- OpticalCamera
- reader.ts
- ses_kayit_listesi.md
- Kesirler örnek dosyası PDF
- mobile/tsconfig.json
- Kesirler örnek dosyası PPTX
- iOS sınıf oluşturma ve kodla katılım
- iOS ders oluşturma ve atanan konu testi
- iOS öğrenci profili eşitleme testi
- esitai-api

## God Nodes (most connected - your core abstractions)
1. `Uretici` - 76 edges
2. `scripts` - 42 edges
3. `Student()` - 35 edges
4. `Depo` - 35 edges
5. `Student()` - 30 edges
6. `RagServisi` - 28 edges
7. `Text()` - 27 edges
8. `useAssistant()` - 24 edges
9. `useLab()` - 23 edges
10. `react-native` - 23 edges

## Surprising Connections (you probably didn't know these)
- `4.7 `genel/profiller.jsonl` (tamamen sentetik)` --references--> `sms()`  [INFERRED]
  ai/VERI_ISTEGI_GENEL_ASISTAN.md → backend/channels.py
- `Puanlama kuralları` --references--> `esdeger_mi()`  [INFERRED]
  veri/demo/README.md → veri/araclar/cevap_kontrol.py
- `Henüz yok` --references--> `Depo`  [INFERRED]
  ai/rag/README.md → ai/rag/esitai_rag/depo.py
- `desk()` --indirect_call--> `room()`  [INFERRED]
  tests/booklets.mjs → packages/shared/radar.test.ts
- `share()` --indirect_call--> `room()`  [INFERRED]
  tests/radar.mjs → packages/shared/radar.test.ts

## Import Cycles
- None detected.

## Communities (116 total, 23 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.06
Nodes (27): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+19 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (22): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+14 more)

### Community 2 - "screens/booklets.tsx"
Cohesion: 0.11
Nodes (33): Booklets(), device, Panel(), pick(), Props, Review(), s, ui() (+25 more)

### Community 3 - "test_telefon.py"
Cohesion: 0.16
Nodes (14): Cozum, SahteModel, asistan(), _konusma_cerceveleri(), _konusmayi_al(), SahteSTT, test_duyulamayinca_iki_denemede_kapatir(), test_karsilama_evet_soru_sorar() (+6 more)

### Community 4 - "knowledge.ts"
Cohesion: 0.08
Nodes (36): KnowledgeMap(), focus(), Örnek kitapçık ve yanıt sayfası, b, p, add(), Manrope yazı tipi lisansı, pupil() (+28 more)

### Community 5 - "telefon_asistani.py"
Cohesion: 0.09
Nodes (15): degerlendir(), Degerlendirme, katla(), kesir_bul(), _ortak(), sadele(), _sayilastir(), _soz_sayi() (+7 more)

### Community 6 - "workshop.ts"
Cohesion: 0.14
Nodes (28): add(), benchDrawing(), repeat(), star(), svg(), blend(), Contents, doses() (+20 more)

### Community 8 - "optical.ts"
Cohesion: 0.16
Nodes (17): capture(), fixture(), source(), crc(), crcTable, density, Equation, Ext (+9 more)

### Community 9 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @esitai/shared, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react (+30 more)

### Community 10 - "sms_asistani.py"
Cohesion: 0.11
Nodes (7): _env_dosyasi(), OpenAIIstemci, _ortam(), _ortam_anahtar(), varsayilan_model(), YerelGGUF, soru_bankasi_yukle()

### Community 11 - "test_baglam.py"
Cohesion: 0.07
Nodes (16): BaglamSaglayici, DosyaEslemesi, OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, aciklama(), y_kodu(), SahteRag (+8 more)

### Community 12 - "scripts"
Cohesion: 0.05
Nodes (42): scripts, api, build:web, check, db:env, db:setup, db:start, mobile (+34 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.10
Nodes (19): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), Sonuc, soru_ara(), soru_numarasi() (+11 more)

### Community 15 - "veri.py"
Cohesion: 0.12
Nodes (15): Belge, _ozet(), anlatim_belgeleri(), bilgi_tabanini_yukle(), BilgiHaritasi, harita_belgeleri(), _jsonl(), main() (+7 more)

### Community 16 - "Depo"
Cohesion: 0.13
Nodes (5): Depo, KokHashEmbedder, test_kaynak_yoksa_kibar_cevap(), test_llmsiz_ozet_sablonu_turkce_kalir(), test_suresi_gecen_odev_aktif_aramada_cikmaz()

### Community 17 - "test_rag.py"
Cohesion: 0.05
Nodes (24): ascii_yap(), kisalt(), parcala(), BozukLLM, istemci(), _jsonl(), _llm_sunucusu(), ogretmenli_servis() (+16 more)

### Community 18 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, base64-js, mediabunny, @noble/hashes, pdf-lib, @pdf-lib/fontkit, qrcode, @supabase/supabase-js (+3 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (17): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez), 4.5 `genel/anlatimlar.jsonl` (+9 more)

### Community 20 - "asistan/servis.py"
Cohesion: 0.21
Nodes (8): asistan_sms(), imza_dogru(), _isle_ve_gonder(), OgrenciGirdi, saglik(), sms_gonder(), SmsGirdi, webhook_sms()

### Community 21 - "Uretici"
Cohesion: 0.09
Nodes (3): ascii_sms(), ham(), Uretici

### Community 22 - "hashlib"
Cohesion: 0.23
Nodes (7): cevapla(), kagit(), main(), oneriler(), rng_for(), yaz(), zor_durum()

### Community 23 - "RagServisi"
Cohesion: 0.18
Nodes (5): Odev, LLM, RagServisi, _tarih_yazisi(), 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`

### Community 24 - "kesir_veri_uret.py"
Cohesion: 0.12
Nodes (18): deger_oku(), _devirli(), duzle(), esdeger_mi(), acik_uclu_ekle(), cevap_bicimi(), deger(), dogrula() (+10 more)

### Community 25 - "app/lab.tsx"
Cohesion: 0.15
Nodes (26): Laboratory(), Scene(), useTurntable(), device, Drawing(), Laboratory(), Scene(), comparison() (+18 more)

### Community 26 - "use-assistant.ts"
Cohesion: 0.18
Nodes (16): Assistant(), send(), c, Evaluation(), Assistant(), icons, Evaluation(), levels (+8 more)

### Community 27 - "Baglam"
Cohesion: 0.09
Nodes (13): Baglam, _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar, Öğretmenin konu ve soru yüklemesi (+5 more)

### Community 28 - "ref_node_assert"
Cohesion: 0.14
Nodes (8): playwright, checkpoint(), errors, open(), errors, press(), student(), Bilgi haritası: öğretmen onay listesi

### Community 29 - "use-lab.ts"
Cohesion: 0.09
Nodes (44): Axis, Control, Experiment, finish(), guidance(), ids, instruction(), Issue (+36 more)

### Community 30 - "browser-accounts.mjs"
Cohesion: 0.21
Nodes (14): account(), login(), email(), id, ios(), see(), tap(), errors (+6 more)

### Community 31 - "access.py"
Cohesion: 0.11
Nodes (16): access_reply(), disable(), Input, local_auth(), model_lesson(), require_role(), Schedule, signer() (+8 more)

### Community 32 - "screens/optical.tsx"
Cohesion: 0.07
Nodes (28): @esitai/shared, react, @react-three/fiber, three, main, name, private, scripts (+20 more)

### Community 33 - "EşitAI"
Cohesion: 0.04
Nodes (47): Android SMS geçidi, Ağ ve eşitleme ölçümleri, Belge servisi ve çevrimdışı kullanım, Bilgi haritasını paylaşma, Cihazsız eğitim ve çalışma kitapçıkları, Deney defteri ve paylaşım, Deneyler ve ölçümler, Ders, konu ve sınıfa atama (+39 more)

### Community 34 - "assistant.ts"
Cohesion: 0.11
Nodes (47): fresh(), mark(), pair(), prefs, Action, actions, difficulty(), exercise() (+39 more)

### Community 35 - "account.ts"
Cohesion: 0.09
Nodes (36): c, client, Form(), Props, cache, Classrooms(), s, cache (+28 more)

### Community 36 - "art.ts"
Cohesion: 0.15
Nodes (7): metadata, art, cover, levels, mark, sectors, svg()

### Community 37 - "paper.py"
Cohesion: 0.17
Nodes (12): align(), digit_choice(), normalized(), scan(), teacher(), templates(), upload(), jpg() (+4 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.08
Nodes (25): 10. Teknoloji kararları ve paralel geliştirme, 1. Eğitim Erişim Asistanı, 2. Kişiselleştirilmiş Eğitim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar (+17 more)

### Community 40 - "test_channels.py"
Cohesion: 0.17
Nodes (12): call(), pin(), send(), setup(), sync(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts(), test_invalid_telephony_setup_disables_channel() (+4 more)

### Community 41 - "kesir"
Cohesion: 0.15
Nodes (5): Kayıt alanları, devirli(), _fr(), kesir(), yuzde()

### Community 42 - "devDependencies"
Cohesion: 0.20
Nodes (10): devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode, @types/react (+2 more)

### Community 43 - "web-screens.mjs"
Cohesion: 0.33
Nodes (5): errors, inspect(), layout(), screens, sizes

### Community 44 - "screens/workshop.tsx"
Cohesion: 0.16
Nodes (25): LabCanvas(), useTurntable(), s, Stage(), Workshop(), WorkshopCard(), button(), Stage() (+17 more)

### Community 45 - "tts.py"
Cohesion: 0.05
Nodes (25): AkisSeyreltici, _alcak_geciren(), Bolutleyici, mulaw_coz(), mulaw_kodla(), wav_oku(), wav_yaz(), yeniden_ornekle() (+17 more)

### Community 46 - "radar.ts"
Cohesion: 0.08
Nodes (66): controls(), b(), bar(), h(), p(), RadarConsent(), RoomPanel(), s (+58 more)

### Community 47 - "channels.py"
Cohesion: 0.12
Nodes (29): blocked(), consent(), enabled(), enqueue(), exchange(), get_event(), latest(), normalize() (+21 more)

### Community 48 - "package.json"
Cohesion: 0.13
Nodes (14): dependencies, three, three, name, private, workspaces, axe-core, prettier (+6 more)

### Community 50 - "ondalik"
Cohesion: 0.12
Nodes (4): ek(), ondalik(), _son_sozcuk(), sonlu_mu()

### Community 53 - "json"
Cohesion: 0.09
Nodes (9): dosya_denetle(), main(), baglam_paketi(), mesajlari_hazirla(), bolum_var(), egitim_konusmalari(), kayitlari_yukle(), kontrol() (+1 more)

### Community 54 - "local-accounts.mjs"
Cohesion: 0.07
Nodes (28): answers, args, desk(), mine(), ok(), paper, args, list() (+20 more)

### Community 55 - "main.py"
Cohesion: 0.16
Nodes (11): example(), ExampleRequest, general(), teach(), TeachingRequest, TeachingResponse, transport(), Fake (+3 more)

### Community 56 - "screens/access.tsx"
Cohesion: 0.08
Nodes (33): config, { getDefaultConfig }, direct(), EsitSmsModule, inbox, Access(), c, device (+25 more)

### Community 57 - "shared/package.json"
Cohesion: 0.15
Nodes (12): react, three, main, name, peerDependencies, react, private, version (+4 more)

### Community 58 - "v1_hazirla.py"
Cohesion: 0.29
Nodes (9): bol(), cumle_sayisi(), denetle(), main(), oku(), ozet(), surum_yaz(), kayitlar() (+1 more)

### Community 59 - "studio-art.ts"
Cohesion: 0.18
Nodes (11): palette, book(), gameArt, gameDrawing(), labArt, libraryArt, repeat(), star() (+3 more)

### Community 60 - "use-optical.ts"
Cohesion: 0.16
Nodes (16): Local, media(), nativePrepare(), Config, broadcast(), tick(), drawCodes(), Pixels (+8 more)

### Community 61 - "dependencies"
Cohesion: 0.07
Nodes (30): dependencies, @esitai/shared, expo, expo-asset, expo-camera, expo-crypto, expo-document-picker, expo-file-system (+22 more)

### Community 62 - "page.tsx"
Cohesion: 0.09
Nodes (33): useStudentAccess(), Account(), client, Courses(), learnerStore, icons, MapReview(), store (+25 more)

### Community 63 - "tanilama_ve_ayrim.py"
Cohesion: 0.27
Nodes (8): ayrim_uygula(), _ciftler(), _kod_sira(), _madde(), _sira(), tanilama_uret(), uygula(), _uygun()

### Community 64 - "1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)"
Cohesion: 0.14
Nodes (13): 0.2'de eklenen yanılgı kodları, 0.3'te neler değişti, 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf), Bulunan sorun: Matematik.ai'de 6. sınıf kodları, Kaynaklar, Küme ayrımı, Nasıl doğrulandı, Sonraki adımlar (+5 more)

### Community 65 - "useLibrary"
Cohesion: 0.18
Nodes (3): useLibrary(), comparable(), fits()

### Community 66 - "app/optical.tsx"
Cohesion: 0.15
Nodes (16): reader(), source(), WebMedia, webPrepare(), webSink(), Optical(), reset(), Optical (+8 more)

### Community 67 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+9 more)

### Community 69 - "app/studio.tsx"
Cohesion: 0.36
Nodes (8): useGraphics(), Canvas, Games(), img(), Overview(), Shelf, Stage(), learningOverview()

### Community 70 - "student.tsx"
Cohesion: 0.10
Nodes (36): useStudentAccess(), Account(), storage, Courses(), covers, App(), c, db (+28 more)

### Community 71 - "games.ts"
Cohesion: 0.31
Nodes (10): arrows, Board, directions, GameId, games, move(), puzzle(), rounds (+2 more)

### Community 72 - "lab.py"
Cohesion: 0.24
Nodes (4): guide(), pack(), Query, question()

### Community 73 - "useGames"
Cohesion: 0.48
Nodes (7): useGames(), choose(), play(), reset(), run(), succeed(), visit()

### Community 74 - "guvenlik.py"
Cohesion: 0.13
Nodes (17): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), sms_metni(), sms_parca_sayisi() (+9 more)

### Community 75 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.12
Nodes (14): 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi, Sonraki görevler için notlar (+6 more)

### Community 76 - "src/index.ts"
Cohesion: 0.15
Nodes (23): boot(), createLearningApp(), connect(), start(), sync(), mergeScores(), score(), Scores (+15 more)

### Community 77 - "use-library.ts"
Cohesion: 0.12
Nodes (22): Course, coursesFor(), curriculum, gradeLevel(), grades, Item, [M, F, T, E, S, K, H, I], plan (+14 more)

### Community 78 - "web-booklets.mjs"
Cohesion: 0.33
Nodes (3): dir, errors, panel()

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.20
Nodes (16): ModelHatasi, KapaliModel, _soruya_getir(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_bos_model_cevabi_yedege_duser(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla(), test_ilk_mesaj_soru_verir() (+8 more)

### Community 80 - "expo"
Cohesion: 0.25
Nodes (7): expo, name, plugins, scheme, slug, userInterfaceStyle, version

### Community 81 - "KnowledgeMap"
Cohesion: 0.60
Nodes (5): button(), font(), KnowledgeMap(), MapReview(), iOS kişisel bilgi haritası testi

### Community 83 - "materials.ts"
Cohesion: 0.05
Nodes (60): Library(), c, elements(), Layout, MaterialReader(), move(), SourceEditor(), speech (+52 more)

### Community 85 - "SmsAsistani"
Cohesion: 0.09
Nodes (6): main(), BellekDeposu, numara_ozeti(), Oturum, SmsAsistani, Yanit

### Community 86 - "ref_react"
Cohesion: 0.05
Nodes (47): GameCanvas(), Viewport(), covers, Canvas, Canvas, Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli (+39 more)

### Community 87 - "web-reader.mjs"
Cohesion: 0.20
Nodes (4): button(), errors, tap(), violations

### Community 88 - "useOptical"
Cohesion: 0.22
Nodes (13): nativeSink(), Optical(), pick(), reset(), save(), eta(), useOptical(), change() (+5 more)

### Community 89 - "tanilama_puanla.py"
Cohesion: 0.14
Nodes (11): durum(), puanla(), soru_degerlendir(), Akış, Dosyalar, Ekipten gereken, Kâğıt okuma çıktısı, Puanlama kuralları (+3 more)

### Community 91 - "materials.py"
Cohesion: 0.14
Nodes (9): convert(), extract(), office(), paragraphs(), pdf(), send(), test_convert(), test_invalid() (+1 more)

### Community 93 - "7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)"
Cohesion: 0.29
Nodes (7): 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf), 7.1 | Öğrenme çıktıları, 7.2 | Ön koşullar, Ekip için notlar, Harita, Kaynak, Sonraki adımlar

### Community 94 - "EsitVideoModule.swift"
Cohesion: 0.29
Nodes (4): EsitVideoModule, AVFoundation, EsitVideo Android ve iOS modül kaydı, ExpoModulesCore

### Community 95 - "cevap_kontrol.py"
Cohesion: 0.17
Nodes (6): _bulunma(), kesir_soz(), _payda_eki(), sayi_soz(), _sozcuk_deger(), _tam_sayi_sozcuk()

### Community 96 - "screens/learner.tsx"
Cohesion: 0.13
Nodes (36): Choices(), LearnerProfile(), s, SharedPlans(), Choices(), LearnerProfile(), SharedPlans(), outcome() (+28 more)

### Community 99 - "v1_soru_bankasi.py"
Cohesion: 0.11
Nodes (15): anlam(), bolunmus(), butunden(), cikar(), deger(), denetle(), denk(), k() (+7 more)

### Community 102 - "EşitAI veri v1 — sürüm notu"
Cohesion: 0.40
Nodes (5): Bilinen eksikler, Dosyalar, Düzeltme yaparken, EşitAI veri v1 — sürüm notu, İçerik

### Community 104 - "web-booklets.mjs"
Cohesion: 0.10
Nodes (14): files, hash, paths, status, [network], client(), config, rpc() (+6 more)

### Community 105 - "baseline.py"
Cohesion: 0.05
Nodes (31): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, calistir(), HF, İnce ayar sonrası hedef (10.19), LlamaCpp, main(), oku() (+23 more)

### Community 107 - "radar.mjs"
Cohesion: 0.27
Nodes (10): args, change(), deny(), first(), join(), ok(), post, read() (+2 more)

### Community 112 - "reader.ts"
Cohesion: 0.09
Nodes (29): LessonPanel(), Props, ReaderSettings(), s, speaker, ui(), b(), Lesson (+21 more)

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

## Knowledge Gaps
- **56 isolated node(s):** `RAG servis bağımlılıkları`, `@esitai/shared`, `react`, `@react-three/fiber`, `three` (+51 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 983 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `EşitAI` connect `EşitAI` to `ref_node_assert`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **What connects `RAG servis bağımlılıkları`, `@esitai/shared`, `react` to the rest of the system?**
  _56 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.06077694235588972 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `dependencies` to `screens/optical.tsx`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Why does `Uretici` connect `Uretici` to `kesir_veri_uret.py`, `kesir`, `ondalik`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Should `screens/booklets.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11261261261261261 - nodes in this community are weakly interconnected._