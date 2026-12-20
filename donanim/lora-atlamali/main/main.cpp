// EşitAI LoRa atlamalı dosya aktarımı (ESP-IDF)
//
//   [Verici 1] --LoRa--> [Aktarıcı 2] --LoRa--> [Alıcı 3] --Bluetooth--> Telefon
//
// Rol, cihaz numarası ve radyo ayarları menuconfig'te: "EsitAI LoRa" menüsü.
// Paket biçimi için protocol.h dosyasına bakın.

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "ble.h"
#include "display.h"
#include "driver/gpio.h"
#include "driver/uart.h"
#include "esp_random.h"
#include "esp_timer.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "protocol.h"
#include "sdkconfig.h"
#include "sha256.h"
#include "sx1278.h"

using namespace proto;

#if CONFIG_ESITAI_BOARD_HELTEC_V2
static const LoraPins PINS = {5, 19, 27, 18, 14};
static const int OLED_SDA = 4, OLED_SCL = 15, OLED_RST = 16;
#else  // TTGO / LilyGO LoRa32 V2.1
static const LoraPins PINS = {5, 19, 27, 18, 23};
static const int OLED_SDA = 21, OLED_SCL = 22, OLED_RST = -1;
#endif
static const gpio_num_t LED = GPIO_NUM_25;
static const uint8_t NODE_ID = CONFIG_ESITAI_NODE_ID;
static const uint32_t RELAY_JITTER_MS = 80;  // aktarıcının tekrar yayından önce en uzun bekleyişi
static const uint32_t MAX_ROUNDS = 30;       // onay gelmezse verici en fazla bu kadar tur yayınlar

// ---------------------------------------------------------------- ortak yardımcılar

static uint32_t now() { return esp_timer_get_time() / 1000; }
static uint32_t rnd(uint32_t a, uint32_t b) { return a + esp_random() % (b - a); }

static float lastRssi = 0, lastSnr = 0;
static uint32_t rxPackets = 0, txPackets = 0;

static uint32_t transmit(const uint8_t* data, size_t len) {
  uint32_t toa = loraSend(data, len);
  txPackets++;
  gpio_set_level(LED, txPackets & 1);
  return toa;
}

static size_t receive(uint8_t* buf) {
  size_t len = loraReceive(buf, &lastRssi, &lastSnr);
  if (len < sizeof(Header)) return 0;
  const Header* h = reinterpret_cast<const Header*>(buf);
  if (h->magic != MAGIC || h->version != VERSION) return 0;
  rxPackets++;
  return len;
}

// Aynı paketi iki kez işlememek / yaymamak için son görülen paketler.
struct Seen {
  uint8_t origin;
  uint32_t seq;
};
static Seen seen[160];
static uint8_t seenAt = 0;

static bool alreadySeen(const Header* h) {
  for (const Seen& s : seen)
    if (s.origin && s.origin == h->origin && s.seq == h->seq) return true;
  seen[seenAt] = {h->origin, h->seq};
  seenAt = (seenAt + 1) % (sizeof(seen) / sizeof(seen[0]));
  return false;
}

static uint32_t seqNo = 0;
[[maybe_unused]] static void fillHeader(Header* h, Type type, uint32_t fileId) {
  *h = {MAGIC, VERSION, type, CONFIG_ESITAI_MAX_TTL, 0, NODE_ID, NODE_ID, 0, fileId, ++seqNo};
}

[[maybe_unused]] static void hex(const uint8_t* d, size_t n, char* out) {
  for (size_t i = 0; i < n; i++) sprintf(out + i * 2, "%02x", d[i]);
}

// Ekranın üst satırı: rol ve cihaz numarası
static void screenTitle(const char* role) {
  char t[24];
  snprintf(t, sizeof(t), "EsitAI %s #%u", role, NODE_ID);
  displayClear();
  displayText(0, 0, t);
}

// USB seri porttan satır okur (bloklamaz). Satır tamamlanınca true.
static char line[128];
static size_t lineLen = 0;
[[maybe_unused]] static bool readLine() {
  uint8_t c;
  while (uart_read_bytes(UART_NUM_0, &c, 1, 0) == 1) {
    if (c == '\r') continue;
    if (c == '\n') {
      line[lineLen] = 0;
      lineLen = 0;
      return line[0] != 0;
    }
    if (lineLen < sizeof(line) - 1) line[lineLen++] = c;
  }
  return false;
}

