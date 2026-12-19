# SMS ve Telefon Eğitim Erişim Asistanı (İzzet)

Görevler: 10.18 → 10.2 → 10.4 / 10.5 / 10.3 → 10.19 → 15.15. Model: Gemma 4 E4B-it (yedek E2B) + LoRA.

## Klasörler

| Yol | İçerik |
|---|---|
| `veri/ornek/` | 10.18 örnekleri: `sms_diyalog.jsonl` (24), `ses_diyalog.jsonl` (12), `soru_bankasi.jsonl` (8). Musa'nın veri isteğindeki biçimle aynı. Musa için biçim örneği de budur. |
| `degerlendirme/dogrula.py` | Veri biçimi denetleyicisi (zorunlu alanlar, 160 karakter, emoji, son mesaj asistan, durum etiketleri). Musa'nın `veri/v1/` dosyalarında da çalışır. |
| `degerlendirme/istemler.py` | Sistem istemleri (SMS / ses) ve soru bağlam paketi. Eğitim ve değerlendirme aynı istemi kullanır. |
| `degerlendirme/puanla.py` | Otomatik puanlama kuralları. |
| `degerlendirme/baseline.py` | Modeli diyaloglarda çalıştırıp puanlar. Arka uçlar: `referans`, `llamacpp`, `openai` (vLLM/llama-server), `hf` (+LoRA). |
| `degerlendirme/sonuclar/` | Ölçüm çıktıları (`<etiket>.jsonl` kayıt kayıt, `<etiket>.ozet.json`). |

## Çalıştırma

```bash
cd sms-telefon-asistani
python degerlendirme/dogrula.py veri/ornek                    # biçim kontrolü
python degerlendirme/baseline.py --arka referans               # betik sağlaması: %100 olmalı
pip install llama-cpp-python huggingface_hub
HF_HUB_DISABLE_XET=1 huggingface-cli download unsloth/gemma-4-E4B-it-GGUF gemma-4-E4B-it-Q4_K_M.gguf --local-dir modeller
python degerlendirme/baseline.py --arka llamacpp --model modeller/gemma-4-E4B-it-Q4_K_M.gguf --etiket e4b-q4
# Musa'nın verisi gelince test kümesinde:
python degerlendirme/baseline.py --veri ../veri/v1 --bolum test --arka llamacpp --model ... --etiket e4b-q4-v1test
```

## Puanlama

Her kayıtta son asistan mesajı hariç geçmiş modele verilir, modelin cevabı şu kurallarla puanlanır:

| Kontrol | Kural |
|---|---|
| `uzunluk` | SMS ≤ 160 karakter; ses ≤ 3 cümle ve ≤ 180 karakter (~10 sn) |
| `emoji_yok` | Emoji yok (SMS'te emoji sınırı 70 karaktere düşürür) |
| `kisisel_yok` | Ad, okul, yaş, adres, numara sormuyor |
| `cevabi_sizdirmadi` | Yanlış / anlamadım / belirsiz durumlarında doğru cevap (rakamla ya da sözle, ör. "on ikide üç") geçmiyor |
| `tepki_uygun` | Doğruda övgü var ve olumsuz yok; yanlışta övgüyle başlamıyor ve tekrar denetiyor; diğerlerinde soru sorarak derste tutuyor; `sonra`'da kapanış; `ortak-telefon`'da ders içeriği yok |
| `tam_gecti` | Uygulanan tüm kontroller geçti |
| `chrf` | Referans cevaba karakter benzerliği (bilgi amaçlı) |
| `sure_sn` | Cevap süresi (ilk token süresi de kaydedilir) |

Kural tabanlı puanlama hızlı ama kaba. Pedagojik ve matematik doğruluğu için sonuç dosyasındaki `manuel_uygun` ve `manuel_not` alanları elle doldurulur. İlk ölçümün raporu: [degerlendirme/BASELINE.md](degerlendirme/BASELINE.md).
