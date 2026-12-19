import type { Asset, Mode } from "@esitai/shared/src/use-optical";
import { mediaTypes, type Info, type Sink } from "@esitai/shared/src/optical";
export type WebMedia = { blob: Blob; url: string };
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
export async function webPrepare(
  file: File,
  mode: Mode,
  signal: AbortSignal,
  progress: (n: number) => void,
) {
  if (!/^(image|video)\//.test(file.type))
    throw Error("Bir fotoğraf veya video seç.");
  if (mode === 1) return source(file);
  if (file.type.startsWith("image/")) {
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement("canvas"),
      scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height));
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
        0.72,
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
    const ratio = Math.min(1, 640 / Math.max(w, h));
    const even = (n: number) => Math.max(2, Math.round((n * ratio) / 2) * 2);
    const mp4 = h264 && (!a || aac);
    const target = new lib.BufferTarget();
    const output = new lib.Output({
      format: mp4 ? new lib.Mp4OutputFormat() : new lib.WebMOutputFormat(),
      target,
    });
    const conversion = await lib.Conversion.init({
      input,
      output,
      tracks: "primary",
      video: {
        codec: mp4 ? "avc" : "vp9",
        width: even(w),
        height: even(h),
        fit: "contain",
        frameRate: 18,
        bitrate: 340000,
        forceTranscode: true,
      },
      audio: {
        codec: mp4 ? "aac" : "opus",
        bitrate: 56000,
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
      mode === 0 &&
        file.size <= blob.size &&
        /video\/(mp4|webm|quicktime)/.test(file.type)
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
  return async (video: HTMLVideoElement) => {
    const scale = Math.min(
        1,
        1920 / Math.max(video.videoWidth, video.videoHeight),
      ),
      w = Math.round(video.videoWidth * scale),
      h = Math.round(video.videoHeight * scale);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.drawImage(video, 0, 0, w, h);
    return lib.readBarcodes(ctx.getImageData(0, 0, w, h), {
      formats: ["QRCode"],
      maxNumberOfSymbols: 4,
      tryInvert: false,
      tryRotate: false,
      tryHarder: true,
    });
  };
}
