# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 30 files · ~19,263 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .jsonl 5, (none) 2, .ipynb 1)

## Summary
- 376 nodes · 759 edges · 14 communities (12 shown, 2 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 25 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9d359e72`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- EşitAI | Ekip yol haritası
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- baseline.py
- test_telefon.py
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- telefon_asistani.py
- telefon_servis.py
- dogrula.py
- test_sms_asistani.py
- tts.py
- Bolutleyici
- SmsAsistani
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `EşitAI | Ekip yol haritası` - 20 edges
2. `degerlendir()` - 16 edges
3. `yeni()` - 15 edges
4. `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` - 15 edges
5. `SahteModel` - 14 edges
6. `TelefonAsistani` - 13 edges
7. `SmsAsistani` - 13 edges
8. `main()` - 13 edges
9. `yeniden_ornekle()` - 11 edges
10. `asistan()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `Gerilemeler ve açık noktalar` --references--> `denetle()`  [INFERRED]
  sms-telefon-asistani/degerlendirme/COLAB_DENEME_1.md → sms-telefon-asistani/asistan/guvenlik.py
- `SMS asistanı (10.2)` --references--> `sms_metni()`  [INFERRED]
  sms-telefon-asistani/README.md → sms-telefon-asistani/asistan/guvenlik.py
- `Bilesenler` --uses--> `TelefonAsistani`  [INFERRED]
  sms-telefon-asistani/asistan/telefon_servis.py → sms-telefon-asistani/asistan/telefon_asistani.py
- `SmsAsistani` --uses--> `ModelHatasi`  [INFERRED]
  sms-telefon-asistani/asistan/sms_asistani.py → sms-telefon-asistani/asistan/model_istemci.py
- `kayitlari_yukle()` --calls--> `veri_yukle()`  [INFERRED]
  sms-telefon-asistani/egitim/veri_hazirla.py → sms-telefon-asistani/degerlendirme/baseline.py

## Import Cycles
- None detected.

## Communities (14 total, 2 thin omitted)

### Community 0 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 1 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.08
Nodes (25): 10. Teknoloji kararları ve paralel geliştirme, 1. Eğitim Erişim Asistanı, 2. Kişiselleştirilmiş Eğitim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar (+17 more)

### Community 2 - "baseline.py"
Cohesion: 0.08
Nodes (19): calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Referans, veri_yukle() (+11 more)

### Community 3 - "test_telefon.py"
Cohesion: 0.09
Nodes (18): Cozum, kesir_soz(), konusma_metni(), sayi_soz(), SessizTTS, asistan(), _konusma_cerceveleri(), _konusmayi_al() (+10 more)

### Community 4 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.12
Nodes (14): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri, Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme) (+6 more)

### Community 5 - "telefon_asistani.py"
Cohesion: 0.08
Nodes (17): cevap_bicimleri(), cevap_sizdi_mi(), denetle(), _soz(), temizle(), degerlendir(), Degerlendirme, katla() (+9 more)

### Community 6 - "telefon_servis.py"
Cohesion: 0.06
Nodes (15): varsayilan_model(), YerelGGUF, BellekDeposu, numara_ozeti(), Oturum, asistan_sms(), imza_dogru(), _isle_ve_gonder() (+7 more)

### Community 7 - "dogrula.py"
Cohesion: 0.13
Nodes (6): diyalog_denetle(), dosya_denetle(), main(), bolum_var(), egitim_konusmalari(), kayitlari_yukle()

### Community 8 - "test_sms_asistani.py"
Cohesion: 0.10
Nodes (25): gsm7_mi(), sms_parca_sayisi(), ModelHatasi, OpenAIIstemci, KapaliModel, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms() (+17 more)

### Community 9 - "tts.py"
Cohesion: 0.14
Nodes (13): AkisSeyreltici, _alcak_geciren(), mulaw_coz(), mulaw_kodla(), wav_oku(), wav_yaz(), yeniden_ornekle(), main() (+5 more)

### Community 10 - "Bolutleyici"
Cohesion: 0.15
Nodes (5): Bolutleyici, WhisperSTT, AramaOturumu, Bilesenler, medya()

### Community 11 - "SmsAsistani"
Cohesion: 0.18
Nodes (9): main(), cozum_acikla(), kisalt(), sms_metni(), soru_metni(), yedek(), SmsAsistani, Yanit (+1 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TelefonAsistani` connect `telefon_asistani.py` to `test_telefon.py`, `telefon_servis.py`, `Bolutleyici`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Why does `SMS ve Telefon Eğitim Erişim Asistanı (İzzet)` connect `SMS ve Telefon Eğitim Erişim Asistanı (İzzet)` to `SmsAsistani`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Why does `sms_metni()` connect `SmsAsistani` to `telefon_asistani.py`, `test_sms_asistani.py`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Should `baseline.py` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._
- **Should `test_telefon.py` be split into smaller, more focused modules?**
  _Cohesion score 0.0946969696969697 - nodes in this community are weakly interconnected._