# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 29 files · ~18,374 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .jsonl 5, (none) 2, .ipynb 1)

## Summary
- 363 nodes · 736 edges · 15 communities (13 shown, 2 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 23 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d52ee43c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- EşitAI | Ekip yol haritası
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- baseline.py
- test_telefon.py
- SMS ve Telefon Eğitim Erişim Asistanı (İzzet)
- telefon_asistani.py
- sms_asistani.py
- telefon_servis.py
- test_sms_asistani.py
- telefon_deneme.py
- Bolutleyici
- json
- AGENTS.md
- TelefonAsistani

## God Nodes (most connected - your core abstractions)
1. `EşitAI | Ekip yol haritası` - 20 edges
2. `degerlendir()` - 16 edges
3. `yeni()` - 15 edges
4. `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` - 15 edges
5. `SahteModel` - 14 edges
6. `SmsAsistani` - 13 edges
7. `TelefonAsistani` - 13 edges
8. `main()` - 13 edges
9. `asistan()` - 11 edges
10. `kisalt()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `SMS asistanı (10.2)` --references--> `sms_metni()`  [INFERRED]
  sms-telefon-asistani/README.md → sms-telefon-asistani/asistan/guvenlik.py
- `test_suzgec()` --calls--> `denetle()`  [EXTRACTED]
  sms-telefon-asistani/testler/test_sms_asistani.py → sms-telefon-asistani/asistan/guvenlik.py
- `KapaliModel` --uses--> `ModelHatasi`  [INFERRED]
  sms-telefon-asistani/testler/test_sms_asistani.py → sms-telefon-asistani/asistan/model_istemci.py
- `kayitlari_yukle()` --calls--> `veri_yukle()`  [INFERRED]
  sms-telefon-asistani/egitim/veri_hazirla.py → sms-telefon-asistani/degerlendirme/baseline.py
- `test_yanlis_turu()` --calls--> `degerlendir()`  [EXTRACTED]
  sms-telefon-asistani/testler/test_sms_asistani.py → sms-telefon-asistani/asistan/on_kontrol.py

## Import Cycles
- None detected.

## Communities (15 total, 2 thin omitted)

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
Cohesion: 0.16
Nodes (13): Cozum, asistan(), _konusma_cerceveleri(), _konusmayi_al(), SahteSTT, test_duyulamayinca_iki_denemede_kapatir(), test_karsilama_evet_soru_sorar(), test_ortak_telefonda_icerik_ve_kisisel_bilgi_yok() (+5 more)

### Community 4 - "SMS ve Telefon Eğitim Erişim Asistanı (İzzet)"
Cohesion: 0.14
Nodes (11): sms_metni(), 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab'da ince ayar (10.19), Klasörler, Puanlama, SMS asistanı (10.2) (+3 more)

### Community 5 - "telefon_asistani.py"
Cohesion: 0.09
Nodes (19): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), kisalt(), soru_metni(), _soz(), temizle() (+11 more)

### Community 6 - "sms_asistani.py"
Cohesion: 0.06
Nodes (12): main(), ModelHatasi, OpenAIIstemci, varsayilan_model(), YerelGGUF, BellekDeposu, numara_ozeti(), Oturum (+4 more)

### Community 7 - "telefon_servis.py"
Cohesion: 0.12
Nodes (9): asistan_sms(), imza_dogru(), _isle_ve_gonder(), saglik(), sms_gonder(), SmsGirdi, webhook_sms(), twilio_imza_dogru() (+1 more)

### Community 8 - "test_sms_asistani.py"
Cohesion: 0.14
Nodes (22): gsm7_mi(), sms_parca_sayisi(), KapaliModel, SahteModel, _soruya_getir(), test_asistan_ciktisi_hep_tek_sms(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir() (+14 more)

### Community 9 - "telefon_deneme.py"
Cohesion: 0.10
Nodes (15): mulaw_coz(), mulaw_kodla(), wav_oku(), wav_yaz(), yeniden_ornekle(), main(), dinle(), EmaTTS (+7 more)

### Community 10 - "Bolutleyici"
Cohesion: 0.25
Nodes (3): Bolutleyici, AramaOturumu, medya()

### Community 11 - "json"
Cohesion: 0.17
Nodes (5): diyalog_denetle(), dosya_denetle(), main(), bolum_var(), kayitlari_yukle()

### Community 14 - "TelefonAsistani"
Cohesion: 0.16
Nodes (4): WhisperSTT, Arama, TelefonAsistani, Bilesenler

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TelefonAsistani` connect `TelefonAsistani` to `test_telefon.py`, `telefon_asistani.py`, `sms_asistani.py`, `telefon_servis.py`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Why does `sms_metni()` connect `SMS ve Telefon Eğitim Erişim Asistanı (İzzet)` to `telefon_asistani.py`, `sms_asistani.py`, `test_sms_asistani.py`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `baseline.py` be split into smaller, more focused modules?**
  _Cohesion score 0.06976744186046512 - nodes in this community are weakly interconnected._
- **Should `SMS ve Telefon Eğitim Erişim Asistanı (İzzet)` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `telefon_asistani.py` be split into smaller, more focused modules?**
  _Cohesion score 0.09494949494949495 - nodes in this community are weakly interconnected._