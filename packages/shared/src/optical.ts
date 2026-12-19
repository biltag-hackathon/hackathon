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
export type Config = { lanes: 1 | 2 | 4; fps: number; width: number };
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
function crc(s: string) {
  let v = -1;
  for (let i = 0; i < s.length; i++)
    v = (v >>> 8) ^ crcTable[(v ^ s.charCodeAt(i)) & 255];
  return (~v >>> 0).toString(16).padStart(8, "0");
}
function xor(out: Uint8Array, row: Uint8Array) {
  for (let j = 0; j < row.length; j++) out[j] ^= row[j];
}
export function plan(size: number, { width, lanes, fps }: Config) {
  const packets = Math.ceil(size / width),
    groups = Math.ceil(packets / group);
  const first = packets + 2 * groups;
  return { packets, groups, first, seconds: Math.ceil(first / (lanes * fps)) };
}
// Systematic random linear fountain over GF(2). Each group is independent so
// complete groups can go straight to disk and repair packets need no feedback.
export function fountain(file: FileData, config: Config) {
  const { width } = config;
  const { packets, groups, first } = plan(file.size, config);
  let current = -1,
    buffer: Uint8Array;
  if (!density.includes(width)) throw Error("Geçersiz yoğunluk.");
  return async (index: number) => {
    const repair = index >= first;
    const round = Math.floor((index - first) / groups);
    // Shuffle the starting group each sweep. Otherwise a reader seeing only
    // every fourth QR can be permanently locked to a subset of the groups.
    const rotation = (Math.imul(round, 0x9e3779b1) >>> 0) >>> 8;
    const g = repair
      ? (index - first + rotation) % groups
      : Math.floor(index / (group + 2));
    const k = Math.min(group, packets - g * group),
      slot = index % (group + 2);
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
    if (g !== current) {
      const offset = g * group * width,
        n = Math.min(file.size - offset, k * width);
      const bytes = await file.read(offset, n);
      if (bytes.length !== n) throw Error("Kaynak dosyaya erişilemiyor.");
      buffer = bytes;
      current = g;
    }
    const row = new Uint8Array(width);
    for (let bits = mask; bits; bits &= bits - 1) {
      const i = 31 - Math.clz32(bits & -bits);
      xor(row, buffer.subarray(i * width, (i + 1) * width));
    }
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
export type Reading = Info & { rank: number; packets: number; width: number };
export class Receiver<T> {
  private blocks = new Map<number, Map<number, Equation> | null>();
  private sink?: Sink<T>;
  private stopped = false;
  private pending = 0;
  private queue = Promise.resolve();
  private key = "";
  private rank = 0;
  constructor(
    private create: (info: Info) => Promise<Sink<T>>,
    private update: (reading: Reading) => void,
    private complete: (file: T & FileData) => void,
    private error: (e: unknown) => void,
  ) {}
  stop() {
    this.stopped = true;
    this.blocks.clear();
    this.sink?.discard();
    this.sink = undefined;
  }
  // Serialise asynchronous disk operations. A saturated queue drops frames,
  // which the next repair passes can recover without unbounded buffering.
  push(raw: string) {
    if (
      this.stopped ||
      this.pending >= 48 ||
      raw.length > 2000 ||
      !raw.startsWith("EA1:")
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
  private async add(raw: string) {
    if (this.stopped) return;
    const parts =
      /^EA1:([a-z0-9]{3,4}):([1-9]\d{0,9}):([A-Za-z0-9+/]{43}=):(\d{1,9}):([a-f0-9]{1,6}):([a-zA-Z0-9+/]+):([a-f0-9]{8})$/.exec(
        raw,
      );
    if (!parts) return;
    const [, type, length, hash, block, hex, data, check] = parts;
    const width = (data.length * 3) / 4,
      size = Number(length),
      g = Number(block);
    if (
      !density.includes(width) ||
      size > MAX ||
      size < 12 ||
      !Object.prototype.hasOwnProperty.call(mediaTypes, type) ||
      crc(raw.slice(0, -9)) !== check
    )
      return;
    const packets = Math.ceil(size / width),
      k = Math.min(group, packets - g * group);
    let mask = parseInt(hex, 16);
    const key = [type, length, hash, width].join(":");
    if (
      k <= 0 ||
      !mask ||
      mask >= 1 << k ||
      (this.key && this.key !== key) ||
      this.blocks.get(g) === null
    )
      return;
    const info = { ext: type as Ext, size, hash };
    if (!this.sink) {
      this.key = key;
      const sink = await this.create(info);
      if (this.stopped) {
        sink.discard();
        return;
      }
      this.sink = sink;
    }
    const rows = this.blocks.get(g) ?? new Map<number, Equation>();
    this.blocks.set(g, rows);
    const bytes = toByteArray(data);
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
    this.update({ ...info, width, rank: this.rank, packets });
    if (this.rank !== packets) return;
    const file = await this.sink.finish();
    const actual = await inspect(file, () => {
      if (this.stopped) throw Error();
    });
    if (actual.hash !== hash || actual.size !== size || actual.ext !== type)
      throw Error("Doğrulama başarısız. Aktarımı yeniden başlat.");
    if (this.stopped) return;
    this.sink = undefined;
    this.stop();
    this.complete({ ...file, ...info });
  }
}
export function bytes(n: number) {
  return n >= 1048576
    ? (n / 1048576).toFixed(2) + " MB"
    : Math.ceil(n / 1024) + " KB";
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
