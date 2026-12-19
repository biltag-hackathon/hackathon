# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 46 files · ~33,985 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 5, .jsonl 5, .ini 1)

## Summary
- 698 nodes · 1442 edges · 41 communities (34 shown, 7 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 65 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3bbbf139`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- baseline.py
- test_telefon.py
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- on_kontrol.py
- asistan/servis.py
- sms_asistani.py
- test_sms_asistani.py
- tts.py
- OpenAIIstemci
- test_baglam.py
- AGENTS.md
- esitai_rag/servis.py
- veri.py
- Depo
- test_rag.py
- Bolutleyici
- 4. Biçim
- oturum.py
- .baglam
- konusma_metni
- sade_metin
- depo.py
- telefon_servis.py
- Belge
- EşitAI RAG servisi: büyük model (uygulama ve web asistanı)
- .isle
- y_kodu
- Baglam
- veri_hazirla.py
- veri_klasoru
- SahteLLM
- .kodla
- ascii_yap
- parcala
- YerelGGUF
- _llm_sunucusu
- OpenAIUyumlu
- Referans

## God Nodes (most connected - your core abstractions)
1. `Depo` - 35 edges
2. `RagServisi` - 28 edges
3. `SmsAsistani` - 22 edges
4. `EşitAI | Ekip yol haritası` - 20 edges
5. `Belge` - 19 edges
6. `Baglam` - 19 edges
7. `BaglamSaglayici` - 19 edges
8. `veri_klasorunu_oku()` - 17 edges
9. `TelefonAsistani` - 17 edges
10. `SahteModel` - 16 edges

## Surprising Connections (you probably didn't know these)
- `4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`` --references--> `Odev`  [INFERRED]
  ai/VERI_ISTEGI_GENEL_ASISTAN.md → ai/rag/esitai_rag/depo.py
- `Henüz yok` --references--> `Depo`  [INFERRED]
  ai/rag/README.md → ai/rag/esitai_rag/depo.py
- `Gerilemeler ve açık noktalar` --references--> `denetle()`  [INFERRED]
  sms-telefon-asistani/degerlendirme/COLAB_DENEME_1.md → sms-telefon-asistani/asistan/guvenlik.py
- `8. Mevcut verinden ne işe yarıyor` --references--> `ascii_yap()`  [INFERRED]
  ai/VERI_ISTEGI_GENEL_ASISTAN.md → ai/rag/esitai_rag/metin.py
- `test_webhook_imza_ve_yineleme()` --indirect_call--> `servis()`  [INFERRED]
  sms-telefon-asistani/testler/test_sms_asistani.py → ai/rag/tests/test_rag.py

## Import Cycles
- None detected.

## Communities (41 total, 7 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.08
Nodes (35): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+27 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.04
Nodes (46): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+38 more)

### Community 2 - "baseline.py"
Cohesion: 0.09
Nodes (28): calistir(), HF, LlamaCpp, main(), oku(), Başlangıç (baseline) değerlendirmesi: modeli diyalog örneklerinde çalıştırır ve…, motor verilirse (uret(msgs, kayit) -> (metin, ilk_token_sn)) onu kullanır;…, Kaydedilmiş sonuçları modeli yeniden çalıştırmadan güncel kurallarla puanlar. (+20 more)

### Community 3 - "test_telefon.py"
Cohesion: 0.18
Nodes (15): Cozum, asistan(), _konusma_cerceveleri(), _konusmayi_al(), Telefon asistanı testleri (model, STT ve TTS sahte)., Asistanın bir konuşmasını (media... mark) okur, mark adını döndürür., SahteSTT, test_duyulamayinca_iki_denemede_kapatir() (+7 more)

### Community 4 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.12
Nodes (13): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+5 more)

### Community 5 - "on_kontrol.py"
Cohesion: 0.18
Nodes (16): fractions, degerlendir(), Degerlendirme, katla(), kesir_bul(), _ortak(), Öğrenci cevabını modelden önce kural tabanlı değerlendirir. Baseline'da model…, Öğrenci mesajını soru bağlamında sınıflandırır. soru None ise yalnızca… (+8 more)

