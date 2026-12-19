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
| `colab/esitai_gpu_deneme.ipynb` | Colab T4'te bütün asistanı (Ollama + Whisper + EMA) çalıştırıp canlı SMS sohbeti ve telefon simülasyonu, GPU süreleri. |
| `egitim/diyalog_uret.py`, `veri/uretilmis/v1/` | Musa'nın 1.9 şablon sorularından (336 soru) kural tabanlı eğitim diyalogları: 1.200 SMS + 401 ses, çok turlu örnekler, öğrenci yazım çeşitleri (küçük harf, Türkçe karaktersiz, "3 bölü 12", sözle kesir), soruya göre 80/10/10. v0 küçük ilk denemedir. Musa'nın diyalogları gelene kadar ince ayar için; başka yapay zekâ çıktısı yok, her örnek ön kontrol ve süzgeçten geçer. `kontrol_eden: bekliyor`. |
| `calistir.sh` | Tek komutla model sunucusu + asistan; `deneme` ile uçtan uca SMS/telefon denemesi. |
| `egitim/esitai_lora_colab.ipynb` | 10.19 Colab defteri: Unsloth ile Gemma 4 E4B QLoRA, önce/sonra değerlendirme, Drive'a kaydetme (LoRA, 16-bit, GGUF). |
| `egitim/veri_hazirla.py` | Diyalogları eğitim sohbetine çevirir (değerlendirmeyle aynı istem + bağlam paketi). |
| `asistan/` | 10.2 SMS asistanı: `sms_asistani.py` (akış), `on_kontrol.py` (doğru/yanlış kararı), `guvenlik.py` (çıktı süzgeci + yedek cevaplar), `oturum.py`, `model_istemci.py`, `servis.py` (FastAPI). |
| `asistan/` (telefon) | 10.3 `telefon_asistani.py` (arama akışı + bağlam), 10.4 `stt.py` (Whisper turbo), 10.5 `tts.py` (EMA Lightning), `ses_araclari.py` (μ-law, VAD), `telefon_servis.py` (Twilio Media Streams), `telefon_deneme.py` (telefonsuz uçtan uca deneme). |
| `testler/` | `python -m pytest testler -q` |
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

Kural tabanlı puanlama hızlı ama kaba. Pedagojik ve matematik doğruluğu için sonuç dosyasındaki `manuel_uygun` ve `manuel_not` alanları elle doldurulur. İlk ölçümün raporu: [degerlendirme/BASELINE.md](degerlendirme/BASELINE.md). İlk Colab denemesi: [degerlendirme/COLAB_DENEME_1.md](degerlendirme/COLAB_DENEME_1.md).

## Colab'da ince ayar (10.19)

