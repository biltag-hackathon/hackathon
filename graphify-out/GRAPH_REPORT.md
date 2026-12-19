# Graph Report - .  (2026-12-19)

## Corpus Check
- Corpus is ~4,687 words - fits in a single context window. You may not need a graph.

## Summary
- 209 nodes · 289 edges · 12 communities
- Extraction: 74% EXTRACTED · 26% INFERRED · 0% AMBIGUOUS · INFERRED: 75 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Erişim ve altyapı
- Bilgi haritası ve basılı eğitim
- Öğrenci profili ve öğretmen paneli
- Materyal dönüştürme
- Erişilebilir arayüz
- Platform ve demo
- Test ve optimizasyon
- Kişisel öğretim ve değerlendirme
- Proje planlama
- Sanal laboratuvar
- Graphify çalışma kuralları
- Çevrimdışı kullanım ve SMS

## God Nodes (most connected - your core abstractions)
1. `Çevrimdışı öncelikli çalışma planı` - 20 edges
2. `Aşama 10. Eğitim Erişim Asistanı` - 19 edges
3. `Ekip yol haritası` - 18 edges
4. `Aşama 15. Test ve optimizasyon` - 15 edges
5. `EşitAI` - 14 edges
6. `Uygulamada internetsiz SMS modu` - 14 edges
7. `Aşama 2. Sistem mimarisi` - 12 edges
8. `Aşama 12. Erişilebilir eğitim` - 12 edges
9. `Aşama 13. Öğretmen paneli ve Eşitsizlik Radarı` - 11 edges
10. `Aşama 6. Kişiselleştirilmiş Eğitim Asistanı` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Aşama 14. Sanal laboratuvar` --ilişkilidir--> `Sanal Laboratuvar`  [INFERRED]
  EsitAI-Ekip-Yol-Haritasi.md → EsitAI-Proje.md
- `Ekip yol haritası` --adımlarında kullanılır--> `Graphify`  [INFERRED]
  EsitAI-Ekip-Yol-Haritasi.md → AGENTS.md
- `3.6 Erişilebilirlik tasarımları` --ilişkilidir--> `Engelli Öğrenciler İçin Erişilebilir Eğitim`  [INFERRED]
  EsitAI-Ekip-Yol-Haritasi.md → EsitAI-Proje.md
- `Aşama 6. Kişiselleştirilmiş Eğitim Asistanı` --ilişkilidir--> `Kişiselleştirilmiş Eğitim Asistanı`  [INFERRED]
  EsitAI-Ekip-Yol-Haritasi.md → EsitAI-Proje.md
- `7.3 Öğrenme eksikliklerini tespit etme` --ilişkilidir--> `Öğrenme Eksikliklerinin Tespit Edilmesi`  [INFERRED]
  EsitAI-Ekip-Yol-Haritasi.md → EsitAI-Proje.md

## Communities (12 total, 0 thin omitted)

### Community 0 - "Erişim ve altyapı"
Cohesion: 0.11
Nodes (24): Aşama 2. Sistem mimarisi, 2.1 Frontend ve backend mimarisi, 2.2 Veritabanı tasarımı, 2.3 Yapay zekâ mimarisi, 2.4 İki asistan arasındaki iletişim, 2.5 SMS ve telefon altyapısı, 2.6 Dosya depolama sistemi, 6.8 Öğrenme geçmişi (+16 more)

### Community 1 - "Bilgi haritası ve basılı eğitim"
Cohesion: 0.11
Nodes (24): Aşama 7. Kişisel Bilgi Haritası, 7.1 Müfredat ve konu ilişkileri, 7.2 Ön koşul bilgilerini belirleme, 7.3 Öğrenme eksikliklerini tespit etme, 7.4 Kök neden analizi, 7.5 Kavram yanılgılarını belirleme, 7.6 Görsel bilgi haritası, 7.7 Kişisel öğrenme rotası (+16 more)

### Community 2 - "Öğrenci profili ve öğretmen paneli"
Cohesion: 0.10
Nodes (22): Aşama 5. Dinamik öğrenci profili, 5.1 Öğrenciyi tanıma anketi, 5.2 İlgi alanları ve hobiler, 5.3 Teknolojik imkânlar, 5.4 Erişilebilirlik ihtiyaçları, 5.5 Akademik seviye belirleme, 5.6 Günlük çalışma kapasitesi, 5.7 Otomatik profil güncelleme (+14 more)

### Community 3 - "Materyal dönüştürme"
Cohesion: 0.11
Nodes (21): 3.4 Öğretmen ekranları, 6.7 Kişisel çalışma ve telafi programları, Aşama 9. Eğitim materyallerinin dönüştürülmesi, 9.1 PDF ve belge yükleme, 9.2 Sunum ve ders notu analizi, 9.3 Kaynaklara dayalı ders anlatımı, 9.4 Kişiselleştirilmiş materyal üretimi, 9.5 Sesli materyal oluşturma (+13 more)

### Community 4 - "Erişilebilir arayüz"
Cohesion: 0.10
Nodes (21): Aşama 3. UI/UX tasarımı, 3.1 Logo ve kurumsal kimlik, 3.2 Renk paleti ve tipografi, 3.3 Öğrenci ekranları, 3.5 Yapay zekâ sohbet ekranı, 3.6 Erişilebilirlik tasarımları, 3.7 Mobil ve masaüstü uyumluluğu, Aşama 12. Erişilebilir eğitim (+13 more)

### Community 5 - "Platform ve demo"
Cohesion: 0.14
Nodes (15): Aşama 4. Temel platform, 4.1 Proje kurulumu, 4.2 Kayıt ve giriş sistemi, 4.3 Öğrenci ve öğretmen hesapları, 4.4 Sınıf oluşturma, 4.5 Sınıfa öğrenci ekleme, 4.6 Ders ve konu yönetimi, Aşama 16. Hackathon hazırlığı (+7 more)

### Community 6 - "Test ve optimizasyon"
Cohesion: 0.14
Nodes (14): 1.3 Kullanıcı senaryolarını hazırlama, 2.7 Güvenlik ve kişisel verilerin korunması, 4.7 Yetkilendirme sistemi, Aşama 15. Test ve optimizasyon, 15.1 Fonksiyonel testler, 15.2 Yapay zekâ doğruluk testleri, 15.4 Güvenlik testleri, 15.5 Düşük internet hızında çalışma testleri (+6 more)

### Community 7 - "Kişisel öğretim ve değerlendirme"
Cohesion: 0.18
Nodes (13): Ekip yol haritası, Aşama 6. Kişiselleştirilmiş Eğitim Asistanı, 6.1 Yapay zekâ entegrasyonu, 6.2 Öğrenciye özel ders anlatımı, 6.4 Seviyeye göre soru oluşturma, 6.5 Cevap değerlendirme, 6.6 Alternatif anlatım yöntemleri, Aşama 8. Kendini değerlendiren yapay zekâ (+5 more)

### Community 8 - "Proje planlama"
Cohesion: 0.22
Nodes (9): Aşama 1. Proje analizi ve planlama, 1.1 Proje kapsamını kesinleştirme, 1.2 Kullanıcı rollerini belirleme, 1.4 Hackathon MVP kapsamını belirleme, 1.5 Kullanılacak teknolojileri araştırma, 1.6 Ücretsiz servisleri ve maliyetleri değerlendirme, 16.3 Canlı demo senaryosu, Problem (+1 more)

### Community 9 - "Sanal laboratuvar"
Cohesion: 0.22
Nodes (9): Aşama 14. Sanal laboratuvar, 14.1 Deney altyapısı, 14.2 Fizik deneyleri, 14.3 Kimya deneyleri, 14.4 Biyoloji simülasyonları, 14.5 Elektrik devreleri, 14.6 Yapay zekâ rehberliği, 14.7 Hata analizi (+1 more)

### Community 10 - "Graphify çalışma kuralları"
Cohesion: 0.40
Nodes (5): Graphify, Grafik güncellik kontrolü, Sınırlı sorgu ve kaynak doğrulama, Artımlı güncelleme, Değişiklik denetimi

### Community 11 - "Çevrimdışı kullanım ve SMS"
Cohesion: 0.06
Nodes (32): Uygulamada internetsiz SMS modu, Çevrimdışı öncelikli çalışma planı, Hesap ve sınıf · bağlantı gereksinimleri, Öğrenci profili · bağlantı gereksinimleri, Ders ve sohbet · bağlantı gereksinimleri, Kişiselleştirme ve telafi · bağlantı gereksinimleri, Test ve ödev · bağlantı gereksinimleri, Bilgi haritası · bağlantı gereksinimleri (+24 more)

## Knowledge Gaps
- **93 isolated node(s):** `1.1 Proje kapsamını kesinleştirme`, `1.2 Kullanıcı rollerini belirleme`, `1.5 Kullanılacak teknolojileri araştırma`, `1.6 Ücretsiz servisleri ve maliyetleri değerlendirme`, `2.1 Frontend ve backend mimarisi` (+88 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Ekip yol haritası` connect `Kişisel öğretim ve değerlendirme` to `Erişim ve altyapı`, `Bilgi haritası ve basılı eğitim`, `Öğrenci profili ve öğretmen paneli`, `Materyal dönüştürme`, `Erişilebilir arayüz`, `Platform ve demo`, `Test ve optimizasyon`, `Proje planlama`, `Sanal laboratuvar`, `Graphify çalışma kuralları`?**
  _High betweenness centrality (0.740) - this node is a cross-community bridge._
