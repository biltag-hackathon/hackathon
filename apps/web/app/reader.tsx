"use client";
import { lazy, Suspense, useEffect, useState } from "react";
import {
  Accessibility,
  Volume2,
  Square,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { Speaker, Study } from "@esitai/shared/src/use-study";
import type { SupportNeed } from "@esitai/shared/src/support";

// Kesir okunuşu ("3/8" -> "sekizde üç") ilk sesli okumada yüklenir
let mathSpeech: ((text: string) => string) | undefined;

export const speaker: Speaker = {
  stop() {
    window.speechSynthesis?.cancel();
  },
  say(text, lang, rate, end, fail) {
    if (lang.startsWith("tr") && !mathSpeech) {
      void import("@esitai/shared/src/fraction-speech")
        .then((m) => (mathSpeech = m.speakableMath))
        .catch(() => (mathSpeech = (t) => t))
        .then(() => speaker.say(text, lang, rate, end, fail));
      return;
    }
    const synth = window.speechSynthesis;
    if (!synth) return fail();
    const voice = synth
      .getVoices()
      .find((v) => v.localService && v.lang.slice(0, 2) === lang.slice(0, 2));
    if (!voice && !navigator.onLine) return fail();
    const u = new SpeechSynthesisUtterance(
      lang.startsWith("tr") && mathSpeech ? mathSpeech(text) : text,
    );
    if (voice) u.voice = voice;
    u.lang = lang;
    u.rate = rate;
    u.onend = end;
    u.onerror = fail;
    synth.speak(u);
  },
};
export const openEvent = "esitai:erisilebilirlik";

// Ayar penceresi yalnız açılınca yüklenir
const ReaderDialog = lazy(() => import("./reader-dialog"));

export function ReaderSettings({
  m,
  activeNeeds = [],
  onSelectNeeds,
}: {
  m: Study;
  activeNeeds?: SupportNeed[];
  onSelectNeeds?: (needs: SupportNeed[]) => void;
}) {
  const [open, show] = useState(false);
  useEffect(() => {
    const openSettings = () => {
      m.sound.stop();
      show(true);
    };
    window.addEventListener(openEvent, openSettings);
    return () => window.removeEventListener(openEvent, openSettings);
  }, [m.sound]);
  return (
    <>
      <button
        className="size a11yButton"
        aria-label="Erişilebilirlik"
        title="Erişilebilirlik"
        aria-haspopup="dialog"
        onClick={() => {
          m.sound.stop();
          show(true);
        }}
      >
        <Accessibility />
        <span className="a11yLabel" aria-hidden="true">
          Erişilebilirlik
        </span>
      </button>
      {open && (
        <Suspense fallback={null}>
          <ReaderDialog
            m={m}
            activeNeeds={activeNeeds}
            onSelectNeeds={onSelectNeeds}
            onClose={() => show(false)}
          />
        </Suspense>
      )}
    </>
  );
}
export function Guide({
  m,
  answer,
}: {
  m: Study;
  answer: (i: number) => void;
}) {
  const [transcript, setTranscript] = useState(false);
  const { sound, t, lines, r } = m;
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        !e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.repeat ||
        e.isComposing ||
        document.querySelector("dialog[open]") ||
        (e.target instanceof HTMLElement &&
          e.target.closest("input,textarea,select,[contenteditable=true]"))
      )
        return;
      if (e.code === "KeyL") sound.playing ? sound.stop() : sound.play();
      else if (e.code === "Enter") m.forward();
      else if (/^Digit[1-3]$/.test(e.code)) answer(Number(e.code.at(-1)) - 1);
      else return;
      e.preventDefault();
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [m, sound, answer]);
  useEffect(() => {
    const stop = () => {
      if (document.hidden) sound.stop();
    };
    document.addEventListener("visibilitychange", stop);
    return () => document.removeEventListener("visibilitychange", stop);
  }, [sound.stop]);
  return (
    <div className="readerGuide">
      <div>
        <button
          aria-keyshortcuts="Alt+l"
          onClick={() => (sound.playing ? sound.stop() : sound.play())}
        >
          {sound.playing ? (
            <>
              <Square />
              {t("Durdur", "Stop")}
            </>
          ) : (
            <>
              <Volume2 />
              {t("Sesli oku", "Read aloud")}
            </>
          )}
        </button>
        {sound.playing && (
          <>
            <button
              disabled={!sound.position}
              aria-label={t("Önceki cümle", "Previous sentence")}
              onClick={() => sound.play(sound.position - 1)}
            >
              <ChevronLeft />
            </button>
            <button
              disabled={sound.position === lines.length - 1}
              aria-label={t("Sonraki cümle", "Next sentence")}
              onClick={() => sound.play(sound.position + 1)}
            >
              <ChevronRight />
            </button>
          </>
        )}
      </div>
      {sound.playing && r.captions && (
        <div className="readerCaption">
          <small>
            {sound.position + 1} / {lines.length}
          </small>
          {lines[sound.position]}
        </div>
      )}
      {sound.failed && (
        <div role="status">
          {t(
            "Ses açılamadı. Cihazındaki dil sesini kontrol et.",
            "Audio unavailable. Check your installed voices.",
          )}
        </div>
      )}
      <details onToggle={(e) => setTranscript(e.currentTarget.open)}>
        <summary>{t("Anlatım metni", "Transcript")}</summary>
        {transcript && (
          <ol>
            {lines.map((line, i) => (
              <li
                key={i}
                aria-current={sound.position === i ? "step" : undefined}
              >
                {line}
              </li>
            ))}
          </ol>
        )}
      </details>
    </div>
  );
}
