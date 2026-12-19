# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- Corpus is ~3,399 words - fits in a single context window. You may not need a graph.

## Summary
- 50 nodes · 80 edges · 8 communities
- Extraction: 66% EXTRACTED · 34% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Eğitim Erişim Asistanı ve Altyapı
- Platform Vizyonu ve Öğretmen Araçları
- Planlama ve Hackathon Hazırlığı
- Erişilebilirlik ve Test
- Cihazsız Eğitim ve Materyal Dönüşümü
- Kişiselleştirilmiş Yapay Zekâ Öğretmeni
- Bilgi Haritası ve Eksik Tespiti
- Dinamik Öğrenci Profili

## God Nodes (most connected - your core abstractions)
1. `EşitAI Ekip Yol Haritası (16 aşama, 123 görev)` - 17 edges
2. `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` - 12 edges
3. `Eğitim Erişim Asistanı` - 6 edges
4. `Dinamik öğrenci profili` - 6 edges
5. `Kişiselleştirilmiş Eğitim Asistanı` - 5 edges
6. `Kişisel bilgi haritası` - 5 edges
7. `Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı` - 5 edges
8. `Planlı telefon görüşmeleri` - 4 edges
9. `Eğitim materyallerinin dönüştürülmesi` - 4 edges
10. `Öğretmen Paneli` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Aşama 6: Kişiselleştirilmiş Eğitim Asistanı` --implements--> `Kişiselleştirilmiş Eğitim Asistanı`  [INFERRED]
  EsitAI-Ekip-Yol-Haritasi.md → EsitAI-Proje.md
- `Aşama 5: Dinamik öğrenci profili` --implements--> `Dinamik öğrenci profili`  [INFERRED]
  EsitAI-Ekip-Yol-Haritasi.md → EsitAI-Proje.md
- `El yazısı ve cevap analizi (11.5)` --implements--> `Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı`  [INFERRED]
  EsitAI-Ekip-Yol-Haritasi.md → EsitAI-Proje.md
- `Güvenlik ve kişisel verilerin korunması (2.7)` --implements--> `Tıbbi teşhis koymama ve kişisel veri koruma ilkesi`  [INFERRED]
  EsitAI-Ekip-Yol-Haritasi.md → EsitAI-Proje.md
- `EşitAI Ekip Yol Haritası (16 aşama, 123 görev)` --references--> `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu`  [EXTRACTED]
  EsitAI-Ekip-Yol-Haritasi.md → EsitAI-Proje.md

## Hyperedges (group relationships)
- **İki yapay zekâ asistanının ortak profil ve öğrenme geçmişiyle birlikte çalışması** — esitai_proje_egitim_erisim_asistani, esitai_proje_kisisellestirilmis_egitim_asistani, esitai_proje_dinamik_ogrenci_profili, esitai_proje_ogrenme_gecmisi, esitai_ekip_yol_haritasi_iki_asistan_iletisimi [EXTRACTED 1.00]
- **Cihazsız kitapçık döngüsü: hazırla-onayla-yükle-analiz-haritaya işle** — esitai_proje_kisisel_calisma_kitapcigi, esitai_ekip_yol_haritasi_el_yazisi_analizi, esitai_proje_kisisel_bilgi_haritasi, esitai_ekip_yol_haritasi_cihazsiz_egitim [EXTRACTED 1.00]
- **Öğrenme eksikliği teşhis ve telafi akışı** — esitai_proje_ogrenme_eksikliklerinin_tespiti, esitai_proje_kok_neden_analizi, esitai_proje_kavram_yanilgilari, esitai_proje_telafi_programlari, esitai_proje_kisisel_bilgi_haritasi [INFERRED 0.85]

## Communities (8 total, 0 thin omitted)

### Community 0 - "Eğitim Erişim Asistanı ve Altyapı"
Cohesion: 0.29
Nodes (10): Aşama 10: Eğitim Erişim Asistanı, Güvenlik ve kişisel verilerin korunması (2.7), İki asistan arasındaki iletişim (2.4), Aşama 2: Sistem mimarisi, SMS ve telefon altyapısı (2.5), Konuşmayı metne / metni sese dönüştürme (10.4-10.5), Eğitim Erişim Asistanı, Ortak öğrenme geçmişi (+2 more)

### Community 1 - "Platform Vizyonu ve Öğretmen Araçları"
Cohesion: 0.32
Nodes (8): Aşama 13: Öğretmen paneli ve Eşitsizlik Radarı, Aşama 14: Sanal laboratuvar, Eğitim Eşitsizliği Radarı, EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu, Eğitimde fırsat eşitsizliği (problem), Öğretmen Paneli, Sanal Laboratuvar, Slogan: Eğitim herkese ulaşmalı

### Community 2 - "Planlama ve Hackathon Hazırlığı"
Cohesion: 0.33
Nodes (7): Canlı demo senaryosu (16.3), Aşama 16: Hackathon hazırlığı, Hackathon MVP kapsamı (görev 1.4), Aşama 1: Proje analizi ve planlama, Aşama 4: Temel platform, Aşama 3: UI/UX tasarımı, EşitAI Ekip Yol Haritası (16 aşama, 123 görev)

### Community 3 - "Erişilebilirlik ve Test"
Cohesion: 0.33
Nodes (6): Düşük internet hızında çalışma testleri (15.5), Aşama 12: Erişilebilir eğitim, Aşama 15: Test ve optimizasyon, Engelli öğrenciler için erişilebilir eğitim, Tıbbi teşhis koymama ve kişisel veri koruma ilkesi, Öğrenciye göre uyarlanan arayüz

### Community 4 - "Cihazsız Eğitim ve Materyal Dönüşümü"
Cohesion: 0.50
Nodes (5): Aşama 11: Cihazsız eğitim sistemi, El yazısı ve cevap analizi (11.5), Aşama 9: Eğitim materyallerinin dönüştürülmesi, Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı, Eğitim materyallerinin dönüştürülmesi

### Community 5 - "Kişiselleştirilmiş Yapay Zekâ Öğretmeni"
Cohesion: 0.40
Nodes (5): Aşama 8: Kendini değerlendiren yapay zekâ, Aşama 6: Kişiselleştirilmiş Eğitim Asistanı, Kendini Değerlendiren Yapay Zekâ Öğretmeni, Kişiselleştirilmiş Eğitim Asistanı, Kişisel telafi programları

### Community 6 - "Bilgi Haritası ve Eksik Tespiti"
Cohesion: 0.60
Nodes (5): Aşama 7: Kişisel Bilgi Haritası, Kavram yanılgıları, Kişisel bilgi haritası, Eksikliğin kaynağını araştırma (kök neden), Öğrenme eksikliklerinin tespit edilmesi

### Community 7 - "Dinamik Öğrenci Profili"
Cohesion: 0.67
Nodes (4): Aşama 5: Dinamik öğrenci profili, Dinamik öğrenci profili, İlgi alanına göre örnek (futbol-kesir örneği), Aynı sınıfta tek kaynaktan farklı dersler

## Knowledge Gaps
- **4 isolated node(s):** `Kişisel telafi programları`, `Slogan: Eğitim herkese ulaşmalı`, `Aşama 3: UI/UX tasarımı`, `Aşama 4: Temel platform`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 4 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `EşitAI Ekip Yol Haritası (16 aşama, 123 görev)` connect `Planlama ve Hackathon Hazırlığı` to `Eğitim Erişim Asistanı ve Altyapı`, `Platform Vizyonu ve Öğretmen Araçları`, `Erişilebilirlik ve Test`, `Cihazsız Eğitim ve Materyal Dönüşümü`, `Kişiselleştirilmiş Yapay Zekâ Öğretmeni`, `Bilgi Haritası ve Eksik Tespiti`, `Dinamik Öğrenci Profili`?**
  _High betweenness centrality (0.559) - this node is a cross-community bridge._
- **Why does `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` connect `Platform Vizyonu ve Öğretmen Araçları` to `Eğitim Erişim Asistanı ve Altyapı`, `Planlama ve Hackathon Hazırlığı`, `Erişilebilirlik ve Test`, `Cihazsız Eğitim ve Materyal Dönüşümü`, `Kişiselleştirilmiş Yapay Zekâ Öğretmeni`, `Bilgi Haritası ve Eksik Tespiti`?**
  _High betweenness centrality (0.354) - this node is a cross-community bridge._
- **Why does `Eğitim Erişim Asistanı` connect `Eğitim Erişim Asistanı ve Altyapı` to `Platform Vizyonu ve Öğretmen Araçları`, `Cihazsız Eğitim ve Materyal Dönüşümü`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Eğitim Erişim Asistanı` (e.g. with `Aşama 10: Eğitim Erişim Asistanı` and `Cihazı olmayan öğrenciler için kişisel çalışma kitapçığı`) actually correct?**
  _`Eğitim Erişim Asistanı` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 3 inferred relationships involving `Dinamik öğrenci profili` (e.g. with `Aşama 5: Dinamik öğrenci profili` and `Kişisel bilgi haritası`) actually correct?**
  _`Dinamik öğrenci profili` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `Kişiselleştirilmiş Eğitim Asistanı` (e.g. with `Aşama 6: Kişiselleştirilmiş Eğitim Asistanı` and `Kendini Değerlendiren Yapay Zekâ Öğretmeni`) actually correct?**
  _`Kişiselleştirilmiş Eğitim Asistanı` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Kişisel telafi programları`, `Slogan: Eğitim herkese ulaşmalı`, `Aşama 3: UI/UX tasarımı` to the rest of the system?**
  _4 weakly-connected nodes found - possible documentation gaps or missing edges._