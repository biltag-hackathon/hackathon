#include "sx1278.h"
#include <math.h>
#include <string.h>
#include "driver/gpio.h"
#include "driver/spi_master.h"
#include "esp_log.h"
#include "esp_timer.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

static const char* TAG = "lora";
static spi_device_handle_t dev;
static LoraConfig conf;

enum : uint8_t {
  REG_FIFO = 0x00, REG_OP_MODE = 0x01, REG_FRF_MSB = 0x06, REG_PA_CONFIG = 0x09, REG_OCP = 0x0B,
  REG_LNA = 0x0C, REG_FIFO_ADDR_PTR = 0x0D, REG_FIFO_TX_BASE = 0x0E, REG_FIFO_RX_BASE = 0x0F,
  REG_FIFO_RX_CURRENT = 0x10, REG_IRQ_FLAGS = 0x12, REG_RX_NB_BYTES = 0x13, REG_PKT_SNR = 0x19,
  REG_PKT_RSSI = 0x1A, REG_MODEM_CONFIG1 = 0x1D, REG_MODEM_CONFIG2 = 0x1E, REG_PREAMBLE_MSB = 0x20,
  REG_PREAMBLE_LSB = 0x21, REG_PAYLOAD_LEN = 0x22, REG_MODEM_CONFIG3 = 0x26, REG_DETECT_OPT = 0x31,
  REG_DETECT_THRESH = 0x37, REG_SYNC_WORD = 0x39, REG_DIO_MAPPING1 = 0x40, REG_VERSION = 0x42,
  REG_PA_DAC = 0x4D,
};
enum : uint8_t { LORA = 0x80, SLEEP = 0x00, STDBY = 0x01, TX = 0x03, RX_CONT = 0x05 };
enum : uint8_t { IRQ_TX_DONE = 0x08, IRQ_CRC_ERR = 0x20, IRQ_RX_DONE = 0x40 };

static void xfer(uint8_t addr, const uint8_t* tx, uint8_t* rx, size_t n) {
  uint8_t out[257] = {addr}, in[257];
  if (tx) memcpy(out + 1, tx, n);
  spi_transaction_t t = {};
  t.length = (n + 1) * 8;
  t.tx_buffer = out;
  t.rx_buffer = in;
  spi_device_polling_transmit(dev, &t);
  if (rx) memcpy(rx, in + 1, n);
}
static void wr(uint8_t reg, uint8_t v) { xfer(reg | 0x80, &v, nullptr, 1); }
static uint8_t rd(uint8_t reg) {
  uint8_t v;
  xfer(reg & 0x7F, nullptr, &v, 1);
  return v;
}

