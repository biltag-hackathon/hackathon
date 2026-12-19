"use client";
import { useEffect, useRef, useState } from "react";
import {
  Accessibility,
  Check,
  X,
  Volume2,
  Square,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import type { Speaker, Study } from "@esitai/shared/src/use-study";
import {
  supportProfiles,
  toggleSupportNeed,
  type SupportNeed,
} from "@esitai/shared/src/support";

export const speaker: Speaker = {
  stop() {
    window.speechSynthesis?.cancel();
  },
  say(text, lang, rate, end, fail) {
    const synth = window.speechSynthesis;
    if (!synth) return fail();
    const voice = synth
      .getVoices()
      .find((v) => v.localService && v.lang.slice(0, 2) === lang.slice(0, 2));
    if (!voice && !navigator.onLine) return fail();
    const u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.lang = lang;
    u.rate = rate;
    u.onend = end;
    u.onerror = fail;
    synth.speak(u);
  },
};
const openEvent = "esitai:erisilebilirlik";
const welcomeKey = "esitai-erisim-karsilama";

/** İlk girişte ana sayfada çıkan, kapatılabilir erişilebilirlik ve kişisel kurulum önerisi. */
export function AccessWelcome({
  activeNeeds = [],
  onSelectNeeds,
  onPersonalize,
}: {
  m: Study;
  activeNeeds?: SupportNeed[];
  onSelectNeeds?: (needs: SupportNeed[]) => void;
  onPersonalize?: () => void;
}) {
  const [hidden, hide] = useState(true);
  useEffect(() => {
    hide(localStorage.getItem(welcomeKey) === "1");
  }, []);
  if (hidden) return null;
  const close = () => {
    localStorage.setItem(welcomeKey, "1");
    hide(true);
  };
  const quickProfiles = supportProfiles.filter((p) => p.id !== "none");
  return (
    <section className="accessWelcome" aria-labelledby="access-welcome">
      <span className="accessIcon" aria-hidden="true">
        <Accessibility />
      </span>
      <div className="accessBody">
        <div className="accessHead">
          <h2 id="access-welcome">Sana nasıl kolaylık sağlayalım?</h2>
          <p>
            Destek profilini seç — arayüz anında uyarlansın (sağ üstteki
            Erişilebilirlik düğmesinden
            {onPersonalize ? " veya Profilim’den" : ""} her zaman
            değiştirebilirsin).
          </p>
        </div>
        <div className="accessQuick">
          {quickProfiles.map((p) => {
            const on = activeNeeds.includes(p.id);
            return (
              <button
                type="button"
                key={p.id}
                aria-label={p.shortTitle + " seçeneği"}
                title={p.title}
                aria-pressed={on}
                onClick={() =>
                  onSelectNeeds?.(toggleSupportNeed(activeNeeds, p.id))
                }
              >
                {p.shortTitle}
                <span aria-hidden="true">{on && <Check />}</span>
              </button>
            );
          })}
          {onPersonalize && (
            <button
              type="button"
              className="accessSetup"
              onClick={onPersonalize}
            >
              <Sparkles />
              Kişisel ortamını kur
            </button>
          )}
          <button
            type="button"
            className="accessMore"
            onClick={() => window.dispatchEvent(new Event(openEvent))}
          >
            Tüm ayarlar
          </button>
        </div>
      </div>
      <button type="button" className="accessClose" onClick={close}>
        Anladım
      </button>
    </section>
  );
}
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
  const dialog = useRef<HTMLDialogElement>(null);
  const { r, t } = m;
  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);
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
        <dialog
          ref={dialog}
          aria-labelledby="reader-heading"
          className="readerSettings"
          onClose={() => show(false)}
        >
          <div className="readerTop">
            <h2 id="reader-heading">Erişilebilirlik</h2>
            <button aria-label="Kapat" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          <div lang={r.language} className="readerBody">
            <p>
              {t(
                "Bu ayarlar kesir dersleri ve testlerinde birlikte kullanılabilir.",
                "Use these settings together in fraction lessons and quizzes.",
              )}
            </p>
            <fieldset>
              <legend>{t("Ders dili", "Lesson language")}</legend>
              <div className="readerLanguages">
                {(["tr", "en"] as const).map((k) => (
                  <button
                    key={k}
                    lang={k}
                    aria-pressed={r.language === k}
                    onClick={() => m.language(k)}
                  >
                    {k === "en" ? "English" : "Türkçe"}
                    {r.language === k && <Check />}
                  </button>
                ))}
              </div>
            </fieldset>
            {onSelectNeeds && (
              <fieldset className="readerPresets">
                <legend>
                  {t(
                    "Destek profili (tek tıkla uyarla)",
                    "Support profile (one-tap preset)",
                  )}
                </legend>
                <div className="readerPresetGrid">
                  {supportProfiles.map((p) => {
                    const on = activeNeeds.includes(p.id);
                    return (
                      <button
                        type="button"
                        key={p.id}
                        aria-pressed={on}
                        onClick={() =>
                          onSelectNeeds(toggleSupportNeed(activeNeeds, p.id))
                        }
                      >
                        {p.shortTitle}
                        {on && <Check />}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}
            <div className="readerFlags">
              {m.choices.map((c) => (
                <button
                  key={c.id}
                  role="switch"
                  aria-checked={c.enabled}
                  onClick={() => m.toggle(c.id)}
                >
                  {c.label}
                  <span aria-hidden="true">{c.enabled && <Check />}</span>
                </button>
              ))}
            </div>
            <p className="readerSample">{m.l.intro}</p>
            <details>
              <summary>
                {t("Klavye ve sesli kontrol", "Keyboard and voice control")}
              </summary>
              <p>
                {t(
                  "Tab ile gezin, Enter ile seçin. Testte Alt + 1, 2 veya 3 yanıt verir. Alt + Enter ilerler, Alt + L okur veya durdurur. Cihazınızın sesle denetim özelliğinde görünen düğme adını söyleyin.",
                  "Use Tab to navigate and Enter to select. Alt + 1, 2 or 3 answers a quiz. Alt + Enter continues. Alt + L reads or stops. Use visible button names with your device’s voice controls.",
                )}
              </p>
            </details>
            <div className="readerFoot">
              <button onClick={m.reset}>{t("Varsayılana dön", "Reset")}</button>
              <button
                className="primary"
                onClick={() => dialog.current?.close()}
              >
                {t("Tamam", "Done")}
              </button>
            </div>
          </div>
        </dialog>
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
