"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { parseCommand, voiceHelp, type VoiceCommand } from "@esitai/shared/src/voice-commands";
import { speaker } from "./reader";
import { openAccessPanel } from "./access-events";

/*
 * Sesli komut: Görme engelli ya da elini kullanamayan öğrenci dersi ve testi
 * sesle yönetir. Varsayılan olarak kapalıdır; ilk açılışta, Chrome'un ses
 * tanımasının sesi Google'a gönderdiği söylenip onay alınır. Alt+M aç/kapat.
 * Her komut sesli olarak onaylanır.
 */

type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  abort(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> & { length: number } }) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
};

const consentKey = "esitai-sesli-komut-onay";
const letters = "ABC";

function recognitionClass(): (new () => Recognition) | undefined {
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition ?? w.webkitSpeechRecognition) as (new () => Recognition) | undefined;
}

const visible = (el: Element) => {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0;
};
const label = (el: Element) =>
  (el.getAttribute("aria-label") || (el as HTMLElement).innerText || "").replace(/\s+/g, " ").trim();

function button(names: string[], root: ParentNode = document): HTMLButtonElement | undefined {
  const all = [...root.querySelectorAll("button")] as HTMLButtonElement[];
  for (const name of names) {
    const b = all.find((x) => !x.disabled && visible(x) && label(x) === name);
    if (b) return b;
  }
  return undefined;
}

/** Görünen metin: ekranda gizli okunuşlar yerine görünen kesir alınır, seslendirme okunuşu kendisi üretir. */
function readable(el: Element): string {
  const copy = el.cloneNode(true) as Element;
  copy.querySelectorAll(".srOnly, svg, kbd").forEach((x) => x.remove());
  return (copy.textContent ?? "").replace(/\s+/g, " ").trim();
}

function articleText(): string {
  const article = document.querySelector("#icerik article");
  if (!article) {
    const heads = [...document.querySelectorAll("#icerik h1, #icerik h2")].map(label);
    return heads.slice(0, 6).join(". ");
  }
  const parts: string[] = [];
  article.querySelectorAll("h1, p, figcaption strong, button.option").forEach((el) => {
    if (!visible(el) || el.closest(".signLesson, .readerSteps, [role=status]")) return;
    let text = readable(el);
    if (!text) return;
    if (el.matches(".eyebrow"))
      text = text.replace(/0*(\d+)\s*\/\s*0*(\d+)/, "$1, toplam $2").replace(/\b0+(\d)/, "$1");
    if (el.matches("button.option")) {
      const letter = el.querySelector("span")?.textContent ?? "";
      parts.push(`${letter} şıkkı: ${text.replace(/^[ABC]\s*/, "")}`);
    } else parts.push(text);
  });
  return parts.join(". ");
}

