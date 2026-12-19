"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Hand, ListOrdered, Volume2, X, Square } from "lucide-react";
import { simplify } from "@esitai/shared/src/easy-read";
import { speaker } from "./reader";
import { TidPlayer } from "./tid-player";
import { openAccessEvent, type AccessTab } from "./access-events";

/*
 * Erişim asistanı: Öğrenci sayfadaki bir metni seçince küçük bir araç çubuğu
 * çıkar. Seçilen metin sağdaki panelde gerçek Türk İşaret Dili videolarıyla anlatılır,
 * sesli okunur ya da kısa satırlara bölünür. Alt+S seçili metinle paneli açar.
 */
type Tab = AccessTab;
const tabs: [Tab, string, typeof Hand][] = [
  ["sign", "İşaretle anlat", Hand],
  ["speak", "Sesli oku", Volume2],
  ["simple", "Kolay dil", ListOrdered],
];

function selectedText() {
  const s = window.getSelection();
  if (!s || s.isCollapsed || !s.rangeCount) return null;
  const text = s.toString().replace(/\s+/g, " ").trim();
  if (text.length < 2 || text.length > 5000) return null;
  const node = s.getRangeAt(0).commonAncestorContainer;
  const el = node instanceof Element ? node : node.parentElement;
  if (!el?.closest("#icerik") || el.closest(".accessPanel, input, textarea"))
    return null;
  return { text, rect: s.getRangeAt(0).getBoundingClientRect() };
}

export function AccessPanel({ preferSign }: { preferSign: boolean }) {
  const [pick, setPick] = useState<{ text: string; rect: DOMRect } | null>(null);
  const [open, setOpen] = useState<{ text: string; tab: Tab } | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  const show = useCallback((text: string, tab: Tab) => {
    speaker.stop();
    setSpeaking(false);
    setOpen({ text, tab });
    setPick(null);
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setPick(selectedText()), 180);
    };
    const keys = (e: KeyboardEvent) => {
      if (e.altKey && e.code === "KeyS") {
        const s = selectedText();
        if (s) {
          e.preventDefault();
          show(s.text, preferSign ? "sign" : "speak");
        }
      }
    };
    // Başka bir yerden (ör. ders panelindeki düğme) metni işaret diliyle açtır
    const external = (e: Event) => {
      const d = (e as CustomEvent<{ text: string; tab?: Tab }>).detail;
      if (d?.text?.trim()) show(d.text.replace(/\s+/g, " ").trim(), d.tab ?? "sign");
    };
    window.addEventListener(openAccessEvent, external);
    document.addEventListener("selectionchange", update);
    // Panel sonradan yüklenir: yüklenmeden önce seçilmiş metin varsa hemen göster
    update();
    document.addEventListener("keydown", keys);
    return () => {
      clearTimeout(timer);
      window.removeEventListener(openAccessEvent, external);
      document.removeEventListener("selectionchange", update);
      document.removeEventListener("keydown", keys);
    };
  }, [show, preferSign]);

  useEffect(() => {
    if (open) heading.current?.focus();
  }, [open?.text]);

  useEffect(() => () => speaker.stop(), []);

  const lines = useMemo(() => (open ? simplify(open.text) : []), [open?.text]);

  const close = () => {
    speaker.stop();
    setSpeaking(false);
    setOpen(null);
  };
  const speak = (text: string) => {
    speaker.stop();
    setSpeaking(true);
    speaker.say(text, "tr-TR", 0.95, () => setSpeaking(false), () => setSpeaking(false));
  };

  return (
    <>
      {pick && !open && (
        <div
          className="selectionTools"
          role="toolbar"
          aria-label="Seçilen metin için erişim araçları"
          style={{
            top: Math.max(8, pick.rect.top - 58),
            left: Math.min(
              Math.max(8, pick.rect.left + pick.rect.width / 2 - 170),
              window.innerWidth - 348,
            ),
          }}
          onMouseDown={(e) => e.preventDefault()}
        >
          {tabs.map(([id, label, Icon]) => (
            <button key={id} onClick={() => show(pick.text, id)}>
              <Icon aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      )}
      {open && (
        <aside
          className="accessPanel"
          aria-labelledby="access-panel-title"
          onKeyDown={(e) => e.key === "Escape" && close()}
        >
          <div className="accessPanelTop">
            <h2 id="access-panel-title" tabIndex={-1} ref={heading}>
              Erişim asistanı
            </h2>
            <button aria-label="Paneli kapat" onClick={close}>
              <X />
            </button>
          </div>
          <blockquote>{open.text}</blockquote>
          <div className="accessTabs" role="group" aria-label="Anlatım biçimi">
            {tabs.map(([id, label, Icon]) => (
              <button
                key={id}
                aria-pressed={open.tab === id}
                onClick={() => setOpen({ ...open, tab: id })}
              >
                <Icon aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
          {open.tab === "sign" && <TidPlayer text={open.text} />}
          {open.tab === "speak" && (
            <div className="accessSpeak">
              <button className="accessMain" onClick={() => (speaking ? (speaker.stop(), setSpeaking(false)) : speak(open.text))}>
                {speaking ? <Square aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
                {speaking ? "Durdur" : "Seçilen metni oku"}
              </button>
              <p className="accessNote">
                Ses bu cihazdaki Türkçe sesle okunur. Ses yoksa cihazın ayarlarından Türkçe ses
                ekleyebilirsin.
              </p>
            </div>
          )}
          {open.tab === "simple" && (
            <ol className="accessSimple">
              {lines.map((line, i) => (
                <li key={i}>
                  <span>{line}</span>
                  <button aria-label={"Satır " + (i + 1) + " oku"} onClick={() => speak(line)}>
                    <Volume2 aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ol>
          )}
        </aside>
      )}
    </>
  );
}
