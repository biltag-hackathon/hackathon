# Graph Report - hackathon  (2026-12-19)

## Corpus Check
- 29 files · ~17,849 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: .jsonl 5, (none) 2, .ipynb 1)

## Summary
- 354 nodes · 711 edges · 13 communities (11 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 17 edges (avg confidence: 0.88)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5d86818a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- EşitAI | Ekip yol haritası
- EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu
- baseline.py
- test_telefon.py
- TelefonAsistani
- re
- sms_asistani.py
- servis.py
- test_sms_asistani.py
- telefon_servis.py
- Bolutleyici
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `EşitAI | Ekip yol haritası` - 20 edges
2. `degerlendir()` - 16 edges
3. `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` - 15 edges
4. `yeni()` - 14 edges
5. `TelefonAsistani` - 13 edges
6. `main()` - 13 edges
7. `SahteModel` - 13 edges
8. `SmsAsistani` - 12 edges
9. `asistan()` - 11 edges
10. `mulaw_kodla()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Bilesenler` --uses--> `TelefonAsistani`  [INFERRED]
  sms-telefon-asistani/asistan/telefon_servis.py → sms-telefon-asistani/asistan/telefon_asistani.py
- `kayitlari_yukle()` --calls--> `veri_yukle()`  [INFERRED]
  sms-telefon-asistani/egitim/veri_hazirla.py → sms-telefon-asistani/degerlendirme/baseline.py
- `test_suzgec()` --calls--> `denetle()`  [EXTRACTED]
  sms-telefon-asistani/testler/test_sms_asistani.py → sms-telefon-asistani/asistan/guvenlik.py
- `dinle()` --calls--> `mulaw_coz()`  [EXTRACTED]
  sms-telefon-asistani/asistan/telefon_deneme.py → sms-telefon-asistani/asistan/ses_araclari.py
- `_konusma_cerceveleri()` --calls--> `mulaw_kodla()`  [EXTRACTED]
  sms-telefon-asistani/testler/test_telefon.py → sms-telefon-asistani/asistan/ses_araclari.py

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
Cohesion: 0.07
Nodes (20): calistir(), HF, LlamaCpp, main(), oku(), OpenAIUyumlu, Referans, veri_yukle() (+12 more)

### Community 3 - "test_telefon.py"
Cohesion: 0.11
Nodes (18): Cozum, kesir_soz(), konusma_metni(), sayi_soz(), SessizTTS, asistan(), _konusma_cerceveleri(), _konusmayi_al() (+10 more)

### Community 4 - "TelefonAsistani"
Cohesion: 0.09
Nodes (14): Arama, ses_soru_metni(), SesYaniti, TelefonAsistani, 10.18 Başlangıç performansı (ince ayar öncesi), Bulgular, İnce ayar sonrası hedef (10.19), Colab'da ince ayar (10.19) (+6 more)

### Community 5 - "re"
Cohesion: 0.11
Nodes (19): cevap_bicimleri(), cevap_sizdi_mi(), cozum_acikla(), denetle(), kisalt(), soru_metni(), _soz(), temizle() (+11 more)

### Community 6 - "sms_asistani.py"
Cohesion: 0.07
Nodes (10): ModelHatasi, OpenAIIstemci, varsayilan_model(), YerelGGUF, soru_bankasi_yukle(), diyalog_denetle(), dosya_denetle(), main() (+2 more)

### Community 7 - "servis.py"
Cohesion: 0.08
Nodes (13): main(), BellekDeposu, numara_ozeti(), Oturum, asistan_sms(), imza_dogru(), _isle_ve_gonder(), saglik() (+5 more)

### Community 8 - "test_sms_asistani.py"
Cohesion: 0.18
Nodes (16): KapaliModel, SahteModel, _soruya_getir(), test_ayni_mesaj_kimligi_iki_kez_puanlanmaz(), test_dogru_cevapta_sonraki_soru_gelir(), test_dur_ve_yeniden_basla(), test_ilk_mesaj_soru_verir(), test_model_kapaliyken_yedek_cevap() (+8 more)

### Community 9 - "telefon_servis.py"
Cohesion: 0.12
Nodes (12): mulaw_coz(), mulaw_kodla(), wav_oku(), wav_yaz(), yeniden_ornekle(), main(), dinle(), twilio_imza_dogru() (+4 more)

### Community 10 - "Bolutleyici"
Cohesion: 0.15
Nodes (5): Bolutleyici, WhisperSTT, AramaOturumu, Bilesenler, medya()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TelefonAsistani` connect `TelefonAsistani` to `test_telefon.py`, `sms_asistani.py`, `telefon_servis.py`, `Bolutleyici`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `EşitAI | Ekip yol haritası` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Should `EşitAI – Yapay Zekâ Destekli Eğitim Eşitliği Platformu` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `baseline.py` be split into smaller, more focused modules?**
  _Cohesion score 0.06968641114982578 - nodes in this community are weakly interconnected._
- **Should `test_telefon.py` be split into smaller, more focused modules?**
  _Cohesion score 0.10574712643678161 - nodes in this community are weakly interconnected._
- **Should `TelefonAsistani` be split into smaller, more focused modules?**
  _Cohesion score 0.09401709401709402 - nodes in this community are weakly interconnected._
- **Should `re` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._