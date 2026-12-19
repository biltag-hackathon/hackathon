# EşitAI RAG servisi: büyük model (uygulama ve web asistanı)

İki iş yapar:
1. **Müfredat bilgi tabanı:** Musa'nın verisinden (bilgi haritası, konu anlatımları, çözümlü sorular,
   kavram yanılgıları) öğrencinin sorusuna uygun bir bağlam paketi hazırlar.
2. **Öğretmenin kaynakları:** Öğretmen sınıfına ödev ya da özel konu anlatımı (başlık + metin/PDF) ve isterse
   soruları cevap, çözüm yöntemi ve **yardım düzeyiyle** yükler. Asistan öğrenciye öğretmenin notuna göre anlatır.
   SMS ve sesli özet yüklemede bir kez hazırlanır.

**Kanal ayrımı:** SMS ve telefondaki bütün cevapları İzzet'in E4B modeli yazar. Bu servis SMS ve ses için
cevap üretmez; ödev özetlerini (`sms_ozet`, `sesli_ozet`) ve istenirse `/rag/baglam` paketini verir.

```
Öğrenci sorusu (+ sınıf düzeyi, ilgi alanı, 5A gibi sınıf kimliği)
  ├─ bilgi tabanında hibrit arama (üst sınıf içeriği süzülür)
  │    ├─ en ilgili 1-2 kazanım + bilgi haritasından ön koşulları
  │    ├─ o kazanımın anlatımı (önce ilgi alanına uygun olanı)
  │    ├─ 2 çözümlü örnek soru + yanlış seçeneklerin yanılgıları
  │    └─ soru bir yanılgıyı doğrudan dile getiriyorsa o yanılgı
  ├─ yalnızca o sınıfın öğretmen kaynakları: önce öğretmenin konu anlatımı,
  │    öğrencinin sorduğu öğretmen sorusu ("2. soru", "pizza sorusu") ve yardım kuralı
  └─ büyük Gemma 4 → cevap süzgeci (gizli cevap sızarsa atılır, öğretmenin ipucu gider)
```

## Kurulum ve çalıştırma

`veritabani/esitai_bilgi.db`: Musa'nın `veri/` klasöründen (musa dalı, 2026-12-19) üretilmiş hazır bilgi tabanı:
19 kazanım, 1.080 soru, 18 anlatım, 23 yanılgı, bge-m3 vektörleri (1024 boyut). Ödev içermez.
Veri değişince yeniden üretip bu dosyayı güncelleyin; yükleyici yalnızca değişen kayıtları işler.

```powershell
cd ai/rag
pip install -r requirements.txt
python -m pytest            # hızlı testler (sahte embedding, model indirmez)
Copy-Item veritabani/esitai_bilgi.db esitai_rag.db           # hazır bilgi tabanı (bge-m3 vektörleriyle)
# ya da baştan üret: python -m esitai_rag.veri ../../veri --db esitai_rag.db  (CPU'da ~3,5 dk)
python demo.py ../../veri --db esitai_rag.db               # gerçek bge-m3 ile uçtan uca deneme
$env:ESITAI_VERI = "../../veri"            # bilgi haritası için
uvicorn esitai_rag.api:app --reload        # API: http://127.0.0.1:8000/docs
```

