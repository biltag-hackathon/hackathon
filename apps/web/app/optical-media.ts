import type { Asset, Mode } from "@esitai/shared/src/use-optical";
import {
  mediaTypes,
  parsePqr,
  pqrSize,
  pqrHeader,
  type Config,
  identify,
  type Info,
  type Sink,
  type Journal,
  type Packet,
} from "@esitai/shared/src/optical";
import { createStore, clear, get, getMany, set } from "idb-keyval";
export function webJournal(): Journal {
  let db: ReturnType<typeof createStore>;
  return {
    async open(key) {
      db = createStore("esitai-optical-v1", "rows");
      if ((await get("file", db)) !== key) {
        await clear(db);
        await set("file", key, db);
      }
    },
    async load(offset) {
      const page = await getMany<Packet>(
        Array.from({ length: 64 }, (_, i) => offset + i),
        db,
      );
      const end = page.indexOf(undefined);
      return page.slice(0, end < 0 ? page.length : end) as Packet[];
    },
    save: (i, packet) => set(i, packet, db),
    async clear() {
      if (db) await clear(db);
    },
  };
}
export type WebMedia = { blob: Blob; url: string };
export function buildPqr(blob: Blob, info: Info, config: Config) {
  return new Blob([pqrHeader(info, config), blob], {
    type: "application/octet-stream",
  });
}
export function downloadPqr(media: WebMedia & Info, config: Config) {
  const blob = buildPqr(media.blob, media, config);
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = "EsitAI-" + Date.now() + ".pqr";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
export async function openPqr(file: File): Promise<Asset<WebMedia>> {
  const pqr = parsePqr(
    new Uint8Array(await file.slice(0, pqrSize).arrayBuffer()),
    file.size,
  );
  const ext = identify(
    new Uint8Array(await file.slice(pqrSize, pqrSize + 16).arrayBuffer()),
  );
  return { ...source(file.slice(pqrSize, file.size, mediaTypes[ext])), pqr };
}
function source(blob: Blob, remove = () => {}): Asset<WebMedia> {
  const url = URL.createObjectURL(blob);
  return {
    blob,
    url,
    size: blob.size,
    read: async (o, n) =>
      new Uint8Array(await blob.slice(o, o + n).arrayBuffer()),
    release() {
      URL.revokeObjectURL(url);
      remove();
    },
  };
}
// OPFS holds large received files on disk. The Blob fallback only retains
// complete groups and also works in browsers with private storage disabled.
export async function webSink(info: Info): Promise<Sink<Asset<WebMedia>>> {
  const type = mediaTypes[info.ext];
  const name = "esitai-" + crypto.randomUUID() + "." + info.ext;
  let dir: FileSystemDirectoryHandle | undefined;
  try {
    dir = await navigator.storage.getDirectory();
    const file = await dir.getFileHandle(name, { create: true }),
      out = await file.createWritable();
    const remove = () => {
      void dir?.removeEntry(name).catch(() => {});
    };
    return {
      write: (offset, data) =>
        out.write({
          type: "write",
          position: offset,
          data: new Uint8Array(data),
        }),
      async finish() {
        await out.close();
        return source(await file.getFile(), remove);
      },
      discard() {
        void out
          .abort()
          .catch(() => {})
          .finally(remove);
      },
    };
  } catch {
    void dir?.removeEntry(name).catch(() => {});
    const chunks = new Map<number, Blob>();
    return {
      async write(offset, data) {
        chunks.set(offset, new Blob([new Uint8Array(data)]));
      },
      async finish() {
        const blob = new Blob(
          [...chunks.keys()].sort((a, b) => a - b).map((i) => chunks.get(i)!),
          { type },
        );
        chunks.clear();
        return source(blob);
      },
      discard() {
        chunks.clear();
      },
    };
  }
}
export async function decodePhoto(file: Blob): Promise<ImageBitmap> {
  if (!file.size) throw Error("Görsel boş. Ekran görüntüsünü yeniden kaydet.");
  try {
    return await createImageBitmap(file);
  } catch {
    // Retry with a stable, in-memory copy and the browser's image element decoder.
    const bytes = await file.arrayBuffer().catch(() => {
      throw Error("Dosya okunamadı. Bilgisayara kaydet ve yeniden seç.");
    });
    const url = URL.createObjectURL(new Blob([bytes], { type: file.type }));
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      return await createImageBitmap(image);
    } catch {
      throw Error(
        "Görsel açılamadı. Önizleme’de açıp Dosya → Dışa Aktar ile PNG veya JPEG olarak kaydet ve tekrar seç.",
      );
    } finally {
      URL.revokeObjectURL(url);
    }
  }
}

