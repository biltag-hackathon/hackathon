# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 294 files · ~250,579 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 34 file(s) not represented in the graph (top: .jsonl 15, (none) 7, .xml 3)

## Summary
- 2654 nodes · 6310 edges · 125 communities (100 shown, 25 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 237 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5fbab5fa`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- knowledge.ts
- test_telefon.py
- screens/booklets.tsx
- on_kontrol.py
- workshop.ts
- EsitSmsModule.kt
- optical.ts
- web/package.json
- model_istemci.py
- test_baglam.py
- scripts
- supabase/README.md
- esitai_rag/servis.py
- Depo
- KnowledgeMap
- test_rag.py
- dependencies
- 4. Biçim
- asistan/servis.py
- Uretici
- demo_uret.py
- RagServisi
- kesir_veri_uret.py
- screens/lab.tsx
- Depo
- Baglam
- ref_node_assert
- use-lab.ts
- browser-accounts.mjs
- radar.ts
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
- app/workshop.tsx
- tts.py
- controls
- channels.py
- package.json
- ondalik
- EsitVideoModule.kt
- json
- local-accounts.mjs
- main.py
- screens/access.tsx
- shared/package.json
- web-workshop.mjs
- page.tsx
- games.ts
- dependencies
- src/index.ts
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)
- baseline.py
- app/optical.tsx
- compilerOptions
- screens/reader.tsx
- EsitAI-Ekip-Yol-Haritasi.md
- student.tsx
- screens/studio.tsx
- materials.ts
- v1_hazirla.py
- guvenlik.py
- 1.7 | Türkçe veri kaynakları
- src/index.ts
- library.ts
- optical-display.ts
- test_sms_asistani.py
- expo
- skill-maps.mjs
- json
- os
- Kesirler örnek dosyası DOCX
- SmsAsistani
- ref_react
- web-reader.mjs
- useOptical
- web-classes.mjs
- Sanal laboratuvar
- materials.py
- esitai_rag/llm.py
- 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)
- EsitVideoModule.swift
- cevap_kontrol.py
- screens/learner.tsx
- Listener
- expo
- v1_soru_bankasi.py
- Eğitim erişim asistanı
- Test ve optimizasyon
- EşitAI veri v1 — sürüm notu
- Oturum
- web-booklets.mjs
- Erişilebilir eğitim
- Kurulum
- courses.mjs
- courses.ts
- OpticalCamera
- booklets.mjs
- ses_kayit_listesi.md
- Kesirler örnek dosyası PDF
- mobile/tsconfig.json
- TelefonAsistani
- Kesirler örnek dosyası PPTX
- iOS sınıf oluşturma ve kodla katılım
- iOS ders oluşturma ve atanan konu testi
- iOS öğrenci profili eşitleme testi
- calistir.sh
- esitai-api

## God Nodes (most connected - your core abstractions)
1. `Uretici` - 76 edges
2. `scripts` - 42 edges
3. `Depo` - 35 edges
4. `RagServisi` - 28 edges
5. `sms()` - 27 edges
6. `useAssistant()` - 24 edges
7. `useLab()` - 23 edges
8. `react-native` - 23 edges
9. `SmsAsistani` - 22 edges
10. `ham()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `4.7 `genel/profiller.jsonl` (tamamen sentetik)` --references--> `sms()`  [INFERRED]
  ai/VERI_ISTEGI_GENEL_ASISTAN.md → backend/channels.py
- `Genel asistan servisi` --references--> `parts()`  [INFERRED]
  README.md → packages/shared/src/workshop.ts
- `Servis sözleşmeleri` --references--> `parts()`  [INFERRED]
  README.md → packages/shared/src/workshop.ts
- `Kayıt alanları` --references--> `sms()`  [INFERRED]
  veri/1.9-ders-soru-ornekleri.md → backend/channels.py
- `Puanlama kuralları` --references--> `sms()`  [INFERRED]
  veri/demo/README.md → backend/channels.py

## Import Cycles
- None detected.

## Communities (125 total, 25 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.11
Nodes (22): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+14 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (22): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+14 more)

