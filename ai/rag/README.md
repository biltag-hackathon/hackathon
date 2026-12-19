# EşitAI ödev RAG servisi (prototip)

Öğretmenin yüklediği ödevleri aranabilir hâle getirir ve üç kanala açar:
uygulama (genel asistan, Temel), SMS ve telefon (erişim asistanı, İzzet).
Ödev yüklendiği anda üç kanalda da görünür; model yeniden eğitilmez.

```
Öğretmen ödev yükler ─► parçala ─► bge-m3 embedding ─► depo (sınıf etiketli)
                    └─► SMS ve sesli özet bir kez hazırlanır
Öğrenci sorar ─► sınıfı belli ─► yalnızca o sınıfta hibrit arama ─► LLM (kanal kuralıyla) ─► cevap
```

## Kurulum ve çalıştırma

```powershell
cd ai/rag
pip install -r requirements.txt
python -m pytest            # hızlı testler (sahte embedding, model indirmez)
python demo.py              # gerçek bge-m3 ile uçtan uca deneme
uvicorn esitai_rag.api:app --reload   # API: http://127.0.0.1:8000/docs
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

Bu dizüstünde (CPU, Gemma 4 E4B) ölçülen süreler: SMS ve sesli cevap 9-13 sn, uygulama
cevabı yaklaşık 33 sn. Telefon için 1-2 sn gerektiğinden demo modeli GPU'da çalışmalı.

LLM tanımlı değilse, boş cevap verirse ya da kopuksa sistem durmaz: SMS ve telefonda
ödevin hazır özetini, uygulamada özetle birlikte ilgili ödev metnini döndürür.

## Uç noktalar

| Yöntem | Yol | İş |
|---|---|---|
| POST | `/odevler` | Form: `sinif_id`, `ders`, `baslik`, `son_tarih`, `ipucu_modu`, `metin` ve/veya `dosya` (PDF, TXT, MD) |
| GET | `/odevler?sinif_id=5A` | Sınıfın ödevleri ve hazır SMS / sesli özetleri |
| DELETE | `/odevler/{odev_id}?sinif_id=5A` | Ödevi siler |
| POST | `/rag/search` | `{sinif_id, soru, k}` → ilgili ödev parçaları |
| POST | `/rag/ask` | `{sinif_id, soru, kanal: uygulama \| sms \| sesli}` → cevap ve kaynaklar |

## Tasarım kararları

- **Sınıf filtresi zorunlu.** Arama SQL düzeyinde yalnızca öğrencinin sınıfında yapılır; başka sınıfın ödevi asla dönmez.
- **Hibrit arama.** Anlamsal benzerlik (%70) + Türkçe kök eşleşmesi (%30). Türkçe eklemeli olduğu için ("kesirler", "kesrini") anlamsal arama tek başına bazen kaçırır.
- **Kanal kuralları.** SMS en fazla 300 karakter ve Türkçe harfler sadeleştirilir (160 karakterlik GSM-7 için). Telefon için en fazla 3 kısa cümle, liste ve formül yok.
- **İpucu modu (varsayılan açık).** Model ödevin cevabını vermez, ipucu verir.
- **Ödev kimliği** 4 karakter (karışan 0/O, 1/I yok); SMS etiketinde `[EAI 4CWS 1/3 ...]` olarak kullanılabilir.

## Henüz yok

- Supabase pgvector deposu (şu an SQLite; `Depo` sınıfıyla aynı arayüz korunacak)
- Fotoğraf ve taranmış PDF için metin tanıma (OCR)
- Kimlik doğrulama: prototipte `sinif_id` istekte gönderiliyor; canlıda oturumdan veya telefon numarası eşleşmesinden gelmeli