LLM bağlamak için OpenAI uyumlu herhangi bir sunucu (Ollama, Colab'da vLLM):

```powershell
$env:ESITAI_LLM_URL = "http://localhost:11434/v1"
$env:ESITAI_LLM_MODEL = "gemma4:e4b"
```

Gemma 4 varsayılan olarak "düşünme" modunda çalışır ve kısa token bütçesini düşünmeye
harcayıp boş cevap döndürür. İstemci bu yüzden `reasoning_effort: "none"` gönderir
(`ESITAI_LLM_DUSUNME` ile değiştirilebilir). İşlemcide yavaş çalışıyorsa
`ESITAI_LLM_TIMEOUT` (sn, varsayılan 60) artırılabilir.

Bu dizüstünde (CPU, Gemma 4 E4B) uygulama cevabı 60-116 sn sürdü; büyük model GPU'da (Colab) çalışmalı.

LLM tanımlı değilse, boş cevap verirse ya da kopuksa sistem durmaz: SMS ve telefonda
ödevin hazır özetini, uygulamada özetle birlikte ilgili ödev metnini döndürür.

## Uç noktalar

| Yöntem | Yol | İş |
|---|---|---|
| POST | `/odevler` | Form: `sinif_id`, `ders`, `baslik`, `tur` (odev/konu), `son_tarih`, `yardim` (cevap/ipucu/yok), `metin`, `dosya` (PDF, TXT, MD), `sorular` (JSON) |
| GET | `/odevler?sinif_id=5A` | Sınıfın kaynakları, soru sayıları ve hazır SMS / sesli özetleri (cevapsız) |
| GET | `/odevler/{odev_id}/sorular?sinif_id=5A` | Öğretmen ekranı: cevaplı soru listesi (canlıda öğretmen yetkisi gerekir) |
| DELETE | `/odevler/{odev_id}?sinif_id=5A` | Ödevi siler |
| POST | `/rag/search` | `{sinif_id, soru, k}` → ilgili ödev parçaları |
| POST | `/rag/baglam` | `{soru, ogrenci_sinifi, ilgi_alani, sinif_id}` → bilgi paketi (İzzet de kullanabilir) |
| POST | `/rag/ask` | Aynı istek → büyük modelin cevabı ve kullandığı bağlam |

## Öğretmenin konu ve soru yüklemesi

Her soruda öğretmen asistanın ne kadar yardım edeceğini seçer (soruda boşsa kaynağın `yardim` değeri geçerli):

| `yardim` | Asistan ne yapar | Modele giden |
|---|---|---|
| `cevap` | Cevabı ve çözüm yöntemini adım adım anlatır | soru, cevap, çözüm |
| `ipucu` (varsayılan) | Cevabı söylemez; öğretmenin ipucu ve çözüm adımlarıyla sorularla yönlendirir. Öğrenci doğru cevabı kendisi yazarsa onaylar | soru, ipucu, çözüm, kontrol cevabı |
| `yok` | Bu soruya hiç yardım etmez, kendi denemesini ister | yalnızca soru |

```powershell
curl.exe -X POST http://127.0.0.1:8000/odevler `
  -F sinif_id=5A -F ders=Matematik -F "baslik=Kesir ödevi" -F tur=odev -F yardim=ipucu -F son_tarih=2026-12-24 `
  -F "sorular=[{\"soru\":\"3/12 kesrini sadeleştiriniz.\",\"cevap\":\"1/4\",\"cozum\":\"Pay ve paydayı 3'e böl.\",\"ipucu\":\"Ortak bölen bul.\"},{\"soru\":\"2/5 + 3/5 = ?\",\"cevap\":\"1\",\"yardim\":\"cevap\"}]"
curl.exe -X POST http://127.0.0.1:8000/odevler -F sinif_id=5A -F ders=Matematik -F "baslik=Sadeleştirme" -F tur=konu -F dosya=@anlatim.pdf
```

**Cevap güvenliği:**
- Cevaplar arama parçalarına girmez, `GET /odevler` listesinde görünmez. Cevaplı liste yalnızca öğretmen ucunda: `GET /odevler/{id}/sorular`.
- `yok` sorularının cevabı ve çözümü modele hiç verilmez.
- Model cevap yazdıktan sonra süzgeç gizli cevapları arar ("1 / 4" de yakalanır). Sızdıysa modelin cevabı atılır, öğretmenin ipucu gönderilir.
- `/rag/baglam` çıktısındaki `gizli_cevaplar` alanı SMS ve telefon tarafındaki süzgeç için verilir.
- Cevabı metnin içine yazmayın, `cevap` alanına yazın; metin ve PDF içeriği öğrenciye açık sayılır.

**Soru eşleştirme:** "2. soru", "ikinci soru", "4CWS 2. soru" numarayla; "pizza sorusunda takıldım" gibi "soru/ödev"
geçen sorular benzerlikle (≥0,45) eşleşir. "Kesir nedir" gibi genel sorular ödev sorusuna bağlanmaz (≥0,8 gerekir).

## Tasarım kararları

- **Sınıf filtresi zorunlu.** Arama SQL düzeyinde yalnızca öğrencinin sınıfında yapılır; başka sınıfın ödevi asla dönmez.
- **Hibrit arama.** Anlamsal benzerlik (%70) + Türkçe kök eşleşmesi (%30). Türkçe eklemeli olduğu için ("kesirler", "kesrini") anlamsal arama tek başına bazen kaçırır.
- **Üst sınıf süzgeci.** `ogrenci_sinifi` verilirse daha üst sınıfların kazanım, anlatım ve soruları gelmez.
- **Yanılgılar.** Örnek soruların yanlış seçeneklerinden ve soru bir yanılgıyı doğrudan dile getiriyorsa aramadan gelir (eşik 0,7, bge-m3 ile ölçüldü).
- **Görselli sorular** (60 adet) ve SMS / telefon anlatımları bilgi tabanına alınmaz.
- **Ödev kimliği** 4 karakter (karışan 0/O, 1/I yok); SMS etiketinde `[EAI 4CWS 1/3 ...]` olarak kullanılabilir.

## Henüz yok

- Supabase pgvector deposu (şu an SQLite; `Depo` sınıfıyla aynı arayüz korunacak)
- Fotoğraf ve taranmış PDF için metin tanıma (OCR)
- Kimlik doğrulama: prototipte `sinif_id` istekte gönderiliyor; canlıda oturumdan veya telefon numarası eşleşmesinden gelmeli
