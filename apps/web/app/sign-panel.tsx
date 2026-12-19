"use client";
import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Hand,
  Pause,
  Play,
  SlidersHorizontal,
  Subtitles,
  Video,
} from "lucide-react";
import { openAccessPanel } from "./access-events";
import {
  signById,
  signLibrary,
  signsForLesson,
  signsForQuiz,
  signsForText,
  type SignCue,
  type SignId,
} from "@esitai/shared/src/sign-language";

const img = (svg: string) => "data:image/svg+xml," + encodeURIComponent(svg);

export function SignHomeBanner({ onEdit }: { onEdit: () => void }) {
  const [glossary, setGlossary] = useState(false);
  const [selected, setSelected] = useState<SignId>("merhaba");
  const active = signById(selected);
  return (
    <section className="signBanner" aria-labelledby="sign-banner-title">
      <div className="signBannerTop">
        <span className="signBadgeIcon" aria-hidden="true">
          <Hand />
        </span>
        <div className="signBannerText">
          <h2 id="sign-banner-title">
            İşaret dili (TİD) ve canlı altyazı modu aktif
          </h2>
          <p>
            Derslerde ve testlerde el işaretleri rehberi, senkronize altyazı
            akışı ve ses gerektirmeyen görsel bildirimler gösterilir.
          </p>
        </div>
        <div className="signBannerActions">
          <button
            type="button"
            className="signActionMain"
            aria-expanded={glossary}
            onClick={() => setGlossary(!glossary)}
          >
            <Hand />
            {glossary ? "Sözlüğü kapat" : "TİD el işaretleri"}
          </button>
          <button type="button" className="signActionSub" onClick={onEdit}>
            <SlidersHorizontal />
            Destek profili
          </button>
        </div>
      </div>
      {glossary && (
        <div className="signGlossary">
          <div className="signFocusCard" role="status">
            <img src={img(active.svg)} alt="" />
            <div>
              <span className="signPill">SEÇİLİ İŞARET · TİD</span>
              <h3>{active.label}</h3>
              <p>{active.motion}</p>
            </div>
          </div>
          <div className="signGrid">
            {signLibrary.map((cue) => (
              <button
                type="button"
                key={cue.id}
                className="signCard"
                aria-pressed={selected === cue.id}
                onClick={() => setSelected(cue.id)}
              >
                <img src={img(cue.svg)} alt="" />
                <strong>{cue.label}</strong>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export function SignLessonPanel({
  lines,
  en = false,
  lessonIndex,
  quizState,
  textHint,
}: {
  lines: string[];
  en?: boolean;
  lessonIndex?: number;
  quizState?: { answered: boolean; correct: boolean };
  textHint?: string;
}) {
  const safeLines = lines.filter((x) => x.trim().length > 0);
  const [idx, setIdx] = useState(0);
  const [auto, setAuto] = useState(false);
  const [picked, setPicked] = useState<SignId | null>(null);

  const lineKey = safeLines.join("|");
  useEffect(() => {
    setIdx(0);
    setAuto(false);
  }, [lineKey]);

  useEffect(() => {
    if (!auto || safeLines.length <= 1) return;
    const timer = setInterval(() => {
      setIdx((current) => {
        if (current + 1 >= safeLines.length) {
          setAuto(false);
          return current;
        }
        return current + 1;
      });
    }, 3600);
    return () => clearInterval(timer);
  }, [auto, safeLines.length]);

  const currentLine = safeLines[Math.min(idx, Math.max(0, safeLines.length - 1))] ?? "";
  const cues: SignCue[] = quizState
    ? signsForQuiz(quizState.answered, quizState.correct)
    : lessonIndex !== undefined
      ? signsForLesson(lessonIndex)
      : signsForText(textHint || currentLine, 4);

  const activeCue =
    (picked && cues.find((c) => c.id === picked)) ??
    signsForText(currentLine, 1)[0] ??
    cues[0];

  return (
    <section
      className="signLesson"
      aria-label={
        en
          ? "Sign language and live captions"
          : "İşaret dili ve canlı altyazı rehberi"
      }
    >
      <div className="signCaptionBox">
        <div className="signCaptionMeta">
          <span className="signPill">
            <Subtitles />
            {en ? "LIVE CAPTIONS" : "CANLI ALTYAZI"} ·{" "}
            {safeLines.length ? idx + 1 : 0} / {safeLines.length}
          </span>
          <div className="signCaptionControls">
            <button
              type="button"
              aria-label={en ? "Previous caption" : "Önceki altyazı"}
              disabled={idx <= 0}
              onClick={() => {
                setAuto(false);
                setIdx((n) => Math.max(0, n - 1));
              }}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              className="signPlayBtn"
              disabled={safeLines.length <= 1}
              onClick={() => {
                if (!auto && idx >= safeLines.length - 1) setIdx(0);
                setAuto(!auto);
              }}
            >
              {auto ? <Pause /> : <Play />}
              {auto
                ? en
                  ? "Pause"
                  : "Duraklat"
                : en
                  ? "Visual flow"
                  : "Görsel akış"}
            </button>
            <button
              type="button"
              aria-label={en ? "Next caption" : "Sonraki altyazı"}
              disabled={idx >= safeLines.length - 1}
              onClick={() => {
                setAuto(false);
                setIdx((n) => Math.min(safeLines.length - 1, n + 1));
              }}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
        <p className="signCaptionText" role="status" aria-live="polite">
          {currentLine}
        </p>
        {safeLines.length > 1 && (
          <div className="signProgress" aria-hidden="true">
            <i
              style={{
                width: Math.round(((idx + 1) / safeLines.length) * 100) + "%",
              }}
            />
          </div>
        )}
      </div>

      {!en && safeLines.length > 0 && (
        <button
          type="button"
          className="signRealButton"
          onClick={() => openAccessPanel(safeLines.join(" "))}
        >
          <Video aria-hidden="true" />
          Bu bölümü gerçek TİD videolarıyla izle
        </button>
      )}

      <div className="signCueStrip">
        <div className="signCueHead">
          <strong>
            <Hand />
            {en ? "Sign language cues" : "Bu bölüm için el işaretleri (TİD)"}
          </strong>
          {activeCue && (
            <span className="signMotionNote">
              <b>{en ? activeCue.en : activeCue.label}:</b>{" "}
              {en ? activeCue.motionEn : activeCue.motion}
            </span>
          )}
        </div>
        <div className="signCueCards">
          {cues.map((cue) => (
            <button
              type="button"
              key={cue.id}
              className="signCard"
              aria-pressed={activeCue?.id === cue.id}
              onClick={() => setPicked(cue.id)}
            >
              <img src={img(cue.svg)} alt="" />
              <strong>{en ? cue.en : cue.label}</strong>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function OptionSignBadge({ index }: { index: number }) {
  const id: SignId = index === 0 ? "secenekA" : index === 1 ? "secenekB" : "secenekC";
  const cue = signById(id);
  return (
    <img
      className="optionSignImg"
      src={img(cue.svg)}
      alt=""
      aria-hidden="true"
    />
  );
}

export function VisualFeedbackCue({
  correct,
  en = false,
}: {
  correct: boolean;
  en?: boolean;
}) {
  const cue = signById(correct ? "dogru" : "tekrar");
  return (
    <div className={"signFeedbackCue " + (correct ? "isRight" : "isRetry")}>
      <img src={img(cue.svg)} alt="" />
      <div>
        <strong>
          {correct
            ? en
              ? "Visual signal · Correct!"
              : "Görsel bildirim · Doğru yanıt!"
            : en
              ? "Visual signal · Let’s review"
              : "Görsel bildirim · Açıklamayı incele"}
        </strong>
        <small>{en ? cue.motionEn : cue.motion}</small>
      </div>
    </div>
  );
}
