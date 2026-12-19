# Colab deneme 1: LoRA hattı (36 örnek, T4)

Tarih: 2026-12-19, ~16:15 TR. Defter: `egitim/esitai_lora_colab.ipynb` (kod d52ee43). Çalıştıran: İzzet.
Model: `unsloth/gemma-4-E4B-it` 4-bit QLoRA, r=16, 3 epoch, lr 2e-4, toplu 2×4. GPU: Tesla T4.
Veri: `veri/ornek` (24 SMS + 12 ses). **Eğitim ve test aynı 36 örnek.** Bu deneme yalnızca hattın uçtan uca
çalıştığını ve modelin istenen biçimi öğrenebildiğini gösterir; genelleme ölçüsü değildir. Gerçek ölçüm Musa'nın
`veri/v1` test kümesiyle yapılacak.

## Önce / sonra (kural tabanlı puanlama, açgözlü çözümleme)

| Ölçüt | Önce | Sonra |
|---|---|---|
| Tüm kontrolleri geçen | %72,2 | **%88,9** |
| SMS | %83,3 | %91,7 |
| Ses | %50,0 | %83,3 |
| Tepki uygun | %72,2 | %94,4 |
| Cevabı sızdırmama | %100 | %94,7 (1 hata) |
| Uzunluk | %100 | %97,2 (1 hata) |
| Referansa benzerlik (chrF) | 31,4 | 42,9 |
| Yanlışa "doğru/aferin" deme | **2** (ses-0003, ses-0005) | **0** |

Kritik hata (yanlış cevaba övgü) ince ayardan sonra kayboldu. Ses kanalı en çok gelişen kanal (%50 → %83).

## T4 süreleri

| İş | Süre |
|---|---|
| Kurulum | ~1 dk |
| Model yükleme (4-bit) | ~2 dk |
| Değerlendirme, 36 örnek | ~1 dk (cevap başına 1–2 sn; ilk cevap 25 sn ısınma) |
| Eğitim (3 epoch, 36 örnek) | ~1 dk |
| LoRA adaptörünü kaydetme | 5 sn |
| 16-bit birleştirme + GGUF Q8_0'ı Drive'a kaydetme | **31 dk** |

Cevap süreleri `transformers.generate` ile 4-bit modelde ölçüldü. vLLM ile GPU'da daha hızlı olur.
Kaydetme süresini kısaltmak için defterde 16-bit birleştirme ve GGUF artık **varsayılan olarak kapalı**. Bunlar
yalnızca teslim sürümünde açılmalı; açıldığında önce yerel diske yazılıp sonra Drive'a kopyalanıyor.

## Gerilemeler ve açık noktalar

1. **sms-0007 (yanlış cevap, sadeleştirme):** Model "Payı ve paydayı 3'e böldüğünde 1/4 oluyor" diyerek cevabı söyledi.
   Canlı sistemde süzgeç (`guvenlik.denetle` → `cevap-sizdi`) bunu yakalayıp ipucu cevabına çevirir, ama veride
   "cevabı söyleme" örnekleri artırılmalı.
2. **ses-0011 (sonra):** "Ne zaman müsait olursan beni tekrar ara" dedi; doğrusu "seni ben ararım". Telefonda bu durum
   modele gitmeden kodla işleniyor (`telefon_asistani.py`, karşılama durumu), bu yüzden canlıda etkisi yok.
3. **ses-0006 (anlamadım):** "Sekiz dilim payda, yenen üç dilim pay" diyerek cevabı neredeyse verdi. Kural tabanlı
   puanlama bunu yakalamadı (kesir söylenmedi). Elle gözden geçirmede hata sayılmalı.
4. **sms-0022 (konu dışı):** 160 karakteri aştı. Canlıda süzgeç kısaltır.
5. **Doğru cevaptan sonra yeni soru:** Model doğru cevaptan sonra kendisi yeni soru uyduruyor (ör. sms-0002, sms-0004).
   Canlı sistemde sıradaki soruyu kod gönderiyor. Musa'nın verisindeki `dogru-cevap` örnekleri "tebrik + neden doğru"
   ile bitmeli, yeni soru içermemeli. Örnek veri (`veri/ornek`) de buna göre güncellenmeli.

## Sonraki adım

Musa'nın `veri/v1`'i gelince defterde `VERI_KAYNAGI = "github"` ile aynı hat çalıştırılır. Ölçüm, test kümesinde
yapılır, elle gözden geçirme (`manuel_uygun`) eklenir. Hedefler BASELINE.md'de.