bool loraBegin(const LoraPins& p, const LoraConfig& cfg) {
  conf = cfg;
  spi_bus_config_t bus = {};
  bus.mosi_io_num = p.mosi;
  bus.miso_io_num = p.miso;
  bus.sclk_io_num = p.sck;
  bus.quadwp_io_num = -1;
  bus.quadhd_io_num = -1;
  bus.max_transfer_sz = 300;
  ESP_ERROR_CHECK(spi_bus_initialize(SPI2_HOST, &bus, SPI_DMA_CH_AUTO));
  spi_device_interface_config_t d = {};
  d.clock_speed_hz = 8 * 1000 * 1000;
  d.mode = 0;
  d.spics_io_num = p.cs;
  d.queue_size = 1;
  ESP_ERROR_CHECK(spi_bus_add_device(SPI2_HOST, &d, &dev));

  gpio_set_direction((gpio_num_t)p.rst, GPIO_MODE_OUTPUT);
  gpio_set_level((gpio_num_t)p.rst, 0);
  vTaskDelay(pdMS_TO_TICKS(10));
  gpio_set_level((gpio_num_t)p.rst, 1);
  vTaskDelay(pdMS_TO_TICKS(10));

  uint8_t ver = rd(REG_VERSION);
  if (ver != 0x12) {
    ESP_LOGE(TAG, "SX1278 bulunamadi (surum 0x%02x). Pinleri kontrol edin.", ver);
    return false;
  }
  wr(REG_OP_MODE, LORA | SLEEP);
  vTaskDelay(pdMS_TO_TICKS(10));
  uint64_t frf = ((uint64_t)cfg.freqHz << 19) / 32000000;
  wr(REG_FRF_MSB, frf >> 16);
  wr(REG_FRF_MSB + 1, frf >> 8);
  wr(REG_FRF_MSB + 2, frf);
  wr(REG_FIFO_TX_BASE, 0);
  wr(REG_FIFO_RX_BASE, 0);
  wr(REG_LNA, rd(REG_LNA) | 0x03);  // LNA güçlendirme

  uint8_t bw = cfg.bwHz >= 500000 ? 9 : cfg.bwHz >= 250000 ? 8 : 7;
  wr(REG_MODEM_CONFIG1, bw << 4 | 1 << 1);    // bant genişliği, CR 4/5, açık başlık
  wr(REG_MODEM_CONFIG2, cfg.sf << 4 | 0x04);  // SF, CRC açık
  float symbolMs = (float)(1 << cfg.sf) / cfg.bwHz * 1000;
  wr(REG_MODEM_CONFIG3, 0x04 | (symbolMs > 16 ? 0x08 : 0));  // otomatik AGC, düşük hız iyileştirmesi
  wr(REG_DETECT_OPT, 0xC3);
  wr(REG_DETECT_THRESH, 0x0A);
  wr(REG_SYNC_WORD, cfg.syncWord);
  wr(REG_PREAMBLE_MSB, 0);
  wr(REG_PREAMBLE_LSB, 8);

  int8_t pw = cfg.powerDbm < 2 ? 2 : cfg.powerDbm > 17 ? 17 : cfg.powerDbm;
  wr(REG_PA_DAC, 0x84);
  wr(REG_OCP, 0x20 | 0x0B);           // 100 mA akım sınırı
  wr(REG_PA_CONFIG, 0x80 | (pw - 2)); // PA_BOOST çıkışı
  wr(REG_DIO_MAPPING1, 0x00);
  wr(REG_IRQ_FLAGS, 0xFF);
  wr(REG_OP_MODE, LORA | RX_CONT);
  ESP_LOGI(TAG, "SX1278 hazir: %.3f MHz SF%d BW%lu kHz %d dBm", cfg.freqHz / 1e6, cfg.sf,
           (unsigned long)(cfg.bwHz / 1000), pw);
  return true;
}

uint32_t loraTimeOnAirMs(size_t len) {
  float ts = (float)(1 << conf.sf) / conf.bwHz;
  int de = ts > 0.016f ? 1 : 0;
  float n = 8 + fmaxf(ceilf((8.0f * len - 4 * conf.sf + 28 + 16) / (4.0f * (conf.sf - 2 * de))) * 5, 0);
  return (uint32_t)(((8 + 4.25f) + n) * ts * 1000) + 1;
}

uint32_t loraSend(const uint8_t* data, size_t len) {
  if (len > 255) len = 255;
  wr(REG_OP_MODE, LORA | STDBY);
  wr(REG_FIFO_ADDR_PTR, 0);
  xfer(REG_FIFO | 0x80, data, nullptr, len);
  wr(REG_PAYLOAD_LEN, len);
  wr(REG_IRQ_FLAGS, 0xFF);
  uint32_t toa = loraTimeOnAirMs(len);
  int64_t until = esp_timer_get_time() + (int64_t)(toa + 200) * 1000;
  wr(REG_OP_MODE, LORA | TX);
  while (!(rd(REG_IRQ_FLAGS) & IRQ_TX_DONE)) {
    if (esp_timer_get_time() > until) {
      ESP_LOGW(TAG, "yayin zaman asimi");
      break;
    }
    vTaskDelay(1);
  }
  wr(REG_IRQ_FLAGS, 0xFF);
  wr(REG_OP_MODE, LORA | RX_CONT);
  return toa;
}

size_t loraReceive(uint8_t* buf, float* rssi, float* snr) {
  uint8_t irq = rd(REG_IRQ_FLAGS);
  if (!(irq & IRQ_RX_DONE)) return 0;
  wr(REG_IRQ_FLAGS, 0xFF);
  if (irq & IRQ_CRC_ERR) return 0;
  uint8_t n = rd(REG_RX_NB_BYTES);
  wr(REG_FIFO_ADDR_PTR, rd(REG_FIFO_RX_CURRENT));
  xfer(REG_FIFO & 0x7F, nullptr, buf, n);
  if (snr) *snr = (int8_t)rd(REG_PKT_SNR) / 4.0f;
  if (rssi) *rssi = -164 + rd(REG_PKT_RSSI);  // 433 MHz (düşük bant) için
  return n;
}
