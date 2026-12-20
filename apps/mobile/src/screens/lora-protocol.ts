// Byte-stream reader for the EşitAI LoRa receiver board's Bluetooth (Nordic UART) output.
// The board sends one JSON status line per second. After "AL" it sends
// "BASLA <size> <name> <sha256>\n", exactly <size> raw bytes, then "\nBITTI\n".
// Notifications can split any of these at any byte, so everything is buffered here.

export const LORA_SERVICE = "6E400001-B5A3-F393-E0A9-E50E24DCCA9E";
export const LORA_WRITE = "6E400002-B5A3-F393-E0A9-E50E24DCCA9E";
export const LORA_NOTIFY = "6E400003-B5A3-F393-E0A9-E50E24DCCA9E";
export const LORA_PREFIX = "EsitAI-LoRa-";
// 64 KiB including the 64-byte PQR header.
export const LORA_MAX_FILE = 65536;

export type LoraStatus = {
  durum: "bekliyor" | "aliniyor" | "dogrulandi" | "bozuk" | string;
  ad?: string;
  boyut?: number;
  alinan?: number;
  toplam?: number;
  atlama?: number;
  rssi?: number;
  snr?: number;
};
export type LoraFile = {
  name: string;
  size: number;
  hash: string;
  bytes: Uint8Array;
};
export type LoraEvent =
  | { type: "status"; status: LoraStatus }
  | { type: "start"; name: string; size: number }
  | { type: "progress"; received: number; size: number }
  | { type: "file"; file: LoraFile }
  | { type: "error"; message: string };

const END = new TextEncoder().encode("\nBITTI\n");
const text = new TextDecoder();

export function createLoraReader(emit: (e: LoraEvent) => void) {
  let pending = new Uint8Array(0);
  let body: {
    name: string;
    size: number;
    hash: string;
    bytes: Uint8Array;
    got: number;
  } | null = null;
  let trailer: Uint8Array | null = null;
  let trailerGot = 0;
  let file: LoraFile | null = null;

  function append(chunk: Uint8Array) {
    const next = new Uint8Array(pending.length + chunk.length);
    next.set(pending);
    next.set(chunk, pending.length);
    pending = next;
  }
  function line(raw: string) {
    const s = raw.replace(/\r$/, "").trim();
    if (!s) return;
    if (s.startsWith("{")) {
      try {
        const status = JSON.parse(s) as LoraStatus;
        if (typeof status.durum === "string") emit({ type: "status", status });
      } catch {
        // A status line cut by a reconnect; the next one arrives within a second.
      }
      return;
    }
    if (s.startsWith("HATA")) {
      emit({
        type: "error",
        message: s.slice(4).trim() || "Kart hata bildirdi.",
      });
      return;
    }
    const m = /^BASLA (\d+) (\S+) ([0-9a-fA-F]{64})$/.exec(s);
    if (!m) return;
    const size = Number(m[1]);
    if (!size || size > LORA_MAX_FILE) {
      emit({ type: "error", message: "Paket çok büyük (en fazla 64 KB)." });
      return;
    }
    body = {
      name: m[2],
      size,
      hash: m[3].toLowerCase(),
      bytes: new Uint8Array(size),
      got: 0,
    };
    emit({ type: "start", name: m[2], size });
  }
  function push(chunk: Uint8Array) {
    append(chunk);
    for (;;) {
      if (body) {
        const take = Math.min(body.size - body.got, pending.length);
        body.bytes.set(pending.subarray(0, take), body.got);
        body.got += take;
        pending = pending.slice(take);
        emit({ type: "progress", received: body.got, size: body.size });
        if (body.got < body.size) return;
        file = {
          name: body.name,
          size: body.size,
          hash: body.hash,
          bytes: body.bytes,
        };
        body = null;
        trailer = new Uint8Array(END.length);
        trailerGot = 0;
        continue;
      }
      if (trailer) {
        const take = Math.min(END.length - trailerGot, pending.length);
        trailer.set(pending.subarray(0, take), trailerGot);
        trailerGot += take;
        pending = pending.slice(take);
        if (trailerGot < END.length) return;
        const ok = trailer.every((b, i) => b === END[i]);
        trailer = null;
        const done = file;
        file = null;
        if (ok && done) emit({ type: "file", file: done });
        else
          emit({ type: "error", message: "Aktarım eksik bitti. Tekrar dene." });
        continue;
      }
      const nl = pending.indexOf(10);
      if (nl < 0) {
        // Guard against a lost newline growing the buffer forever.
        if (pending.length > 1024) pending = new Uint8Array(0);
        return;
      }
      const raw = text.decode(pending.subarray(0, nl));
      pending = pending.slice(nl + 1);
      line(raw);
    }
  }
  return {
    push,
    // Drop a half-finished transfer, e.g. after a disconnect or timeout.
    reset() {
      pending = new Uint8Array(0);
      body = null;
      trailer = null;
      file = null;
    },
    get busy() {
      return !!body || !!trailer;
    },
  };
}

export const toHex = (bytes: ArrayBuffer | Uint8Array) =>
  Array.from(bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");

export function statusText(s: LoraStatus) {
  const pct = s.toplam ? Math.round(((s.alinan ?? 0) / s.toplam) * 100) : 0;
  switch (s.durum) {
    case "bekliyor":
      return "Öğretmenin yayını bekleniyor";
    case "aliniyor":
      return "LoRa ile geliyor… %" + pct;
    case "dogrulandi":
      return "Hazır: telefona alabilirsin";
    case "bozuk":
      return "Paket bozuk geldi, kart yeniden topluyor";
    default:
      return "Kart durumu: " + s.durum;
  }
}
