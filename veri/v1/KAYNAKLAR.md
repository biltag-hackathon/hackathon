# EşitAI veri v1 — kaynaklar, lisans ve kişisel veri

İzzet'in veri isteğindeki kurala göre kaynaklar üçe ayrıldı: **kullan**, **sadece rehber al**, **kullanma**. Tüm kaynakların ayrıntılı listesi [1.7-kaynaklar.md](../1.7-kaynaklar.md) dosyasında.

## Kullanılanlar

| Kaynak | Ne için | Lisans | Karar |
|---|---|---|---|
| Ekip tarafından yazılan sorular (`soru_bankasi.jsonl`) | C — 80 soru | ekip-ozgun | **Kullan** (ana kaynak) |
| Diyaloglar (`ham/` klasörüne gelecek) | A ve B | Gelen kaynağa göre her kayıtta yazılı | **Kullan**, geldiğinde `v1_hazirla.py` ile denetlenir |

**Üretim notu:** Soru bankasındaki soru metinleri, çözümler ve ipuçları yapay zekâ desteğiyle yazıldı; her kayıtta `uretim: "yz-destekli"` alanı var. Sayısal doğruluk betikle bağımsız olarak denetlendi ve 80 sorunun hepsi tek tek okundu. İzzet'in belgesindeki "başka bir yapay zekâ sohbet botunun ürettiği diyaloglar: kullanma" kuralı ve yapay zekâ servislerinin çıktıların model eğitiminde kullanımına dair kullanım şartları ekip tarafından değerlendirilmeli.

## Sadece rehber alınanlar (metin kopyalanmadı)

| Kaynak | Ne için | Lisans |
|---|---|---|
| [İlkokul Matematik Öğretim Programı (Maarif)](https://tymm.meb.gov.tr/ogretim-programlari/ders/ilkokul-matematik-dersi) | 3. ve 4. sınıf kazanım kodları, konu sırası | MEB, tüm hakları saklı |
| [Ortaokul Matematik Öğretim Programı (Maarif, 2026)](https://tymm.meb.gov.tr/assets/pdf/ortaokul-matematik-dersi_20260902_111111_630.pdf) | 5. sınıf kazanım kodları (MAT.5.1.3, MAT.5.1.4), temel kabuller | MEB, tüm hakları saklı |
| [5. sınıf Matematik ders kitabı, 2. kitap](https://tymm.meb.gov.tr/kitap/26/matematik-5sinif-ders-kitabi-2kitap) | Konu ve zorluk düzeyi, anlatım yaklaşımı | MEB, tüm hakları saklı |
| [MEB çoktan seçmeli soru yazım kılavuzu](https://tymm.meb.gov.tr/upload/kilavuz/coktan-secmeli-soru-yazim-kilavuzu.pdf) | Seçenek ve çeldirici yazma kuralları | MEB |
| [Bilgi haritası (7.1–7.2)](../7.1-7.2-kesirler-bilgi-haritasi.json) | Kazanım kodları ve ön koşullar | ekip-ozgun |

## Kullanılmayanlar

| Kaynak | Neden |
|---|---|
| Gerçek SMS kümeleri (Turkish SMS Collection, akuysal/turkishSMS-ds) | Gerçek kişilerin mesajları; kişisel veri (KVKK). |
| Matematik.ai MEB Maarif soru kümesi | Dışarıdan alınmış hazır sorular; v1'de soruların ekip tarafından yazılması istendi. |
| [gsm8k-tr](https://huggingface.co/datasets/ytu-ce-cosmos/gsm8k_tr) | Kesir problemleri çoğunlukla 5. sınıfın üstünde; v1'de kullanılmadı. Gerekirse uyarlanabilir (MIT). |
| [Common Voice Türkçe](https://datacollective.mozillafoundation.org/datasets/cmn2e7kbl01k2mm07gm5n1bc9) | Ses kayıtları (D) için yedek; indirilmedi. Kullanılırsa yalnızca ölçüm için, lisans sayfadan kontrol edilerek. |
| Gerçek öğrenci mesajları, ekran görüntüleri, forum konuşmaları | Kişisel veri (KVKK). |

## Kişisel veri

Soru bankasında hiçbir gerçek isim, telefon, okul, şehir, yaş, sağlık ya da aile bilgisi yok; sorularda kişi adı kullanılmadı. `v1_hazirla.py` diyaloglarda telefon numarası, e-posta, kimlik numarası, adres ve okul adı izlerini arar ve bulursa dosyayı bölmez.
