# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 35 files · ~22,595 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .jsonl 5, (none) 2, .ipynb 1)

## Summary
- 444 nodes · 937 edges · 18 communities (14 shown, 4 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `339fbdf2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- EşitAI | Ekip yol haritası
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- baseline.py
- test_telefon.py
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- re
- telefon_servis.py
- test_baglam.py
- test_sms_asistani.py
- tts.py
- OpenAIIstemci
- Bolutleyici
- AGENTS.md
- RagIstemci
- dogrula.py
- calistir.sh
- YerelGGUF

## God Nodes (most connected - your core abstractions)
1. `EşitAI | Ekip yol haritası` - 20 edges
2. `SmsAsistani` - 19 edges
3. `BaglamSaglayici` - 17 edges
4. `SahteModel` - 16 edges
5. `degerlendir()` - 16 edges
6. `TelefonAsistani` - 15 edges
7. `yeni()` - 15 edges
8. `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` - 15 edges
9. `main()` - 13 edges
10. `KapaliModel` - 11 edges

## Surprising Connections (you probably didn't know these)
- `SMS asistanı (10.2)` --references--> `sms_metni()`  [INFERRED]
  sms-telefon-asistani/README.md → sms-telefon-asistani/asistan/guvenlik.py
- `Gerilemeler ve açık noktalar` --references--> `denetle()`  [INFERRED]
  sms-telefon-asistani/degerlendirme/COLAB_DENEME_1.md → sms-telefon-asistani/asistan/guvenlik.py
- `Bilesenler` --uses--> `TelefonAsistani`  [INFERRED]
  sms-telefon-asistani/asistan/telefon_servis.py → sms-telefon-asistani/asistan/telefon_asistani.py
- `test_yanlis_turu()` --calls--> `degerlendir()`  [EXTRACTED]
  sms-telefon-asistani/testler/test_sms_asistani.py → sms-telefon-asistani/asistan/on_kontrol.py
- `test_suzgec()` --calls--> `denetle()`  [EXTRACTED]
  sms-telefon-asistani/testler/test_sms_asistani.py → sms-telefon-asistani/asistan/guvenlik.py

## Import Cycles
- None detected.

## Communities (18 total, 4 thin omitted)

### Community 0 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 1 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.08
Nodes (25): 10. Teknoloji kararları ve paralel geliştirme, 1. Eğitim Erişim Asistanı, 2. Kişiselleştirilmiş Eğitim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar (+17 more)

### Community 2 - "baseline.py"
Cohesion: 0.07
Nodes (22): calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Referans, veri_yukle() (+14 more)

### Community 3 - "test_telefon.py"
Cohesion: 0.10
Nodes (19): Cozum, kesir_soz(), konusma_metni(), sayi_soz(), SessizTTS, SahteModel, asistan(), _konusma_cerceveleri() (+11 more)

### Community 4 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.11
Nodes (16): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+8 more)

### Community 5 - "re"
Cohesion: 0.08
Nodes (21): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), kisalt(), sms_metni(), soru_metni(), _soz() (+13 more)

### Community 6 - "telefon_servis.py"
Cohesion: 0.07
Nodes (13): BellekDeposu, numara_ozeti(), Oturum, asistan_sms(), imza_dogru(), _isle_ve_gonder(), OgrenciGirdi, saglik() (+5 more)

### Community 7 - "test_baglam.py"
Cohesion: 0.05
Nodes (25): BaglamSaglayici, DosyaEslemesi, OgrenciBilgisi, rag_sorusunu_cevir(), main(), ModelHatasi, varsayilan_model(), soru_bankasi_yukle() (+17 more)

### Community 8 - "test_sms_asistani.py"
Cohesion: 0.15
Nodes (20): gsm7_mi(), sms_parca_sayisi(), _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla(), test_ilk_mesaj_soru_verir() (+12 more)

### Community 9 - "tts.py"
Cohesion: 0.11
Nodes (17): AkisSeyreltici, _alcak_geciren(), mulaw_coz(), mulaw_kodla(), wav_oku(), wav_yaz(), yeniden_ornekle(), main() (+9 more)

### Community 10 - "OpenAIIstemci"
Cohesion: 0.32
Nodes (3): OpenAIIstemci, _ortam(), test_bos_model_cevabi_yedege_duser()

### Community 11 - "Bolutleyici"
Cohesion: 0.14
Nodes (5): Bolutleyici, WhisperSTT, AramaOturumu, Bilesenler, medya()

### Community 15 - "dogrula.py"
Cohesion: 0.29
Nodes (3): diyalog_denetle(), dosya_denetle(), main()

### Community 16 - "calistir.sh"
Cohesion: 0.29
Nodes (6): ESITAI_MODEL_ADI, ESITAI_MODEL_URL, ESITAI_MODEL_ZAMAN_ASIMI, HF_HUB_DISABLE_XET, NO_PROXY, calistir.sh script

## Knowledge Gaps
- **5 isolated node(s):** `HF_HUB_DISABLE_XET`, `NO_PROXY`, `ESITAI_MODEL_URL`, `ESITAI_MODEL_ADI`, `ESITAI_MODEL_ZAMAN_ASIMI`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 177 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `SMS ve Telefon Eğitim Erişim Asistanı (İzzet)` connect `SMS ve Telefon Eğitim Erişim Asistanı (İzzet)` to `test_baglam.py`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `HF_HUB_DISABLE_XET`, `NO_PROXY`, `ESITAI_MODEL_URL` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Why does `TelefonAsistani` connect `test_baglam.py` to `test_telefon.py`, `re`, `telefon_servis.py`, `Bolutleyici`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Why does `SmsAsistani` connect `re` to `telefon_servis.py`, `test_baglam.py`, `test_sms_asistani.py`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Should `baseline.py` be split into smaller, more focused modules?**
  _Cohesion score 0.06755260243632337 - nodes in this community are weakly interconnected._