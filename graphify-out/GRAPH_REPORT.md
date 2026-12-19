# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 22 files · ~13,885 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .jsonl 5, (none) 2, .ipynb 1)

## Summary
- 249 nodes · 430 edges · 14 communities (10 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `499bc1de`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- EşitAI | Ekip yol haritası
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- baseline.py
- dogrula.py
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- re
- veri_hazirla.py
- sms_asistani.py
- test_sms_asistani.py
- servis.py
- OpenAIIstemci
- YerelGGUF
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `EşitAI | Ekip yol haritası` - 20 edges
2. `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` - 15 edges
3. `degerlendir()` - 14 edges
4. `SmsAsistani` - 14 edges
5. `yeni()` - 14 edges
6. `kisalt()` - 8 edges
7. `denetle()` - 8 edges
8. `ModelHatasi` - 8 edges
9. `BellekDeposu` - 8 edges
10. `SahteModel` - 8 edges

## Surprising Connections (you probably didn't know these)
- `SmsAsistani` --uses--> `ModelHatasi`  [INFERRED]
  sms-telefon-asistani/asistan/sms_asistani.py → sms-telefon-asistani/asistan/model_istemci.py
- `kayitlari_yukle()` --calls--> `veri_yukle()`  [INFERRED]
  sms-telefon-asistani/egitim/veri_hazirla.py → sms-telefon-asistani/degerlendirme/baseline.py
- `test_suzgec()` --calls--> `denetle()`  [EXTRACTED]
  sms-telefon-asistani/testler/test_sms_asistani.py → sms-telefon-asistani/asistan/guvenlik.py
- `KapaliModel` --uses--> `ModelHatasi`  [INFERRED]
  sms-telefon-asistani/testler/test_sms_asistani.py → sms-telefon-asistani/asistan/model_istemci.py
- `test_on_kontrol()` --calls--> `degerlendir()`  [EXTRACTED]
  sms-telefon-asistani/testler/test_sms_asistani.py → sms-telefon-asistani/asistan/on_kontrol.py

## Import Cycles
- None detected.

## Communities (14 total, 4 thin omitted)

### Community 0 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 1 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.08
Nodes (25): 10. Teknoloji kararları ve paralel geliştirme, 1. Eğitim Erişim Asistanı, 2. Kişiselleştirilmiş Eğitim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar (+17 more)

### Community 2 - "baseline.py"
Cohesion: 0.09
Nodes (17): calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Referans, veri_yukle() (+9 more)

### Community 3 - "dogrula.py"
Cohesion: 0.29
Nodes (3): diyalog_denetle(), dosya_denetle(), main()

### Community 4 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.18
Nodes (9): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab'da ince ayar (10.19), Klasörler, Puanlama, SMS asistanı (10.2), SMS ve Telefon Eğitim Erişim Asistanı (İzzet) (+1 more)

### Community 5 - "re"
Cohesion: 0.11
Nodes (19): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), kisalt(), soru_metni(), _soz(), temizle() (+11 more)

### Community 6 - "veri_hazirla.py"
Cohesion: 0.15
Nodes (5): baglam_paketi(), mesajlari_hazirla(), bolum_var(), egitim_konusmalari(), kayitlari_yukle()

### Community 7 - "sms_asistani.py"
Cohesion: 0.11
Nodes (7): main(), varsayilan_model(), BellekDeposu, numara_ozeti(), Oturum, SmsAsistani, Yanit

### Community 8 - "test_sms_asistani.py"
Cohesion: 0.15
Nodes (17): ModelHatasi, KapaliModel, SahteModel, _soruya_getir(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla(), test_ilk_mesaj_soru_verir() (+9 more)

### Community 9 - "servis.py"
Cohesion: 0.12
Nodes (8): asistan_sms(), imza_dogru(), _isle_ve_gonder(), saglik(), sms_gonder(), SmsGirdi, webhook_sms(), soru_bankasi_yukle()

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `degerlendir()` connect `re` to `sms_asistani.py`, `test_sms_asistani.py`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `SmsAsistani` (e.g. with `ModelHatasi` and `BellekDeposu`) actually correct?**
  _`SmsAsistani` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Why does `SmsAsistani` connect `sms_asistani.py` to `re`, `veri_hazirla.py`, `test_sms_asistani.py`, `servis.py`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Why does `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` connect `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` to `EşitAI | Ekip yol haritası`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `baseline.py` be split into smaller, more focused modules?**
  _Cohesion score 0.08739495798319327 - nodes in this community are weakly interconnected._