[[maybe_unused]] static void printBase64(const uint8_t* d, size_t n) {
  static const char* t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  int col = 0;
  for (size_t i = 0; i < n; i += 3) {
    uint32_t v = d[i] << 16 | (i + 1 < n ? d[i + 1] << 8 : 0) | (i + 2 < n ? d[i + 2] : 0);
    char q[5] = {t[v >> 18 & 63], t[v >> 12 & 63], i + 1 < n ? t[v >> 6 & 63] : '=',
                 i + 2 < n ? t[v & 63] : '=', 0};
    fputs(q, stdout);
    if ((col += 4) >= 76) {
      putchar('\n');
      col = 0;
    }
  }
  if (col) putchar('\n');
}

// ================================================================ VERİCİ
#if CONFIG_ESITAI_ROLE_SENDER

static uint8_t* fileBuf;
static uint32_t fileSize = 0, fileId = 0;
static char fileName[NAME_LEN + 1];
static uint8_t fileSha[32];
static uint16_t chunkCount = 0, cursor = 0;
static bool sending = false, acknowledged = false;
static uint32_t rounds = 0, sentInFile = 0, nextTx = 0, startedAt = 0, ackAt = 0;

static void loadFile(uint32_t size, const char* name) {
  fileSize = size;
  strncpy(fileName, name, NAME_LEN);
  fileName[NAME_LEN] = 0;
  sha256(fileBuf, fileSize, fileSha);
  // Aynı dosyanın yeni gönderiminde de alıcı yeniden onay üretmeli.
  fileId = esp_random();
  chunkCount = (fileSize + CHUNK - 1) / CHUNK;
  cursor = rounds = sentInFile = 0;
  acknowledged = false;
  sending = true;
  startedAt = now();
  nextTx = now() + 500;
  char h[65];
  hex(fileSha, 32, h);
  printf("DOSYA %s %lu bayt, %u parca, sha256 %s\n", fileName, (unsigned long)fileSize, chunkCount, h);
}

static size_t buildManifest(uint8_t* pkt) {
  fillHeader(reinterpret_cast<Header*>(pkt), MANIFEST, fileId);
  Manifest* m = reinterpret_cast<Manifest*>(pkt + sizeof(Header));
  m->size = fileSize;
  m->chunk = CHUNK;
  m->count = chunkCount;
  memcpy(m->sha, fileSha, 32);
  m->nameLen = strlen(fileName);
  memcpy(m->name, fileName, m->nameLen);
  return sizeof(Header) + sizeof(Manifest) - NAME_LEN + m->nameLen;
}

static size_t buildData(uint8_t* pkt, uint16_t index) {
  fillHeader(reinterpret_cast<Header*>(pkt), DATA, fileId);
  reinterpret_cast<DataHead*>(pkt + sizeof(Header))->index = index;
  uint32_t off = (uint32_t)index * CHUNK;
  uint32_t n = fileSize - off < CHUNK ? fileSize - off : CHUNK;
  memcpy(pkt + sizeof(Header) + sizeof(DataHead), fileBuf + off, n);
  return sizeof(Header) + sizeof(DataHead) + n;
}

// gonder.py: "DOSYA <boyut> <ad>" satırından sonra ham baytlar gelir.
static void receiveFromComputer() {
  char name[NAME_LEN + 1] = "dosya.bin";
  unsigned long size = 0;
  sscanf(line + 6, "%lu %40s", &size, name);
  if (size == 0 || size > MAX_FILE) {
    printf("HATA boyut 1..%lu bayt olmali\n", (unsigned long)MAX_FILE);
    return;
  }
  sending = false;
  printf("HAZIR\n");
  fflush(stdout);
  int got = uart_read_bytes(UART_NUM_0, fileBuf, size, pdMS_TO_TICKS(15000));
  if (got != (int)size) {
    printf("HATA %d/%lu bayt geldi\n", got, size);
    return;
  }
  loadFile(size, name);
  char h[65];
  hex(fileSha, 32, h);
  printf("ALINDI %lu %s\n", size, h);
}