### Community 2 - "knowledge.ts"
Cohesion: 0.10
Nodes (28): icons, KnowledgeMap(), focus(), MapReview(), store, KnowledgeMap, add(), AccessEvent (+20 more)

### Community 3 - "test_telefon.py"
Cohesion: 0.18
Nodes (13): Cozum, asistan(), _konusma_cerceveleri(), _konusmayi_al(), SahteSTT, test_duyulamayinca_iki_denemede_kapatir(), test_karsilama_evet_soru_sorar(), test_ortak_telefonda_icerik_ve_kisisel_bilgi_yok() (+5 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.08
Nodes (49): Booklets(), device, Panel(), pick(), Props, Review(), s, ui() (+41 more)

### Community 5 - "on_kontrol.py"
Cohesion: 0.16
Nodes (10): degerlendir(), Degerlendirme, katla(), kesir_bul(), _ortak(), sadele(), _sayilastir(), _soz_sayi() (+2 more)

### Community 6 - "workshop.ts"
Cohesion: 0.14
Nodes (34): Workshop(), Workshop(), useWorkshop(), filter(), pour(), remove(), select(), update() (+26 more)

### Community 8 - "optical.ts"
Cohesion: 0.16
Nodes (18): capture(), fixture(), source(), crc(), crcTable, density, Equation, Ext (+10 more)

### Community 9 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @esitai/shared, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react (+30 more)

### Community 10 - "model_istemci.py"
Cohesion: 0.07
Nodes (10): _env_dosyasi(), ModelHatasi, OpenAIIstemci, _ortam(), _ortam_anahtar(), varsayilan_model(), YerelGGUF, BellekDeposu (+2 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.09
Nodes (17): BaglamSaglayici, DosyaEslemesi, OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, TelefonAsistani, Telefon asistanı (10.3, 10.4, 10.5), SahteRag (+9 more)

### Community 12 - "scripts"
Cohesion: 0.05
Nodes (42): scripts, api, build:web, check, db:env, db:setup, db:start, mobile (+34 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.10
Nodes (19): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), Sonuc, soru_ara(), soru_numarasi() (+11 more)

### Community 15 - "Depo"
Cohesion: 0.11
Nodes (11): Belge, _ozet(), anlatim_belgeleri(), BilgiHaritasi, harita_belgeleri(), _jsonl(), _secenekler(), soru_belgeleri() (+3 more)

### Community 16 - "KnowledgeMap"
Cohesion: 0.60
Nodes (5): button(), font(), KnowledgeMap(), MapReview(), iOS kişisel bilgi haritası testi

### Community 17 - "test_rag.py"
Cohesion: 0.05
Nodes (25): ascii_yap(), kisalt(), Baglam, BozukLLM, istemci(), _jsonl(), ogretmenli_servis(), SahteLLM (+17 more)

### Community 18 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, base64-js, mediabunny, @noble/hashes, pdf-lib, @pdf-lib/fontkit, qrcode, @supabase/supabase-js (+3 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 20 - "asistan/servis.py"
Cohesion: 0.10
Nodes (12): guide(), pack(), Query, question(), asistan_sms(), imza_dogru(), _isle_ve_gonder(), OgrenciGirdi (+4 more)

### Community 21 - "Uretici"
Cohesion: 0.09
Nodes (3): ascii_sms(), ham(), Uretici

### Community 22 - "demo_uret.py"
Cohesion: 0.05
Nodes (29): dosya_denetle(), main(), cevapla(), kagit(), main(), oneriler(), rng_for(), yaz() (+21 more)

### Community 23 - "RagServisi"
Cohesion: 0.21
Nodes (4): Odev, parcala(), _tarih_yazisi(), test_parcala_paragraflari_korur_ve_uzunu_boler()

### Community 24 - "kesir_veri_uret.py"
Cohesion: 0.10
Nodes (14): Nasıl doğrulandı, deger(), dogrula(), dogrula_02(), dolgu_secenek(), ek(), latex_duz(), mai_cek() (+6 more)

### Community 25 - "screens/lab.tsx"
Cohesion: 0.13
Nodes (28): Laboratory(), Scene(), useTurntable(), device, Drawing(), Laboratory(), Scene(), comparison() (+20 more)

### Community 26 - "Depo"
Cohesion: 0.10
Nodes (11): Depo, KokHashEmbedder, RagServisi, bilgi_tabanini_yukle(), main(), servis(), test_kaynak_yoksa_kibar_cevap(), test_llm_varsa_ozetler_llmden_gelir() (+3 more)

### Community 27 - "Baglam"
Cohesion: 0.15
Nodes (7): _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar, Öğretmenin konu ve soru yüklemesi

### Community 28 - "ref_node_assert"
Cohesion: 0.21
Nodes (7): playwright, checkpoint(), errors, open(), errors, press(), student()

### Community 29 - "use-lab.ts"
Cohesion: 0.11
Nodes (38): Axis, Control, Experiment, finish(), guidance(), instruction(), Issue, LabId (+30 more)

### Community 30 - "browser-accounts.mjs"
Cohesion: 0.25
Nodes (11): account(), login(), email(), id, ios(), see(), tap(), errors (+3 more)

### Community 31 - "radar.ts"
Cohesion: 0.08
Nodes (53): TeacherPanel, RadarConsent(), RoomPanel(), TeacherPanel(), pupil(), room(), Access, basic() (+45 more)

### Community 32 - "screens/optical.tsx"
Cohesion: 0.07
Nodes (34): @esitai/shared, react, @react-three/fiber, three, main, name, private, scripts (+26 more)

### Community 33 - "EşitAI"
Cohesion: 0.07
Nodes (28): Belge servisi ve çevrimdışı kullanım, Bilgi haritasını paylaşma, Cihazsız eğitim ve çalışma kitapçıkları, Ders, konu ve sınıfa atama, Dinamik öğrenci profili, EşitAI, Genel asistan servisi, Grafiklerin ve önerilerin yorumu (+20 more)

### Community 34 - "assistant.ts"
Cohesion: 0.08
Nodes (62): Assistant(), send(), c, c, Evaluation(), Assistant(), icons, Evaluation() (+54 more)

### Community 35 - "account.ts"
Cohesion: 0.12
Nodes (22): Form(), cache, Classrooms(), s, AccountDialog(), client, cache, Classrooms() (+14 more)

### Community 36 - "art.ts"
Cohesion: 0.15
Nodes (6): metadata, art, cover, levels, sectors, svg()

### Community 37 - "paper.py"
Cohesion: 0.16
Nodes (14): local_auth(), require_role(), align(), digit_choice(), normalized(), scan(), teacher(), templates() (+6 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.08
Nodes (25): 10. Teknoloji kararları ve paralel geliştirme, 1. Eğitim Erişim Asistanı, 2. Kişiselleştirilmiş Eğitim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar (+17 more)

### Community 40 - "test_channels.py"
Cohesion: 0.11
Nodes (17): call(), pin(), send(), setup(), sync(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts(), test_invalid_telephony_setup_disables_channel() (+9 more)

### Community 41 - "kesir"
Cohesion: 0.13
Nodes (4): devirli(), _fr(), kesir(), yuzde()

### Community 42 - "devDependencies"
Cohesion: 0.20
Nodes (10): devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode, @types/react (+2 more)

### Community 43 - "web-screens.mjs"
Cohesion: 0.33
Nodes (5): errors, inspect(), layout(), screens, sizes

### Community 44 - "app/workshop.tsx"
Cohesion: 0.18
Nodes (15): button(), Canvas, Stage(), svg(), WorkshopCard(), LabProps, Action, useMixFrame() (+7 more)

### Community 45 - "tts.py"
Cohesion: 0.06
Nodes (21): AkisSeyreltici, _alcak_geciren(), Bolutleyici, mulaw_coz(), mulaw_kodla(), wav_oku(), wav_yaz(), yeniden_ornekle() (+13 more)

### Community 46 - "controls"
Cohesion: 0.35
Nodes (13): controls(), b(), bar(), h(), p(), RadarConsent(), RoomPanel(), TeacherPanel() (+5 more)

### Community 47 - "channels.py"
Cohesion: 0.10
Nodes (35): blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event(), Input (+27 more)

### Community 48 - "package.json"
Cohesion: 0.13
Nodes (14): dependencies, three, three, name, private, workspaces, axe-core, prettier (+6 more)

### Community 53 - "json"
Cohesion: 0.15
Nodes (13): kesir_soz(), konusma_metni(), sayi_soz(), diyalog(), gecerli_mi(), ilk_cumle(), ipucu_yanlis(), main() (+5 more)

### Community 54 - "local-accounts.mjs"
Cohesion: 0.11
Nodes (21): post, account(), client(), env, args, material, ok(), read() (+13 more)

### Community 55 - "main.py"
Cohesion: 0.08
Nodes (17): access_reply(), model_lesson(), ask(), enabled(), one_line(), example(), ExampleRequest, general() (+9 more)

### Community 56 - "screens/access.tsx"
Cohesion: 0.08
Nodes (35): direct(), EsitSmsModule, inbox, Access(), c, device, useStudentAccess(), Access() (+27 more)

### Community 57 - "shared/package.json"
Cohesion: 0.15
Nodes (12): react, three, main, name, peerDependencies, react, private, version (+4 more)

### Community 58 - "web-workshop.mjs"
Cohesion: 0.50
Nodes (3): click(), errors, open()

### Community 59 - "page.tsx"
Cohesion: 0.11
Nodes (18): Account(), Assistant, Classrooms, Laboratory, LearnerProfile, Guide(), key(), ReaderSettings() (+10 more)

### Community 60 - "games.ts"
Cohesion: 0.19
Nodes (18): GradePicker(), arrows, Board, directions, GameId, games, move(), puzzle() (+10 more)

### Community 61 - "dependencies"
Cohesion: 0.07
Nodes (30): dependencies, @esitai/shared, expo, expo-asset, expo-camera, expo-crypto, expo-document-picker, expo-file-system (+22 more)

### Community 62 - "src/index.ts"
Cohesion: 0.14
Nodes (27): Student(), img(), Student(), boot(), scoreSync(), createLearningApp(), connect(), start() (+19 more)

### Community 63 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.11
Nodes (16): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+8 more)

### Community 64 - "1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)"
Cohesion: 0.18
Nodes (11): 0.2'de eklenen yanılgı kodları, 0.3'te neler değişti, 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf), Bulunan sorun: Matematik.ai'de 6. sınıf kodları, Kaynaklar, Küme ayrımı, Sonraki adımlar, Tanılama testleri (+3 more)

### Community 65 - "baseline.py"
Cohesion: 0.07
Nodes (20): calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Referans, veri_yukle() (+12 more)

### Community 66 - "app/optical.tsx"
Cohesion: 0.15
Nodes (20): reader(), source(), WebMedia, webPrepare(), webSink(), Optical(), reset(), Optical (+12 more)

### Community 67 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+9 more)

### Community 68 - "screens/reader.tsx"
Cohesion: 0.29
Nodes (9): LessonPanel(), Props, ReaderSettings(), s, speaker, ui(), b(), iOS sesli anlatım ve altyazı testi (+1 more)

### Community 70 - "student.tsx"
Cohesion: 0.09
Nodes (39): Account(), c, client, Props, storage, cache, Courses(), Props (+31 more)

### Community 71 - "screens/studio.tsx"
Cohesion: 0.14
Nodes (19): c, CourseCards(), Games(), GradePicker(), Library(), Overview(), Props, Shelf (+11 more)

### Community 72 - "materials.ts"
Cohesion: 0.08
Nodes (42): c, elements(), Layout, MaterialReader(), move(), SourceEditor(), speech, MaterialReader() (+34 more)

### Community 73 - "v1_hazirla.py"
Cohesion: 0.36
Nodes (7): bol(), cumle_sayisi(), denetle(), main(), oku(), ozet(), surum_yaz()

### Community 74 - "guvenlik.py"
Cohesion: 0.14
Nodes (15): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), sms_metni(), sms_parca_sayisi() (+7 more)

### Community 75 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.12
Nodes (14): 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi, Sonraki görevler için notlar (+6 more)

### Community 76 - "src/index.ts"
Cohesion: 0.15
Nodes (18): Lesson, controls, defaults, description(), english, Flag, flags, Reader (+10 more)

### Community 77 - "library.ts"
Cohesion: 0.12
Nodes (29): useGraphics(), Games(), img(), Overview(), Shelf, Stage(), Course, coursesFor() (+21 more)

### Community 78 - "optical-display.ts"
Cohesion: 0.29
Nodes (7): Config, broadcast(), tick(), drawCodes(), Pixels, Playhead, FileData

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.25
Nodes (15): SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla(), test_ilk_mesaj_soru_verir(), test_model_kapaliyken_yedek_cevap() (+7 more)

### Community 80 - "expo"
Cohesion: 0.25
Nodes (7): expo, name, plugins, scheme, slug, userInterfaceStyle, version

### Community 81 - "skill-maps.mjs"
Cohesion: 0.25
Nodes (5): args, edit, marks, run(), settings

### Community 82 - "json"
Cohesion: 0.13
Nodes (5): load_env(), bolum_var(), kayitlari_yukle(), kontrol(), main()

### Community 85 - "SmsAsistani"
Cohesion: 0.17
Nodes (4): main(), numara_ozeti(), SmsAsistani, Yanit

### Community 86 - "ref_react"
Cohesion: 0.05
Nodes (48): GameCanvas(), Viewport(), covers, Canvas, Canvas, Karışım atölyesi kapak görseli, Kütüphane kapak görseli, Basit devre kapak görseli (+40 more)

### Community 87 - "web-reader.mjs"
Cohesion: 0.20
Nodes (4): button(), errors, tap(), violations

### Community 88 - "useOptical"
Cohesion: 0.22
Nodes (13): nativeSink(), Optical(), pick(), reset(), save(), eta(), useOptical(), change() (+5 more)

### Community 89 - "web-classes.mjs"
Cohesion: 0.16
Nodes (9): client(), config, rpc(), signup(), env, id, password, register() (+1 more)

### Community 90 - "Sanal laboratuvar"
Cohesion: 0.40
Nodes (5): Deney defteri ve paylaşım, Deneyler ve ölçümler, Karışım atölyesi, Laboratuvar testleri, Sanal laboratuvar

### Community 91 - "materials.py"
Cohesion: 0.13
Nodes (9): convert(), extract(), office(), paragraphs(), pdf(), send(), test_convert(), test_invalid() (+1 more)

### Community 92 - "esitai_rag/llm.py"
Cohesion: 0.08
Nodes (8): varsayilan_servis(), BgeM3Embedder, _env_dosyasi(), LLM, OpenAIUyumluLLM, ortamdan_llm(), _llm_sunucusu(), test_llm_istemcisi_dusunmeyi_kapatir_ve_bos_cevabi_reddeder()

### Community 93 - "7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)"
Cohesion: 0.29
Nodes (7): 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf), 7.1 | Öğrenme çıktıları, 7.2 | Ön koşullar, Ekip için notlar, Harita, Kaynak, Sonraki adımlar

