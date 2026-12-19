# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 48 files · ~35,079 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: (none) 5, .jsonl 5, .ini 1)

## Summary
- 699 nodes · 1509 edges · 31 communities (25 shown, 6 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 101 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `466570b0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.py
- EşitAI | Ekip yol haritası
- baseline.py
- test_sms_asistani.py
- SmsAsistani
- on_kontrol.py
- asistan/servis.py
- sms_asistani.py
- test_sms_asistani.py
- telefon_servis.py
- OpenAIIstemci
- test_baglam.py
- AGENTS.md
- esitai_rag/servis.py
- Depo
- RagIstemci
- test_rag.py
- BozukLLM
- 4. Biçim
- oturum.py
- .ara
- kisalt
- EşitAI RAG servisi: büyük model (uygulama ve web asistanı)
- .isle
- y_kodu
- veri_klasoru
- SahteLLM
- ascii_yap
- parcala
- llm.py

## God Nodes (most connected - your core abstractions)
1. `Depo` - 36 edges
2. `RagServisi` - 28 edges
3. `SmsAsistani` - 22 edges
4. `EşitAI | Ekip yol haritası` - 20 edges
5. `Belge` - 19 edges
6. `BaglamSaglayici` - 19 edges
7. `veri_klasorunu_oku()` - 18 edges
8. `TelefonAsistani` - 17 edges
9. `SahteModel` - 16 edges
10. `degerlendir()` - 15 edges

## Surprising Connections (you probably didn't know these)
- `4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`` --references--> `Odev`  [INFERRED]
  ai/VERI_ISTEGI_GENEL_ASISTAN.md → ai/rag/esitai_rag/depo.py
- `Henüz yok` --references--> `Depo`  [INFERRED]
  ai/rag/README.md → ai/rag/esitai_rag/depo.py
- `Puanlama` --references--> `chrf()`  [INFERRED]
  sms-telefon-asistani/README.md → sms-telefon-asistani/degerlendirme/puanla.py
- `8. Mevcut verinden ne işe yarıyor` --references--> `ascii_yap()`  [INFERRED]
  ai/VERI_ISTEGI_GENEL_ASISTAN.md → ai/rag/esitai_rag/metin.py
- `test_webhook_imza_ve_yineleme()` --indirect_call--> `servis()`  [INFERRED]
  sms-telefon-asistani/testler/test_sms_asistani.py → ai/rag/tests/test_rag.py

## Import Cycles
- None detected.

## Communities (31 total, 6 thin omitted)

### Community 0 - "api.py"
Cohesion: 0.09
Nodes (20): AramaIstegi, BaglamCikti, BelgeCikti, CevapCikti, CevapIstegi, dosyadan_metin(), EslesenSoruCikti, _kaynak() (+12 more)

### Community 1 - "EşitAI | Ekip yol haritası"
Cohesion: 0.04
Nodes (46): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+38 more)

### Community 2 - "baseline.py"
Cohesion: 0.06
Nodes (22): calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Referans, veri_yukle() (+14 more)

### Community 3 - "test_sms_asistani.py"
Cohesion: 0.09
Nodes (30): Cozum, SessizTTS, SahteModel, _soruya_getir(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla(), test_ilk_mesaj_soru_verir() (+22 more)

### Community 4 - "SmsAsistani"
Cohesion: 0.17
Nodes (4): main(), numara_ozeti(), SmsAsistani, Yanit

### Community 5 - "on_kontrol.py"
Cohesion: 0.16
Nodes (8): degerlendir(), Degerlendirme, katla(), kesir_bul(), _ortak(), sadele(), _sayilastir(), _soz_sayi()

### Community 6 - "asistan/servis.py"
Cohesion: 0.17
Nodes (8): asistan_sms(), imza_dogru(), _isle_ve_gonder(), OgrenciGirdi, saglik(), sms_gonder(), SmsGirdi, webhook_sms()

### Community 7 - "sms_asistani.py"
Cohesion: 0.14
Nodes (3): varsayilan_model(), YerelGGUF, soru_bankasi_yukle()

### Community 8 - "test_sms_asistani.py"
Cohesion: 0.06
Nodes (31): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), gsm7_mi(), kisalt(), sms_metni(), sms_parca_sayisi() (+23 more)

### Community 9 - "telefon_servis.py"
Cohesion: 0.05
Nodes (24): AkisSeyreltici, _alcak_geciren(), Bolutleyici, mulaw_coz(), mulaw_kodla(), wav_oku(), wav_yaz(), yeniden_ornekle() (+16 more)

### Community 10 - "OpenAIIstemci"
Cohesion: 0.20
Nodes (4): ModelHatasi, OpenAIIstemci, _ortam(), test_bos_model_cevabi_yedege_duser()

### Community 11 - "test_baglam.py"
Cohesion: 0.17
Nodes (12): BaglamSaglayici, OgrenciBilgisi, rag_sorusunu_cevir(), SahteRag, test_rag_sorusu_cevrilir(), test_sinif_duzeyi_ustu_yerel_soru_gelmez(), test_sms_odev_komutu_rag_ozetini_gonderir(), test_sms_plan_rag_sorusuyla_baslar_ve_yanilgi_kaydedilir() (+4 more)

