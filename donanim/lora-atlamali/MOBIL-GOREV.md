# Mobil uygulama görevi: LoRa alıcı karttan dosyayı Bluetooth ile almak

**Kime:** EşitAI mobil uygulamasını (apps/mobile, Expo) geliştiren ekip arkadaşı
**Amaç:** Öğrenci telefonunu evdeki LoRa alıcı karta Bluetooth ile bağlar. LoRa ile köye atlayarak gelen ders paketi telefona iner, doğrulanır ve uygulamada açılır.

```
Öğretmen (QR aktar → "LoRa ile gönder") → Verici kart → Aktarıcı kart → Alıcı kart ──Bluetooth──> [BU GÖREV] Telefon
```

Kart tarafı hazır ve derleniyor: `donanim/lora-atlamali` (ESP-IDF). Kartın davranışı aşağıda; telefon tarafı yazılacak.

---

## 1. Kartın Bluetooth arayüzü (değişmeyecek sözleşme)

| | |
|---|---|
| Cihaz adı | `EsitAI-LoRa-<numara>` (alıcı varsayılanı `EsitAI-LoRa-3`) |
| Servis | Nordic UART Service `6E400001-B5A3-F393-E0A9-E50E24DCCA9E` |
| Telefondan karta (yazma) | `6E400002-B5A3-F393-E0A9-E50E24DCCA9E` (write / write without response) |
| Karttan telefona (bildirim) | `6E400003-B5A3-F393-E0A9-E50E24DCCA9E` (notify) |
| MTU | Kart 247'ye kadar destekler; bağlanınca **MTU 247 iste**, yoksa parçalar 20 bayta düşer ve aktarım yavaşlar |

### Kart kendiliğinden ne gönderir

Bağlı olduğun sürece **her saniye** bir satır JSON (satır sonu `\n`):

```json
{"durum":"aliniyor","ad":"ders.webp","boyut":20480,"alinan":61,"toplam":103,"atlama":1,"rssi":-71,"snr":9.5}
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

**Dikkat:** Aktarım sırasında da her saniyelik durum satırı gelebilir. `BASLA` satırını aldıktan sonra **sayıyla** tam `<boyut>` bayt topla; ham baytların içini satır ya da JSON diye ayrıştırmaya çalışma. Ham bayt aşamasında gelen bildirimleri sırayla ekle; boyuta ulaşınca sonraki `BITTI` satırını bekle.

---

## 2. Yapılacaklar

1. **Bluetooth kütüphanesi:** `react-native-ble-plx` ekle (Expo config plugin ile). Uygulama zaten kendi yerel modüllerini derlediği için dev build hazır. İzinler:
   - Android 12+: `BLUETOOTH_SCAN`, `BLUETOOTH_CONNECT`; eski Android: konum izni.
   - iOS: `NSBluetoothAlwaysUsageDescription` ("Evdeki LoRa alıcıdan ders paketini almak için").
2. **Ekran:** QR ile aktar ekranının yanına **"LoRa alıcıdan al"** girişi (aynı "Al" akışının bir seçeneği gibi).
   - Tara: adı `EsitAI-LoRa-` ile başlayan ya da NUS servisini yayınlayan cihazları listele.
   - Bağlan, MTU 247 iste, 6E400003'e abone ol.
3. **Canlı durum kartı:** Dosya adı, ilerleme çubuğu (alinan/toplam), "N atlama", sinyal (rssi/snr), durum metni:
   - bekliyor → "Öğretmenin yayını bekleniyor"
   - aliniyor → "LoRa ile geliyor… %X"
   - dogrulandi → "Hazır: telefona al" düğmesi
   - bozuk → "Paket bozuk geldi, kart yeniden topluyor"
4. **Dosyayı al:** "Telefona al" düğmesi `AL` yazar. Yukarıdaki sırayla baytları topla, ilerlemeyi göster.
5. **Doğrula:** SHA-256'yı telefonda hesapla (`@noble/hashes/sha2` projede zaten var) ve `BASLA` satırındaki değerle karşılaştır. Tutmazsa kaydetme, "Tekrar dene" göster.
6. **Aç / kaydet:**
   - `.pqr` uzantılı ise QR alıcısındaki mevcut **PQR açma** akışına ver (Taha'nın `openPqr` / `parsePqr` kodu); medya oradan çıkar.
   - Resim (webp/jpg/png) ise önizle ve cihaza kaydet.
   - Metin (`.txt`) ise ekranda göster.
   - Kitaplığa "LoRa ile geldi · 1 atlama · 42 sn" etiketiyle ekle.
7. **Hatalar:** Bluetooth kapalı, izin yok, cihaz bulunamadı, bağlantı koptu (otomatik yeniden bağlan ve `AL`'ı baştan iste), zaman aşımı (30 sn bayt gelmezse).
8. **Erişilebilirlik:** Durum değişiklikleri ekran okuyucuya okunsun (accessibilityLiveRegion / announce); düğmeler en az 48 px; ilerleme yüzde olarak da yazılsın.

## 3. Kabul ölçütleri

- [ ] Telefon `EsitAI-LoRa-3`'ü bulur, bağlanır, saniyelik durumu ekranda gösterir.
- [ ] QR aktar sayfasından "LoRa ile gönder" ile bir dosya yollanırken ilerleme çubuğu dolar; "1 atlama" görünür.
- [ ] `dogrulandi` olunca "Telefona al" ile dosya iner, SHA-256 eşleşir; metin dosyası ekranda açılır.
- [ ] QR aktar sayfasından gönderilen 20–60 KB'lık bir WebP resim telefonda açılır ve kaydedilir.
- [ ] Aktarım sırasında bağlantı koparsa uygulama çökmez, yeniden bağlanıp alır.
- [ ] Android'de (ve mümkünse iPhone'da) denendi.

## 4. Kart olmadan geliştirmek için

- Kart henüz yoksa nRF Connect uygulamasındaki **GATT sunucusu** ile aynı servis ve UUID'leri taklit edebilirsin.
- Kart varsa önce nRF Connect ile bağlanıp 6E400002'ye `AL` yazarak çıktıyı gör.
- Kartın seri monitöründe aynı durum `DURUM` komutuyla okunur; parmak izi kartın "TAMAM … DOGRULANDI" satırında yazar.

## 5. Bilinen sınırlar

- Dosya en fazla 64 KB (kart belleği). Videolar LoRa ile değil QR/Wi-Fi ile gider.
- LoRa hızı: 20 KB dosya, 1 atlamayla SF7'de yaklaşık 70 sn. Bluetooth aktarımı bunun yanında anlık (1–3 sn).
- Kart aynı anda tek telefona bağlanır.

Sorular için: Musa (LoRa kart yazılımı, `donanim/lora-atlamali`).