### Community 94 - "EsitVideoModule.swift"
Cohesion: 0.29
Nodes (4): EsitVideoModule, AVFoundation, EsitVideo Android ve iOS modül kaydı, ExpoModulesCore

### Community 95 - "cevap_kontrol.py"
Cohesion: 0.10
Nodes (15): Kayıt alanları, _bulunma(), deger_oku(), _devirli(), duzle(), esdeger_mi(), kesir_soz(), _payda_eki() (+7 more)

### Community 96 - "screens/learner.tsx"
Cohesion: 0.12
Nodes (38): Choices(), LearnerProfile(), s, SharedPlans(), size(), Choices(), LearnerProfile(), SharedPlans() (+30 more)

### Community 99 - "v1_soru_bankasi.py"
Cohesion: 0.10
Nodes (17): anlam(), bolunmus(), butunden(), cikar(), deger(), denetle(), denk(), k() (+9 more)

### Community 100 - "Eğitim erişim asistanı"
Cohesion: 0.50
Nodes (4): Android SMS geçidi, Eğitim erişim asistanı, İzinli test hatları, Twilio Voice ve gönderim kuyruğu

### Community 101 - "Test ve optimizasyon"
Cohesion: 0.50
Nodes (4): Ağ ve eşitleme ölçümleri, Mobil testler ve kalan kontroller, Test ve optimizasyon, Yerel doğrulama