// Verici dosyasız başlar: dosya siteden ("LoRa ile gönder") ya da gonder.py ile USB'den gelir.
static void roleSetup() {
  // USB resetinden sonra aktarıcının eski paketleriyle sıra numarası çakışmasın.
  seqNo = esp_random();
  fileBuf = (uint8_t*)malloc(MAX_FILE);
  printf("DOSYA BEKLENIYOR: QR aktar sayfasinda 'LoRa ile gonder' ile USB'den gonderin\n");
}

static void roleLoop() {
  if (readLine()) {
    if (!strncmp(line, "DOSYA ", 6)) receiveFromComputer();
    else if (!strcmp(line, "TEKRAR") && fileSize) loadFile(fileSize, fileName);
    else if (!strcmp(line, "DUR")) sending = false;
    else if (!strcmp(line, "DURUM"))
      printf("DURUM yayin=%d tur=%lu paket=%lu onay=%d\n", sending, (unsigned long)rounds,
             (unsigned long)sentInFile, acknowledged);
  }

  uint8_t buf[256];
  if (receive(buf)) {
    const Header* h = reinterpret_cast<const Header*>(buf);
    if (h->type == DONE && h->fileId == fileId && !acknowledged && !alreadySeen(h)) {
      acknowledged = true;
      ackAt = now();
      sending = false;
      printf("ONAY alici #%u dosyayi dogruladi (%u atlama, %.1f sn)\n", h->origin, h->hops,
             (now() - startedAt) / 1000.0);
    }
  }

  if (sending && now() >= nextTx && rounds >= MAX_ROUNDS) {
    sending = false;
    printf("BITTI onay gelmedi, yayin durdu (TEKRAR yazarak yeniden baslatin)\n");
  }
  if (sending && now() >= nextTx) {
    const uint32_t previousRound = rounds;
    uint8_t pkt[256];
    size_t len;
    if (sentInFile % 16 == 0) {
      len = buildManifest(pkt);
    } else {
      len = buildData(pkt, cursor);
      if (++cursor >= chunkCount) {
        cursor = 0;
        rounds++;
      }
    }
    sentInFile++;
    uint32_t toa = transmit(pkt, len);
    // Aktarıcıların bu paketi tekrar yayınlayabilmesi için kanalı boş bırak.
    nextTx = now() + (toa + RELAY_JITTER_MS) * CONFIG_ESITAI_RELAY_COUNT + rnd(20, 60);
    if (rounds != previousRound) {
      // İlk DONE ve aktarıcı dönüşü için kanalı boş tut.
      // Son turda alıcının üç denemesini de bekle.
      nextTx += rounds >= MAX_ROUNDS ? 5500 : 800;
    }
  }

  static uint32_t logged = 0;
  if (!fileSize && now() - logged > 5000) {
    logged = now();
    printf("DOSYA BEKLENIYOR\n");
  }
  if (sending && now() - logged > 2000) {
    logged = now();
    printf("VERICI tur=%lu parca=%u/%u gonderilen=%lu\n", (unsigned long)(rounds < MAX_ROUNDS ? rounds + 1 : rounds), cursor,
           chunkCount, (unsigned long)txPackets);
  }
}

static void drawScreen() {
  char a[24], b[24];
  screenTitle("VERICI");
  if (!fileSize) {
    displayText(0, 2, "DOSYA", 2);
    displayText(0, 4, "BEKLENIYOR", 2);
    displayText(0, 7, "Siteden USB ile gonder");
  } else if (acknowledged) {
    displayText(0, 2, fileName);
    displayText(0, 4, "TESLIM", 2);
    snprintf(a, sizeof(a), "EDILDI %.0f sn", (ackAt - startedAt) / 1000.0);
    displayText(0, 6, a);
  } else {
    displayText(0, 2, fileName);
    snprintf(a, sizeof(a), "%lu B, %u parca", (unsigned long)fileSize, chunkCount);
    displayText(0, 3, a);
    if (sending && rounds >= MAX_ROUNDS) snprintf(b, sizeof(b), "Onay bekleniyor");
    else snprintf(b, sizeof(b), sending ? "Yayin: tur %lu" : "Durdu (onay yok)", (unsigned long)rounds + 1);
    displayText(0, 4, b);
    displayBar(0, 5, 128, chunkCount ? (float)cursor / chunkCount : 0);
    snprintf(a, sizeof(a), "Gonderilen %lu", (unsigned long)txPackets);
    displayText(0, 7, a);
  }
  displayShow();
}

