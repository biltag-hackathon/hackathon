# EşitAI RAG servisi: büyük model (uygulama ve web asistanı)

İki iş yapar:
1. **Müfredat bilgi tabanı:** Musa'nın verisinden (bilgi haritası, konu anlatımları, çözümlü sorular,
   kavram yanılgıları) öğrencinin sorusuna uygun bir bağlam paketi hazırlar.
2. **Öğretmen ödevleri:** Yüklenen ödevi sınıfa özel olarak aranabilir yapar; SMS ve sesli özetini bir kez hazırlar.

**Kanal ayrımı:** SMS ve telefondaki bütün cevapları İzzet'in E4B modeli yazar. Bu servis SMS ve ses için
cevap üretmez; ödev özetlerini (`sms_ozet`, `sesli_ozet`) ve istenirse `/rag/baglam` paketini verir.

```
Öğrenci sorusu (+ sınıf düzeyi, ilgi alanı, 5A gibi sınıf kimliği)
  ├─ bilgi tabanında hibrit arama (üst sınıf içeriği süzülür)
  │    ├─ en ilgili 1-2 kazanım + bilgi haritasından ön koşulları
  │    ├─ o kazanımın anlatımı (önce ilgi alanına uygun olanı)
  │    ├─ 2 çözümlü örnek soru + yanlış seçeneklerin yanılgıları
  │    └─ soru bir yanılgıyı doğrudan dile getiriyorsa o yanılgı
  ├─ yalnızca o sınıfın ödevleri
  └─ büyük Gemma 4 (ödev sorularında cevap vermez, ipucu verir)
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
| POST | `/odevler` | Form: `sinif_id`, `ders`, `baslik`, `son_tarih`, `ipucu_modu`, `metin` ve/veya `dosya` (PDF, TXT, MD) |
| GET | `/odevler?sinif_id=5A` | Sınıfın ödevleri ve hazır SMS / sesli özetleri |
| DELETE | `/odevler/{odev_id}?sinif_id=5A` | Ödevi siler |
| POST | `/rag/search` | `{sinif_id, soru, k}` → ilgili ödev parçaları |
| POST | `/rag/baglam` | `{soru, ogrenci_sinifi, ilgi_alani, sinif_id}` → bilgi paketi (İzzet de kullanabilir) |
| POST | `/rag/ask` | Aynı istek → büyük modelin cevabı ve kullandığı bağlam |

## Tasarım kararları

- **Sınıf filtresi zorunlu.** Arama SQL düzeyinde yalnızca öğrencinin sınıfında yapılır; başka sınıfın ödevi asla dönmez.
- **Hibrit arama.** Anlamsal benzerlik (%70) + Türkçe kök eşleşmesi (%30). Türkçe eklemeli olduğu için ("kesirler", "kesrini") anlamsal arama tek başına bazen kaçırır.
- **Üst sınıf süzgeci.** `ogrenci_sinifi` verilirse daha üst sınıfların kazanım, anlatım ve soruları gelmez.
- **Yanılgılar.** Örnek soruların yanlış seçeneklerinden ve soru bir yanılgıyı doğrudan dile getiriyorsa aramadan gelir (eşik 0,7, bge-m3 ile ölçüldü).
- **Görselli sorular** (60 adet) ve SMS / telefon anlatımları bilgi tabanına alınmaz.
- **İpucu modu (varsayılan açık).** Model ödevin cevabını vermez, ipucu verir.
- **Ödev kimliği** 4 karakter (karışan 0/O, 1/I yok); SMS etiketinde `[EAI 4CWS 1/3 ...]` olarak kullanılabilir.

## Henüz yok

- Supabase pgvector deposu (şu an SQLite; `Depo` sınıfıyla aynı arayüz korunacak)
- Fotoğraf ve taranmış PDF için metin tanıma (OCR)
- Kimlik doğrulama: prototipte `sinif_id` istekte gönderiliyor; canlıda oturumdan veya telefon numarası eşleşmesinden gelmeli