### Community 102 - "EşitAI veri v1 — sürüm notu"
Cohesion: 0.40
Nodes (5): Bilinen eksikler, Dosyalar, Düzeltme yaparken, EşitAI veri v1 — sürüm notu, İçerik

### Community 104 - "web-booklets.mjs"
Cohesion: 0.12
Nodes (8): files, hash, paths, status, [network], dir, errors, panel()

### Community 105 - "Erişilebilir eğitim"
Cohesion: 0.67
Nodes (3): Erişilebilir eğitim, Erişilebilirlik testleri, Sesli okuma ve gezinme

### Community 106 - "Kurulum"
Cohesion: 0.67
Nodes (3): Kurulum, Web ve iOS simülatörü arasında eşitleme, Yapay zekâ: Gemini API

### Community 107 - "courses.mjs"
Cohesion: 0.33
Nodes (5): args, list(), ok(), [room], topics

### Community 108 - "courses.ts"
Cohesion: 0.08
Nodes (25): Library(), Session(), cache, Courses(), Library(), MaterialReader, Props, SourceEditor (+17 more)

### Community 113 - "booklets.mjs"
Cohesion: 0.33
Nodes (6): answers, args, desk(), mine(), ok(), paper

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 119 - "TelefonAsistani"
Cohesion: 0.13
Nodes (6): Arama, ses_soru_metni(), SesYaniti, aciklama(), y_kodu(), test_yanilgi_eslemesi()