export function VoiceControl() {
  const [on, setOn] = useState(false);
  const [asking, setAsking] = useState(false);
  const [status, setStatus] = useState("");
  const [heard, setHeard] = useState("");
  const rec = useRef<Recognition | null>(null);
  const active = useRef(false);
  const talking = useRef(false);

  const listen = useCallback(() => {
    if (!active.current || talking.current || !rec.current) return;
    try {
      rec.current.start();
    } catch {
      /* zaten dinliyor */
    }
  }, []);

  // Konuşurken mikrofonu kapat: uygulama kendi sesini komut sanmasın
  const say = useCallback(
    (text: string) => {
      talking.current = true;
      rec.current?.abort();
      speaker.stop();
      const done = () => {
        talking.current = false;
        listen();
      };
      speaker.say(text, "tr-TR", 1, done, done);
    },
    [listen],
  );

  const run = useCallback(
    (cmd: VoiceCommand) => {
      const main = document.querySelector("#icerik") ?? document;
      switch (cmd.type) {
        case "next": {
          const b =
            (main.querySelector('[aria-keyshortcuts="Alt+Enter"]:not([disabled])') as HTMLButtonElement | null) ??
            button(["Devam et", "Derse başla", "Teste başla", "Teste devam et", "Sonraki soru", "Sonucu gör"], main);
          if (!b) return say("Şu an ilerleyecek bir adım yok.");
          b.click();
          setStatus("İlerlendi");
          setTimeout(() => say(articleText() || "İlerlendi."), 450);
          return;
        }
        case "back": {
          const b = button(["Önceki adım", "Derslerim"], main) ?? button(["Derslerim"]);
          if (!b) return say("Geri gidilecek bir yer yok.");
          b.click();
          setStatus("Geri gidildi");
          setTimeout(() => say(articleText() || "Geri gidildi."), 450);
          return;
        }
        case "answer": {
          const b = main.querySelector(
            `button.option[aria-keyshortcuts="Alt+${cmd.index + 1}"]`,
          ) as HTMLButtonElement | null;
          if (!b) return say("Şu an cevaplanacak bir soru yok.");
          if (b.disabled) return say("Bu soru zaten cevaplandı. Sıradaki diyebilirsin.");
          b.click();
          setStatus(`${letters[cmd.index]} şıkkı seçildi`);
          setTimeout(() => {
            const feedback = main.querySelector("article [role=status] p");
            const text = feedback ? readable(feedback) : "";
            say(`${letters[cmd.index]} şıkkını seçtin. ${text}`);
          }, 450);
          return;
        }
        case "read":
          setStatus("Okunuyor");
          return say(articleText() || "Bu ekranda okunacak metin bulamadım.");
        case "stop":
          speaker.stop();
          setStatus("Durduruldu");
          return;
        case "sign": {
          const text = articleText();
          if (!text) return say("İşaret diliyle gösterilecek metin yok.");
          openAccessPanel(text, "sign");
          setStatus("İşaret dili açıldı");
          return;
        }
        case "help":
          setStatus("Komutlar okunuyor");
          return say(voiceHelp);
        case "off":
          return stop("Sesli komut kapatıldı.");
        case "go": {
          const b = button([cmd.target], document.querySelector("nav") ?? document);
          if (!b) return say(`${cmd.target} bu hesapta yok.`);
          b.click();
          setStatus(cmd.target + " açıldı");
          return say(cmd.target + " açıldı.");
        }
      }
    },
    [say],
  );

  const stop = useCallback((message?: string) => {
    active.current = false;
    rec.current?.abort();
    rec.current = null;
    setOn(false);
    setStatus("");
    if (message) speaker.say(message, "tr-TR", 1, () => undefined, () => undefined);
  }, []);

  const start = useCallback(() => {
    const Klass = recognitionClass();
    if (!Klass) {
      setOn(false);
      setStatus("Bu tarayıcı sesli komutu desteklemiyor. Chrome ya da Edge kullan.");
      return;
    }
    const r = new Klass();
    r.lang = "tr-TR";
    r.continuous = true;
    r.interimResults = false;
    r.onresult = (e) => {
      const last = e.results[e.results.length - 1];
      const text = last?.[0]?.transcript ?? "";
      setHeard(text.trim());
      const cmd = parseCommand(text);
      if (cmd) run(cmd);
      else setStatus("Anlaşılamadı, “yardım” diyebilirsin");
    };
    r.onend = () => listen();
    r.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        stop();
        setStatus("Mikrofon izni verilmedi. Tarayıcı ayarlarından mikrofona izin ver.");
      } else if (e.error === "network") {
        setStatus("Ses tanıma için internet gerekiyor.");
      }
    };
    rec.current = r;
    active.current = true;
    setOn(true);
    say("Sesli komut açık. Komutları duymak için yardım de.");
  }, [listen, run, say, stop]);

  const toggle = useCallback(() => {
    if (active.current) return stop("Sesli komut kapatıldı.");
    if (localStorage.getItem(consentKey) !== "1") return setAsking(true);
    start();
  }, [start, stop]);

  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      if (e.altKey && e.code === "KeyM") {
        e.preventDefault();
        toggle();
      }
    };
    document.addEventListener("keydown", keys);
    return () => document.removeEventListener("keydown", keys);
  }, [toggle]);

  useEffect(() => () => stop(), [stop]);

  // Sayfa yüklenirken basılan Alt+M kaybolmasın
  useEffect(() => {
    const w = window as { esitaiVoicePending?: boolean };
    if (w.esitaiVoicePending) {
      w.esitaiVoicePending = false;
      toggle();
    }
  }, [toggle]);

  return (
    <>
      <button
        type="button"
        className="voiceButton"
        aria-pressed={on}
        aria-label="Sesli komut"
        aria-keyshortcuts="Alt+M"
        title="Sesli komut (Alt+M)"
        onClick={toggle}
      >
        {on ? <Mic aria-hidden="true" /> : <MicOff aria-hidden="true" />}
        <span aria-hidden="true">Sesli komut</span>
      </button>
      {(on || status) && (
        <div className="voiceStatus" role="status" aria-live="polite">
          {on && <strong>Dinliyorum…</strong>}
          {heard && on && <span>Duyulan: “{heard}”</span>}
          {status && <span>{status}</span>}
        </div>
      )}
      {asking && (
        <div
          className="voiceConsent"
          role="dialog"
          aria-modal="true"
          aria-labelledby="voice-consent-title"
          onKeyDown={(e) => e.key === "Escape" && setAsking(false)}
        >
          <div>
            <h2 id="voice-consent-title">Sesli komutu aç</h2>
            <p>
              Dersi ve testi “sıradaki”, “tekrar oku”, “cevap B” gibi komutlarla yönetebilirsin.
              Her komutu sesli olarak onaylarız.
            </p>
            <p>
              <strong>Bilmen gereken:</strong> Ses tanıma tarayıcının hizmetiyle yapılır; Chrome’da
              söylediklerin tanınmak için Google’a gönderilir ve internet gerekir. Mikrofon izni
              istenecek. İstediğin zaman Alt+M ya da “mikrofonu kapat” diyerek kapatabilirsin.
            </p>
            <div className="voiceConsentActions">
              <button
                type="button"
                className="primary"
                autoFocus
                onClick={() => {
                  localStorage.setItem(consentKey, "1");
                  setAsking(false);
                  start();
                }}
              >
                Anladım, aç
              </button>
              <button type="button" onClick={() => setAsking(false)}>
                Vazgeç
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
