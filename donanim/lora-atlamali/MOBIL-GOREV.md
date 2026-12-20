# Mobil uygulama görevi: LoRa alıcı karttan dosyayı Bluetooth ile almak

**Kime:** EşitAI mobil uygulamasını (apps/mobile, Expo) geliştiren ekip arkadaşı
**Amaç:** Öğrenci telefonunu evdeki LoRa alıcı karta Bluetooth ile bağlar. LoRa ile köye atlayarak gelen ders paketi telefona iner, doğrulanır ve uygulamada açılır.

```
Öğretmen (QR aktar → "LoRa ile gönder") → Verici kart → Aktarıcı kart → Alıcı kart ──Bluetooth──> [BU GÖREV] Telefon
```

**Ana akış PQR üzerinden çalışır.** Öğretmen fotoğrafı seçip “LoRa ile gönder” düğmesine basınca web uygulaması fotoğrafı gerekirse küçültür ve otomatik olarak `.pqr` oluşturur. Öğretmenin ayrıca PQR indirmesi gerekmez. Webdeki teslim onayı alıcı kartın dosyayı doğruladığını gösterir. Telefona indirme ayrı bir adımdır.

[Alıcı kartın kaynak kodu](https://github.com/biltag-hackathon/hackathon/tree/musa-mesh/donanim/lora-atlamali/main) `musa-mesh` dalında. Mobil Bluetooth bağlantısı ve fiziksel cihaz testleri henüz tamamlanmadı.

---

## 1. Kartın Bluetooth arayüzü (değişmeyecek sözleşme)

| | |
|---|---|
| Cihaz adı | `EsitAI-LoRa-<numara>` (alıcı varsayılanı `EsitAI-LoRa-3`) |
| Servis | Nordic UART Service `6E400001-B5A3-F393-E0A9-E50E24DCCA9E` |
| Telefondan karta (yazma) | `6E400002-B5A3-F393-E0A9-E50E24DCCA9E` (write / write without response) |
| Karttan telefona (bildirim) | `6E400003-B5A3-F393-E0A9-E50E24DCCA9E` (notify) |
| MTU | Android’de 247 iste. Gerçek bildirim boyutunu sabit varsayma. MTU 23 ise veri alanı 20 bayttır. |

### Kart kendiliğinden ne gönderir

Bağlı olduğun sürece **her saniye** bir satır JSON (satır sonu `\n`):

```json
{"durum":"aliniyor","ad":"ders.pqr","boyut":20480,"alinan":61,"toplam":103,"atlama":1,"rssi":-71,"snr":9.5}
```

| Alan | Anlamı |
|---|---|
| `durum` | `bekliyor` (dosya yok) · `aliniyor` · `dogrulandi` (tamam, parmak izi doğru) · `bozuk` (parmak izi tutmadı, kart baştan topluyor) |
| `ad`, `boyut` | Dosya adı ve bayt cinsinden boyutu |
| `alinan` / `toplam` | LoRa'dan gelen parça sayısı; ilerleme çubuğu = alinan / toplam |
| `atlama` | Paketin kaç aktarıcıdan geçtiği (sunumda "1 atlama" diye gösterin) |
| `rssi`, `snr` | Sinyal gücü (dBm) ve kalitesi |

### Telefonun yazabileceği komutlar (UTF-8 metin)

- `DURUM` → hemen bir durum satırı gelir.
- `AL` → dosya aktarımı (yalnız `durum == "dogrulandi"` iken):
  1. `BASLA <boyut> <ad> <sha256-hex>\n` (tek satır metin)
  2. Dosyanın **ham baytları**: tam `<boyut>` bayt, MTU'ya göre parçalanmış bildirimler halinde
  3. `\nBITTI\n`
  - Dosya hazır değilse: `HATA dosya henuz tamamlanmadi\n`

**Bildirimleri bayt akışı olarak işle.** Mevcut alıcı kodu `sendFileOverBle()` tamamlanınca periyodik durum bildirimlerine döner. Başlık ve bitiş satırı birkaç bildirime bölünebilir. Satır sonuna kadar başlığı biriktir, ardından tam olarak bildirilen sayıda ham bayt oku. Bu bölümde satır sonu, JSON veya `BITTI` arama. Sonraki `\nBITTI\n` işaretini doğrula ve durum okumaya dön. Eksik veya geçersiz aktarımı kaydetme.

---

## 2. Yapılacaklar

1. **Bluetooth kütüphanesi:** `react-native-ble-plx` ekle (Expo config plugin ile). Uygulama zaten kendi yerel modüllerini derlediği için eklenti eklendikten sonra geliştirme sürümünü yeniden derle. İzinler:
   - Android 12+: `BLUETOOTH_SCAN`, `BLUETOOTH_CONNECT`; eski Android: konum izni.
   - iOS: `NSBluetoothAlwaysUsageDescription` ("Evdeki LoRa alıcıdan ders paketini almak için").
2. **Ekran:** QR ile aktar ekranının yanına **"LoRa alıcıdan al"** girişi (aynı "Al" akışının bir seçeneği gibi).
   - Tara: adı `EsitAI-LoRa-` ile başlayan ya da NUS servisini yayınlayan cihazları listele.
   - Bağlan, Android’de MTU 247 iste, 6E400003 bildirimlerine abone ol ve DURUM gönder.
3. **Canlı durum kartı:** Dosya adı, ilerleme çubuğu (alinan/toplam), "N atlama", sinyal (rssi/snr), durum metni:
   - bekliyor → "Öğretmenin yayını bekleniyor"
   - aliniyor → "LoRa ile geliyor… %X"
   - dogrulandi → "Hazır: telefona al" düğmesi
   - bozuk → "Paket bozuk geldi, kart yeniden topluyor"
4. **Dosyayı al:** "Telefona al" düğmesi `AL` yazar. Yukarıdaki sırayla baytları topla, ilerlemeyi göster.
5. **Paketin tamamını doğrula.** Boyut en fazla 65.536 bayt olmalı. Başlık dahil tüm PQR baytlarının SHA-256 özetini `BASLA` satırındaki onaltılık değerle karşılaştır. Eşleşmezse geçici veriyi sil ve “Tekrar dene” göster.
6. **PQR içindeki medyayı doğrula ve aç.** Paketi uygulama önbelleğine geçici bir `.pqr` dosyası olarak yaz. `apps/mobile/src/screens/optical.tsx` içindeki mevcut dosya seçme akışını kullan. Dosya seçicinin verdiği adres yerine geçici dosyanın URI’sini geçir.

   ```ts
   reset();
   await t.prepare((signal, progress) =>
     nativeOpenPqr(uri, signal, progress),
   );
   ```

   - `apps/mobile/src/screens/optical-media.ts` içindeki `nativeOpenPqr`, başlığı ayrıştırır ve medyayı çıkarır. `packages/shared/src/use-optical.ts` içindeki `prepare`, medyanın özetini PQR başlığındaki özetle karşılaştırır. Bu özet yalnızca medyaya aittir.
   - Yalnızca iki doğrulama da başarılı olduğunda önizleme ve kaydetmeyi etkinleştir. Hata durumunda geçici dosyaları temizle. Kitaplık etiketinde ölçülen atlama sayısını ve süreyi kullan.
   - USB araçlarından gelen ham resim veya metin desteğini ayrı tut. Bozuk PQR’yi ham medya olarak açma.

7. **Hatalar:** Bluetooth kapalı, izin yok, cihaz bulunamadı, bağlantı koptu (otomatik yeniden bağlan ve `AL`'ı baştan iste), zaman aşımı (30 sn bayt gelmezse).
8. **Erişilebilirlik:** Durum değişiklikleri ekran okuyucuya okunsun (accessibilityLiveRegion / announce); düğmeler en az 48 px; ilerleme yüzde olarak da yazılsın.

## 3. Kabul ölçütleri

- [ ] Telefon `EsitAI-LoRa-3`'ü bulur, bağlanır, saniyelik durumu ekranda gösterir.
- [ ] QR aktar sayfasından "LoRa ile gönder" ile bir dosya yollanırken ilerleme çubuğu dolar; "1 atlama" görünür.
- [ ] Webden fotoğraf gönderildiğinde kartta `.pqr` adı görünür. `dogrulandi` sonrasında “Telefona al” ile 20–60 KB paket indirilir, iki özet doğrulanır, fotoğraf açılır ve kaydedilir.
- [ ] 65.536 baytlık geçerli paket kabul edilir. Daha büyük boyut bildirilirse indirme reddedilir.
- [ ] Yanlış paket özeti ve dış özeti doğru olup iç medya özeti yanlış olan PQR ayrı ayrı denenir. İkisi de kitaplığa eklenmez.
- [ ] 20 baytlık bildirimlere bölünmüş başlık ve içerikte geçen satır sonları aktarımı bozmaz.

- [ ] Aktarım sırasında bağlantı koparsa uygulama çökmez, yeniden bağlanıp alır.
- [ ] Android'de (ve mümkünse iPhone'da) denendi.

## 4. Kart olmadan geliştirmek için

- Kart henüz yoksa nRF Connect uygulamasındaki **GATT sunucusu** ile aynı servis ve UUID'leri taklit edebilirsin.
- Kart varsa önce nRF Connect ile bağlanıp 6E400002'ye `AL` yazarak çıktıyı gör.
- Kartın seri monitöründe aynı durum `DURUM` komutuyla okunur; parmak izi kartın "TAMAM … DOGRULANDI" satırında yazar.

## 5. Bilinen sınırlar

- 64 KiB sınırına 64 baytlık PQR başlığı dahildir. Medyaya en fazla 65.472 bayt kalır. Sınırı aşan videolar için QR veya Wi-Fi kullanın.
- LoRa ve Bluetooth sürelerini ayrı ölçün. Dosya boyutu, radyo ayarları ve yeniden iletimler süreyi etkiler.

- Kart aynı anda tek telefona bağlanır.

Sorular için: Musa (LoRa kart yazılımı, `donanim/lora-atlamali`).