export async function webPrepare(
  file: File,
  mode: Mode | 3,
  signal: AbortSignal,
  progress: (n: number) => void,
) {
  if (!/^(image|video)\//.test(file.type))
    throw Error("Bir fotoğraf veya video seç.");
  if (mode === 1) return source(file);
  const small = mode === 2;
  if (file.type.startsWith("image/")) {
    const bitmap = await decodePhoto(file);
    const canvas = document.createElement("canvas"),
      scale = Math.min(
        1,
        (small ? 800 : 1280) / Math.max(bitmap.width, bitmap.height),
      );
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext("2d", { alpha: false })!;
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const jpeg = await new Promise<Blob>((res, rej) =>
      canvas.toBlob(
        (b) => (b ? res(b) : rej(Error("Görsel sıkıştırılamadı."))),
        "image/jpeg",
        small ? 0.56 : 0.72,
      ),
    );
    return source(
      jpeg.size >= file.size && /image\/(png|jpeg|webp)/.test(file.type)
        ? file
        : jpeg,
    );
  }
  const lib = await import("mediabunny");
  const input = new lib.Input({
    formats: lib.ALL_FORMATS,
    source: new lib.BlobSource(file),
  });
  try {
    const [v, a] = await Promise.all([
      input.getPrimaryVideoTrack(),
      input.getPrimaryAudioTrack(),
    ]);
    if (!v) throw Error();
    const [w, h, h264, aac] = await Promise.all([
      v.getDisplayWidth(),
      v.getDisplayHeight(),
      lib.canEncodeVideo("avc"),
      lib.canEncodeAudio("aac"),
    ]);
    const duration = await input.computeDuration();
    const lesson = mode === 3;
    const compact = lesson || small || duration > 120;
    const ratio = Math.min(
      1,
      (small ? 384 : compact ? 512 : 640) / Math.max(w, h),
    );
    const even = (n: number) => Math.max(2, Math.round((n * ratio) / 2) * 2);
    // Some AAC encoders silently raise speech to 64+ kb/s. Prefer Opus for small lessons.
    const webmLesson =
      lesson &&
      a &&
      (await lib.canEncodeAudio("opus")) &&
      (await lib.canEncodeVideo("vp9"));
    const mp4 = !webmLesson && h264 && (!a || aac);
    const target = new lib.BufferTarget();
    const output = new lib.Output({
      format: mp4 ? new lib.Mp4OutputFormat() : new lib.WebMOutputFormat(),
      target,
    });
    const conversion = await lib.Conversion.init({
      input,
      output,
      tracks: "primary",
      tags: {},
      video: {
        codec: mp4 ? "avc" : "vp9",
        width: even(w),
        height: even(h),
        fit: "contain",
        frameRate: lesson ? 5 : small ? 12 : compact ? 15 : 18,
        keyFrameInterval: lesson ? 10 : undefined,
        bitrate: lesson ? 44000 : small ? 135000 : compact ? 225000 : 340000,
        forceTranscode: true,
      },
      audio: {
        codec: mp4 ? "aac" : "opus",
        bitrate: lesson ? 28000 : small ? 32000 : compact ? 40000 : 56000,
        sampleRate: mp4 ? 44100 : 48000,
        numberOfChannels: 1,
        forceTranscode: true,
      },
      showWarnings: false,
    });
    if (
      !conversion.isValid ||
      !conversion.utilizedTracks.includes(v) ||
      (a && !conversion.utilizedTracks.includes(a))
    )
      throw Error();
    signal.throwIfAborted();
    const cancel = () => void conversion.cancel().catch(() => {});
    signal.addEventListener("abort", cancel, { once: true });
    conversion.onProgress = (n) => progress(n);
    try {
      await conversion.execute();
    } finally {
      signal.removeEventListener("abort", cancel);
    }
    const blob = new Blob([target.buffer!], {
      type: mp4 ? "video/mp4" : "video/webm",
    });
    return source(
      file.size <= blob.size && /video\/(mp4|webm|quicktime)/.test(file.type)
        ? file
        : blob,
    );
  } catch {
    throw Error(
      "Tarayıcı bu videoyu sesini koruyarak dönüştüremedi. Orijinal modunu seç veya başka bir video dene.",
    );
  } finally {
    input.dispose();
  }
}
export async function reader() {
  const lib = await import("zxing-wasm/reader");
  const path = new URL("zxing-wasm/reader/zxing_reader.wasm", import.meta.url)
    .href;
  await lib.prepareZXingModule({
    overrides: { locateFile: () => path },
    fireImmediately: true,
  });
  const canvas = document.createElement("canvas"),
    ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  let focus:
      { x: number; y: number; w: number; h: number; count: number } | undefined,
    tick = 0;
  return async (video: HTMLVideoElement) => {
    const vw = video.videoWidth,
      vh = video.videoHeight;
    // Reacquire all lanes after motion, periodic drift or a partial scan.
    const crop = ++tick % 12 === 0 ? undefined : focus;
    const { x, y, w: sw, h: sh } = crop ?? { x: 0, y: 0, w: vw, h: vh };
    const scale = Math.min(1, 1920 / Math.max(sw, sh));
    const w = Math.round(sw * scale),
      h = Math.round(sh * scale);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.drawImage(video, x, y, sw, sh, 0, 0, w, h);
    const results = await lib.readBarcodes(ctx.getImageData(0, 0, w, h), {
      formats: ["QRCode"],
      maxNumberOfSymbols: 4,
      tryInvert: false,
      tryRotate: false,
      tryHarder: !crop,
    });
    const codes = results.filter(
      (r) =>
        r.bytes[0] === 69 &&
        r.bytes[1] === 65 &&
        (r.bytes[2] === 49 || r.bytes[2] === 50),
    );
    if (!codes.length || (crop && codes.length < crop.count)) focus = undefined;
    else if (!crop) {
      const points = codes.flatMap((c) => Object.values(c.position));
      const xs = points.map((p) => p.x / scale),
        ys = points.map((p) => p.y / scale);
      const pad = Math.max(
        32,
        Math.ceil(
          Math.max(
            Math.max(...xs) - Math.min(...xs),
            Math.max(...ys) - Math.min(...ys),
          ) * 0.12,
        ),
      );
      const left = Math.max(0, Math.floor(Math.min(...xs) - pad)),
        top = Math.max(0, Math.floor(Math.min(...ys) - pad));
      focus = {
        x: left,
        y: top,
        w: Math.min(vw, Math.ceil(Math.max(...xs) + pad)) - left,
        h: Math.min(vh, Math.ceil(Math.max(...ys) + pad)) - top,
        count: codes.length,
      };
    }
    return codes.map((c) =>
      c.bytes[2] === 50 ? new Uint8Array(c.bytes) : c.text,
    );
  };
}
