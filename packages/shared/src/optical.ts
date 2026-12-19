import { fromByteArray, toByteArray } from "base64-js";
import { sha256 } from "@noble/hashes/sha2";

export const mediaTypes = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  heic: "image/heic",
  mp4: "video/mp4",
  webm: "video/webm",
  mov: "video/quicktime",
} as const;
export type Ext = keyof typeof mediaTypes;
export const density = [240, 540, 810, 1350];
export const densities = ["Seyrek", "Dengeli", "Yoğun", "Çok yoğun"];
export type Config = {
  lanes: 1 | 2 | 4;
  fps: number;
  width: number;
  binary?: boolean;
};
export type Packet = string | Uint8Array;
export function payload({ width, binary }: Pick<Config, "width" | "binary">) {
  return binary ? (width * 4) / 3 : width;
}
// Reserve at least four physical pixels per module, including the quiet zone.
export function calibratedWidth(pixels: number, lanes: Config["lanes"]) {
  const perCode = pixels / (lanes === 1 ? 1 : 2);
  return perCode >= 684
    ? 1350
    : perCode >= 556
      ? 810
      : perCode >= 476
        ? 540
        : 240;
}
export type Journal = {
  open: (key: string) => Promise<void>;
  load: (offset: number) => Promise<Packet[]>;
  save: (index: number, packet: Packet) => Promise<void>;
  clear: () => Promise<void>;
};
export const initial: Config = { lanes: 1, fps: 8, width: 540 };
export const boardPreset: Config = { lanes: 4, fps: 15, width: 810 };
export type Source = {
  size: number;
  read: (offset: number, length: number) => Promise<Uint8Array>;
};
export type Info = { size: number; ext: Ext; hash: string };
export type FileData = Info & Source;
export type Sink<T> = {
  write: (offset: number, bytes: Uint8Array) => Promise<void>;
  finish: () => Promise<T & Source>;
  discard: () => void;
};
const group = 24;
const MAX = 0xffffffff;
// PQR1 stores one media payload. QR frames and repairs are regenerated on demand.
export const pqrSize = 64;
export type Pqr = { config: Config; hash: string };
export function pqrHeader(file: Info, config: Config) {
  const header = new Uint8Array(pqrSize);
  const view = new DataView(header.buffer);
  header.set([
    80,
    81,
    82,
    49,
    config.lanes,
    config.fps,
    Number(!!config.binary),
  ]);
  view.setUint16(8, config.width);
  view.setUint32(12, file.size);
  header.set(toByteArray(file.hash), 16);
  return header;
}
export function parsePqr(header: Uint8Array, total: number): Pqr {
  const view = new DataView(
    header.buffer,
    header.byteOffset,
    header.byteLength,
  );
  const lanes = header[4],
    fps = header[5];
  if (
    header.length !== pqrSize ||
    view.getUint32(0) !== 0x50515231 ||
    (lanes !== 1 && lanes !== 2 && lanes !== 4) ||
    fps < 2 ||
    fps > 30 ||
    header[6] > 1 ||
    !density.includes(view.getUint16(8)) ||
    header[7] ||
    view.getUint16(10) ||
    header.subarray(48).some((value) => value !== 0)
  )
    throw Error("Geçersiz PQR dosyası. EşitAI ile kaydedilmiş bir .pqr seç.");
  if (total - pqrSize < 12 || view.getUint32(12) !== total - pqrSize)
    throw Error("PQR boyutu eşleşmedi. Dosyayı tekrar indir.");
  return {
    config: { lanes, fps, width: view.getUint16(8), binary: !!header[6] },
    hash: fromByteArray(header.subarray(16, 48)),
  };
}
export async function copyChunks(
  source: Source,
  write: (part: Uint8Array) => Promise<void>,
  start = 0,
  progress?: (value: number) => void,
) {
  const step = 512 * 1024;
  for (let at = start; at < source.size; at += step) {
    const n = Math.min(step, source.size - at);
    const data = await source.read(at, n);
    if (data.length !== n) throw Error("Dosya tamamen okunamadı.");
    await write(data);
    progress?.((at + n - start) / (source.size - start));
  }
}
const signature = (data: Uint8Array) =>
  String.fromCharCode(...data.subarray(0, 16));
