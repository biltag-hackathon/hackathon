import { useState, useEffect, useRef } from "react";
import {
  initial,
  inspect,
  plan,
  Receiver,
  eta,
  type Config,
  type Reading,
  type Source,
  type Sink,
  type Info,
  type FileData,
} from "./optical";
import { broadcast, type Pixels } from "./optical-display";
export const modes = ["Sıkıştır", "Orijinal"] as const;
export type Mode = 0 | 1;
export type Asset<T> = T & Source & { release: () => void };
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
    dispose();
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
      current.current = asset;
      setMedia({ ...asset, ...info });
      progressTo(undefined);
      play(true);
    } catch (e) {
      asset?.release();
      if (!signal.aborted) fail(e);
    }
  }
  function startScan() {
    if (!session.current) {
      reset();
      let last = 0,
        start = 0;
      session.current = new Receiver(
        sink,
        (r) => {
          const now = Date.now();
          if (!start) start = now;
          if (now - last > 150 || r.rank === r.packets) {
            read(r);
            last = now;
            if (r.rank > 2)
              estimate(
                eta(
                  (((now - start) / 1000) * (r.packets - r.rank)) /
                    (r.rank - 1),
                ),
              );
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
      );
    }
    warn("");
    scan(true);
  }
  function pauseScan() {
    scan(false);
  }
  const accept = useRef((s: string) => session.current?.push(s)).current;
  function change(patch: Partial<Config>) {
    if (patch.width && patch.width !== config.width) {
      generation.current++;
      index.current = 0;
      move({ index: 0, fps: 0 });
    }
    if (patch.fps) move((h) => ({ ...h, fps: 0 }));
    setConfig((c) => ({ ...c, ...patch }));
  }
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
