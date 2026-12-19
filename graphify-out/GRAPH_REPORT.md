# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 33 files · ~21,501 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .jsonl 5, (none) 2, .ipynb 1)

## Summary
- 430 nodes · 915 edges · 15 communities (12 shown, 3 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 36 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3675716a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- EşitAI | Ekip yol haritası
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- baseline.py
- test_telefon.py
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- re
- servis.py
- test_baglam.py
- test_sms_asistani.py
- telefon_servis.py
- OpenAIIstemci
- SmsAsistani
- AGENTS.md
- RagIstemci

## God Nodes (most connected - your core abstractions)
1. `SmsAsistani` - 22 edges
2. `EşitAI | Ekip yol haritası` - 20 edges
3. `BaglamSaglayici` - 19 edges
4. `TelefonAsistani` - 17 edges
5. `degerlendir()` - 16 edges
6. `SahteModel` - 16 edges
7. `yeni()` - 15 edges
8. `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` - 15 edges
9. `main()` - 13 edges
10. `KapaliModel` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Gerilemeler ve açık noktalar` --references--> `denetle()`  [INFERRED]
  sms-telefon-asistani/degerlendirme/COLAB_DENEME_1.md → sms-telefon-asistani/asistan/guvenlik.py
- `SMS asistanı (10.2)` --references--> `sms_metni()`  [INFERRED]
  sms-telefon-asistani/README.md → sms-telefon-asistani/asistan/guvenlik.py
- `test_bos_model_cevabi_yedege_duser()` --uses--> `ModelHatasi`  [INFERRED]
  sms-telefon-asistani/testler/test_sms_asistani.py → sms-telefon-asistani/asistan/model_istemci.py
- `test_yanlis_turu()` --calls--> `degerlendir()`  [EXTRACTED]
  sms-telefon-asistani/testler/test_sms_asistani.py → sms-telefon-asistani/asistan/on_kontrol.py
- `SmsAsistani` --uses--> `BellekDeposu`  [INFERRED]
  sms-telefon-asistani/asistan/sms_asistani.py → sms-telefon-asistani/asistan/oturum.py

## Import Cycles
- None detected.

## Communities (15 total, 3 thin omitted)

### Community 0 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 1 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.08
Nodes (25): 10. Teknoloji kararları ve paralel geliştirme, 1. Eğitim Erişim Asistanı, 2. Kişiselleştirilmiş Eğitim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar (+17 more)

### Community 2 - "baseline.py"
Cohesion: 0.07
Nodes (20): calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Referans, veri_yukle() (+12 more)

### Community 3 - "test_telefon.py"
Cohesion: 0.10
Nodes (18): Cozum, kesir_soz(), konusma_metni(), sayi_soz(), SessizTTS, asistan(), _konusma_cerceveleri(), _konusmayi_al() (+10 more)

### Community 4 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.11
Nodes (15): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+7 more)

### Community 5 - "re"
Cohesion: 0.09
Nodes (20): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), kisalt(), sms_metni(), _soz(), temizle() (+12 more)

### Community 6 - "servis.py"
Cohesion: 0.09
Nodes (11): BellekDeposu, numara_ozeti(), Oturum, asistan_sms(), imza_dogru(), _isle_ve_gonder(), OgrenciGirdi, saglik() (+3 more)

### Community 7 - "test_baglam.py"
Cohesion: 0.06
Nodes (16): DosyaEslemesi, OgrenciBilgisi, rag_sorusunu_cevir(), varsayilan_model(), YerelGGUF, soru_bankasi_yukle(), aciklama(), y_kodu() (+8 more)

### Community 8 - "test_sms_asistani.py"
Cohesion: 0.14
Nodes (21): gsm7_mi(), sms_parca_sayisi(), SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla() (+13 more)

### Community 9 - "telefon_servis.py"
Cohesion: 0.07
Nodes (20): AkisSeyreltici, _alcak_geciren(), Bolutleyici, mulaw_coz(), mulaw_kodla(), wav_oku(), wav_yaz(), yeniden_ornekle() (+12 more)

### Community 10 - "OpenAIIstemci"
Cohesion: 0.32
Nodes (3): OpenAIIstemci, _ortam(), test_bos_model_cevabi_yedege_duser()

### Community 11 - "SmsAsistani"
Cohesion: 0.09
Nodes (16): BaglamSaglayici, main(), soru_metni(), ModelHatasi, SmsAsistani, Yanit, Arama, TelefonAsistani (+8 more)

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TelefonAsistani` connect `SmsAsistani` to `test_telefon.py`, `re`, `test_baglam.py`, `telefon_servis.py`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `SmsAsistani` (e.g. with `BaglamSaglayici` and `ModelHatasi`) actually correct?**
  _`SmsAsistani` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Why does `SmsAsistani` connect `SmsAsistani` to `servis.py`, `test_baglam.py`, `test_sms_asistani.py`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `BaglamSaglayici` (e.g. with `SmsAsistani` and `TelefonAsistani`) actually correct?**
  _`BaglamSaglayici` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Why does `SMS ve Telefon Eğitim Erişim Asistanı (İzzet)` connect `SMS ve Telefon Eğitim Erişim Asistanı (İzzet)` to `re`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._