1. [Defteri Colab'da aç](https://colab.research.google.com/github/biltag-hackathon/hackathon/blob/izzet/esitai/sms-telefon-asistani/egitim/esitai_lora_colab.ipynb) (repo özel olduğu için Colab GitHub erişimi ister) ya da dosyayı indirip Colab > Dosya > Not defteri yükle.
2. Çalışma zamanı türü: **T4 GPU**. Sol menüdeki 🔑 Gizli anahtarlar'a `GITHUB_TOKEN` ekle (repoyu okuma izni yeterli).
3. İlk hücrede `VERI_KAYNAGI` seç: `ornek` (hattı denemek için), `github` (musa dalı `veri/v1`) ya da `drive`.
4. Çalışma zamanı > Tümünü çalıştır. Çıktılar Drive'da `esitai/modeller/<sürüm>/` altına gelir: `lora/`, `birlesik-16bit/`, `gguf/`, `sonuclar/`, `SURUM.json`.

Ayarlar: QLoRA 4-bit, r=16, 3 epoch, lr 2e-4, toplu 2×4. Yalnızca asistan cevaplarından öğrenir (`train_on_responses_only`).

## SMS asistanı (10.2)

Her gelen SMS şu sırayla işlenir:

1. **Yineleme kontrolü:** Aynı `mesaj_id` ikinci kez gelirse aynı yanıt döner. Yeniden puanlanmaz, yeniden SMS gönderilmez.
2. **Komutlar** modelsiz işlenir: `BASLA`, `DUR`, `YARDIM`, `IPUCU`, `YENI SORU`.
3. **Ön kontrol** (`on_kontrol.py`) cevabı kodla değerlendirir: `A`, `a`, `3/12`, `3 bolu 12`, `on ikide üç`, `12 de 3`, `üçte on iki` ... Sonuç doğru, yanlış (yanlış türüyle), denk ama sade değil, belirsiz, anlamadım ya da serbest olur. Modelin işi doğru/yanlış kararı vermek değil, bu karara uygun kısa SMS'i yazmaktır. Baseline'daki "yanlışa doğru deme" hatası böyle önlenir.
4. **Model** (Gemma 4 E4B, OpenAI uyumlu uç nokta) sistem istemi, soru bağlam paketi ve karar notuyla cevap yazar.
5. **Süzgeç** (`guvenlik.py`): emoji ve biçim temizlenir, 160 karaktere kısaltılır. Yanlışa övgü, cevabın sızması (`3/12`, `on ikide üç`) ya da kişisel bilgi sorma varsa modelin cevabı atılır, soru bankasındaki ipucundan kurulan **yedek cevap** gider. Model kapalıyken de servis yedek cevaplarla çalışır.
6. Doğru cevaptan sonra sıradaki soru ayrı SMS olarak gider. 3. yanlış denemeden sonra çözüm açıklanır ve yeni soruya geçilir.

**SMS kodlaması:** ş, ğ, ı, ç, İ gibi harfler GSM-7'de olmadığı için tek SMS 160 yerine 70 karaktere düşer. Bu yüzden giden her SMS GSM-7'ye çevrilir: bu harfler sadeleştirilir, ö ve ü kalır, cevap tek SMS'e (160) sığdırılır (`guvenlik.sms_metni`). Geçidin Türkçe dil tablosunu desteklediği doğrulanırsa `ESITAI_SMS_TURKCE=1` ile kapatılır. Model istemcisi Gemma 4'ün düşünme moduna girip boş dönmemesi için `reasoning_effort: "none"` gönderir (`ESITAI_MODEL_DUSUNME`).

Telefon numarası saklanmaz; yalnızca gizli tuzla alınmış HMAC özeti tutulur (`ESITAI_NUMARA_TUZU`). Oturumlar şimdilik bellek içinde.

```bash
pip install fastapi uvicorn llama-cpp-python
# model yerelde (sunucusuz) senaryolu deneme:
ESITAI_GGUF=modeller/gemma-4-E4B-it-Q4_K_M.gguf python -m asistan.deneme_sohbeti
# servis (model ayrı çalışan vLLM / llama-server):
ESITAI_MODEL_URL=http://localhost:8080/v1 uvicorn asistan.servis:app --port 8000
curl -s localhost:8000/asistan/sms -H 'Content-Type: application/json' -d '{"gonderen":"+905550000000","metin":"merhaba","mesaj_id":"1"}'
```

**TK ile bağlantı:** Taha'nın backend'i (`backend/izzet_asistan.py`) uygulamasız telefonlardan gelen düz SMS'leri bu servise yönlendirir. Bunun için backend'e `ESITAI_SMS_ASISTANI_URL=http://<asistan>:8000` verilir. İki tarafta da `ESITAI_IC_ANAHTAR` aynı olmalı. Uygulamanın imzalı `EAI` kartlı SMS'leri eskisi gibi backend'de kalır. Adres verilmezse ya da asistana ulaşılamazsa backend kendi cevabını verir. Asistana telefon numarası değil, hesap kimliği gider. Pilotta geçit webhook'u doğrudan bu servisin `/webhooks/sms` ucuna da verilebilir: bu uç SMS Gateway for Android imzasını doğrular ve cevabı arka planda gönderir. Ortam değişkenleri `asistan/servis.py` başında.

## Telefon asistanı (10.3, 10.4, 10.5)

```
Twilio arama ──> POST /telefon/twiml ──> <Connect><Stream> ──> WS /telefon/medya
  8 kHz μ-law ─> VAD (700 ms sessizlik, en çok 20 sn) ─> Whisper large-v3-turbo (tr, alan istemi)
  ─> ön kontrol + Gemma 4 E4B (ses istemi, ≤180 karakter) ─> süzgeç ─> EMA Lightning (48 kHz) ─> 8 kHz μ-law ─> Twilio
```

**Arama akışı:** Karşılamada yalnızca "müsait misin?" sorulur, ad ya da ders bilgisi söylenmez.
- "Evet" derse ders başlar. En fazla 3 soru sorulur ya da arama 10 dakikayı geçmez.
- "Sonra" ya da "müsait değilim" derse ertelenir ve kibarca kapatılır.
- Telefonu başkası açarsa ("kimsiniz", "evde yok") ders içeriği ve kişisel bilgi söylenmeden kapatılır.
- İki kez duyulamazsa arama kapatılır.

Derste şu komutlar da çalışır: "tekrar eder misin", "ipucu", "başka soru", "yeter kapat". Bağlam (o aramanın soruları, ipuçları ve çözümleri) arama başında **bir kez** çekilir; bunu `TelefonAsistani(baglam_getir=...)` yapar ve TK'nin ortak bağlam paketi buraya bağlanır. Arama sonunda `bitir()` öğrenme kaydı özetini döndürür: soru, deneme sayısı, sonuç ve yanlış türleri. Ham konuşma metni tutulmaz.

**Ölçüm (CPU 4 çekirdek, bu ortam):**
- Whisper turbo telefon kalitesindeki (8 kHz μ-law) 3 Türkçe örneği hatasız yazdı, güven 0,96–0,99. Süre ~3,5–4 sn.
- E4B cevap süresi 3–6 sn.
- CPU'da bir tur toplam ~8–10 sn sürüyor. Telefonda 2 sn hedefi için GPU şart: GPU'da Whisper turbo ~0,2 sn, E4B vLLM ile ~0,5 sn sürer.

```bash
pip install faster-whisper ema-lightning fastapi uvicorn llama-cpp-python
ESITAI_GGUF=modeller/gemma-4-E4B-it-Q4_K_M.gguf ESITAI_WHISPER=deepdml/faster-whisper-large-v3-turbo-ct2 \
  python -m asistan.telefon_deneme ogrenci1.wav ogrenci2.wav --kaydet arama.wav
```

**TTS denemesi (2026-12-19, CPU):** EMA Lightning 5 cümleyi seslendirdi. İlk parça 0,2–0,26 sn'de geldi (ilk çağrıdaki ~18 sn ısınma artık açılışta yapılıyor). Telefon kalitesine (8 kHz μ-law) düşürülen sesleri Whisper geri yazıya döktü: kesirler ("on ikide üç", "dörtte bir") doğru okunuyor. Yeniden örnekleme düzeltmesinden sonra (örtüşmesiz FIR süzgeç, akışta durumlu; 48→8 kHz SNR ~10 dB → ~28 dB) hışırtı giderildi. "EşitAI" "Eşit Eyay" diye okunur. Örnek dosyalar proje dosyalarında: `tts-deneme/`.

**TK ile bağlantı:** Twilio numarasının Voice webhook'u `https://<sunucu>/telefon/twiml?ogrenci_ref=<opak-kimlik>` olur. Gerekli ortam değişkenleri `ESITAI_GENEL_ADRES`, `ESITAI_TELEFON_ANAHTARI` ve `TWILIO_AUTH_TOKEN`; ayrıntılar `asistan/telefon_servis.py` başında.

## Tek komutla çalıştırma (Taha için)

```bash
cd sms-telefon-asistani
./calistir.sh            # model sunucusu (:8080) + asistan servisi (:8000)
./calistir.sh deneme     # aynısı + SMS ve telefon senaryolarını uçtan uca çalıştırır, süreleri yazar
```

Betik gerekirse paketleri (`requirements.txt`), E4B Q4_K_M GGUF'u ve Whisper turbo'yu `modeller/` altına indirir. Sonra OpenAI uyumlu model sunucusunu açar ve asistanı ona bağlar. GPU'da `ESITAI_MOTOR=vllm` ile vLLM kullanılır, LoRA için `ESITAI_LORA=<Colab'ın lora/ klasörü>` verilir. CPU'da ince ayarlı model için `ESITAI_GGUF=<Colab'ın gguf dosyası>` verilir. **Musa'nın verisiyle ince ayar bitince yalnızca bu değişken değişir, kod aynı kalır.** Temel'in RAG'ı için `ESITAI_RAG_URL` kullanılır. Deneme çıktıları `ciktilar/` altına yazılır: `sms_deneme.txt`, `telefon_deneme.txt` ve asistanın sesi `arama.wav`.

**Uçtan uca deneme (2026-12-19, temel E4B, ince ayarsız, CPU 4 çekirdek, llama.cpp sunucusu):**
- **SMS:** 4 senaryoda 17 mesaj gönderildi (doğru giden, yanlış + ipucu, serbest soru + ödev, ortak telefon). Komutlar ve başlangıç anında döndü. Modelin yazdığı cevaplar 9–16 sn sürdü. Ortalama 4,4 sn oldu. Süzgeç, doğru cevaba "yanlış" diyen 1 model cevabını yakalayıp yedeğe çevirdi. Model sunucusu düşünce servis durmadı, yedek cevaplarla devam etti (bu da denendi).
- **Telefon:** Öğrenci sesleri TTS ile üretildi: "evet müsaitim", yanlış cevap "on iki bölü üç", doğru cevap "on ikide üç", "yeter kapatalım". Whisper dördünü de doğru yazdı (güven 0,94–0,99). Arama kuralına uygun kapandı ve öğrenme kaydına Y03 yazıldı. Öğrencinin sözü bitince asistanın ilk sesi komutlarda ~5 sn, model cevaplarında 13–21 sn sürdü. CPU'da Whisper ~5 sn, model ~4 token/sn. **Gerçek telefonda GPU şart:** GPU'da Whisper turbo ~0,2 sn, E4B ~0,5 sn sürer, toplamda ~1–2 sn hedeflenir.
- Görülen model hataları ince ayarın hedefi: "Ben Sen EşitAI" gibi dil kaymaları, yanlış cevabı yanlış yorumlama ("O bir bölü 3 mü?").

## Colab GPU'da canlı deneme

`colab/esitai_gpu_deneme.ipynb` bütün asistanı Colab'ın T4 GPU'sunda çalıştırır:
- model Ollama ile (`gemma4:e4b` ya da Drive'daki ince ayarlı GGUF),
- Whisper turbo,
- EMA Lightning.

Defterde hazır SMS senaryoları, **canlı SMS sohbeti** (sen yazarsın, asistan cevaplar) ve telefon araması simülasyonu var. Simülasyon her turun süresini ölçer ve asistanın sesini dinletir. İstersen kendi ses kaydını da yükleyebilirsin.

Colab'ı dışarıdan istek alan bir sunucu (tünel + Twilio/SMS webhook'u) olarak kullanmıyoruz. Colab kuralları internete açık web servisi çalıştırmayı yasaklıyor. Ücretsiz sürümde defter arayüzünü atlayıp dışarıdan kullanmak da yasak ve oturum uyarısız kapatılabiliyor. Gerçek pilot sunucusu için GPU'lu bir makinede `ESITAI_MOTOR=vllm ./calistir.sh` çalıştırılır, örneğin Cloud Run GPU ya da kiralık bir GPU. Bu, Taha'nın 1.6 maliyet işine bağlı.

## Temel'in RAG'ı ve TK ile bağlantı (ödev, bağlam, sınıf)

`asistan/baglam.py` iki servisi birbirine bağlar. Temel'in RAG'ı ödevi bulup özetler, SMS/sesli cevabı bu asistan yazar.

- **Ödevler:** SMS'te `ODEV` komutu `GET {ESITAI_RAG_URL}/odevler?sinif_id=..&sadece_aktif=true` çağırır ve `sms_ozet`'leri (en çok 3) gönderir. Telefonda öğrenci "evet" deyince ilk sorudan önce en çok 2 ödevin `sesli_ozet`'i okunur. Ortak telefonda ödev okunmaz.
- **Bağlam:** Oturum ya da arama başında **bir kez** `POST /rag/baglam` çağrılır. Gelen `ornek_sorular` (Musa 1.9 biçimi) asistanın soru biçimine çevrilir ve yerel soru bankasının önüne konur. Görsel gerektiren ya da çoktan seçmeli olmayan sorular atlanır. Soru + şıklar 160 karakteri aşarsa SMS'te Musa'nın kısa `soru_sms` metni kullanılır; o da sığmıyorsa ya da tam metin telefonda okunamayacak kadar uzunsa (>250) soru SMS/telefonda kullanılmaz, uygulamada (Temel'in tarafında) kalır. Musa'nın 1.9 v0.3 verisinde 2.496 sorunun 2.105'i uygun; atlananlar Matematik.ai sınav tipi uzun sorular.
- **Sınıf bilgisi (TK'den):** Asistan numaradan sınıf bulmaz. TK ya `POST /asistan/sms` gövdesine `"ogrenci": {"sinif_id": "5A", "sinif_duzeyi": 5, "ilgi_alani": "futbol"}` ekler, ya da Twilio URL'sine `&sinif_id=5A&sinif_duzeyi=5&ilgi_alani=futbol` koyar. Pilot için `ESITAI_OGRENCI_ESLEME=eslesme.json` dosyası da olur (anahtar: numara özeti ya da `ogrenci_ref`). Sınıf bilinmiyorsa ödev yerine "öğretmenine sorabilirsin" denir. Yerel sorular `sinif <= sinif_duzeyi` ile süzülür.
- **RAG kapalıysa** (URL yok, zaman aşımı, hata) asistan durmaz, yerel soru bankasıyla devam eder (`ESITAI_RAG_ZAMAN_ASIMI`, varsayılan 5 sn).
- **Yanılgı kodları:** Bizim kısa yanlış türleri Musa'nın 1.9 kodlarına eşlenir (`asistan/yanilgi.py`): pay-payda-karisik→Y03, parca-parca→Y04, tek-tarafi-bolme→Y06, buyuk-payda-buyuk→Y01, pay-payda-toplama→Y02, diger→Y00. Öğrenme kaydına Y kodu yazılır. Musa'nın v1 bankasında 51 yanlış seçenek hâlâ `diger`; bunların Y kodu Musa'yla netleşmeli.
- **Ortak model istemcisi:** `ESITAI_MODEL_*` boşsa Temel'in adları (`ESITAI_LLM_URL`, `ESITAI_LLM_MODEL`, `ESITAI_LLM_TIMEOUT`, `ESITAI_LLM_DUSUNME`) okunur, iki servis tek model sunucusunu paylaşır. Birleştirmeden sonra öneri: tek bir `ortak/model_istemci.py`.