### Community 126 - "calistir.sh"
Cohesion: 0.50
Nodes (3): HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

## Knowledge Gaps
- **58 isolated node(s):** `RAG servis bağımlılıkları`, `expo/tsconfig.base`, `iOS sınıf oluşturma ve kodla katılım`, `iOS ders oluşturma ve atanan konu testi`, `iOS öğrenci profili eşitleme testi` (+53 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 984 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `bookletPDF()` connect `screens/booklets.tsx` to `KnowledgeMap`, `EsitAI-Ekip-Yol-Haritasi.md`, `materials.ts`?**
  _High betweenness centrality (0.427) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RAG servis bağımlılıkları`, `expo/tsconfig.base`, `iOS sınıf oluşturma ve kodla katılım` to the rest of the system?**
  _58 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.10984848484848485 - nodes in this community are weakly interconnected._
- **Why does `Manrope yazı tipi lisansı` connect `EsitAI-Ekip-Yol-Haritasi.md` to `screens/booklets.tsx`?**
  _High betweenness centrality (0.426) - this node is a cross-community bridge._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Why does `1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)` connect `1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)` to `kesir_veri_uret.py`, `EsitAI-Ekip-Yol-Haritasi.md`, `cevap_kontrol.py`?**
  _High betweenness centrality (0.227) - this node is a cross-community bridge._