### Community 6 - "asistan/servis.py"
Cohesion: 0.15
Nodes (17): BackgroundTasks, FastAPI, get, hashlib, hmac, asistan_sms(), imza_dogru(), _isle_ve_gonder() (+9 more)

### Community 7 - "sms_asistani.py"
Cohesion: 0.16
Nodes (17): dataclasses, json, logging, pathlib, re, Temel'in RAG servisine ve TK'nin öğrenci eşlemesine bağlantı. 1. Öğrenci…, Senaryolu SMS sohbeti: öğrenci mesajlarını sırayla gönderir, asistanın…, EşitAI SMS (10.2) ve telefon (10.3) erişim asistanı çekirdeği. (+9 more)

### Community 8 - "test_sms_asistani.py"
Cohesion: 0.09
Nodes (40): parametrize, cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), Model çıktısı için son süzgeç ve modelsiz yedek cevaplar. Model ne üretirse… (+32 more)

### Community 9 - "tts.py"
Cohesion: 0.13
Nodes (24): base64, numpy, AkisSeyreltici, _alcak_geciren(), mulaw_coz(), mulaw_kodla(), ndarray, Telefon sesi yardımcıları (yalnızca numpy): G.711 μ-law, yeniden örnekleme,… (+16 more)

### Community 10 - "OpenAIIstemci"
Cohesion: 0.25
Nodes (4): OpenAIIstemci, _ortam(), ESITAI_MODEL_<ad> yoksa ESITAI_LLM_<ad karşılığı> (Temel'in adları)., test_bos_model_cevabi_yedege_duser()

### Community 11 - "test_baglam.py"
Cohesion: 0.06
Nodes (32): Exception, BaglamSaglayici, DosyaEslemesi, OgrenciBilgisi, rag_sorusunu_cevir(), RagIstemci, SMS ve telefon için ortak: öğrenci bilgisi, ödevler ve oturum/arama başında…, Öncelik: istekte gelen bilgi (TK) > eşleme dosyası. (+24 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.13
Nodes (29): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), date, Sınıf filtreli hibrit arama: anlamsal benzerlik + Türkçe kök eşleşmesi., Öğrencinin sorusunu öğretmenin yüklediği sorularla eşleştirir (yalnızca o… (+21 more)

### Community 15 - "veri.py"
Cohesion: 0.12
Nodes (26): ESITAI_VERI: Musa'nın veri klasörü (bilgi haritası için). Bilgi tabanının…, varsayilan_servis(), BgeM3Embedder, BAAI/bge-m3: çok dilli, Türkçeyi destekler, 1024 boyutlu vektör üretir., anlatim_belgeleri(), bilgi_tabanini_yukle(), BilgiHaritasi, harita_belgeleri() (+18 more)

### Community 16 - "Depo"
Cohesion: 0.12
Nodes (14): Depo, date, Önceki sürümle oluşturulmuş veritabanlarını yeni sütunlarla günceller., Bir sınıfın öğretmen sorularını ve vektörlerini döndürür. Başka sınıfın sorusu…, KokHashEmbedder, Testler için: kelime köklerini sabit boyutlu bir vektöre karma (hash) ile…, LLM, Protocol (+6 more)

### Community 17 - "test_rag.py"
Cohesion: 0.09
Nodes (6): BozukLLM, test_llm_kopunca_kaynaktan_cevap_doner(), test_soru_numarasi_okunur(), test_turkce_kucuk_harf_ve_kokler(), fastapi_testclient, pytest

### Community 18 - "Bolutleyici"
Cohesion: 0.14
Nodes (11): Bolutleyici, Enerji tabanlı konuşma bölütleme (VAD). 20 ms'lik çerçevelerle beslenir, bitmiş…, Konuşma bittiyse tüm konuşmayı (float32) döndürür, yoksa None., ndarray, WhisperSTT, AramaOturumu, Bilesenler, medya() (+3 more)

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 20 - "oturum.py"
Cohesion: 0.12
Nodes (9): collections, BellekDeposu, Oturum, SMS oturumları. Telefon numarası saklanmaz; yalnızca anahtarlı özeti (HMAC)…, dosya_denetle(), main(), Path, Veri biçimi denetleyicisi (Musa'nın veri isteğindeki kurallar). Kullanım:… (+1 more)

### Community 21 - ".baglam"
Cohesion: 0.15
Nodes (9): Cevap, cevap_sizdi_mi(), KazanimBilgisi, _normal(), Öğrencinin sorusu için kazanım, ön koşul, anlatım, çözümlü örnek, yanılgı ve…, Her kazanım için bir anlatım: önce öğrencinin ilgi alanına uygun olan, yoksa…, Model yokken (ya da cevap sızdırdığında): öğretmenin kuralına uygun hazır cevap., Cevap sızıntısı karşılaştırması için: küçük harf, işaret çevresindeki boşluklar… (+1 more)

### Community 22 - "konusma_metni"
Cohesion: 0.16
Nodes (11): EmaTTS, kesir_soz(), konusma_metni(), 3, 12 -> 'on ikide üç' (Türkçede kesir paydadan başlayarak okunur)., Telefonda okunacak metin: kesirler ve sayılar sözle, şık harfleri ve işaretler…, 48 kHz float32 parçalar üretir (ilk parça ~1 sn)., Testler için: okunacak metnin yaklaşık süresi kadar sessizlik (saniyede ~14…, sayi_soz() (+3 more)

### Community 23 - "sade_metin"
Cohesion: 0.19
Nodes (10): kisalt(), SMS ve sesli okuma için Markdown ve LaTeX işaretlerini temizler. Örn.…, Metni cümle sınırından keserek `sinir` karaktere indirir., sade_metin(), date, Öğretmenin kaynağı: ödev ya da özel konu anlatımı (başlık + metin) ve isteğe…, SMS ve sesli özetler ödev yüklenirken bir kez hazırlanır. GSM-7 çevirisi ve son…, _tarih_yazisi() (+2 more)

### Community 24 - "depo.py"
Cohesion: 0.21
Nodes (9): Gerçek bge-m3 ve Musa'nın verisiyle uçtan uca deneme (büyük model asistanı).…, Odev, Ödevlerin ve vektör parçalarının SQLite deposu. Prototip için yerel SQLite…, Öğretmenin sınıfa yüklediği kaynak: ödev ya da konu anlatımı., EşitAI RAG servisi: büyük modelin (uygulama ve web) bilgi tabanı ve öğretmen…, argparse, datetime, secrets (+1 more)

### Community 25 - "telefon_servis.py"
Cohesion: 0.20
Nodes (10): asyncio, os, 10.4 Konuşmayı metne çevirme: Whisper large-v3-turbo + faster-whisper…, post, Request, Twilio Voice + Media Streams bağlantısı: telefon sesi -> VAD -> Whisper ->…, twilio_imza_dogru(), twiml() (+2 more)

### Community 26 - "Belge"
Cohesion: 0.24
Nodes (7): Belge, _ozet(), Parca, ndarray, Müfredat bilgi tabanındaki bir kayıt: kazanım, anlatım, soru veya kavram…, Bir sınıfın tüm parçalarını ve vektörlerini döndürür. Başka sınıfın verisi asla…, Metni değişmemiş belgeleri ayıklar; yeniden yüklemede boşuna embedding…

### Community 27 - "EşitAI RAG servisi: büyük model (uygulama ve web asistanı)"
Cohesion: 0.18
Nodes (7): Öğrenciye söylenmemesi gereken cevaplar (yardım düzeyi ipucu ya da yok olan…, EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar, Öğretmenin konu ve soru yüklemesi

### Community 28 - ".isle"
Cohesion: 0.22
Nodes (5): Arama, Bağlam burada BİR KEZ çekilir: öğrenci bilgisi (TK), soru planı (RAG + banka),…, Telefonda okunacak soru: şıklar kısa, sayılar TTS'te sözle okunur., ses_soru_metni(), SesYaniti

### Community 29 - "y_kodu"
Cohesion: 0.28
Nodes (7): Sistem istemine eklenecek tek satırlık karar notu., aciklama(), Yanılgı (yanlış türü) kodları: SMS/telefon asistanının kısa adları ↔ Musa'nın…, Kısa ad ya da Y kodu -> Y kodu (bilinmiyorsa None)., Model notunda gösterilecek metin: 'pay-payda-karisik: pay ile paydanın yerini…, y_kodu(), test_yanilgi_eslemesi()

### Community 30 - "Baglam"
Cohesion: 0.25
Nodes (7): Baglam, Bir öğrenci sorusu için modele verilecek bilgi paketi., test_baglam_ilgi_alanina_uygun_anlatimi_secer(), test_baglam_kazanim_on_kosul_anlatim_ornek_ve_yanilgi_getirir(), test_baglam_sadece_kendi_sinifinin_odevini_ekler(), test_baglam_ust_sinif_icerigini_getirmez(), test_soru_yanilgiyi_dile_getirirse_yanilgi_dogrudan_gelir()

### Community 31 - "veri_hazirla.py"
Cohesion: 0.29
Nodes (7): baseline, bolum_var(), egitim_konusmalari(), kayitlari_yukle(), Diyalog JSONL kayıtlarını ince ayar için sohbet (conversations) biçimine…, Bölünmüş dosya yoksa bölünmemiş dosyalara düşer., Her diyalog tek bir eğitim örneği olur; train_on_responses_only tüm asistan…

### Community 32 - "veri_klasoru"
Cohesion: 0.40
Nodes (6): istemci(), _jsonl(), ogretmenli_servis(), Path, veri_klasoru(), fixture

### Community 33 - "SahteLLM"
Cohesion: 0.33
Nodes (4): SahteLLM, test_cevap_istemine_baglam_profil_ve_odev_kurali_girer(), test_model_gizli_cevabi_yazarsa_cevap_atilir(), test_ogrenci_dogru_cevabi_kendisi_yazarsa_onaylanabilir()

### Community 35 - "ascii_yap"
Cohesion: 0.50
Nodes (4): ascii_yap(), SMS'in GSM-7 ile 160 karaktere sığması için Türkçe harfleri sadeleştirir., test_ascii_yap(), 8. Mevcut verinden ne işe yarıyor

### Community 36 - "parcala"
Cohesion: 0.50
Nodes (3): parcala(), Metni paragraf sınırlarını koruyarak yaklaşık `hedef` karakterlik parçalara…, test_parcala_paragraflari_korur_ve_uzunu_boler()

## Knowledge Gaps
- **64 isolated node(s):** `Graphify`, `Paralel çalışma sırası`, `Ekipçe kullanım`, `Aşamalar`, `1. Proje analizi ve planlama` (+59 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 281 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Depo` connect `Depo` to `api.py`, `esitai_rag/servis.py`, `veri.py`, `test_rag.py`, `depo.py`, `Belge`, `EşitAI RAG servisi: büyük model (uygulama ve web asistanı)`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Why does `Odev` connect `depo.py` to `api.py`, `esitai_rag/servis.py`, `Depo`, `4. Biçim`, `sade_metin`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Why does `SmsAsistani` connect `test_baglam.py` to `test_sms_asistani.py`, `oturum.py`, `asistan/servis.py`, `sms_asistani.py`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Depo` (e.g. with `varsayilan_servis()` and `ara()`) actually correct?**
  _`Depo` has 8 INFERRED edges - model-reasoned connections that need verification._
- **Are the 10 inferred relationships involving `RagServisi` (e.g. with `uygulama_olustur()` and `varsayilan_servis()`) actually correct?**
  _`RagServisi` has 10 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `SmsAsistani` (e.g. with `BaglamSaglayici` and `ModelHatasi`) actually correct?**
  _`SmsAsistani` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Are the 4 inferred relationships involving `Belge` (e.g. with `BelgeSonucu` and `Baglam`) actually correct?**
  _`Belge` has 4 INFERRED edges - model-reasoned connections that need verification._