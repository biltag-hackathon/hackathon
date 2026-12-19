# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 11 files · ~9,464 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: .jsonl 5, (none) 1)

## Summary
- 112 nodes · 140 edges · 13 communities (7 shown, 6 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b726f831`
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
- 10. Teknoloji kararları ve paralel geliştirme
- HF
- LlamaCpp
- OpenAIUyumlu
- Referans
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `EşitAI | Ekip yol haritası` - 20 edges
2. `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` - 15 edges
3. `calistir()` - 7 edges
4. `kontroller()` - 7 edges
5. `ozetle()` - 7 edges
6. `yeniden_puanla()` - 6 edges
7. `mesajlari_hazirla()` - 5 edges
8. `kesir_bicimleri()` - 5 edges
9. `chrf()` - 5 edges
10. `veri_yukle()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `calistir()` --calls--> `mesajlari_hazirla()`  [EXTRACTED]
  sms-telefon-asistani/degerlendirme/baseline.py → sms-telefon-asistani/degerlendirme/istemler.py
- `calistir()` --calls--> `kontroller()`  [EXTRACTED]
  sms-telefon-asistani/degerlendirme/baseline.py → sms-telefon-asistani/degerlendirme/puanla.py
- `yeniden_puanla()` --calls--> `kontroller()`  [EXTRACTED]
  sms-telefon-asistani/degerlendirme/baseline.py → sms-telefon-asistani/degerlendirme/puanla.py
- `calistir()` --calls--> `chrf()`  [EXTRACTED]
  sms-telefon-asistani/degerlendirme/baseline.py → sms-telefon-asistani/degerlendirme/puanla.py
- `calistir()` --calls--> `ozetle()`  [EXTRACTED]
  sms-telefon-asistani/degerlendirme/baseline.py → sms-telefon-asistani/degerlendirme/puanla.py

## Import Cycles
- None detected.

## Communities (13 total, 6 thin omitted)

### Community 0 - "EşitAI | Ekip yol haritası"
Cohesion: 0.09
Nodes (21): 10. Eğitim Erişim Asistanı, 11. Cihazsız eğitim sistemi, 12. Erişilebilir eğitim, 13. Öğretmen paneli ve Eşitsizlik Radarı, 14. Sanal laboratuvar, 15. Test ve optimizasyon, 16. Hackathon hazırlığı, 1. Proje analizi ve planlama (+13 more)

### Community 1 - "EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu"
Cohesion: 0.10
Nodes (21): 1. Eğitim Erişim Asistanı, 2. Kişiselleştirilmiş Eğitim Asistanı, 3. Engelli Öğrenciler İçin Erişilebilir Eğitim, 4. Öğrenme Eksikliklerinin Tespit Edilmesi, 5. Kendini Değerlendiren Yapay Zekâ Öğretmeni, 6. Eğitim Materyallerinin Dönüştürülmesi, 7. Sanal Laboratuvar, 8. Öğretmen Paneli ve Eğitim Eşitsizliği Radarı (+13 more)

### Community 2 - "baseline.py"
Cohesion: 0.20
Nodes (9): calistir(), main(), oku(), veri_yukle(), yeniden_puanla(), chrf(), ozetle(), oran() (+1 more)

### Community 3 - "dogrula.py"
Cohesion: 0.24
Nodes (3): diyalog_denetle(), dosya_denetle(), main()

### Community 4 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.22
Nodes (7): 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Klasörler, Puanlama, SMS ve Telefon Eğitim Erişim Asistanı (İzzet), Çalıştırma

### Community 5 - "puanla.py"
Cohesion: 0.46
Nodes (4): kesir_bicimleri(), kontroller(), norm(), soz()

### Community 7 - "10. Teknoloji kararları ve paralel geliştirme"
Cohesion: 0.50
Nodes (4): 10. Teknoloji kararları ve paralel geliştirme, Henüz seçilmemiş hizmetler, Sesli aramalar için ilk aday Twilio Voice, SMS geçidi olarak Android telefon

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` connect `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` to `EşitAI | Ekip yol haritası`, `10. Teknoloji kararları ve paralel geliştirme`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Why does `ozetle()` connect `baseline.py` to `puanla.py`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._