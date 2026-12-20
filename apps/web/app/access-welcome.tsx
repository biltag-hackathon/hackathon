"use client";
import { useEffect, useState } from "react";
import { Accessibility, Check, Sparkles } from "lucide-react";
import type { Study } from "@esitai/shared/src/use-study";
import {
  supportProfiles,
  toggleSupportNeed,
  type SupportNeed,
} from "@esitai/shared/src/support";
import { openEvent } from "./reader";

const welcomeKey = "esitai-erisim-karsilama";

/** İlk girişte ana sayfada çıkan, kapatılabilir erişilebilirlik ve kişisel kurulum önerisi. */
export default function AccessWelcome({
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
            hesap menüsünden, Erişilebilirlik’e basarak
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
