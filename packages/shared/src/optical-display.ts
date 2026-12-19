import { create } from "qrcode";
import { fountain, type Config, type FileData, type Packet } from "./optical";
export type Pixels = { width: number; height: number; data: Uint8Array };
export function drawCodes(texts: Packet[]): Pixels {
  const codes = texts.map(
    (text) =>
      create(
        [
          {
            mode: "byte",
            data:
              typeof text === "string" ? new TextEncoder().encode(text) : text,
          },
        ],
        {
          errorCorrectionLevel: "M",
          maskPattern: 3,
        },
      ).modules,
  );
  const span = Math.max(...codes.map((c) => c.size)) + 10,
    columns = Math.min(2, codes.length);
  const width = span * columns,
    height = span * Math.ceil(codes.length / columns);
  const data = new Uint8Array(width * height * 4),
    rgba = new Uint32Array(data.buffer);
  rgba.fill(0xffffffff);
  for (const [i, code] of codes.entries()) {
    const pad = (span - code.size) / 2;
    const start =
      (Math.floor(i / columns) * span + pad) * width +
      (i % columns) * span +
      pad;
    for (let y = 0; y < code.size; y++)
      for (let x = 0; x < code.size; x++) {
        if (code.data[y * code.size + x])
          rgba[start + y * width + x] = 0xff000000;
      }
  }
  return { width, height, data };
}
export type Playhead = { index: number; fps: number };
export function broadcast(
  file: FileData,
  config: Config,
  index: number,
  paint: (pixels: Pixels) => void,
  report: (state: Playhead) => void,
  fail: (e: unknown) => void,
) {
  let active = true,
    frame = 0,
    last = 0,
    views = 0,
    at = 0,
    rate = 0;
  const next = fountain(file, config),
    period = 1000 / config.fps;
  async function tick(time: number) {
    if (!active) return;
    if (time + 1 < at) {
      frame = requestAnimationFrame(tick);
      return;
    }
    if (!last) last = time;
    at =
      Math.max(time, at) +
      period -
      Math.min(period * 0.4, at ? Math.max(0, time - at) : 0);
    try {
      const batch: Packet[] = [];
      for (let i = 0; i < config.lanes; i++) batch.push(await next(index + i));
      if (!active) return;
      paint(drawCodes(batch));
      index += batch.length;
      views++;
      if (time - last >= 850 || index === config.lanes) {
        if (time - last >= 850) {
          rate = Math.min(
            config.fps,
            Math.round((1000 * views) / (time - last)),
          );
          last = time;
          views = 0;
        }
        report({ index, fps: rate });
      }
      frame = requestAnimationFrame(tick);
    } catch (e) {
      if (active) fail(e);
    }
  }
  frame = requestAnimationFrame(tick);
  return () => {
    active = false;
    cancelAnimationFrame(frame);
    return index;
  };
}