// ================================================================ AKTARICI
#elif CONFIG_ESITAI_ROLE_RELAY

struct Pending {
  uint8_t data[256];
  uint8_t len;
  uint32_t at;
  bool used;
};
static Pending queue[8];
static uint32_t forwarded = 0, dropped = 0;

static void roleSetup() {}

static void roleLoop() {
  uint8_t buf[256];
  if (size_t len = receive(buf)) {
    Header* h = reinterpret_cast<Header*>(buf);
    if (h->origin != NODE_ID && h->last != NODE_ID && !alreadySeen(h) && h->ttl > 0) {
      h->ttl--;
      h->hops++;
      h->last = NODE_ID;
      bool placed = false;
      for (Pending& p : queue)
        if (!p.used) {
          memcpy(p.data, buf, len);
          p.len = len;
          p.at = now() + rnd(10, RELAY_JITTER_MS);  // çakışmayı önlemek için rastgele bekle
          p.used = placed = true;
          break;
        }
      if (!placed) dropped++;
    }
  }

  for (Pending& p : queue)
    if (p.used && (int32_t)(now() - p.at) >= 0) {
      transmit(p.data, p.len);
      p.used = false;
      forwarded++;
      break;  // her turda bir paket: araya gelenleri kaçırmamak için
    }

  static uint32_t logged = 0;
  if (now() - logged > 2000) {
    logged = now();
    printf("AKTARICI alinan=%lu aktarilan=%lu dusen=%lu rssi=%.0f snr=%.1f\n",
           (unsigned long)rxPackets, (unsigned long)forwarded, (unsigned long)dropped, lastRssi,
           lastSnr);
  }
}

static void drawScreen() {
  char a[24];
  screenTitle("AKTARICI");
  snprintf(a, sizeof(a), "%lu", (unsigned long)forwarded);
  displayText(0, 2, "Aktarilan");
  displayText(0, 3, a, 2);
  snprintf(a, sizeof(a), "Alinan %lu  Dusen %lu", (unsigned long)rxPackets, (unsigned long)dropped);
  displayText(0, 6, a);
  snprintf(a, sizeof(a), "RSSI %.0f SNR %.1f", lastRssi, lastSnr);
  displayText(0, 7, rxPackets ? a : "Paket bekleniyor");
  displayShow();
}

// ================================================================ ALICI
#else

static uint8_t* fileBuf;
static bool haveManifest = false, complete = false, verified = false;
static uint32_t curId = 0, curSize = 0, ignoredDirect = 0, firstAt = 0, doneAt = 0, nextDone = 0;
static uint16_t curCount = 0, gotCount = 0;
static uint8_t curSha[32], have[(MAX_CHUNKS + 7) / 8], lastHops = 0, doneSent = 0;
static char curName[NAME_LEN + 1] = "";

static int statusJson(char* out, size_t cap) {
  const char* state = verified ? "dogrulandi" : complete ? "bozuk" : haveManifest ? "aliniyor" : "bekliyor";
  return snprintf(out, cap,
                  "{\"durum\":\"%s\",\"ad\":\"%s\",\"boyut\":%lu,\"alinan\":%u,\"toplam\":%u,"
                  "\"atlama\":%u,\"rssi\":%.0f,\"snr\":%.1f}\n",
                  state, curName, (unsigned long)curSize, gotCount, curCount, lastHops, lastRssi, lastSnr);
}

static void bleText(const char* s) { bleSend((const uint8_t*)s, strlen(s)); }

