#include "ble.h"
#include <string.h>
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "host/ble_hs.h"
#include "nimble/nimble_port.h"
#include "nimble/nimble_port_freertos.h"
#include "nvs_flash.h"
#include "services/gap/ble_svc_gap.h"
#include "services/gatt/ble_svc_gatt.h"

// 6E400001-B5A3-F393-E0A9-E50E24DCCA9E ve 02 (telefondan yazma), 03 (telefona bildirim)
static const ble_uuid128_t SVC = BLE_UUID128_INIT(0x9e, 0xca, 0xdc, 0x24, 0x0e, 0xe5, 0xa9, 0xe0,
                                                  0x93, 0xf3, 0xa3, 0xb5, 0x01, 0x00, 0x40, 0x6e);
static const ble_uuid128_t RX = BLE_UUID128_INIT(0x9e, 0xca, 0xdc, 0x24, 0x0e, 0xe5, 0xa9, 0xe0,
                                                 0x93, 0xf3, 0xa3, 0xb5, 0x02, 0x00, 0x40, 0x6e);
static const ble_uuid128_t TX = BLE_UUID128_INIT(0x9e, 0xca, 0xdc, 0x24, 0x0e, 0xe5, 0xa9, 0xe0,
                                                 0x93, 0xf3, 0xa3, 0xb5, 0x03, 0x00, 0x40, 0x6e);

static uint16_t txHandle;
static volatile uint16_t conn = BLE_HS_CONN_HANDLE_NONE;
static uint8_t addrType;
static char command[64];
static volatile bool hasCommand = false;
static portMUX_TYPE lock = portMUX_INITIALIZER_UNLOCKED;
static ble_gatt_chr_def chrs[3];
static ble_gatt_svc_def svcs[2];

static int onAccess(uint16_t, uint16_t, ble_gatt_access_ctxt* ctxt, void*) {
  if (ctxt->op == BLE_GATT_ACCESS_OP_WRITE_CHR) {
    char buf[64];
    uint16_t n = 0;
    ble_hs_mbuf_to_flat(ctxt->om, buf, sizeof(buf) - 1, &n);
    buf[n] = 0;
    portENTER_CRITICAL(&lock);
    strcpy(command, buf);
    hasCommand = true;
    portEXIT_CRITICAL(&lock);
  }
  return 0;
}

static void advertise();

static int onGap(ble_gap_event* e, void*) {
  switch (e->type) {
    case BLE_GAP_EVENT_CONNECT:
      if (e->connect.status == 0) conn = e->connect.conn_handle;
      else advertise();
      break;
    case BLE_GAP_EVENT_DISCONNECT:
      conn = BLE_HS_CONN_HANDLE_NONE;
      advertise();
      break;
    case BLE_GAP_EVENT_ADV_COMPLETE:
      advertise();
      break;
  }
  return 0;
}

static void advertise() {
  ble_hs_adv_fields f = {};
  f.flags = BLE_HS_ADV_F_DISC_GEN | BLE_HS_ADV_F_BREDR_UNSUP;
  const char* name = ble_svc_gap_device_name();
  f.name = (uint8_t*)name;
  f.name_len = strlen(name);
  f.name_is_complete = 1;
  ble_gap_adv_set_fields(&f);
  ble_hs_adv_fields r = {};
  r.uuids128 = &SVC;
  r.num_uuids128 = 1;
  r.uuids128_is_complete = 1;
  ble_gap_adv_rsp_set_fields(&r);
  ble_gap_adv_params p = {};
  p.conn_mode = BLE_GAP_CONN_MODE_UND;
  p.disc_mode = BLE_GAP_DISC_MODE_GEN;
  ble_gap_adv_start(addrType, nullptr, BLE_HS_FOREVER, &p, onGap, nullptr);
}

static void onSync() {
  ble_hs_id_infer_auto(0, &addrType);
  advertise();
}

static void hostTask(void*) {
  nimble_port_run();
  nimble_port_freertos_deinit();
}

void bleBegin(const char* name) {
  esp_err_t err = nvs_flash_init();
  if (err == ESP_ERR_NVS_NO_FREE_PAGES || err == ESP_ERR_NVS_NEW_VERSION_FOUND) {
    nvs_flash_erase();
    nvs_flash_init();
  }
  nimble_port_init();
  ble_hs_cfg.sync_cb = onSync;
  ble_svc_gap_init();
  ble_svc_gatt_init();

  memset(chrs, 0, sizeof(chrs));
  chrs[0].uuid = &RX.u;
  chrs[0].access_cb = onAccess;
  chrs[0].flags = BLE_GATT_CHR_F_WRITE | BLE_GATT_CHR_F_WRITE_NO_RSP;
  chrs[1].uuid = &TX.u;
  chrs[1].access_cb = onAccess;
  chrs[1].flags = BLE_GATT_CHR_F_NOTIFY;
  chrs[1].val_handle = &txHandle;
  memset(svcs, 0, sizeof(svcs));
  svcs[0].type = BLE_GATT_SVC_TYPE_PRIMARY;
  svcs[0].uuid = &SVC.u;
  svcs[0].characteristics = chrs;

  ble_gatts_count_cfg(svcs);
  ble_gatts_add_svcs(svcs);
  ble_svc_gap_device_name_set(name);
  nimble_port_freertos_init(hostTask);
}

bool bleConnected() { return conn != BLE_HS_CONN_HANDLE_NONE; }

void bleSend(const uint8_t* data, size_t len) {
  if (!bleConnected()) return;
  uint16_t mtu = ble_att_mtu(conn);
  size_t step = mtu > 23 ? mtu - 3 : 20;
  if (step > 240) step = 240;
  for (size_t off = 0; off < len && bleConnected();) {
    size_t k = len - off < step ? len - off : step;
    os_mbuf* om = ble_hs_mbuf_from_flat(data + off, k);
    if (om && ble_gatts_notify_custom(conn, txHandle, om) == 0) off += k;
    vTaskDelay(pdMS_TO_TICKS(8));  // bellek dolarsa kısa bekleyip aynı parçayı tekrar dene
  }
}

bool bleTakeCommand(char* out, size_t cap) {
  if (!hasCommand) return false;
  portENTER_CRITICAL(&lock);
  strncpy(out, command, cap - 1);
  out[cap - 1] = 0;
  hasCommand = false;
  portEXIT_CRITICAL(&lock);
  return true;
}
