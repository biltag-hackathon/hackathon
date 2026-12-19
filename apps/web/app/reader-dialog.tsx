"use client";
import { useEffect, useRef } from "react";
import { Check, X } from "lucide-react";
import type { Study } from "@esitai/shared/src/use-study";
import {
  supportProfiles,
  toggleSupportNeed,
  type SupportNeed,
} from "@esitai/shared/src/support";

/** Erişilebilirlik ayar penceresi (yalnız açılınca yüklenir). */
export default function ReaderDialog({
  m,
  activeNeeds = [],
  onSelectNeeds,
  onClose,
}: {
  m: Study;
  activeNeeds?: SupportNeed[];
  onSelectNeeds?: (needs: SupportNeed[]) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { r, t } = m;
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="reader-heading"
      className="readerSettings"
      onClose={onClose}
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
              "Tab ile gezin, Enter ile seçin. Testte Alt + 1, 2 veya 3 yanıt verir. Alt + Enter ilerler, Alt + L okur veya durdurur. Alt + M sesli komutu açar: “sıradaki”, “tekrar oku”, “cevap B”, “işaret dili”, “yardım” diyebilirsin. Bir metni seçip Alt + S ile işaret dili, sesli okuma ve kolay dil panelini açabilirsin.",
              "Use Tab to navigate and Enter to select. Alt + 1, 2 or 3 answers a quiz. Alt + Enter continues. Alt + L reads or stops. Alt + M turns on voice commands (Turkish). Select text and press Alt + S for sign language, reading aloud and easy reading.",
            )}
          </p>
        </details>
        <div className="readerFoot">
          <button onClick={m.reset}>{t("Varsayılana dön", "Reset")}</button>
          <button className="primary" onClick={() => dialog.current?.close()}>
            {t("Tamam", "Done")}
          </button>
        </div>
      </div>
    </dialog>
  );
}