static void resetFile(const Header* h, const Manifest* m) {
  curId = h->fileId;
  curSize = m->size;
  curCount = m->count;
  memcpy(curSha, m->sha, 32);
  uint8_t n = m->nameLen < NAME_LEN ? m->nameLen : NAME_LEN;
  memcpy(curName, m->name, n);
  curName[n] = 0;
  memset(have, 0, sizeof(have));
  gotCount = doneSent = 0;
  complete = verified = false;
  firstAt = now();
  haveManifest = true;
  printf("YENI DOSYA %s %lu bayt %u parca\n", curName, (unsigned long)curSize, curCount);
}

static void finish() {
  complete = true;
  doneAt = now();
  uint8_t sha[32];
  sha256(fileBuf, curSize, sha);
  verified = memcmp(sha, curSha, 32) == 0;
  printf("TAMAM %s %lu bayt %.1f sn, parmak izi %s\n", curName, (unsigned long)curSize,
         (doneAt - firstAt) / 1000.0, verified ? "DOGRULANDI" : "ESLESMEDI");
  if (verified) {
    nextDone = now() + rnd(50, 300);
    printf("----- icerik (ilk 400 bayt) -----\n");
    fwrite(fileBuf, 1, curSize < 400 ? curSize : 400, stdout);
    printf("\n---------------------------------\n");
  } else {
    haveManifest = false;  // bozuksa baştan topla
  }
}

static void handlePacket(uint8_t* buf, size_t len) {
  const Header* h = reinterpret_cast<const Header*>(buf);
  if (h->origin == NODE_ID) return;
  if (CONFIG_ESITAI_FORCE_HOP && h->hops == 0) {
    ignoredDirect++;  // vericiden doğrudan geldi: atlama gösterimi için yok say
    return;
  }
  if (alreadySeen(h)) return;
  lastHops = h->hops;

  if (h->type == MANIFEST) {
    const Manifest* m = reinterpret_cast<const Manifest*>(buf + sizeof(Header));
    if (m->size == 0 || m->size > MAX_FILE || m->chunk != CHUNK) return;
    if (!haveManifest || h->fileId != curId) resetFile(h, m);
  } else if (h->type == DATA && haveManifest && h->fileId == curId && !complete) {
    uint16_t i = reinterpret_cast<const DataHead*>(buf + sizeof(Header))->index;
    if (i >= curCount || (have[i / 8] & (1 << (i % 8)))) return;
    uint32_t off = (uint32_t)i * CHUNK;
    size_t n = len - sizeof(Header) - sizeof(DataHead);
    if (n != (curSize - off < CHUNK ? curSize - off : CHUNK)) return;
    memcpy(fileBuf + off, buf + sizeof(Header) + sizeof(DataHead), n);
    have[i / 8] |= 1 << (i % 8);
    if (++gotCount == curCount) finish();
  }
}

static void sendFileOverBle() {
  if (!verified) {
    bleText("HATA dosya henuz tamamlanmadi\n");
    return;
  }
  char h[65], head[160];
  hex(curSha, 32, h);
  snprintf(head, sizeof(head), "BASLA %lu %s %s\n", (unsigned long)curSize, curName, h);
  bleText(head);
  bleSend(fileBuf, curSize);
  bleText("\nBITTI\n");
}

static void roleSetup() {
  fileBuf = (uint8_t*)malloc(MAX_FILE);
  char name[32];
  snprintf(name, sizeof(name), "EsitAI-LoRa-%u", NODE_ID);
  bleBegin(name);
}

