"use client";
import { useRef, useState } from "react";
import { CheckCircle2, RadioTower, Usb, X } from "lucide-react";

// Seçilen dosyayı USB kablosuyla bağlı LoRa verici karta (ESP32) yollar.
// Kart dosyayı LoRa ile yayınlar; aktarıcı üzerinden alıcıya atlayarak ulaşır.
// Protokol: donanim/lora-atlamali/main/main.cpp (DOSYA / HAZIR / ALINDI / ONAY satırları).

const MAX = 64 * 1024; // kartın bellek sınırı
const CHUNK = 200;

type SerialPortLike = {
  open(o: { baudRate: number }): Promise<void>;
  close(): Promise<void>;
  setSignals(s: {
    dataTerminalReady?: boolean;
    requestToSend?: boolean;
  }): Promise<void>;
  readable: ReadableStream<Uint8Array> | null;
  writable: WritableStream<Uint8Array> | null;
};
type SerialLike = { requestPort(): Promise<SerialPortLike> };
const serial = () =>
  (globalThis.navigator as (Navigator & { serial?: SerialLike }) | undefined)
    ?.serial;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const hex = (b: ArrayBuffer) =>
  Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, "0")).join(
    "",
  );

// Resim 64 KB'tan büyükse tarayıcıda küçültülür (en fazla 960 px, WebP).
async function fit(
  file: File,
): Promise<{ data: Uint8Array<ArrayBuffer>; name: string }> {
  if (file.size <= MAX)
    return { data: new Uint8Array(await file.arrayBuffer()), name: file.name };
  if (!file.type.startsWith("image/"))
    throw Error(
      "LoRa en fazla 64 KB taşır. Videolar QR ya da Wi-Fi ile gönderilmeli.",
    );
  const img = await createImageBitmap(file);
  for (const [side, q] of [
    [960, 0.7],
    [720, 0.6],
    [560, 0.5],
    [420, 0.45],
  ] as const) {
    const k = Math.min(1, side / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * k);
    c.height = Math.round(img.height * k);
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise<Blob | null>((r) =>
      c.toBlob(r, "image/webp", q),
    );
    if (blob && blob.size <= MAX)
      return {
        data: new Uint8Array(await blob.arrayBuffer()),
        name: file.name.replace(/\.[^.]+$/, "") + ".webp",
      };
  }
  throw Error("Resim 64 KB'a küçültülemedi.");
}

export function LoraSend({ file }: { file: File }) {
  const [state, setState] = useState<
    "idle" | "busy" | "live" | "done" | "error"
  >("idle");
  const [text, setText] = useState("");
  const [detail, setDetail] = useState("");
  const port = useRef<SerialPortLike | null>(null);
  const streams = useRef<{
    reader?: ReadableStreamDefaultReader<Uint8Array>;
    writer?: WritableStreamDefaultWriter<Uint8Array>;
  }>({});

  if (!serial()) {
    return (
      <p className="oqLoraNote">
        <Usb /> LoRa ile göndermek için bilgisayarda Chrome ya da Edge kullanın
        (USB seri port desteği gerekir).
      </p>
    );
  }

  async function stop() {
    const p = port.current;
    port.current = null;
    const { reader, writer } = streams.current;
    streams.current = {};
    try {
      await reader?.cancel();
      reader?.releaseLock();
    } catch {}
    try {
      writer?.releaseLock();
    } catch {}
    try {
      await p?.close();
    } catch {}
  }

  async function send() {
    setState("busy");
    setDetail("");
    try {
      const { data, name } = await fit(file);
      const safe = name.replace(/\s+/g, "_").slice(0, 40);
      const sha = hex(await crypto.subtle.digest("SHA-256", data));
      setText("Kart seçiliyor…");
      const p = await serial()!.requestPort();
      await p.open({ baudRate: 115200 });
      port.current = p;
      // ESP32 kartları DTR/RTS ile yeniden başlar: bırakıp açılmasını bekle
      await p.setSignals({ dataTerminalReady: false, requestToSend: false });
      const writer = p.writable!.getWriter();
      const reader = p.readable!.getReader();
      streams.current = { reader, writer };
      const decoder = new TextDecoder();
      let buffer = "";
      const lines: string[] = [];
      let closed = false;
      void (async () => {
        try {
          for (;;) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const parts = buffer.split("\n");
            buffer = parts.pop() ?? "";
            for (const l of parts) if (l.trim()) lines.push(l.trim());
          }
        } catch {}
        closed = true;
      })();
      const waitFor = async (prefix: string, ms: number) => {
        const end = Date.now() + ms;
        while (Date.now() < end && !closed) {
          const i = lines.findIndex(
            (l) => l.startsWith(prefix) || l.startsWith("HATA"),
          );
          if (i >= 0) {
            const l = lines.splice(0, i + 1).pop()!;
            if (l.startsWith("HATA")) throw Error("Kart: " + l);
            return l;
          }
          await sleep(50);
        }
        throw Error("Kart yanıt vermedi. Verici yazılımı yüklü mü?");
      };

      setText("Kart hazırlanıyor…");
      await sleep(1800);
      lines.length = 0;
      await writer.write(
        new TextEncoder().encode(`DOSYA ${data.length} ${safe}\n`),
      );
      await waitFor("HAZIR", 5000);
      for (let i = 0; i < data.length; i += 1024) {
        await writer.write(data.subarray(i, i + 1024));
        setText(
          `Karta yükleniyor… %${Math.round(((i + 1024) / data.length) * 100)}`,
        );
      }
      const ok = await waitFor("ALINDI", 20000);
      if (!ok.includes(sha))
        throw Error("Karta giden dosyanın parmak izi eşleşmedi.");

      const parts = Math.ceil(data.length / CHUNK);
      const seconds = Math.round((data.length / 600) * 2);
      setState("live");
      setText(
        `LoRa yayını sürüyor: ${safe}, ${Math.round(data.length / 1024)} KB, ${parts} parça`,
      );
      setDetail(`Aktarıcı üzerinden tahmini süre ~${seconds} sn`);
      for (;;) {
        const line = await waitFor("", 30 * 60 * 1000);
        if (line.startsWith("VERICI")) {
          const m = /tur=(\d+) parca=(\d+)\/(\d+)/.exec(line);
          if (m) setDetail(`Tur ${m[1]} · parça ${m[2]}/${m[3]}`);
        } else if (line.startsWith("ONAY")) {
          setState("done");
          setText(
            "Teslim edildi: alıcı dosyayı aldı ve parmak izini doğruladı.",
          );
          setDetail(line.replace(/^ONAY\s*/, ""));
          break;
        } else if (line.startsWith("BITTI")) {
          throw Error(
            "Alıcıdan onay gelmedi; yayın durdu. Alıcı ve aktarıcı açık mı?",
          );
        }
      }
      await stop();
    } catch (e) {
      await stop();
      if ((e as Error).name === "NotFoundError") {
        setState("idle");
        return;
      }
      setState("error");
      setText((e as Error).message);
    }
  }

  return (
    <div className="oqLora" aria-live="polite">
      {state === "idle" || state === "error" ? (
        <button onClick={() => void send()}>
          <RadioTower /> LoRa ile gönder (USB'deki verici kart)
        </button>
      ) : (
        <button onClick={() => void stop().then(() => setState("idle"))}>
          <X /> {state === "done" ? "Kapat" : "Durdur"}
        </button>
      )}
      {text && (
        <p className={state === "error" ? "oqLoraError" : undefined}>
          {state === "done" && <CheckCircle2 />} {text}
        </p>
      )}
      {detail && <small>{detail}</small>}
    </div>
  );
}
