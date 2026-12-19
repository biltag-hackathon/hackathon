# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 268 files · ~259,659 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 32 file(s) not represented in the graph (top: .jsonl 8, (none) 7, .css 5)

## Summary
- 2625 nodes · 6207 edges · 133 communities (108 shown, 25 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 236 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `252f24b3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- knowledge.ts
- test_telefon.py
- screens/booklets.tsx
- sms_asistani.py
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
- screens/knowledge-map.tsx
- test_rag.py
- dependencies
- 4. Biçim
- telefon_servis.py
- Uretici
- demo_uret.py
- RagServisi
- kesir_veri_uret.py
- screens/lab.tsx
- app/covers.ts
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
- react-native
- tts.py
- screens/radar.tsx
- channels.py
- package.json
- OpticalCamera.kt
- ondalik
- EsitVideoModule.kt
- mesajlari_hazirla
- local-accounts.mjs
- main.py
- screens/access.tsx
- shared/package.json
- web-workshop.mjs
- Bolutleyici
- lab.py
- dependencies
- page.tsx
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)
- puanla.py
- app/optical.tsx
- compilerOptions
- test_api.py
- EsitAI-Ekip-Yol-Haritasi.md
- student.tsx
- screens/studio.tsx
- materials.test.ts
- useReader
- guvenlik.py
- 1.7 | Türkçe veri kaynakları
- src/index.ts
- library.ts
- 10. Teknoloji kararları ve paralel geliştirme
- test_sms_asistani.py
- expo
- materials.ts
- json
- use-materials.ts
- Kesirler örnek dosyası DOCX
- SmsAsistani
- ref_react
- web-reader.mjs
- useOptical
- @supabase/supabase-js
- EşitAI veri v1 — kaynaklar, lisans ve kişisel veri
- materials.py
- esitai_rag/llm.py
- 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)
- EsitVideoModule.swift
- cevap_kontrol.py
- screens/learner.tsx
- Listener
- expo
- v1_soru_bankasi.py
- .kodla
- Colab deneme 1: LoRA hattı (36 örnek, T4)
- EşitAI veri v1 — sürüm notu
- ozetle
- web-booklets.mjs
- baseline.py
- web/AGENTS.md
- courses.mjs
- courses.ts
- OpticalCamera
- 1. Eğitim Erişim Asistanı
- HF
- Fake
- booklets.mjs
- OpenAIUyumlu
- Referans
- ses_kayit_listesi.md
- Kesirler örnek dosyası PDF
- mobile/tsconfig.json
- TelefonAsistani
- Kesirler örnek dosyası PPTX
- iOS sınıf oluşturma ve kodla katılım
- iOS ders oluşturma ve atanan konu testi
- iOS öğrenci profili eşitleme testi
- profiles.mjs
- calistir.sh
- mobile/index.ts
- LlamaCpp
- esitai-api

## God Nodes (most connected - your core abstractions)
1. `Uretici` - 76 edges
2. `scripts` - 42 edges
3. `Depo` - 35 edges
4. `RagServisi` - 28 edges
5. `useAssistant()` - 24 edges
6. `useLab()` - 23 edges
7. `react-native` - 23 edges
8. `SmsAsistani` - 22 edges
9. `ham()` - 22 edges
10. `EşitAI | Ekip yol haritası` - 21 edges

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

## Communities (133 total, 25 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.11
Nodes (28): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+20 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (22): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+14 more)

### Community 2 - "knowledge.ts"
Cohesion: 0.12
Nodes (26): b, p, add(), pupil(), AccessEvent, packages_shared_src_book_font, Book, Draft (+18 more)

### Community 3 - "test_telefon.py"
Cohesion: 0.16
Nodes (16): Cozum, SahteModel, asistan(), _konusma_cerceveleri(), _konusmayi_al(), Telefon asistanı testleri (model, STT ve TTS sahte)., Asistanın bir konuşmasını (media... mark) okur, mark adını döndürür., SahteSTT (+8 more)

### Community 4 - "screens/booklets.tsx"
Cohesion: 0.10
Nodes (39): Booklets(), device, Panel(), pick(), Props, Review(), s, ui() (+31 more)

### Community 5 - "sms_asistani.py"
Cohesion: 0.12
Nodes (23): dataclasses, logging, re, Temel'in RAG servisine ve TK'nin öğrenci eşlemesine bağlantı. 1. Öğrenci…, Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın…, EşitAI SMS (10.2) ve telefon (10.3) erişim asistanı çekirdeği., degerlendir(), Degerlendirme (+15 more)

### Community 6 - "workshop.ts"
Cohesion: 0.10
Nodes (52): useTurntable(), s, Stage(), Workshop(), WorkshopCard(), button(), Stage(), svg() (+44 more)

### Community 7 - "EsitSmsModule.kt"
Cohesion: 0.17
Nodes (11): EsitSmsModule, Module, broadcastreceiver, build, Context, intent, intentfilter, manifest (+3 more)

### Community 8 - "optical.ts"
Cohesion: 0.13
Nodes (25): capture(), fixture(), source(), Config, crc(), crcTable, density, broadcast() (+17 more)

### Community 9 - "web/package.json"
Cohesion: 0.05
Nodes (38): dependencies, @esitai/shared, @fontsource-variable/manrope, @fontsource-variable/plus-jakarta-sans, idb-keyval, lucide-react, next, react (+30 more)

### Community 10 - "model_istemci.py"
Cohesion: 0.10
Nodes (16): Exception, _env_dosyasi(), ModelHatasi, OpenAIIstemci, _ortam(), _ortam_anahtar(), OpenAI uyumlu sohbet uç noktası istemcisi (vLLM, llama.cpp llama-server,…, Sunucusuz deneme için: llama-cpp-python ile GGUF dosyasını süreç içinde… (+8 more)

### Community 11 - "test_baglam.py"
Cohesion: 0.08
Nodes (25): BaglamSaglayici, DosyaEslemesi, OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, SMS ve telefon için ortak: öğrenci bilgisi, ödevler ve oturum/arama başında…, Öncelik: istekte gelen bilgi (TK) > eşleme dosyası., RAG'dan öğrenciye uygun sorular + yerel bankadan tamamlama (sınıf düzeyini… (+17 more)

### Community 12 - "scripts"
Cohesion: 0.05
Nodes (42): scripts, api, build:web, check, db:env, db:setup, db:start, mobile (+34 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.10
Nodes (36): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o… (+28 more)

### Community 15 - "Depo"
Cohesion: 0.07
Nodes (39): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının…, varsayilan_servis(), Belge, Depo, _ozet(), date, ndarray (+31 more)

### Community 16 - "screens/knowledge-map.tsx"
Cohesion: 0.13
Nodes (19): button(), c, font(), KnowledgeMap(), MapReview(), states, icons, KnowledgeMap() (+11 more)

### Community 17 - "test_rag.py"
Cohesion: 0.05
Nodes (30): KokHashEmbedder, Testler için: kelime köklerini sabit boyutlu bir vektöre karma (hash) ile…, ascii_yap(), kisalt(), SMS'in GSM-7 ile 160 karaktere sığması için Türkçe harfleri sadeleştirir., Metni cümle sınırından keserek `sinir` karaktere indirir., BozukLLM, istemci() (+22 more)

### Community 18 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, base64-js, mediabunny, @noble/hashes, pdf-lib, @pdf-lib/fontkit, qrcode, @supabase/supabase-js (+3 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 20 - "telefon_servis.py"
Cohesion: 0.08
Nodes (28): asyncio, BackgroundTasks, base64, FastAPI, hashlib, hmac, os, BellekDeposu (+20 more)

### Community 21 - "Uretici"
Cohesion: 0.09
Nodes (6): ascii_sms(), ham(), SMS için Türkçe karakterleri sadeleştirir (GSM-7, 160 karakter)., yanlislar: [(cevap, yanılgı_kodu)]. Tekrar ve çakışma varsa None döner., Seçenekleri soru gövdesinde karışık sırayla yazar: 'a, b ve c'., Uretici

### Community 22 - "demo_uret.py"
Cohesion: 0.05
Nodes (49): collections, math, cevapla(), kagit(), main(), oneriler(), Sunum demosu için örnek öğrenciler, çözülmüş ön-son testler ve beklenen…, Ön testten sonra önerilen çalışma: önce ön koşullar, sonra destek gereken,… (+41 more)

### Community 23 - "RagServisi"
Cohesion: 0.14
Nodes (13): Odev, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı., LLM, Protocol, parcala(), Metni paragraf sınırlarını koruyarak yaklaşık `hedef` karakterlik parçalara…, date, RagServisi (+5 more)

### Community 24 - "kesir_veri_uret.py"
Cohesion: 0.10
Nodes (24): fractions, Random, tempfile, urllib_parse, deger(), dogrula(), dolgu_secenek(), ek() (+16 more)

### Community 25 - "screens/lab.tsx"
Cohesion: 0.11
Nodes (30): device, Laboratory(), s, Scene(), BannerFill(), Completion(), useGraphics(), useTurntable() (+22 more)

### Community 26 - "app/covers.ts"
Cohesion: 0.13
Nodes (19): covers, covers, packages_shared_scenes_bench, packages_shared_scenes_books, Kütüphane kapak görseli, packages_shared_scenes_circuit, Basit devre kapak görseli, packages_shared_scenes_cubes (+11 more)

### Community 27 - "Baglam"
Cohesion: 0.09
Nodes (17): Baglam, Bir öğrenci sorusu için modele verilecek bilgi paketi., Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, Yardım düzeyine göre modele yalnızca gerekenler verilir: "yok" ise cevap ve…, Model yokken (ya da cevap sızdırdığında): öğretmenin kuralına uygun hazır cevap., _soru_metni(), EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok (+9 more)

### Community 28 - "ref_node_assert"
Cohesion: 0.21
Nodes (8): ref_node_assert, playwright, checkpoint(), errors, open(), errors, press(), student()

### Community 29 - "use-lab.ts"
Cohesion: 0.11
Nodes (39): Axis, Control, Experiment, finish(), guidance(), instruction(), Issue, LabId (+31 more)

### Community 30 - "browser-accounts.mjs"
Cohesion: 0.25
Nodes (13): account(), login(), tests_browser_accounts_browser, email(), id, ios(), tests_browser_accounts_mobile, see() (+5 more)

### Community 31 - "radar.ts"
Cohesion: 0.10
Nodes (38): room(), outcome(), results(), Access, basic(), constrained(), details(), Field (+30 more)

### Community 32 - "screens/optical.tsx"
Cohesion: 0.08
Nodes (29): @esitai/shared, react, @react-three/fiber, three, main, name, private, scripts (+21 more)

### Community 33 - "EşitAI"
Cohesion: 0.04
Nodes (47): Android SMS geçidi, Ağ ve eşitleme ölçümleri, Belge servisi ve çevrimdışı kullanım, Bilgi haritasını paylaşma, Cihazsız eğitim ve çalışma kitapçıkları, Deney defteri ve paylaşım, Deneyler ve ölçümler, Ders, konu ve sınıfa atama (+39 more)

### Community 34 - "assistant.ts"
Cohesion: 0.08
Nodes (63): Assistant(), send(), c, Evaluation(), Assistant(), icons, Evaluation(), Assistant (+55 more)

### Community 35 - "account.ts"
Cohesion: 0.10
Nodes (25): Form(), Classrooms(), Account(), AccountDialog(), client, Booklets(), cache, Classrooms() (+17 more)

### Community 36 - "art.ts"
Cohesion: 0.15
Nodes (9): apps_web_app_fonts, metadata, apps_web_app_style, art, cover, levels, mark, sectors (+1 more)

### Community 37 - "paper.py"
Cohesion: 0.16
Nodes (20): local_auth(), require_role(), student(), align(), digit_choice(), normalized(), post, In-memory reader for EşitAI's second A4 page. No automatic grade writes. (+12 more)

### Community 39 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.11
Nodes (18): 2. Kişiselleştirilmiş Eğitim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı, 9. Çevrimdışı öncelikli çalışma planı (+10 more)

### Community 40 - "test_channels.py"
Cohesion: 0.15
Nodes (16): call(), pin(), fixture, send(), setup(), sync(), test_call_context_pin_and_retries(), test_delivery_waits_for_all_unique_parts() (+8 more)

### Community 41 - "kesir"
Cohesion: 0.13
Nodes (10): Nasıl doğrulandı, devirli(), dogrula_02(), _fr(), kesir(), Fraction, -3/4', '5/6', '2' biçimlerini Fraction'a çevirir (dogrula_02 için, deger()'den…, 0.2 şablonlarının cevaplarını soru metninden yeniden hesaplar. Hatalı kayıt… (+2 more)

### Community 42 - "devDependencies"
Cohesion: 0.20
Nodes (10): devDependencies, axe-core, playwright, prettier, supabase, tsx, @types/qrcode, @types/react (+2 more)

### Community 43 - "web-screens.mjs"
Cohesion: 0.33
Nodes (5): errors, inspect(), layout(), screens, sizes

### Community 44 - "react-native"
Cohesion: 0.13
Nodes (18): GameCanvas(), LabCanvas(), Viewport(), Drawing(), Canvas, Canvas, diagram(), SceneProps (+10 more)

### Community 45 - "tts.py"
Cohesion: 0.08
Nodes (36): numpy, AkisSeyreltici, _alcak_geciren(), mulaw_coz(), mulaw_kodla(), ndarray, Telefon sesi yardımcıları (yalnızca numpy): G.711 μ-law, yeniden örnekleme,…, μ-law baytları -> float32 [-1, 1]. (+28 more)

### Community 46 - "screens/radar.tsx"
Cohesion: 0.15
Nodes (30): controls(), b(), bar(), h(), p(), RadarConsent(), RoomPanel(), s (+22 more)

### Community 47 - "channels.py"
Cohesion: 0.12
Nodes (47): blocked(), consent(), disable(), enabled(), enqueue(), exchange(), get_event(), Input (+39 more)

### Community 48 - "package.json"
Cohesion: 0.13
Nodes (14): dependencies, three, three, name, private, workspaces, axe-core, prettier (+6 more)

### Community 49 - "OpticalCamera.kt"
Cohesion: 0.11
Nodes (17): appcontext, barcode, barcodescanneroptions, barcodescanning, cameraselector, contextcompat, eventdispatcher, imageanalysis (+9 more)

### Community 50 - "ondalik"
Cohesion: 0.12
Nodes (10): Kayıt alanları, acik_uclu_ekle(), cevap_bicimi(), kabul_listesi(), ondalik(), Açık uçlu sorulduğunda hangi cevap biçiminin kabul edileceği…, Kayda açık uçlu kullanım alanlarını ekler (seçenekler gösterilmeden…, Sonlu ondalık gösterim, Türkçe virgülle. (+2 more)

### Community 52 - "EsitVideoModule.kt"
Cohesion: 0.15
Nodes (12): EsitVideoModule, Module, file, framedropeffect, handler, looper, mediaitem, mediametadataretriever (+4 more)

### Community 53 - "mesajlari_hazirla"
Cohesion: 0.33
Nodes (6): baglam_paketi(), mesajlari_hazirla(), Arama/SMS başında bir kez çekilen ders bağlamı (ortak RAG'dan gelecek kısmın…, Kaydın geçmişini chat şablonu biçiminde döndürür. son_dahil=False: son asistan…, egitim_konusmalari(), Her diyalog tek bir eğitim örneği olur; train_on_responses_only tüm asistan…

### Community 54 - "local-accounts.mjs"
Cohesion: 0.09
Nodes (23): ref_node_crypto, post, account(), client(), env, args, material, ok() (+15 more)

### Community 55 - "main.py"
Cohesion: 0.12
Nodes (26): access_reply(), model_lesson(), Provider boundary for İzzet. No phone number or student identity is passed., ask(), enabled(), load_env(), one_line(), Gemini API client (OpenAI-compatible endpoint) for the app's assistants.… (+18 more)

### Community 56 - "screens/access.tsx"
Cohesion: 0.09
Nodes (30): direct(), EsitSmsModule, inbox, Access(), c, device, Channel, channels (+22 more)

### Community 57 - "shared/package.json"
Cohesion: 0.15
Nodes (12): react, three, main, name, peerDependencies, react, private, version (+4 more)

### Community 58 - "web-workshop.mjs"
Cohesion: 0.50
Nodes (3): click(), errors, open()

### Community 59 - "Bolutleyici"
Cohesion: 0.14
Nodes (11): Bolutleyici, Enerji tabanlı konuşma bölütleme (VAD). 20 ms'lik çerçevelerle beslenir, bitmiş…, Konuşma bittiyse tüm konuşmayı (float32) döndürür, yoksa None., ndarray, WhisperSTT, AramaOturumu, Bilesenler, medya() (+3 more)

### Community 60 - "lab.py"
Cohesion: 0.22
Nodes (10): guide(), pack(), BaseModel, get, post, Query, question(), Optional extension cards and a replaceable guide. The base lab runs locally. (+2 more)

### Community 61 - "dependencies"
Cohesion: 0.07
Nodes (30): dependencies, @esitai/shared, expo, expo-asset, expo-camera, expo-crypto, expo-document-picker, expo-file-system (+22 more)

### Community 62 - "page.tsx"
Cohesion: 0.10
Nodes (31): useStudentAccess(), Session(), Student(), Access(), device, useStudentAccess(), learnerStore, Home() (+23 more)

### Community 63 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.18
Nodes (8): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab'da ince ayar (10.19), Klasörler, SMS ve Telefon Eğitim Erişim Asistanı (İzzet), Temel'in RAG'ı ve TK ile bağlantı (ödev, bağlam, sınıf), Çalıştırma

### Community 64 - "1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf)"
Cohesion: 0.18
Nodes (11): 0.2'de eklenen yanılgı kodları, 0.3'te neler değişti, 1.9 | Kesirler ders, soru, çözüm ve yanlış cevap örnekleri (1–8. sınıf), Bulunan sorun: Matematik.ai'de 6. sınıf kodları, Kaynaklar, Küme ayrımı, Sonraki adımlar, Tanılama testleri (+3 more)

### Community 65 - "puanla.py"
Cohesion: 0.29
Nodes (9): chrf(), kesir_bicimleri(), kontroller(), norm(), Otomatik puanlama kuralları. Her kontrol True/False ya da uygulanamazsa None…, 3/12' -> ['3/12', 'üç bölü on iki', 'on ikide üç'], Basit karakter n-gram F-skoru (0-100). Referansa benzerlik; tek başına kalite…, soz() (+1 more)

### Community 66 - "app/optical.tsx"
Cohesion: 0.13
Nodes (20): reader(), source(), WebMedia, webPrepare(), webSink(), Optical(), reset(), Optical (+12 more)

### Community 67 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+9 more)

### Community 70 - "student.tsx"
Cohesion: 0.08
Nodes (37): Account(), c, client, Props, storage, c, cache, s (+29 more)

### Community 71 - "screens/studio.tsx"
Cohesion: 0.09
Nodes (44): c, CourseCards(), Games(), GradePicker(), Library(), Overview(), Props, Shelf (+36 more)

### Community 72 - "materials.test.ts"
Cohesion: 0.20
Nodes (12): material, topic, title(), draftFrom(), extractFile(), instructions, sectionsFor(), useSource() (+4 more)

### Community 73 - "useReader"
Cohesion: 0.22
Nodes (8): elements(), MaterialReader(), move(), SourceEditor(), MaterialReader(), useReader(), listen(), iOS kaynak düzenleme ve okuma testi

### Community 74 - "guvenlik.py"
Cohesion: 0.15
Nodes (19): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse…, Öğrenciye gidecek son SMS metni: GSM-7'ye uygun ve tek SMS (160 septet)., 3/12' -> ['3/12', 'üç bölü on iki', 'on ikide üç'] (sızıntı kontrolü için). (+11 more)

### Community 75 - "1.7 | Türkçe veri kaynakları"
Cohesion: 0.22
Nodes (9): 1.7 | Türkçe veri kaynakları, 1. Resmî müfredat ve MEB kaynakları, 2. Ders, soru ve çözüm kümeleri (Kişiselleştirilmiş Eğitim Asistanı), 3. Yanlış cevaplar ve kavram yanılgıları, 4. Diyalog, SMS ve konuşma (Eğitim Erişim Asistanı), 5. Genel Türkçe talimat kümeleri (destek), Nasıl kontrol edildi, Sonraki görevler için notlar (+1 more)

### Community 76 - "src/index.ts"
Cohesion: 0.11
Nodes (34): boot(), createLearningApp(), connect(), start(), mergeScores(), score(), Screen, State (+26 more)

### Community 77 - "library.ts"
Cohesion: 0.13
Nodes (22): Course, coursesFor(), curriculum, gradeLevel(), grades, Item, [M, F, T, E, S, K, H, I], plan (+14 more)

### Community 78 - "10. Teknoloji kararları ve paralel geliştirme"
Cohesion: 0.50
Nodes (4): 10. Teknoloji kararları ve paralel geliştirme, Henüz seçilmemiş hizmetler, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon

### Community 79 - "test_sms_asistani.py"
Cohesion: 0.16
Nodes (24): gsm7_mi(), Mesajın kaç SMS'e bölüneceği (GSM-7: 160/153, UCS-2: 70/67)., sms_parca_sayisi(), test_sms_odev_komutu_rag_ozetini_gonderir(), KapaliModel, parametrize, SMS asistanı testleri: python -m pytest testler -q, _soruya_getir() (+16 more)

### Community 80 - "expo"
Cohesion: 0.25
Nodes (7): expo, name, plugins, scheme, slug, userInterfaceStyle, version

### Community 81 - "materials.ts"
Cohesion: 0.28
Nodes (12): exampleFor(), Question, activities, Extraction, fractionIndex(), ignore, levelForMaterial(), lower() (+4 more)

### Community 82 - "json"
Cohesion: 0.11
Nodes (16): baseline, json, pathlib, dosya_denetle(), main(), Path, Veri biçimi denetleyicisi (Musa'nın veri isteğindeki kurallar). Kullanım:…, bolum_var() (+8 more)

### Community 83 - "use-materials.ts"
Cohesion: 0.13
Nodes (19): c, Layout, speech, cache, Courses(), MaterialReader, Props, SourceEditor (+11 more)

### Community 85 - "SmsAsistani"
Cohesion: 0.19
Nodes (7): main(), numara_ozeti(), ogrenci: TK'den gelen {"sinif_id", "sinif_duzeyi", "ilgi_alani"} (isteğe bağlı)., Önce çözülmemiş, kolaydan zora. TK'nin bilgi haritası bağlanınca burası…, Oturum başında bir kez: öğrenci bilgisi (TK) + RAG'dan uygun sorular + yerel…, SmsAsistani, Yanit

### Community 86 - "ref_react"
Cohesion: 0.10
Nodes (35): Canvas, Karışım atölyesi kapak görseli, Confetti(), cube, GameScene(), GameSceneProps, Island(), Palm() (+27 more)

### Community 87 - "web-reader.mjs"
Cohesion: 0.20
Nodes (4): button(), errors, tap(), violations

### Community 88 - "useOptical"
Cohesion: 0.21
Nodes (13): nativeSink(), Optical(), pick(), reset(), save(), eta(), Asset, useOptical() (+5 more)

### Community 89 - "@supabase/supabase-js"
Cohesion: 0.33
Nodes (6): ref_node_util, @supabase/supabase-js, client(), config, rpc(), signup()

### Community 90 - "EşitAI veri v1 — kaynaklar, lisans ve kişisel veri"
Cohesion: 0.29
Nodes (5): EşitAI veri v1 — kaynaklar, lisans ve kişisel veri, Kişisel veri, Kullanılanlar, Kullanılmayanlar, Sadece rehber alınanlar (metin kopyalanmadı)

### Community 91 - "materials.py"
Cohesion: 0.13
Nodes (19): convert(), extract(), office(), paragraphs(), pdf(), post, Read text only. Uploaded documents are never written to a file., parametrize (+11 more)

### Community 92 - "esitai_rag/llm.py"
Cohesion: 0.17
Nodes (9): _env_dosyasi(), OpenAIUyumluLLM, ortamdan_llm(), OpenAI uyumlu sohbet istemcisi. Aynı istemci; yerelde Ollama…, Depo kökündeki .env'den GEMINI_* ayarlarını okur (gerçek ortam değişkenleri…, `dusunme`: reasoning_effort değeri. Gemma 4 gibi düşünen modeller varsayılan…, Ortam değişkenleri tanımlı değilse None döner; sistem LLM'siz modda çalışır.…, _llm_sunucusu() (+1 more)

### Community 93 - "7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)"
Cohesion: 0.29
Nodes (7): 7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf), 7.1 | Öğrenme çıktıları, 7.2 | Ön koşullar, Ekip için notlar, Harita, Kaynak, Sonraki adımlar

### Community 94 - "EsitVideoModule.swift"
Cohesion: 0.29
Nodes (6): EsitVideoModule, AVFoundation, EsitVideo Android ve iOS modül kaydı, ExpoModulesCore, Module, ModuleDefinition

### Community 95 - "cevap_kontrol.py"
Cohesion: 0.12
Nodes (22): unicodedata, _bulunma(), deger_oku(), _devirli(), duzle(), esdeger_mi(), kesir_soz(), _payda_eki() (+14 more)

### Community 96 - "screens/learner.tsx"
Cohesion: 0.12
Nodes (37): Choices(), LearnerProfile(), s, SharedPlans(), size(), Choices(), LearnerProfile(), SharedPlans() (+29 more)

### Community 97 - "Listener"
Cohesion: 0.47
Nodes (4): Listener, Composition, ExportException, ExportResult

### Community 98 - "expo"
Cohesion: 0.50
Nodes (3): config, { getDefaultConfig }, expo

### Community 99 - "v1_soru_bankasi.py"
Cohesion: 0.10
Nodes (27): anlam(), bolunmus(), butunden(), cikar(), deger(), denetle(), denk(), k() (+19 more)

### Community 101 - "Colab deneme 1: LoRA hattı (36 örnek, T4)"
Cohesion: 0.40
Nodes (5): Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme)

### Community 102 - "EşitAI veri v1 — sürüm notu"
Cohesion: 0.40
Nodes (5): Bilinen eksikler, Dosyalar, Düzeltme yaparken, EşitAI veri v1 — sürüm notu, İçerik

### Community 103 - "ozetle"
Cohesion: 0.67
Nodes (4): ozetle(), oran(), satir(), Sonuç listesinden kanal ve durum bazında oranlar.

### Community 104 - "web-booklets.mjs"
Cohesion: 0.09
Nodes (17): files, hash, paths, ref_node_child_process, ref_node_fs, ref_node_os, ref_node_path, status (+9 more)

### Community 105 - "baseline.py"
Cohesion: 0.36
Nodes (8): calistir(), main(), oku(), Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve…, motor verilirse (uret(msgs, kayit) -> (metin, ilk_token_sn)) onu kullanır;…, Kaydedilmiş sonuçları modeli yeniden çalıştırmadan güncel kurallarla puanlar., veri_yukle(), yeniden_puanla()

### Community 107 - "courses.mjs"
Cohesion: 0.33
Nodes (5): args, list(), ok(), [room], topics

### Community 108 - "courses.ts"
Cohesion: 0.14
Nodes (13): Library(), Library(), blank(), Course, CourseCache, Library, Mode, Room (+5 more)

### Community 110 - "1. Eğitim Erişim Asistanı"
Cohesion: 0.67
Nodes (3): 1. Eğitim Erişim Asistanı, Planlı telefon görüşmeleri, Uygulamada internetsiz SMS modu

### Community 112 - "Fake"
Cohesion: 0.33
Nodes (4): transport(), Fake, gemini(), fixture

### Community 113 - "booklets.mjs"
Cohesion: 0.40
Nodes (5): answers, args, mine(), ok(), paper

### Community 118 - "mobile/tsconfig.json"
Cohesion: 0.40
Nodes (4): compilerOptions, strict, extends, expo/tsconfig.base

### Community 119 - "TelefonAsistani"
Cohesion: 0.19
Nodes (7): Arama, Bağlam burada BİR KEZ çekilir: öğrenci bilgisi (TK), soru planı (RAG + banka),…, Telefonda okunacak soru: şıklar kısa, sayılar TTS'te sözle okunur., ses_soru_metni(), SesYaniti, TelefonAsistani, Telefon asistanı (10.3, 10.4, 10.5)

### Community 125 - "profiles.mjs"
Cohesion: 0.40
Nodes (4): ok(), plan, read(), settings

### Community 126 - "calistir.sh"
Cohesion: 0.50
Nodes (3): HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

## Knowledge Gaps
- **527 isolated node(s):** `calistir.sh script`, `HF_HUB_DISABLE_XET`, `NO_PROXY`, `Course`, `Library` (+522 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 973 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `bookletPDF()` connect `screens/booklets.tsx` to `screens/knowledge-map.tsx`, `knowledge.ts`, `materials.test.ts`, `EsitAI-Ekip-Yol-Haritasi.md`?**
  _High betweenness centrality (0.420) - this node is a cross-community bridge._
- **Why does `Manrope yazı tipi lisansı` connect `EsitAI-Ekip-Yol-Haritasi.md` to `screens/booklets.tsx`?**
  _High betweenness centrality (0.419) - this node is a cross-community bridge._
- **Why does `7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)` connect `7.1–7.2 | Kesirler bilgi haritası (1–8. sınıf)` to `kesir`, `EsitAI-Ekip-Yol-Haritasi.md`?**
  _High betweenness centrality (0.299) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `calistir.sh script`, `HF_HUB_DISABLE_XET`, `NO_PROXY` to the rest of the system?**
  _527 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.10984848484848485 - nodes in this community are weakly interconnected._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._