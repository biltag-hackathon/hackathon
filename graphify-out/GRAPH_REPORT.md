# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 30 files · ~18,925 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .jsonl 5, (none) 2, .ipynb 1)

## Summary
- 369 nodes · 743 edges · 13 communities (11 shown, 2 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 24 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `213e6b2f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- EşitAI | Ekip yol haritası
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- baseline.py
- test_telefon.py
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- telefon_asistani.py
- servis.py
- test_sms_asistani.py
- telefon_servis.py
- Bolutleyici
- AGENTS.md
- TelefonAsistani

## God Nodes (most connected - your core abstractions)
1. `EşitAI | Ekip yol haritası` - 20 edges
2. `degerlendir()` - 16 edges
3. `yeni()` - 15 edges
4. `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` - 15 edges
5. `SahteModel` - 14 edges
6. `TelefonAsistani` - 13 edges
7. `SmsAsistani` - 13 edges
8. `main()` - 13 edges
9. `asistan()` - 11 edges
10. `ModelHatasi` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Gerilemeler ve açık noktalar` --references--> `denetle()`  [INFERRED]
  sms-telefon-asistani/degerlendirme/COLAB_DENEME_1.md → sms-telefon-asistani/asistan/guvenlik.py
- `SMS asistanı (10.2)` --references--> `sms_metni()`  [INFERRED]
  sms-telefon-asistani/README.md → sms-telefon-asistani/asistan/guvenlik.py
- `SmsAsistani` --uses--> `ModelHatasi`  [INFERRED]
  sms-telefon-asistani/asistan/sms_asistani.py → sms-telefon-asistani/asistan/model_istemci.py
- `test_yanlis_turu()` --calls--> `degerlendir()`  [EXTRACTED]
  sms-telefon-asistani/testler/test_sms_asistani.py → sms-telefon-asistani/asistan/on_kontrol.py
- `test_konusma_metni()` --calls--> `konusma_metni()`  [EXTRACTED]
  sms-telefon-asistani/testler/test_telefon.py → sms-telefon-asistani/asistan/tts.py

## Import Cycles
- None detected.

## Communities (13 total, 2 thin omitted)

### Community 0 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 1 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.08
Nodes (25): 10. Teknoloji kararları ve paralel geliştirme, 1. Eğitim Erişim Asistanı, 2. Kişiselleştirilmiş Eğitim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar (+17 more)

### Community 2 - "baseline.py"
Cohesion: 0.05
Nodes (25): calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Referans, veri_yukle() (+17 more)

### Community 3 - "test_telefon.py"
Cohesion: 0.10
Nodes (18): Cozum, kesir_soz(), konusma_metni(), sayi_soz(), SessizTTS, asistan(), _konusma_cerceveleri(), _konusmayi_al() (+10 more)

### Community 4 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.10
Nodes (16): sms_metni(), 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab deneme 1: LoRA hattı (36 örnek, T4), Gerilemeler ve açık noktalar, Sonraki adım, T4 süreleri (+8 more)

### Community 5 - "telefon_asistani.py"
Cohesion: 0.09
Nodes (20): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), kisalt(), soru_metni(), _soz(), temizle() (+12 more)

### Community 6 - "servis.py"
Cohesion: 0.06
Nodes (16): main(), varsayilan_model(), YerelGGUF, BellekDeposu, numara_ozeti(), Oturum, asistan_sms(), imza_dogru() (+8 more)

### Community 8 - "test_sms_asistani.py"
Cohesion: 0.11
Nodes (24): gsm7_mi(), sms_parca_sayisi(), ModelHatasi, OpenAIIstemci, KapaliModel, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms() (+16 more)

### Community 9 - "telefon_servis.py"
Cohesion: 0.12
Nodes (12): mulaw_coz(), mulaw_kodla(), wav_oku(), wav_yaz(), yeniden_ornekle(), main(), dinle(), twilio_imza_dogru() (+4 more)

### Community 10 - "Bolutleyici"
Cohesion: 0.25
Nodes (3): Bolutleyici, AramaOturumu, medya()

### Community 14 - "TelefonAsistani"
Cohesion: 0.16
Nodes (4): WhisperSTT, Arama, TelefonAsistani, Bilesenler

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TelefonAsistani` connect `TelefonAsistani` to `test_telefon.py`, `telefon_asistani.py`, `servis.py`, `telefon_servis.py`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Why does `sms_metni()` connect `SMS ve Telefon Eğitim Erişim Asistanı (İzzet)` to `telefon_asistani.py`, `servis.py`, `test_sms_asistani.py`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `baseline.py` be split into smaller, more focused modules?**
  _Cohesion score 0.05143191116306254 - nodes in this community are weakly interconnected._
- **Should `test_telefon.py` be split into smaller, more focused modules?**
  _Cohesion score 0.0967741935483871 - nodes in this community are weakly interconnected._
- **Should `SMS ve Telefon Eğitim Erişim Asistanı (İzzet)` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._