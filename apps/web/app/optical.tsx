import { useEffect, useRef, useState, useCallback } from "react";
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Download,
  Expand,
  Film,
  Images,
  Minimize2,
  Pause,
  Play,
  Radio,
  ScanLine,
  Send,
  ShieldCheck,
  Users,
  WifiOff,
  X,
} from "lucide-react";
import {
  initial,
  boardPreset,
  bytes,
  densities,
  density,
  payload,
  eta,
  mediaTypes,
} from "@esitai/shared/src/optical";
import type { Pixels } from "@esitai/shared/src/optical-display";
import { modes, useOptical, type Mode } from "@esitai/shared/src/use-optical";
import {
  reader,
  webPrepare,
  webSink,
  webJournal,
  downloadPqr,
  openPqr,
} from "./optical-media";
import { LoraSend } from "./lora-send";
import "./optical.css";

export default function Optical({ back }: { back: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null),
    video = useRef<HTMLVideoElement>(null),
    input = useRef<HTMLInputElement>(null);
  const paint = useCallback(({ width, height, data }: Pixels) => {
    const c = canvas.current;
    if (!c) return;
    if (c.width !== width || c.height !== height) {
      c.width = width;
      c.height = height;
    }
    c.getContext("2d", { alpha: false })!.putImageData(
      new ImageData(
        new Uint8ClampedArray(
          data.buffer as ArrayBuffer,
          data.byteOffset,
          data.length,
        ),
        width,
        height,
      ),
      0,
      0,
    );
  }, []);
  const t = useOptical(webSink, paint, webJournal),
    { media, config, change } = t;
  const [wide, expand] = useState(false),
    [mode, setMode] = useState<Mode | 3>(0);
  const [choice, choose] = useState<File>();
  const [starting, start] = useState(false);
  const receiving = t.scanning || !!t.reading;
  function reset() {
    t.reset();
    expand(false);
    choose(undefined);
    setMode(0);
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") expand(false);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    if (!t.scanning && !t.playing) return;
    let lock: WakeLockSentinel | undefined,
      active = true;
    void navigator.wakeLock
      ?.request("screen")
      .then((l) => {
        if (active) lock = l;
        else void l.release();
      })
      .catch(() => {});
    const pause = () => {
      if (document.hidden) {
        t.pauseScan();
        t.play(false);
      }
    };
    document.addEventListener("visibilitychange", pause);
    return () => {
      active = false;
      void lock?.release();
      document.removeEventListener("visibilitychange", pause);
    };
  }, [t.scanning, t.playing]);
  useEffect(() => {
    if (!t.scanning) return;
    let active = true,
      stream: MediaStream | undefined,
      raf = 0;
    const v = video.current!;
    start(true);
    (async () => {
      if (!navigator.mediaDevices?.getUserMedia) throw Error();
      stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1920 },
          height: { ideal: 1080 },
          frameRate: { ideal: 60 },
        },
        audio: false,
      });
      if (!active) {
        stream.getTracks().forEach((tr) => tr.stop());
        return;
      }
      v.srcObject = stream;
      const [decode] = await Promise.all([reader(), v.play()]);
      if (!active) return;
      start(false);
      let last = -1;
      const loop = async () => {
        if (!active) return;
        try {
          if (v.readyState >= 2 && v.videoWidth && v.currentTime !== last) {
            last = v.currentTime;
            const results = await decode(v);
            if (active) for (const result of results) void t.accept(result);
          }
          if (active) raf = requestAnimationFrame(loop);
        } catch {
          if (active)
            t.cameraError("Okuyucu durdu. Kamerayı tekrar açarak devam et.");
        }
      };
      await loop();
    })().catch(() => {
      if (active)
        t.cameraError(
          "Kamera açılamadı. Kamera iznini ve güvenli bağlantıyı (HTTPS veya localhost) kontrol et.",
        );
    });
    return () => {
      active = false;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach((track) => track.stop());
      v.srcObject = null;
    };
  }, [t.scanning]);
  const warning = (
    <div className="oqSeizure" role="note">
      <strong>Işığa duyarlılık uyarısı</strong>
      <p>
        Yayın hızla değişen siyah-beyaz desenler gösterir. Işığa duyarlı
        kişilerle paylaşmak için PQR dosyasını kullanabilirsin.
      </p>
      <button aria-pressed={config.fps <= 3} onClick={() => change({ fps: 3 })}>
        Düşük hız (3 kare/sn)
      </button>
    </div>
  );
  const controls = (
    <div className="oqSettings">
      {warning}
      <fieldset>
        <legend>Hızlı ayarlar</legend>
        <div>
          <button onClick={() => change(initial)}>Telefon</button>
          <button onClick={() => change(boardPreset)}>Akıllı tahta</button>
          <button
            aria-pressed={t.auto}
            onClick={() =>
              t.calibrate(
                Math.min(innerWidth, innerHeight * 0.88) * devicePixelRatio,
              )
            }
          >
            Otomatik hız
          </button>
        </div>
      </fieldset>
      <fieldset>
        <legend>Aynı anda göster</legend>
        <div>
          {([1, 2, 4] as const).map((lanes) => (
            <button
              key={lanes}
              aria-pressed={lanes === config.lanes}
              onClick={() => change({ lanes })}
            >
              {lanes} QR
            </button>
          ))}
        </div>
      </fieldset>
      <label>
        Yayın hızı <b>{config.fps} kare/sn</b>
        <input
          type="range"
          min="2"
          max="30"
          value={config.fps}
          onChange={(e) => change({ fps: +e.target.value })}
        />
      </label>
      <label>
        Veri yoğunluğu
        <select
          value={config.width}
          onChange={(e) => change({ width: +e.target.value })}
        >
          {density.map((n, i) => (
            <option key={n} value={n}>
              {densities[i]} · {payload({ ...config, width: n })} bayt
            </option>
          ))}
        </select>
      </label>
      <fieldset>
        <legend>Paket biçimi</legend>
        <div>
          <button
            aria-pressed={!config.binary}
            onClick={() => change({ binary: false })}
          >
            Uyumlu
          </button>
          <button
            aria-pressed={!!config.binary}
            onClick={() => change({ binary: true })}
          >
            Hızlı · +%33 veri
          </button>
        </div>
      </fieldset>
      <p>
        {config.binary
          ? "Hızlı mod için güncel web veya yerel EşitAI okuyucusu gerekir. Expo Go için Uyumlu seç."
          : "Uyumlu mod eski sürümlerde de okunur."}{" "}
        Yoğunluk veya biçim değişirse alıcılar baştan taramalı.
      </p>
    </div>
  );
  const transmitting = media && !t.received;
  return (
    <section className="optical">
      <div className="oqHead">
        <button onClick={back}>
          <ArrowLeft />
          Derslerim
        </button>
        <span>
          <WifiOff /> Çevrimdışı aktarım
        </span>
      </div>
      <h1>QR ile aktar</h1>
      <p>
        Bir ekrandan tüm sınıfa fotoğraf ve sesli video gönder. Almak için
        kameranı ekrana tut.
      </p>
      {t.error && (
        <p role="alert" className="oqError">
          {t.error}
        </p>
      )}
      {t.progress !== undefined ? (
        <div className="oqPanel">
          <h2>Dosya hazırlanıyor · %{Math.round(t.progress * 100)}</h2>
          <progress max={1} value={t.progress} />
          <button onClick={reset}>İptal</button>
        </div>
      ) : receiving ? (
        <div className="oqGrid">
          <div className="oqCamera">
            {t.scanning ? (
              <>
                <video ref={video} muted playsInline />
                <i />
                {starting && <span>Kamera açılıyor…</span>}
              </>
            ) : (
              <span>Tarama duraklatıldı</span>
            )}
          </div>
          <div className="oqPanel">
            <h2>Alınıyor · %{t.percent}</h2>
            <progress max={100} value={t.percent} />
            <p role="status">{t.status}</p>
            {t.metrics && <div className="oqInfo">{t.metrics}</div>}
            {t.reading && (
              <b>
                {t.reading.ext.toUpperCase()} · {bytes(t.reading.size)}
              </b>
            )}
            <p>{t.advice}</p>
            <button
              className="oqMain"
              onClick={t.scanning ? t.pauseScan : t.startScan}
            >
              {t.scanning ? "Duraklat" : "Taramaya devam et"}
            </button>
            <button onClick={reset}>Taramayı sıfırla</button>
          </div>
        </div>
      ) : media ? (
        <div className="oqGrid">
          {transmitting ? (
            <div className={"oqBoard" + (wide ? " oqWide" : "")}>
              <canvas ref={canvas} aria-label="Hareketli QR yayını" />
              <div>
                <button
                  aria-label={t.playing ? "Duraklat" : "Yayını sürdür"}
                  onClick={() => t.play(!t.playing)}
                >
                  {t.playing ? <Pause /> : <Play />}
                </button>
                <span>
                  {t.playing ? t.note : "Duraklatıldı"}{" "}
                  {t.head.fps && t.playing
                    ? " · " + t.head.fps + " kare/sn"
                    : ""}
                </span>
                <button
                  aria-label={wide ? "Küçült" : "Tahta görünümü"}
                  onClick={() => expand(!wide)}
                >
                  {wide ? <Minimize2 /> : <Expand />}
                </button>
              </div>
            </div>
          ) : (
            <div className="oqPreview">
              {mediaTypes[media.ext].startsWith("video") ? (
                <video controls playsInline src={media.url} />
              ) : (
                <img alt="Alınan fotoğraf" src={media.url} />
              )}
            </div>
          )}
          <div className="oqPanel">
            <h2>
              {t.received ? (
                <>
                  <CheckCircle2 /> Dosya doğrulandı
                </>
              ) : (
                <>
                  <Radio /> QR yayını
                </>
              )}
            </h2>
            <b>
              {media.ext.toUpperCase()} · {bytes(media.size)}
              {choice && choice.size > media.size
                ? " · %" +
                  Math.round((1 - media.size / choice.size) * 100) +
                  " küçüldü"
                : ""}
            </b>
            {t.received ? (
              <>
                <p>
                  SHA-256 eşleşti. Dosyayı kaydedebilir veya başka cihazlara
                  gönderebilirsin.
                </p>
                <a
                  className="oqMain"
                  download={"EsitAI-" + Date.now() + "." + media.ext}
                  href={media.url}
                >
                  <Download /> Dosyayı kaydet
                </a>
                {warning}
                <button onClick={t.rebroadcast}>
                  <Send /> {media.pqr ? "Yayını başlat" : "Yeniden yayınla"}
                </button>
              </>
            ) : (
              <>
                <div className="oqInfo">
                  İlk tur ≈ {eta(t.stats.seconds)} · {t.stats.packets} veri
                  paketi · Yayın {t.throughput}
                </div>
                {controls}
                <p>
                  Son öğrenci tamamlayana kadar açık tut. Alıcıların ilerlemesi
                  kendi ekranlarında görünür.
                </p>
              </>
            )}
            <button onClick={() => downloadPqr(media, config)}>
              <Download /> PQR indir
            </button>
            <button onClick={reset}>
              <X /> {t.received ? "Kapat" : "Yayını bitir"}
            </button>
          </div>
        </div>
      ) : (
        <div className="oqGrid">
          <div className="oqPanel">
            <div className="oqIcon">
              <Images />
            </div>
            <h2>Gönder</h2>
            <input
              ref={input}
              type="file"
              hidden
              accept="image/*,video/*,.pqr"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f && /\.pqr$/i.test(f.name)) {
                  void t.prepare(() => openPqr(f));
                } else if (f) {
                  choose(f);
                  setMode(0);
                }
                e.target.value = "";
              }}
            />
            {choice ? (
              <>
                <b>
                  {choice.name} · {bytes(choice.size)}
                </b>
                <fieldset>
                  <legend>Aktarım biçimi</legend>
                  <div>
                    {(choice.type.startsWith("video/")
                      ? [...modes, "Ders videosu"]
                      : modes
                    ).map((name, i) => (
                      <button
                        key={i}
                        aria-pressed={mode === i}
                        onClick={() => setMode(i as Mode | 3)}
                      >
                        {name}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <p>
                  {mode === 3
                    ? "Tahta ve slaytlar için 5 kare/sn ve tek kanallı ses kullanır. Hızlı hareketler kesik görünebilir. WebM desteklemeyen cihazlar için Sıkıştır seç."
                    : mode === 1
                      ? "Dosya içeriği aynen korunur."
                      : mode === 2
                        ? "Daha hızlı aktarım için çözünürlüğü düşürür. Video süresi ve ses korunur."
                        : "Dosya bu cihazda küçültülür. Alıcı sıkıştırılmış kopyayı alır."}
                </p>
                {controls}
                <button
                  className="oqMain"
                  onClick={() =>
                    void t.prepare((signal, progress) =>
                      webPrepare(choice, mode, signal, progress),
                    )
                  }
                >
                  <Radio /> Yayını başlat
                </button>
                <LoraSend file={choice} config={config} mode={mode} />
                <button onClick={reset}>Başka dosya seç</button>
              </>
            ) : (
              <>
                <p>
                  Fotoğraf veya sesli video seç. Yayın sırasında PQR indir ile
                  dosyayı ve ayarlarını saklayabilir, buradan tekrar
                  açabilirsin.
                </p>
                <button
                  className="oqMain"
                  onClick={() => input.current?.click()}
                >
                  <Film /> Fotoğraf, video veya PQR seç
                </button>
              </>
            )}
          </div>
          <div className="oqPanel oqReceive">
            <div className="oqIcon">
              <ScanLine />
            </div>
            <h2>Al</h2>
            <p>
              Yarım kalan aktarımı sürdürmek için aynı yayını tekrar tara.
              Paketler bu cihazda tutulur. Yeni bir dosya tarayınca önceki kayıt
              silinir.
            </p>
            <button
              className="oqMain"
              onClick={() => {
                choose(undefined);
                t.startScan();
              }}
            >
              <Camera /> Kamerayı aç
            </button>
          </div>
        </div>
      )}
      <div className="oqFoot">
        <p>
          <Users /> Ekranı gören herkes dosyayı alabilir.
        </p>
        <p>
          <ShieldCheck /> Medya bu cihazda işlenir.
        </p>
      </div>
    </section>
  );
}
