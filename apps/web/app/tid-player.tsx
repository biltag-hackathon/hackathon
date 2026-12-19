"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Pause,
  Play,
  RotateCcw,
  WifiOff,
} from "lucide-react";
import {
  coverage,
  toTidTokens,
  type TidDictionary,
  type TidStep,
} from "@esitai/shared/src/tid-video";
import { saveVideos, savedSet, savedSource, tidApi } from "./tid-offline";

/*
 * Seçilen metnin tamamını Güncel Türk İşaret Dili Sözlüğü'nün gerçek işaret
 * videolarıyla, kelime kelime sırayla oynatır. Videolar internet varken
 * doğrudan sözlükten gelir; cihaza kaydedilenler internetsiz de oynar.
 * Sözlükte olmayan kelime yazıyla gösterilir.
 */

let dictionary: Promise<TidDictionary> | null = null;
const loadDictionary = () =>
  (dictionary ??= import("@esitai/shared/src/tid-sozluk.json").then(
    (m) => (m.default ?? m) as unknown as TidDictionary,
  ));

type Flat = TidStep & { token: number };
const speeds = [
  [0.5, "Çok yavaş"],
  [0.75, "Yavaş"],
  [1, "Normal"],
  [1.25, "Hızlı"],
] as const;

export function TidPlayer({ text }: { text: string }) {
  const [dict, setDict] = useState<TidDictionary | null>(null);
  const [online, setOnline] = useState(true);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(0.75);
  const [failed, setFailed] = useState<Record<number, true>>({});
  const [local, setLocal] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState<{ done: number; total: number } | null>(null);
  const [saveError, setSaveError] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const sync = () => setOnline(navigator.onLine);
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    loadDictionary().then(setDict, () => setDict(null));
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);

  const tokens = useMemo(() => (dict ? toTidTokens(text, dict) : []), [dict, text]);
  const steps = useMemo<Flat[]>(
    () => tokens.flatMap((t, token) => t.steps.map((s) => ({ ...s, token }))),
    [tokens],
  );
  const stats = useMemo(() => coverage(tokens), [tokens]);
  const videoUrls = useMemo(
    () => [...new Set(steps.flatMap((s) => (s.kind === "sign" ? [s.url] : [])))],
    [steps],
  );

  // Cihazda kayıtlı videoları bul
  const refreshLocal = async () => {
    const have = await savedSet();
    const found: Record<string, string> = {};
    for (const url of videoUrls)
      if (have.has(url)) {
        const src = await savedSource(url);
        if (src) found[url] = src;
      }
    setLocal(found);
  };
  useEffect(() => {
    void refreshLocal();
  }, [videoUrls]);
  const savedAll = videoUrls.length > 0 && videoUrls.every((u) => local[u]);
  const save = async () => {
    setSaveError(false);
    const result = await saveVideos(videoUrls, (done, total) => setSaving({ done, total }));
    setSaving(null);
    setSaveError(result.failed > 0);
    await refreshLocal();
  };
  const sourceOf = (s: Flat | undefined) =>
    s?.kind === "sign" ? (local[s.url] ?? (online ? s.url : undefined)) : undefined;

  // Metin değişince baştan başla
  useEffect(() => {
    setIndex(0);
    setFailed({});
    setPlaying(true);
  }, [text]);

  const step = steps[index] as Flat | undefined;
  const next = steps[index + 1] as Flat | undefined;
  const done = steps.length > 0 && index >= steps.length;
  const source = sourceOf(step);
  const nextSource = sourceOf(next);
  const showVideo = !!source && !failed[index];

  const advance = () => setIndex((i) => i + 1);

  // Yazıyla gösterilen (sözlükte olmayan ya da açılamayan) adımlar süre ile ilerler
  useEffect(() => {
    clearTimeout(timer.current);
    if (!playing || !step || showVideo) return;
    const ms = Math.max(1300, step.word.length * 260) / speed;
    timer.current = setTimeout(advance, ms);
    return () => clearTimeout(timer.current);
  }, [playing, index, showVideo, speed, step?.word]);

  // Video oynat / durdur ve hız
  useEffect(() => {
    const v = video.current;
    if (!v || !showVideo) return;
    v.playbackRate = speed;
    if (playing) v.play().catch(() => undefined);
    else v.pause();
  }, [playing, index, showVideo, speed]);

  useEffect(() => {
    if (done) setPlaying(false);
  }, [done]);

  const restart = () => {
    setIndex(0);
    setPlaying(true);
  };
  const go = (d: number) => {
    setIndex((i) => Math.min(Math.max(0, i + d), Math.max(0, steps.length - 1)));
  };

  if (!online && Object.keys(local).length === 0)
    return (
      <div className="tidNotice" role="status">
        <WifiOff aria-hidden="true" />
        <p>
          Bu metnin işaret videoları cihazda kayıtlı değil ve internet yok. Bağlantı gelince
          burası kendiliğinden açılır; videoları cihaza kaydedersen internetsiz de izlersin. O
          zamana kadar <strong>Sesli oku</strong> veya <strong>Kolay dil</strong> seçeneğini
          kullanabilirsin.
        </p>
      </div>
    );

  if (!dict)
    return (
      <div className="tidNotice" role="status">
        <p>İşaret dili sözlüğü yükleniyor…</p>
      </div>
    );

  const current = step ?? steps[steps.length - 1];
  const activeToken = done ? -1 : (step?.token ?? -1);

  return (
    <div className="tidPlayer">
      <div className="tidStage">
        {done ? (
          <div className="tidCard">
            <strong>Bitti</strong>
            <span>Baştan izlemek için aşağıdaki düğmeyi kullan.</span>
          </div>
        ) : showVideo && step?.kind === "sign" ? (
          <video
            key={index}
            ref={video}
            src={source}
            muted
            playsInline
            autoPlay={playing}
            preload="auto"
            aria-label={`"${step.word}" kelimesinin Türk İşaret Dili videosu`}
            onLoadedData={(e) => {
              e.currentTarget.playbackRate = speed;
            }}
            onEnded={advance}
            onError={() => setFailed((f) => ({ ...f, [index]: true }))}
          />
        ) : current ? (
          <div className="tidCard spell">
            <strong>{current.word}</strong>
            <span>
              {current.kind === "sign" && !online && !local[current.url]
                ? "İnternet yok, bu işaret cihaza kaydedilmemiş"
                : failed[index]
                  ? "Video açılamadı, yazıyla gösteriliyor"
                  : "TİD sözlüğünde yok, yazıyla gösteriliyor"}
            </span>
          </div>
        ) : (
          <div className="tidCard">
            <span>Bu metinde gösterilecek kelime yok.</span>
          </div>
        )}
        {/* Sıradaki videoyu önceden yükle: kelimeler arasında bekleme olmasın */}
        {nextSource && (
          <video className="tidPreload" src={nextSource} muted preload="auto" aria-hidden="true" />
        )}
      </div>

      {current && !done && (
        <p className="tidNow" aria-live="polite">
          <strong>{current.word}</strong>
          {current.kind === "sign" && current.lemma !== current.word.toLocaleLowerCase("tr") && (
            <span> · işaret: {current.lemma}</span>
          )}
        </p>
      )}

      <p className="tidText" aria-label="Anlatılan metin">
        {tokens.map((t, i) => (
          <span
            key={i}
            className={
              (i === activeToken ? "now " : "") +
              (t.steps.every((s) => s.kind === "sign") ? "signed" : "spelled")
            }
          >
            {t.text}{" "}
          </span>
        ))}
      </p>

      <div className="tidControls">
        <button aria-label="Önceki kelime" onClick={() => go(-1)} disabled={index === 0}>
          <ChevronLeft aria-hidden="true" />
        </button>
        {done ? (
          <button className="tidMain" onClick={restart}>
            <RotateCcw aria-hidden="true" /> Baştan oynat
          </button>
        ) : (
          <button className="tidMain" onClick={() => setPlaying((p) => !p)}>
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            {playing ? "Durdur" : "Oynat"}
          </button>
        )}
        <button
          aria-label="Sonraki kelime"
          onClick={() => go(1)}
          disabled={index >= steps.length - 1}
        >
          <ChevronRight aria-hidden="true" />
        </button>
        <button aria-label="Baştan oynat" onClick={restart}>
          <RotateCcw aria-hidden="true" />
        </button>
        <span className="tidCount">
          {Math.min(index + 1, steps.length)} / {steps.length}
        </span>
      </div>

      <div className="tidSpeed" role="group" aria-label="Oynatma hızı">
        {speeds.map(([v, label]) => (
          <button key={v} aria-pressed={speed === v} onClick={() => setSpeed(v)}>
            {label}
          </button>
        ))}
      </div>

      {videoUrls.length > 0 && (
        <div className="tidSave">
          {savedAll ? (
            <p role="status">
              <Check aria-hidden="true" /> Bu metnin işaretleri cihazda, internetsiz de oynar.
            </p>
          ) : saving ? (
            <p role="status">
              Cihaza kaydediliyor… {saving.done} / {saving.total}
            </p>
          ) : (
            <button onClick={save} disabled={!online || !tidApi()}>
              <Download aria-hidden="true" />
              İnternetsiz izlemek için cihaza kaydet ({videoUrls.length} video)
            </button>
          )}
          {saveError && !saving && (
            <p role="alert">Bazı videolar kaydedilemedi. İnternet varken tekrar dene.</p>
          )}
        </div>
      )}

      <p className="accessNote">
        {stats.signed} / {stats.total} kelime gerçek işaretle gösteriliyor. Videolar:{" "}
        <a href={dict.adres} target="_blank" rel="noreferrer">
          Güncel Türk İşaret Dili Sözlüğü
        </a>{" "}
        (T.C. Aile ve Sosyal Hizmetler Bakanlığı). Prototip: kelimeler gerçek işarettir, cümle
        dizilimi TİD dilbilgisine tam uymayabilir.
      </p>
    </div>
  );
}
