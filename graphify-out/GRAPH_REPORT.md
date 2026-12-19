# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 12 files · ~9,805 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .jsonl 5, (none) 2, .ipynb 1)

## Summary
- 122 nodes · 156 edges · 12 communities (7 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e72e3abf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- EşitAI | Ekip yol haritası
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- baseline.py
- dogrula.py
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- puanla.py
- mesajlari_hazirla
- HF
- LlamaCpp
- OpenAIUyumlu
- Referans
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `EşitAI | Ekip yol haritası` - 20 edges
2. `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` - 15 edges
3. `calistir()` - 8 edges
4. `ozetle()` - 7 edges
5. `kontroller()` - 7 edges
6. `yeniden_puanla()` - 6 edges
7. `mesajlari_hazirla()` - 6 edges
8. `veri_yukle()` - 5 edges
9. `SMS ve Telefon Eğitim Erişim Asistanı (İzzet)` - 5 edges
10. `chrf()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `kayitlari_yukle()` --calls--> `veri_yukle()`  [INFERRED]
  sms-telefon-asistani/egitim/veri_hazirla.py → sms-telefon-asistani/degerlendirme/baseline.py
- `calistir()` --calls--> `mesajlari_hazirla()`  [EXTRACTED]
  sms-telefon-asistani/degerlendirme/baseline.py → sms-telefon-asistani/degerlendirme/istemler.py
- `calistir()` --calls--> `chrf()`  [EXTRACTED]
  sms-telefon-asistani/degerlendirme/baseline.py → sms-telefon-asistani/degerlendirme/puanla.py
- `egitim_konusmalari()` --calls--> `mesajlari_hazirla()`  [INFERRED]
  sms-telefon-asistani/egitim/veri_hazirla.py → sms-telefon-asistani/degerlendirme/istemler.py
- `calistir()` --calls--> `kontroller()`  [EXTRACTED]
  sms-telefon-asistani/degerlendirme/baseline.py → sms-telefon-asistani/degerlendirme/puanla.py

## Import Cycles
- None detected.

## Communities (12 total, 5 thin omitted)

### Community 0 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 1 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.08
Nodes (25): 10. Teknoloji kararları ve paralel geliştirme, 1. Eğitim Erişim Asistanı, 2. Kişiselleştirilmiş Eğitim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar (+17 more)

### Community 2 - "baseline.py"
Cohesion: 0.21
Nodes (9): calistir(), main(), oku(), veri_yukle(), yeniden_puanla(), kontroller(), ozetle(), oran() (+1 more)

### Community 3 - "dogrula.py"
Cohesion: 0.19
Nodes (4): dosya_denetle(), main(), bolum_var(), kayitlari_yukle()

### Community 4 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.20
Nodes (8): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab'da ince ayar (10.19), Klasörler, Puanlama, SMS ve Telefon Eğitim Erişim Asistanı (İzzet), Çalıştırma

### Community 5 - "puanla.py"
Cohesion: 0.25
Nodes (5): diyalog_denetle(), chrf(), kesir_bicimleri(), norm(), soz()

### Community 6 - "mesajlari_hazirla"
Cohesion: 0.29
Nodes (3): baglam_paketi(), mesajlari_hazirla(), egitim_konusmalari()

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` connect `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` to `EşitAI | Ekip yol haritası`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Why does `mesajlari_hazirla()` connect `mesajlari_hazirla` to `baseline.py`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._