static void roleLoop() {
  uint8_t buf[256];
  if (size_t len = receive(buf)) handlePacket(buf, len);

  // Doğrulanan dosya için vericiye onay yay (3 kez, aralıklı)
  if (verified && doneSent < 3 && now() >= nextDone) {
    uint8_t pkt[sizeof(Header)];
    fillHeader(reinterpret_cast<Header*>(pkt), DONE, curId);
    transmit(pkt, sizeof(pkt));
    doneSent++;
    nextDone = now() + 1500 + rnd(0, 500);
  }

  char status[200];
  if (readLine()) {
    if (!strcmp(line, "AL") && verified) {
      char h[65];
      hex(curSha, 32, h);
      printf("BASLA %lu %s %s\n", (unsigned long)curSize, curName, h);
      printBase64(fileBuf, curSize);
      printf("BITTI\n");
    } else if (!strcmp(line, "DURUM")) {
      statusJson(status, sizeof(status));
      fputs(status, stdout);
    }
  }

  char cmd[64];
  if (bleTakeCommand(cmd, sizeof(cmd))) {
    if (!strncmp(cmd, "AL", 2)) sendFileOverBle();
    else if (!strncmp(cmd, "DURUM", 5)) {
      statusJson(status, sizeof(status));
      bleText(status);
    }
  }

  static uint32_t notified = 0, logged = 0;
  if (bleConnected() && now() - notified > 1000) {
    notified = now();
    statusJson(status, sizeof(status));
    bleText(status);
  }
  if (haveManifest && !complete && now() - logged > 2000) {
    logged = now();
    printf("ILERLEME %u/%u atlama=%u rssi=%.0f yok_sayilan=%lu\n", gotCount, curCount, lastHops,
           lastRssi, (unsigned long)ignoredDirect);
  }
}


static void drawScreen() {
  char a[24];
  screenTitle("ALICI");
  if (!haveManifest) {
    displayText(0, 2, "DOSYA", 2);
    displayText(0, 4, "BEKLENIYOR", 2);
  } else {
    displayText(0, 2, curName);
    if (verified) {
      displayText(0, 3, "DOGRULANDI", 2);
      snprintf(a, sizeof(a), "%lu B, %.1f sn", (unsigned long)curSize, (doneAt - firstAt) / 1000.0);
      displayText(0, 5, a);
    } else {
      snprintf(a, sizeof(a), "Parca %u/%u", gotCount, curCount);
      displayText(0, 3, complete ? "PARMAK IZI HATALI" : a);
      displayBar(0, 4, 128, curCount ? (float)gotCount / curCount : 0);
      snprintf(a, sizeof(a), "%u atlama", lastHops);
      displayText(0, 5, a);
    }
  }
  if (CONFIG_ESITAI_FORCE_HOP) {
    snprintf(a, sizeof(a), "Dogrudan (yok): %lu", (unsigned long)ignoredDirect);
    displayText(0, 6, a);
  }
  snprintf(a, sizeof(a), "RSSI %.0f SNR %.1f", lastRssi, lastSnr);
  displayText(0, 7, bleConnected() ? "Telefon bagli" : a);
  displayShow();
}

#endif

// ---------------------------------------------------------------- başlangıç

extern "C" void app_main() {
  uart_driver_install(UART_NUM_0, 8192, 0, 0, nullptr, 0);
  gpio_set_direction(LED, GPIO_MODE_OUTPUT);
#if CONFIG_ESITAI_ROLE_SENDER
  const char* role = "VERICI";
#elif CONFIG_ESITAI_ROLE_RELAY
  const char* role = "AKTARICI";
#else
  const char* role = "ALICI";
#endif
  printf("\nEsitAI LoRa %s #%u\n", role, NODE_ID);
  if (displayBegin(OLED_SDA, OLED_SCL, OLED_RST)) {
    screenTitle(role);
    displayText(0, 3, "Radyo baslatiliyor...");
    displayShow();
  } else {
    printf("Ekran bulunamadi, yalniz seri monitor kullanilacak\n");
  }
  LoraConfig cfg = {(uint32_t)CONFIG_ESITAI_FREQ_KHZ * 1000, (uint32_t)CONFIG_ESITAI_BW_KHZ * 1000,
                    CONFIG_ESITAI_SF, CONFIG_ESITAI_POWER, 0x2B};
  if (!loraBegin(PINS, cfg)) {
    printf("RADYO HATASI: kart pinlerini menuconfig'ten kontrol edin\n");
    screenTitle(role);
    displayText(0, 3, "RADYO HATASI", 2);
    displayText(0, 6, "Kart secimini kontrol et");
    displayShow();
    while (true) vTaskDelay(pdMS_TO_TICKS(1000));
  }
  roleSetup();
  uint32_t drawn = 0;
  while (true) {
    roleLoop();
    if (displayReady() && now() - drawn > 500) {  // ekranı yarım saniyede bir tazele
      drawn = now();
      drawScreen();
    }
    vTaskDelay(1);
  }
}
