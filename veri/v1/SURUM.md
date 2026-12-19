# EşitAI veri v1 — sürüm notu

**Sürüm:** v1 · **Oluşturma:** 2026-12-19 15:57 · **Hazırlayan:** Musa · **İsteyen:** İzzet (SMS ve telefon asistanı, Gemma 4 E4B + LoRA)

Bu dosya `veri/araclar/v1_hazirla.py` tarafından otomatik yazılır.

## Dosyalar

| Dosya | Kayıt | sha256 (ilk 16) |
|---|---:|---|
| `soru_bankasi.jsonl` | 80 | `5bef07df339ab18a` |

## İçerik

- **soru_bankasi:** 80 soru; konular {'parca-butun': 26, 'pay-payda': 12, 'denk-kesir': 10, 'sadelestirme': 12, 'karsilastirma': 12, 'toplama-cikarma': 8}.
- **sms_diyalog:** bekleniyor (ham dosya henüz yok).
- **ses_diyalog:** bekleniyor (ham dosya henüz yok).
- **ses kayıtları (D):** yok. Ekip üyelerinin kendi sesiyle kaydedilmesi gerekiyor; okunacak metinler `ses_kayit_listesi.md` dosyasında.

## Bilinen eksikler

- Diyalog dosyaları (A ve B) başka bir kaynaktan gelecek; geldiğinde `ham/` klasörüne konup bu araç yeniden çalıştırılmalı.
- Soru bankası yapay zekâ desteğiyle yazıldı (`uretim: yz-destekli`); `kontrol_eden` alanı Musa gözden geçirince `musa` yapılmalı.
- 4. sınıf kazanım kodları 2026 Maarif ortaokul/ilkokul programından ve bilgi haritasından (7.1–7.2) alındı.

## Düzeltme yaparken

Bu klasörü değiştirmeyin; `v1.1` adıyla yeni klasör açın ki hangi modelin hangi veriyle eğitildiği bilinsin.