- **Why does `EşitAI` connect `Materyal dönüştürme` to `Erişim ve altyapı`, `Bilgi haritası ve basılı eğitim`, `Öğrenci profili ve öğretmen paneli`, `Erişilebilir arayüz`, `Test ve optimizasyon`, `Kişisel öğretim ve değerlendirme`, `Proje planlama`, `Çevrimdışı kullanım ve SMS`?**
  _High betweenness centrality (0.191) - this node is a cross-community bridge._
- **Why does `Aşama 10. Eğitim Erişim Asistanı` connect `Erişim ve altyapı` to `Çevrimdışı kullanım ve SMS`, `Materyal dönüştürme`, `Kişisel öğretim ve değerlendirme`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `Çevrimdışı öncelikli çalışma planı` (e.g. with `Uygulamada internetsiz SMS modu` and `2.8 Çevrimdışı öncelikli veri katmanı, şifreli profil ayrımı ve misafir modu`) actually correct?**
  _`Çevrimdışı öncelikli çalışma planı` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `1.1 Proje kapsamını kesinleştirme`, `1.2 Kullanıcı rollerini belirleme`, `1.5 Kullanılacak teknolojileri araştırma` to the rest of the system?**
  _93 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Erişim ve altyapı` be split into smaller, more focused modules?**
  _Cohesion score 0.10869565217391304 - nodes in this community are weakly interconnected._
- **Should `Bilgi haritası ve basılı eğitim` be split into smaller, more focused modules?**
  _Cohesion score 0.11231884057971014 - nodes in this community are weakly interconnected._