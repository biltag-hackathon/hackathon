# EşitAI LoRa atlamalı dosya aktarımı

İnternet ve şebeke olmayan yere ders paketi göndermek için üç ESP32 + LoRa (433 MHz) kartı:

```
[Verici #1] --LoRa--> [Aktarıcı #2] --LoRa--> [Alıcı #3] --Bluetooth--> Telefon
  bilgisayara           tepede,                evde,
  USB ile bağlı         duyduğunu tekrar       dosyayı toplar,
                        yayınlar               parmak izini doğrular
```

Prototip. Saf ESP-IDF (v6.1) projesi; dış kütüphane yok (LoRa sürücüsü, OLED ekran, SHA-256 ve Bluetooth ESP-IDF'nin kendi araçlarıyla yazıldı). Kartın ekranında her rolün durumu görünür. Kart: TTGO / LilyGO LoRa32 V2.1 ya da Heltec V2 (SX1278, 433 MHz).

## Nasıl çalışır

- **Verici** dosyayı 200 baytlık parçalara böler ve parçaları **döngü halinde** yayınlar. Arada dosyanın adını, boyutunu ve SHA-256 parmak izini taşıyan bir **tanıtım paketi** gönderir. Kaçan parça bir sonraki turda gelir; alıcının "tekrar gönder" demesine gerek yoktur.
- **Aktarıcı** yeni gördüğü her paketi (kaynak + sıra numarası) **bir kez** tekrar yayınlar: atlama hakkını (`ttl`) bir azaltır, atlama sayısını (`hops`) bir artırır. Çakışmamak için yayından önce rastgele 10–80 ms bekler. Aynı paketi ikinci kez yaymaz, böylece döngü oluşmaz. Birden fazla aktarıcı zincir halinde kullanılabilir.
- Verici her paketten sonra kanalı aktarıcıya bırakır (`RELAY_COUNT`). Bu yüzden her atlama hızı yaklaşık yarıya indirir.
- **Alıcı** parçaları toplar. Hepsi gelince parmak izini kontrol eder ve geriye "teslim edildi" paketi yollar; bu paket aktarıcı üzerinden vericiye ulaşır ve verici yayını durdurur.
- **Atlama gösterimi:** Aynı odada alıcı vericiyi doğrudan duyar. `FORCE_HOP=1` (alıcıda açık) iken alıcı yalnızca **aktarıcıdan gelen** paketleri kabul eder. Ekranda "1 atlama" ve yok sayılan doğrudan paket sayısı görünür. Aktarıcıyı kapatınca aktarım durur, açınca kaldığı yerden devam eder.

## Derleme ve yükleme (VS Code, ESP-IDF eklentisi)

1. Bu klasörü VS Code'da açın.
2. Rolü seçin: **SDK Configuration Editor** (ya da `idf.py menuconfig`) → **EsitAI LoRa** menüsü:
   - Verici: rol **Verici**, cihaz numarası **1**
   - Aktarıcı: rol **Aktarici**, cihaz numarası **2**
   - Alıcı: rol **Alici**, cihaz numarası **3**

   Aynı menüde kart, frekans, SF, güç ve atlama ayarları da var.
3. **Build your project**, sonra **Flash** ve **Monitor**.
4. Sonraki karta geçince 2. adımda rolü değiştirip tekrarlayın.

Terminalden üç rolü ayrı klasörlere derlemek (rol değiştirmeden):

```bash
idf.py -B build-verici   -D SDKCONFIG=build-verici/sdkconfig   -D SDKCONFIG_DEFAULTS="sdkconfig.defaults;roller/verici"   build flash monitor
idf.py -B build-aktarici -D SDKCONFIG=build-aktarici/sdkconfig -D SDKCONFIG_DEFAULTS="sdkconfig.defaults;roller/aktarici" build flash monitor
idf.py -B build-alici    -D SDKCONFIG=build-alici/sdkconfig    -D SDKCONFIG_DEFAULTS="sdkconfig.defaults;roller/alici"    build flash monitor
```

Verici dosyasız açılır ve `DOSYA BEKLENIYOR` yazar. Dosya USB kablosuyla gelir: QR aktar sayfasındaki **LoRa ile gönder** düğmesi ya da `gonder.py`. Dosya gelince yayın başlar; alıcının onayı gelince durur.

## Kendi dosyanı göndermek

**Siteden:** QR aktar sayfasında dosyayı seç, **LoRa ile gönder (USB'deki verici kart)** düğmesine bas, açılan pencereden kartı seç (bilgisayarda Chrome ya da Edge). 64 KB'tan büyük resimler tarayıcıda WebP'ye küçültülür. Sayfa yayını ve alıcıdan gelen "teslim edildi" onayını gösterir.

**Terminalden:**

qr-test sayfasında kaydedilen `.pqr` ya da herhangi bir dosya (en fazla 64 KB):

```bash
uv run --with pyserial araclar/gonder.py liste
uv run --with pyserial araclar/gonder.py gonder /dev/cu.usbserial-XXXX ders.pqr
```

Alıcıdan dosyayı bilgisayara alıp parmak izini kontrol etmek için:

```bash
uv run --with pyserial araclar/gonder.py al /dev/cu.usbserial-YYYY cikti.pqr
```

Seri monitörde vericiye `DURUM`, `TEKRAR`, `DUR`; alıcıya `DURUM`, `AL` yazılabilir.

## Telefon (Bluetooth)

Alıcı `EsitAI-LoRa-3` adıyla Bluetooth (Nordic UART servisi) yayınlar. Bağlanan telefona saniyede bir durum gönderir:

```json
{"durum":"aliniyor","ad":"ders.pqr","boyut":20480,"alinan":61,"toplam":103,"atlama":1,"rssi":-71,"snr":9.5}
```

Telefon `AL` yazınca alıcı `BASLA <boyut> <ad> <sha256>` satırını, ardından dosyanın baytlarını ve en sonda `BITTI` satırını gönderir. Uygulama yazılmadan önce **nRF Connect** ya da **Serial Bluetooth Terminal** uygulamasıyla denenebilir.

## Süre ve menzil

| Ayar (menuconfig) | Menzil (açık alan, tahmini) | 20 KB, atlamasız | 20 KB, 1 atlama |
|---|---|---|---|
| SF7, 125 kHz (varsayılan) | 2–3 km | ~35 sn | ~70 sn |
| SF9, 125 kHz | 4–6 km | ~2 dk | ~4 dk |
| SF12, 125 kHz | 10+ km | ~12 dk | ~25 dk |

Video LoRa için uygun değildir. LoRa ile metin, soru, küçük resim (WebP, 10–30 KB) ve kısa ses gönderin.

## Yasal not

433,05–434,79 MHz ISM bandı. Güç 10 dBm (10 mW) olarak ayarlıdır; artırmayın. Avrupa kurallarında bu bantta yayın süresi sınırı (%10) uygulanabilir. Uzun süreli kullanımdan önce BTK kurallarını kontrol edin.

## Sonraki adımlar

- Parçaları döngü yerine Taha'nın QR aktarımındaki **fountain kod** ile üretmek: kayıplı kanalda daha az tekrar, QR ve LoRa için tek dosya biçimi.
- Aktarıcının dosyayı tamamen toplayıp kendi yayınını başlatması (topla ve yeniden yayınla): her atlamada kayıp birikmez, sonradan gelen alıcılara da yayın yapılır.

- Mobil uygulamada Bluetooth ile dosyayı çekip açma: görev ve Bluetooth sözleşmesi [MOBIL-GOREV.md](MOBIL-GOREV.md) dosyasında.