### Community 14 - "esitai_rag/servis.py"
Cohesion: 0.07
Nodes (24): ara(), belge_ara(), BelgeSonucu, en_iyi_odevler(), kelime_puani(), Sonuc, soru_ara(), soru_numarasi() (+16 more)

### Community 15 - "Depo"
Cohesion: 0.05
Nodes (30): varsayilan_servis(), Belge, Depo, Odev, _odev(), _ozet(), BgeM3Embedder, KokHashEmbedder (+22 more)

### Community 16 - "RagIstemci"
Cohesion: 0.15
Nodes (3): DosyaEslemesi, RagIstemci, test_dosya_eslemesi()

### Community 17 - "test_rag.py"
Cohesion: 0.11
Nodes (5): test_iki_soru_bicimi_ayni_alanlara_cevrilir(), test_sade_metin_markdown_ve_latex_temizler(), test_soru_numarasi_okunur(), test_turkce_kucuk_harf_ve_kokler(), test_veri_klasoru_okunur_sms_anlatimi_ve_gorselli_soru_atlanir()

### Community 19 - "4. Biçim"
Cohesion: 0.11
Nodes (18): 1. Model ve yöntem, 2. Kapsam, 3. Veri türleri, öncelik ve kayıt sayıları, 4.10 `genel/ogretmen_odevleri.jsonl` ve `genel/rag_sorulari.jsonl`, 4.1 `soru_bankasi.jsonl` (ortak, İzzet'in biçimi ve `kazanim`), 4.2 `kavram_yanilgilari.jsonl` (ortak), 4.3 `genel/diyalog.jsonl` (ana eğitim verisi), 4.4 `genel/altin_set.jsonl` (yalnızca test, eğitime asla girmez) (+10 more)

### Community 20 - "oturum.py"
Cohesion: 0.12
Nodes (5): BellekDeposu, Oturum, diyalog_denetle(), dosya_denetle(), main()

### Community 21 - ".ara"
Cohesion: 0.25
Nodes (6): arama(), test_arama_baska_sinifin_odevini_asla_dondurmez(), test_arama_dogru_odevi_bulur(), test_gecersiz_yardim_duzeyi_reddedilir(), test_llm_istemcisi_dusunmeyi_kapatir_ve_bos_cevabi_reddeder(), test_sinif_id_zorunlu()

### Community 27 - "EşitAI RAG servisi: büyük model (uygulama ve web asistanı)"
Cohesion: 0.29
Nodes (6): EşitAI RAG servisi: büyük model (uygulama ve web asistanı), Henüz yok, Kurulum ve çalıştırma, Tasarım kararları, Uç noktalar, Öğretmenin konu ve soru yüklemesi

### Community 28 - ".isle"
Cohesion: 0.24
Nodes (4): Arama, ses_soru_metni(), SesYaniti, TelefonAsistani

### Community 29 - "y_kodu"
Cohesion: 0.38
Nodes (3): aciklama(), y_kodu(), test_yanilgi_eslemesi()

### Community 32 - "veri_klasoru"
Cohesion: 0.32
Nodes (5): istemci(), _jsonl(), ogretmenli_servis(), test_api_soru_yukleme_ve_cevap_gizliligi(), veri_klasoru()

### Community 33 - "SahteLLM"
Cohesion: 0.33
Nodes (4): SahteLLM, test_cevap_istemine_baglam_profil_ve_odev_kurali_girer(), test_model_gizli_cevabi_yazarsa_cevap_atilir(), test_ogrenci_dogru_cevabi_kendisi_yazarsa_onaylanabilir()

### Community 35 - "ascii_yap"
Cohesion: 0.50
Nodes (3): ascii_yap(), test_ascii_yap(), 8. Mevcut verinden ne işe yarıyor

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Depo` connect `Depo` to `api.py`, `esitai_rag/servis.py`, `test_rag.py`, `EşitAI RAG servisi: büyük model (uygulama ve web asistanı)`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `Depo` (e.g. with `ara()` and `belge_ara()`) actually correct?**
  _`Depo` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `api.py` be split into smaller, more focused modules?**
  _Cohesion score 0.0945945945945946 - nodes in this community are weakly interconnected._
- **Why does `Odev` connect `Depo` to `api.py`, `esitai_rag/servis.py`, `4. Biçim`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `RagServisi` (e.g. with `uygulama_olustur()` and `Sonuc`) actually correct?**
  _`RagServisi` has 8 INFERRED edges - model-reasoned connections that need verification._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.041666666666666664 - nodes in this community are weakly interconnected._
- **Why does `SmsAsistani` connect `SmsAsistani` to `test_sms_asistani.py`, `asistan/servis.py`, `sms_asistani.py`, `OpenAIIstemci`, `test_baglam.py`, `oturum.py`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._