export function identify(data: Uint8Array): Ext {
  const h = signature(data);
  if (h.startsWith("\xff\xd8\xff")) return "jpg";
  if (h.startsWith("\x89PNG\r\n\x1a\n")) return "png";
  if (h.startsWith("RIFF") && h.slice(8, 12) === "WEBP") return "webp";
  if (h.startsWith("\x1aE\xdf\xa3")) return "webm";
  if (h.slice(4, 8) === "ftyp") {
    const brand = h.slice(8, 12);
    if (brand === "qt  ") return "mov";
    if (["heic", "heix", "mif1", "hevc"].includes(brand)) return "heic";
    if (/^(iso.|mp4.|M4V |avc1|3gp.|dash|MSNV|F4V )/.test(brand)) return "mp4";
  }
  throw Error("JPEG, PNG, WebP, HEIC, MP4, MOV veya WebM dosyası seç.");
}
export async function inspect(
  file: Source,
  progress?: (ratio: number) => void,
): Promise<Info> {
  if (!Number.isSafeInteger(file.size) || file.size < 12 || file.size > MAX)
    throw Error("Dosya boş veya 4 GiB sınırını aşıyor. Sıkıştırmayı dene.");
  const hash = sha256.create(),
    step = 512 * 1024;
  let ext: Ext | undefined;
  for (let offset = 0; offset < file.size; offset += step) {
    const length = Math.min(step, file.size - offset),
      data = await file.read(offset, length);
    if (data.length !== length) throw Error("Dosyanın tamamı okunamadı.");
    if (!offset) ext = identify(data);
    hash.update(data);
    progress?.((offset + length) / file.size);
    if (offset % (4 * step) === 3 * step)
      await new Promise((r) => setTimeout(r, 0));
  }
  return { hash: fromByteArray(hash.digest()), size: file.size, ext: ext! };
}
const crcTable = Uint32Array.from({ length: 256 }, (_, v) => {
  for (let k = 0; k < 8; k++) v = v & 1 ? (v >>> 1) ^ 0xedb88320 : v >>> 1;
  return v;
});
function checksum(s: Packet) {
  let v = -1;
  for (let i = 0; i < s.length; i++)
    v =
      (v >>> 8) ^
      crcTable[(v ^ (typeof s === "string" ? s.charCodeAt(i) : s[i])) & 255];
  return ~v >>> 0;
}
function crc(s: string) {
  return checksum(s).toString(16).padStart(8, "0");
}
function xor(out: Uint8Array, row: Uint8Array) {
  for (let j = 0; j < row.length; j++) out[j] ^= row[j];
}
export function plan(size: number, config: Config) {
  const { lanes, fps } = config,
    width = payload(config);
  const packets = Math.ceil(size / width),
    groups = Math.ceil(packets / group);
  const first = packets + 2 * groups;
  return { packets, groups, first, seconds: Math.ceil(first / (lanes * fps)) };
}
// EA2 byte mode. The 56-byte prefix is followed by raw payload and CRC32.
const extensions: Ext[] = ["jpg", "png", "webp", "heic", "mp4", "webm", "mov"];
function binaryPacket(
  file: FileData,
  g: number,
  mask: number,
  seq: number,
  row: Uint8Array,
) {
  const data = new Uint8Array(row.length + 60),
    view = new DataView(data.buffer);
  data.set([69, 65, 50, extensions.indexOf(file.ext)]);
  view.setUint32(4, file.size);
  data.set(toByteArray(file.hash), 8);
  view.setUint32(40, g);
  view.setUint32(44, mask);
  view.setFloat64(48, seq);
  data.set(row, 56);
  view.setUint32(data.length - 4, checksum(data.subarray(0, -4)));
  return data;
}
function parsePacket(raw: Packet) {
  if (typeof raw !== "string") {
    const width = raw.length - 60;
    if (
      raw[0] !== 69 ||
      raw[1] !== 65 ||
      raw[2] !== 50 ||
      !density.includes((width * 3) / 4)
    )
      return;
    const view = new DataView(raw.buffer, raw.byteOffset, raw.byteLength),
      seq = view.getFloat64(48);
    if (
      !Number.isSafeInteger(seq) ||
      seq < 0 ||
      view.getUint32(raw.length - 4) !== checksum(raw.subarray(0, -4))
    )
      return;
    return {
      type: extensions[raw[3]],
      size: view.getUint32(4),
      hash: fromByteArray(raw.subarray(8, 40)),
      g: view.getUint32(40),
      mask: view.getUint32(44),
      width,
      seq,
      bytes: new Uint8Array(raw.subarray(56, -4)),
    };
  }
  const parts =
    /^EA1:([a-z0-9]{3,4}):([1-9]\d{0,9}):([A-Za-z0-9+/]{43}=):(\d{1,9}):([a-f0-9]{1,6}):([a-zA-Z0-9+/]+):([a-f0-9]{8})$/.exec(
      raw,
    );
  if (!parts) return;
  const [, type, length, hash, block, hex, data, check] = parts;
  const width = (data.length * 3) / 4;
  if (!density.includes(width) || crc(raw.slice(0, -9)) !== check) return;
  return {
    type: type as Ext,
    size: Number(length),
    hash,
    g: Number(block),
    mask: parseInt(hex, 16),
    width,
    seq: undefined,
    bytes: toByteArray(data),
  };
}
// Systematic random linear fountain over GF(2). Each group is independent so
// complete groups can go straight to disk and repair packets need no feedback.
export function fountain(file: FileData, config: Config) {
  const width = payload(config);
  const { packets, groups, first } = plan(file.size, config);
  let current = -1,
    buffer: Uint8Array;
  if (!density.includes(config.width)) throw Error("Geçersiz yoğunluk.");
  return async (index: number) => {
    const repair = index >= first;
    const round = Math.floor((index - first) / groups);
    // Shuffle the starting group each sweep. Otherwise a reader seeing only
    // every fourth QR can be permanently locked to a subset of the groups.
    const rotation = (Math.imul(round, 0x9e3779b1) >>> 0) >>> 8;
    // Stripe four full groups in one bounded read, including on single-QR displays.
    // A lost frame then costs one row per group instead of four in a single group.
    const stripe = (group + 2) * 4,
      start = Math.floor(index / stripe) * stripe;
    const spread = !repair && start + stripe <= first;
    const ordinal = spread
      ? start + (index % 4) * (group + 2) + Math.floor((index - start) / 4)
      : index;
    const g = repair
      ? (index - first + rotation) % groups
      : Math.floor(ordinal / (group + 2));
    const k = Math.min(group, packets - g * group),
      slot = ordinal % (group + 2);
    const full = (1 << k) - 1;
    // SplitMix-style counter mixing makes repairs deterministic even after a pause.
    let seed = (index + 1) | 0;
    seed = Math.imul(seed ^ (seed >>> 16), 0x7feb352d);
    seed = Math.imul(seed ^ (seed >>> 15), 0x846ca68b);
    seed ^= seed >>> 16;
    const mask =
      !repair && slot < k
        ? 1 << slot
        : !repair && slot === k
          ? full
          : 1 + ((seed >>> 0) % full);
    const page = g - (g % 4);
    if (page !== current) {
      const offset = page * group * width,
        n = Math.min(file.size - offset, 4 * group * width);
      const bytes = await file.read(offset, n);
      if (bytes.length !== n) throw Error("Kaynak dosyaya erişilemiyor.");
      buffer = bytes;
      current = page;
    }
    const row = new Uint8Array(width);
    for (let bits = mask; bits; bits &= bits - 1) {
      const i = (g - page) * group + 31 - Math.clz32(bits & -bits);
      xor(row, buffer.subarray(i * width, (i + 1) * width));
    }
    if (config.binary) return binaryPacket(file, g, mask, index, row);
    const body = [
      "EA1",
      file.ext,
      file.size,
      file.hash,
      g,
      mask.toString(16),
      fromByteArray(row),
    ].join(":");
    return body + ":" + crc(body);
  };
}
type Equation = { mask: number; data: Uint8Array };
export type Reading = Info & {
  rank: number;
  packets: number;
  width: number;
  resumed: number;
  persistent: boolean;
  loss?: number;
};
export class Receiver<T> {
  private blocks = new Map<number, Map<number, Equation> | null>();
  private sink?: Sink<T>;
  private stopped = false;
  private restored = 0;
  private storage?: Journal;
  private recent = new Set<number>();
  private highest = -1;
  private lowest = Infinity;
  private observe(seq: number) {
    if (seq < this.highest - 256 || seq > this.highest + 4096)
      this.resetMetrics();
    this.recent.add(seq);
    this.highest = Math.max(this.highest, seq);
    this.lowest = Math.max(this.highest - 255, Math.min(this.lowest, seq));
    for (const n of this.recent) if (n < this.lowest) this.recent.delete(n);
  }
  resetMetrics() {
    this.recent.clear();
    this.highest = -1;
    this.lowest = Infinity;
  }
  get loss() {
    const n = this.highest - this.lowest + 1;
    return n >= 24 ? Math.round(100 * (1 - this.recent.size / n)) : undefined;
  }
  private pending = 0;
  private queue = Promise.resolve();
  private key = "";
  private rank = 0;
  constructor(
    private create: (info: Info) => Promise<Sink<T>>,
    private update: (reading: Reading) => void,
    private complete: (file: T & FileData) => void,
    private error: (e: unknown) => void,
    journal?: Journal,
  ) {
    this.storage = journal;
  }
  async forget() {
    this.stop();
    await this.queue;
    await this.storage?.clear().catch(() => {});
  }
  stop() {
    this.stopped = true;
    this.blocks.clear();
    this.sink?.discard();
    this.sink = undefined;
  }
  // Serialise asynchronous disk operations. A saturated queue drops frames,
  // which the next repair passes can recover without unbounded buffering.
  push(raw: Packet) {
    if (
      this.stopped ||
      this.pending >= 48 ||
      raw.length > 2000 ||
      (typeof raw === "string" && !raw.startsWith("EA1:"))
    )
      return this.queue;
    this.pending++;
    this.queue = this.queue
      .then(() => this.add(raw))
      .catch((e) => {
        if (!this.stopped) {
          this.stop();
          this.error(e);
        }
      })
      .finally(() => {
        this.pending--;
      });
    return this.queue;
  }
  private async add(raw: Packet, restoring = false) {
    if (this.stopped) return;
    const packet = parsePacket(raw);
    if (!packet) return;
    const { type, size, hash, g, width, bytes, seq } = packet;
    let { mask } = packet;
    const packets = Math.ceil(size / width),
      k = Math.min(group, packets - g * group);
    const key = [type, size, hash, width].join(":");
    if (
      size < 12 ||
      size > MAX ||
      !Object.prototype.hasOwnProperty.call(mediaTypes, type) ||
      k <= 0 ||
      !mask ||
      mask >= 1 << k ||
      (this.key && this.key !== key)
    )
      return;
    if (!restoring) {
      if (seq !== undefined) this.observe(seq);
      else if ((mask & (mask - 1)) === 0) {
        // Legacy frames lack counters. Estimate gaps from systematic rows only.
        const slot = 31 - Math.clz32(mask),
          base = g - (g % 4);
        const order =
          (base + 4) * group <= packets
            ? base * group + slot * 4 + (g % 4)
            : g * group + slot;
        if (order > this.highest - 128) this.observe(order);
      }
    }
    const info = { ext: type, size, hash };
    if (!this.sink) {
      this.key = key;
      const sink = await this.create(info);
      if (this.stopped) {
        sink.discard();
        return;
      }
      this.sink = sink;
      if (this.storage) {
        try {
          await this.storage.open(key);
        } catch {
          this.storage = undefined;
        }
        for (
          let offset = 0;
          this.storage && !this.stopped && offset < packets;
        ) {
          const page: Packet[] = await this.storage.load(offset).catch(() => {
            this.storage = undefined;
            return [];
          });
          if (!page.length) break;
          for (const entry of page) {
            if (this.stopped) return;
            await this.add(entry, true);
          }
          offset += page.length;
        }
      }
    }
    if (this.stopped || this.blocks.get(g) === null) return;
    const rows = this.blocks.get(g) ?? new Map<number, Equation>();
    this.blocks.set(g, rows);

    while (mask) {
      const pivot = 31 - Math.clz32(mask),
        prev = rows.get(pivot);
      if (prev) {
        mask ^= prev.mask;
        xor(bytes, prev.data);
        continue;
      }
      rows.set(pivot, { mask, data: bytes });
      break;
    }
    if (!mask) return;
    if (restoring) this.restored++;
    else if (this.storage) {
      await this.storage.save(this.rank, raw).catch(() => {
        this.storage = undefined;
      });
      if (this.stopped) return;
    }
    this.rank++;
    if (rows.size === k) {
      const offset = g * group * width;
      const chunk = new Uint8Array(k * width);
      for (let i = 0; i < k; i++) {
        const row = rows.get(i)!;
        for (let j = 0; j < i; j++)
          if (row.mask & (1 << j)) xor(row.data, rows.get(j)!.data);
        chunk.set(row.data, i * width);
      }
      await this.sink.write(offset, chunk.subarray(0, size - offset));
      if (this.stopped) return;
      this.blocks.set(g, null);
    }
    this.update({
      ...info,
      width,
      rank: this.rank,
      packets,
      resumed: this.restored,
      persistent: !!this.storage,
      loss: this.loss,
    });
    if (this.rank !== packets) return;
    const file = await this.sink.finish();
    const actual = await inspect(file, () => {
      if (this.stopped) throw Error();
    });
    if (actual.hash !== hash || actual.size !== size || actual.ext !== type) {
      await this.storage?.clear().catch(() => {});
      throw Error("Doğrulama başarısız. Aktarımı yeniden başlat.");
    }
    if (this.stopped) return;
    await this.storage?.clear().catch(() => {});
    if (this.stopped) return;
    this.sink = undefined;
    this.stop();
    this.complete({ ...file, ...info });
  }
}
export function bytes(n: number) {
  return n >= 1000000
    ? (n / 1000000).toFixed(2).replace(".", ",") + " MB"
    : Math.ceil(n / 1000) + " KB";
}
export function eta(seconds: number) {
  const n = Math.ceil(seconds);
  if (!Number.isFinite(n) || n < 0) return "Hesaplanıyor";
  if (n < 60) return n + " sn";
  return (
    (n >= 3600 ? Math.floor(n / 3600) + " sa " : "") +
    Math.floor((n % 3600) / 60) +
    " dk " +
    (n % 60) +
    " sn"
  );
}
