import { useState, useEffect, useRef } from "react";
import {
  initial,
  inspect,
  plan,
  payload,
  calibratedWidth,
  type Packet,
  type Journal,
  Receiver,
  eta,
  type Config,
  type Reading,
  type Source,
  type Sink,
  type Info,
  type FileData,
  type Pqr,
} from "./optical";
import { broadcast, type Pixels } from "./optical-display";
const modes = ["Sıkıştır", "Orijinal", "En küçük"] as const;
const videoModes = [...modes, "Ders videosu"] as const;
export const mediaModes = (video: boolean) => (video ? videoModes : modes);
export type Mode = 0 | 1 | 2 | 3;
export type Asset<T> = T & Source & { release: () => void; pqr?: Pqr };
type Engine<T> = {
  prepare: (
    signal: AbortSignal,
    progress: (value: number) => void,
  ) => Promise<Asset<T>>;
  sink: (info: Info) => Promise<Sink<Asset<T>>>;
};
export function useOptical<T>(
  sink: Engine<T>["sink"],
  paint: (frame: Pixels) => void,
  journal?: () => Journal,
) {
  const [config, setConfig] = useState(initial);
  const [media, setMedia] = useState<Asset<T> & FileData>();
  const [received, setReceived] = useState(false);
  const [playing, play] = useState(false);
  const [reading, read] = useState<Reading>();
  const [progress, progressTo] = useState<number>();
  const [scanning, scan] = useState(false);
  const [error, warn] = useState("");
  const [remaining, estimate] = useState("");
  const [speed, setSpeed] = useState(0);
  const samples = useRef<{ time: number; rank: number }[]>([]);
  const [auto, setAuto] = useState(false);
  const [head, move] = useState({ index: 0, fps: 0 });
  const generation = useRef(0);
  const index = useRef(0),
    session = useRef<Receiver<Asset<T>> | null>(null),
    job = useRef<AbortController | null>(null);
  const current = useRef<Asset<T> | null>(null);
  function dispose() {
    job.current?.abort();
    session.current?.stop();
    session.current = null;
    current.current?.release();
    current.current = null;
    generation.current++;
    index.current = 0;
  }
  useEffect(() => dispose, []);
  function reset() {
    if (session.current) void session.current.forget();
    dispose();
    setSpeed(0);
    move({ index: 0, fps: 0 });
    setMedia(undefined);
    play(false);
    read(undefined);
    setReceived(false);
    scan(false);
    progressTo(undefined);
    warn("");
    estimate("");
  }
  function fail(e: unknown) {
    warn(
      e instanceof Error ? e.message : "Aktarım tamamlanamadı. Tekrar dene.",
    );
    play(false);
    scan(false);
    progressTo(undefined);
    session.current?.stop();
    session.current = null;
    read(undefined);
  }
  async function prepare(convert: Engine<T>["prepare"]) {
    reset();
    const controller = new AbortController();
    job.current = controller;
    const { signal } = controller;
    progressTo(0);
    let asset: Asset<T> | undefined;
    try {
      asset = await convert(signal, (n) => {
        if (!signal.aborted) progressTo(n * 0.8);
      });
      if (signal.aborted) {
        asset.release();
        return;
      }
      const info = await inspect(asset, (n) => {
        if (signal.aborted) throw Error();
        progressTo(0.8 + n * 0.2);
      });
      if (signal.aborted) {
        asset.release();
        return;
      }
      if (asset.pqr) {
        if (asset.pqr.hash !== info.hash)
          throw Error(
            "PQR doğrulanamadı. Dosya içeriği değişmiş veya bozulmuş.",
          );
        setConfig(asset.pqr.config);
        setAuto(false);
        setReceived(true);
      }
      current.current = asset;
      setMedia({ ...asset, ...info });
      progressTo(undefined);
      play(!asset.pqr);
    } catch (e) {
      asset?.release();
      if (!signal.aborted) fail(e);
    }
  }
  function startScan() {
    samples.current = [];
    session.current?.resetMetrics();
    setSpeed(0);
    estimate("");
    if (!session.current) {
      reset();
      let last = 0;
      session.current = new Receiver(
        sink,
        (r) => {
          const now = Date.now();
          if (now - last > 150 || r.rank === r.packets) {
            read(r);
            last = now;
            if (r.rank === r.resumed) return;
            const history = samples.current;
            history.push({ time: now, rank: r.rank });
            while (history.length > 2 && history[0].time < now - 4000)
              history.shift();
            const elapsed = (now - history[0].time) / 1000;
            if (elapsed >= 0.5) {
              const rate = (r.rank - history[0].rank) / elapsed;
              setSpeed(rate * r.width);
              estimate(eta((r.packets - r.rank) / rate));
            }
          }
        },
        (f) => {
          current.current = f;
          session.current = null;
          scan(false);
          read(undefined);
          setMedia(f);
          setReceived(true);
        },
        fail,
        journal?.(),
      );
    }
    warn("");
    scan(true);
  }
  function pauseScan() {
    scan(false);
  }
  useEffect(() => {
    if (!scanning || !reading) return;
    const timer = setTimeout(() => {
      setSpeed(0);
      estimate("");
    }, 2500);
    return () => clearTimeout(timer);
  }, [reading, scanning]);
  const accept = useRef((s: Packet) => session.current?.push(s)).current;
  function change(patch: Partial<Config>) {
    if (patch.fps || patch.width || patch.lanes) setAuto(false);
    if (payload({ ...config, ...patch }) !== payload(config)) {
      generation.current++;
      index.current = 0;
      move({ index: 0, fps: 0 });
    }
    if (patch.fps) move((h) => ({ ...h, fps: 0 }));
    setConfig((c) => ({ ...c, ...patch }));
  }
  // Calibrate against actual painted frames without changing the packet size mid-file.
  useEffect(() => {
    if (!auto || !playing || !head.fps || head.fps >= config.fps - 1) return;
    setConfig((c) => ({ ...c, fps: Math.max(2, head.fps - 1) }));
    move((h) => ({ ...h, fps: 0 }));
  }, [auto, playing, head.fps, config.fps]);
  useEffect(() => {
    if (!playing || !media) return;
    const start = index.current,
      cycle = generation.current;
    const stop = broadcast(media, config, start, paint, move, fail);
    return () => {
      const end = stop();
      if (
        cycle === generation.current &&
        index.current === start &&
        current.current
      )
        index.current = end;
    };
  }, [playing, media, config, paint]);
  const stats = plan(media?.size ?? 0, {
    ...config,
    fps: head.fps || config.fps,
  });
  const percent = reading
    ? Math.floor((100 * reading.rank) / reading.packets)
    : 0;
  const status = reading
    ? percent === 100
      ? "SHA-256 doğrulanıyor…"
      : reading.rank +
        " / " +
        reading.packets +
        " paket" +
        (remaining ? " · Yaklaşık " + remaining : "")
    : "İlk kare bekleniyor";
  return {
    auto,
    calibrate(pixels: number) {
      if (auto) {
        setAuto(false);
        return;
      }
      change({
        fps: 30,
        ...(!media ? { width: calibratedWidth(pixels, config.lanes) } : {}),
      });
      setAuto(true);
    },
    throughput:
      (
        (payload(config) * config.lanes * (head.fps || config.fps)) /
        1024
      ).toFixed(1) + " KiB/sn",
    metrics: reading
      ? [
          scanning ? (speed / 1024).toFixed(1) + " KiB/sn" : null,
          reading.loss !== undefined ? "Tahmini kayıp %" + reading.loss : null,
          reading.resumed ? reading.resumed + " paket geri yüklendi" : null,
          !reading.persistent ? "Bu oturum geçici" : null,
        ]
          .filter(Boolean)
          .join(" · ")
      : "",
    advice:
      reading && (reading.loss ?? 0) > 18
        ? "Ekrana yaklaş veya yayın hızını azalt."
        : "Kodların tamamını kadraja al. Onarım paketleri eksikleri tamamlar.",
    config,
    change,
    media,
    playing,
    play,
    prepare,
    reset,
    scanning,
    startScan,
    pauseScan,
    accept,
    fail,
    error,
    progress,
    received,
    reading,
    percent,
    status,
    stats,
    head,
    rebroadcast() {
      setReceived(false);
      play(true);
    },
    cameraError(msg: string) {
      warn(msg);
      scan(false);
    },
    note:
      head.index > stats.first
        ? "Onarım · +" + (head.index - stats.first)
        : Math.min(head.index, stats.first) + " / " + stats.first + " paket",
  };
}
