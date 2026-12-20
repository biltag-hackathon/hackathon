"use client";
import { Lightbulb, Sparkles } from "lucide-react";
import type { QuizHelp } from "@esitai/shared/src/use-quiz-help";

export const quizApi =
  process.env.NEXT_PUBLIC_API_URL ??
  (typeof location !== "undefined" &&
  ["127.0.0.1", "localhost"].includes(location.hostname)
    ? "http://127.0.0.1:8100"
    : undefined);

/** AI hints before answering and an explanation after, within the teacher's rule. */
export function QuizHelper({
  h,
  answered,
  chosen,
}: {
  h: QuizHelp;
  answered: boolean;
  chosen?: number;
}) {
  if (!h.signedIn)
    return (
      <p className="quizHelpNote">Yapay zekâ yardımcısı için giriş yap.</p>
    );
  if (!h.rule) return null;
  if (h.rule.help === "yok")
    return (
      <p className="quizHelpNote">
        Öğretmenin bu testlerde yapay zekâ yardımını kapattı. Kendine güven!
      </p>
    );
  return (
    <div className="quizHelp" aria-live="polite">
      {h.hints.map((text, i) => (
        <p key={i} className="quizHint">
          <Lightbulb aria-hidden />
          <span>
            <strong>{i + 1}. ipucu</strong> {text}
          </span>
        </p>
      ))}
      {h.explanation && (
        <p className="quizHint">
          <Sparkles aria-hidden />
          <span>{h.explanation}</span>
        </p>
      )}
      {h.closedText && <p className="quizHelpNote">{h.closedText}</p>}
      {h.problem && <p className="quizHelpNote">{h.problem}</p>}
      {!answered && h.canHint && (
        <button disabled={h.busy} onClick={h.hint}>
          <Lightbulb aria-hidden />
          {h.busy
            ? "Düşünüyor…"
            : (h.hints.length ? "Bir ipucu daha" : "İpucu iste") +
              " (" +
              h.left +
              " hak)"}
        </button>
      )}
      {!answered && !h.canHint && !h.closedText && h.hints.length > 0 && (
        <p className="quizHelpNote">
          İpucu hakkın bitti. Şimdi kendi yanıtını seç.
        </p>
      )}
      {answered && chosen !== undefined && h.canExplain && (
        <button disabled={h.busy} onClick={() => h.explain(chosen)}>
          <Sparkles aria-hidden />
          {h.busy ? "Düşünüyor…" : "Yapay zekâ ile açıkla"}
        </button>
      )}
    </div>
  );
}
