#pragma once
#include <stddef.h>
#include <stdint.h>

// Kablosuz paket biçimi. Her paket en fazla 255 bayt (LoRa sınırı): başlık (16) | gövde
//
// MANIFEST: dosyanın adı, boyutu, parça sayısı ve SHA-256 parmak izi; vericide aralıklarla tekrarlanır.
// DATA:     parça numarası + en fazla CHUNK bayt; verici parçaları döngü halinde yayınlar,
//           kaçan parça bir sonraki turda gelir (onay gerekmez).
// DONE:     alıcı dosyayı tamamlayıp doğruladı; vericiye geri yayılır.
//
// Atlama: her cihaz yeni gördüğü paketi (kaynak + sıra numarası) bir kez tekrar yayınlar,
// ttl'yi bir azaltır, hops'u bir artırır. ttl sıfırsa paket yayılmaz.

namespace proto {

constexpr uint8_t MAGIC = 0xE5;
constexpr uint8_t VERSION = 1;
enum Type : uint8_t { MANIFEST = 1, DATA = 2, DONE = 3 };

constexpr uint16_t CHUNK = 200;
constexpr uint32_t MAX_FILE = 64 * 1024;
constexpr uint16_t MAX_CHUNKS = (MAX_FILE + CHUNK - 1) / CHUNK;
constexpr uint8_t NAME_LEN = 40;

struct __attribute__((packed)) Header {
  uint8_t magic, version, type;
  uint8_t ttl;      // kalan atlama hakkı
  uint8_t hops;     // kaç kez aktarıldı (0 = vericiden doğrudan)
  uint8_t origin;   // paketi ilk üreten cihaz
  uint8_t last;     // paketi son yayınlayan cihaz
  uint8_t flags;
  uint32_t fileId;  // gönderim kimliği, tüm turlarda aynı
  uint32_t seq;     // kaynağa göre benzersiz sıra numarası
};

struct __attribute__((packed)) Manifest {
  uint32_t size;
  uint16_t chunk, count;
  uint8_t sha[32];
  uint8_t nameLen;
  char name[NAME_LEN];
};

struct __attribute__((packed)) DataHead {
  uint16_t index;
};

static_assert(sizeof(Header) == 16, "başlık 16 bayt olmalı");
static_assert(sizeof(Header) + sizeof(DataHead) + CHUNK <= 255, "paket 255 baytı aşıyor");
static_assert(sizeof(Header) + sizeof(Manifest) <= 255, "manifest 255 baytı aşıyor");

}  // namespace proto
