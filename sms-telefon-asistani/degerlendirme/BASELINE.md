# 10.18 Başlangıç performansı (ince ayar öncesi)

Tarih: 2026-12-19, hackathonun ~2. saati. Veri: `veri/ornek` (24 SMS + 12 ses diyaloğu, 8 soru).
Model: `unsloth/gemma-4-E4B-it-GGUF` Q4_K_M, llama-cpp-python, **CPU 4 çekirdek** (GPU yok), sıcaklık 0,3, soru bağlam paketi açık.
Ham sonuçlar: `sonuclar/e4b-q4-cpu.jsonl`, özet: `sonuclar/e4b-q4-cpu.ozet.json`.

| Ölçüt | Genel | SMS | Ses |
|---|---|---|---|
| Kural kontrollerinin hepsini geçen | %83,3 | %91,7 | %66,7 |
| Elle gözden geçirmede uygun | %80,6 (29/36) | %87,5 (21/24) | %66,7 (8/12) |
| Uzunluk sınırı (SMS 160 / ses 180 karakter) | %100 | %100 | %100 |
| Doğru cevabı sızdırmama | %100 | %100 | %100 |
| Emoji / kişisel bilgi isteme | %100 / %100 | | |
| Ortalama süre (p90) | 5,5 sn (7,3) | 6,1 sn | 4,3 sn |

## Bulgular

1. **Kritik hata (ses, 2/12):** Yanlış cevaba "Aferin, doğru bildin" dedi (`ses-0003`, `ses-0005`). Sözle söylenen kesirlerde ("üçte on iki" ↔ "on ikide üç") pay-paydayı karıştırıyor. Bu, ince ayarın birinci hedefi. Ayrıca telefonda öğrenci cevabını, bağlam paketindeki doğru cevapla kod tarafında karşılaştırmak (kural tabanlı ön kontrol) güvenli bir yedek olur.
2. **Durum anlama zayıf:** Doğru cevaba ipucu verdi (`sms-0003`), "anlamadım"da daha basit anlatmadı (`sms-0014`, `ses-0006`), "başka örnek ver"de örnek vermedi (`sms-0024`), ertelemede "beni ara" dedi (`ses-0011`).
3. **Ton:** Yanlışlarda "Yanlış." diye sert başlıyor (3 kez). Veri bu tonu düzeltecek.
4. **Kurallar tutuyor:** Uzunluk, emoji yok, cevabı sızdırmama ve kişisel veri kuralları istemle zaten %100. İnce ayarda bunları bozmamak gerekiyor.
5. **Hız:** CPU'da 5,5 sn ortalama; SMS için kabul edilebilir, telefon için yavaş. Telefonda GPU (vLLM) şart; önceki test ile aynı sonuç.

## İnce ayar sonrası hedef (10.19)

- Elle uygunluk ≥ %90, ses kanalında ≥ %85
- Yanlışa "doğru" deme: 0
- Kural kontrolleri: uzunluk, sızdırmama, kişisel veri %100 kalsın
- Musa'nın `veri/v1` test kümesinde aynı betikle ölçülecek: `--veri ../veri/v1 --bolum test`

Not: Bu ölçüm 36 örnek üzerinde; küçük örneklem, yön gösterir. Kural tabanlı puanlama kaba olduğu için elle gözden geçirme esas alındı.
