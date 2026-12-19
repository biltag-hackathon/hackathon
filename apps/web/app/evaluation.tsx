"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Check, Clock3 } from "lucide-react";
import { methods, resultLine } from "@esitai/shared/src/evaluation";
import { sourceName, type Coach } from "@esitai/shared/src/use-assistant";

export function Evaluation({
  coach,
  busy,
  error,
}: {
  coach: Coach;
  busy: boolean;
  error: string;
}) {
  const v = coach.review!;
  const [choice, select] = useState<number | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    select(null);
  }, [v.phase, v.step, v.current?.method]);
  return (
    <section className="tutor evaluation">
      <div className="tutorHeading">
        <button onClick={coach.close} disabled={busy}>
          <ArrowLeft />
          Asistana dön
        </button>
        <span>Öğrenme kontrolü</span>
      </div>
      {error && <p role="alert">{error}</p>}
      <div className="evalBox">
        <div className="evalBand">
          <small>{v.level} · Kesirler</small>
          <h1>{v.topic}</h1>
          <ol>
            {["Ön kontrol", "Anlatım", "Son kontrol", "Sonuç"].map(
              (label, i) => (
                <li
                  key={label}
                  aria-current={v.progress === i + 1 ? "step" : undefined}
                  data-filled={v.progress >= i + 1}
                >
                  {label}
                </li>
              ),
            )}
          </ol>
        </div>
        <div className="evalBody">
          <h2 tabIndex={-1} ref={heading}>
            {v.title}
            {v.step && " · " + v.step}
          </h2>
          <p>{v.message}</p>
          {v.question && (
            <>
              <strong>{v.question[0]}</strong>
              <div className="evalOptions">
                {v.question[1].map((option, i) => (
                  <button
                    disabled={busy}
                    key={i}
                    onClick={() => select(i)}
                    aria-pressed={i === choice}
                  >
                    <span aria-hidden="true">
                      {String.fromCharCode(65 + i)}
                    </span>
                    {option}
                    {choice === i && <Check />}
                  </button>
                ))}
              </div>
              <button
                className="evalGo"
                disabled={choice === null || busy}
                onClick={() => choice !== null && coach.answer(choice)}
              >
                {busy ? "Kaydediliyor…" : "Cevabı kaydet"}
                <ArrowRight />
              </button>
            </>
          )}
          {v.phase === "lesson" && v.current && (
            <div className="evalTeaching">
              <small>
                {v.method} · {sourceName(v.current)}
              </small>
              <p>{v.current.text}</p>
            </div>
          )}
          {!v.question &&
            v.results.map((r, i) => (
              <div className="evalScore" key={r.method}>
                <div>
                  <small>
                    {i + 1}. yöntem · {sourceName(r)}
                  </small>
                  <strong>
                    {r.after === undefined
                      ? methods[r.method] + " · Önce " + r.before + "/2"
                      : resultLine(r)}
                  </strong>
                </div>
                {r.after !== undefined && (
                  <div aria-hidden="true" className="evalBars">
                    {[r.before, r.after].map((n, j) => (
                      <span key={j}>
                        <i style={{ width: n * 50 + "%" }} />
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          {v.time && (
            <p className="evalDate">
              <Clock3 /> {v.time} · Asistan sekmesine dön.
            </p>
          )}
          {v.solutions.length > 0 && (
            <details>
              <summary>Çözümleri incele ({v.solutions.length})</summary>
              {v.solutions.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </details>
          )}
          {v.phase === "lesson" && (
            <button className="evalGo" onClick={coach.read} disabled={busy}>
              Son kontrole geç <ArrowRight />
            </button>
          )}
          {v.canRestart && (
            <button className="evalGo" onClick={coach.restart} disabled={busy}>
              Yeni kontrol başlat <ArrowRight />
            </button>
          )}
          {!v.question && (
            <small>
              Bu sonuçlar bu cihazdaki kısa çalışmana ait. Ders puanın değişmez.
            </small>
          )}
        </div>
      </div>
    </section>
  );
}
