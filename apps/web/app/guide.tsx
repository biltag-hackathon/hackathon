"use client";
import { useEffect, useState } from "react";
import { Volume2, Square, ChevronLeft, ChevronRight } from "lucide-react";
import type { Study } from "@esitai/shared/src/use-study";

export default function Guide({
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
