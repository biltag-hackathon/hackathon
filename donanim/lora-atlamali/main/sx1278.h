#pragma once
#include <stddef.h>
#include <stdint.h>

// SX1276/SX1278 LoRa sürücüsü (yalnız ESP-IDF, dış kütüphane yok).
struct LoraPins {
  int sck, miso, mosi, cs, rst;
};

struct LoraConfig {
  uint32_t freqHz;
  uint32_t bwHz;   // 125000, 250000, 500000
  uint8_t sf;      // 7..12
  int8_t powerDbm; // 2..17 (PA_BOOST)
  uint8_t syncWord;
};

bool loraBegin(const LoraPins& pins, const LoraConfig& cfg);
// Paketi yayınlar (bitene kadar bekler), sonra dinlemeye döner. Havada geçen süreyi ms olarak döndürür.
uint32_t loraSend(const uint8_t* data, size_t len);
// Gelen paket varsa buf'a yazar ve uzunluğu döndürür, yoksa 0. CRC hatalı paketler atılır.
size_t loraReceive(uint8_t* buf, float* rssi, float* snr);
uint32_t loraTimeOnAirMs(size_t len);
