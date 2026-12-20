"use client";
import { lazy, Suspense, useEffect, useState } from "react";
import { Accessibility } from "lucide-react";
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
  button = true,
}: {
  m: Study;
  activeNeeds?: SupportNeed[];
  onSelectNeeds?: (needs: SupportNeed[]) => void;
  /** False when the settings open from another control (the account menu). */
  button?: boolean;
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
      {button && (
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
      )}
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
