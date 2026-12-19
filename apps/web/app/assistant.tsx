"use client";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  History,
  ListRestart,
  MessagesSquare,
  RefreshCw,
  Send,
  Target,
  Trash2,
  Hand,
  Volume2,
} from "lucide-react";
import { lessons } from "@esitai/shared";
import { actions, topics, levels } from "@esitai/shared/src/assistant";
import {
  useAssistant,
  feedback,
  sourceName,
  type AssistantProps,
} from "@esitai/shared/src/use-assistant";
import { Evaluation } from "./evaluation";
import { openAccessPanel } from "./access-events";
import { learnerStore } from "./device-store";

const icons = [BookOpen, RefreshCw, Target, CalendarDays, ListRestart];
export function Assistant(props: AssistantProps & { access: () => void }) {
  const api =
    process.env.NEXT_PUBLIC_API_URL ??
    (["localhost", "127.0.0.1"].includes(location.hostname)
      ? "http://127.0.0.1:8100"
      : undefined);
  const a = useAssistant(
    props,
    learnerStore,
    navigator.onLine ? api : undefined,
  );
  const { last, busy, index, coach } = a;
  if (coach.evaluating && coach.review)
    return <Evaluation coach={coach} busy={busy} error={a.error} />;
  if (!a.ready) return <p role="status">Asistan hazırlanıyor…</p>;
  return (
    <section className="tutor">
      <div className="tutorHeading">
        <h1>Eğitim asistanım</h1>
        <button className="evalEntry" onClick={props.access}>
          SMS ve telefon
        </button>
        <button onClick={() => a.setHistory(!a.history)}>
          <History />
          {a.history ? "Çalışmaya dön" : "Geçmiş"}
        </button>
      </div>
      {a.error && <p role="alert">{a.error}</p>}
      {!a.history && coach.dueTopic && coach.dueTopic !== a.topic && (
        <button className="evalEntry" disabled={busy} onClick={coach.due}>
          Hatırlama zamanı · {lessons[topics.indexOf(coach.dueTopic)].title}
        </button>
      )}
      {a.history ? (
        <div className="tutorLog">
          <div className="tutorHeading">
            <h2>Çalışma geçmişi</h2>
            {(a.turns.length > 0 || coach.summary.length > 0) && (
              <button
                disabled={busy}
                onClick={() => {
                  if (
                    confirm(
                      "Bu cihazdaki asistan geçmişin ve tüm öğrenme kontrollerin silinsin mi?",
                    )
                  )
                    a.clear();
                }}
              >
                <Trash2 />
                Geçmişi sil
              </button>
            )}
          </div>
          <p>
            Bu cihazdaki son 30 konuşma · {a.answered} soruda {a.correct} doğru
          </p>
          {!a.turns.length && !coach.summary.length && (
            <p>Henüz bir çalışma yok.</p>
          )}
          {coach.summary.map((entry, i) => (
            <article key={i}>
              <small>
                Öğrenme kontrolü ·{" "}
                {new Date(entry.time).toLocaleString("tr-TR")}
              </small>
              <p>{entry.text}</p>
            </article>
          ))}
          {[...a.turns].reverse().map((t, i) => (
            <article key={i}>
              <small>
                {lessons[topics.indexOf(t.topic)].title} · {levels[t.level]} ·{" "}
                {new Date(t.time).toLocaleString("tr-TR")}
              </small>
              <strong>{t.prompt}</strong>
              <p>{t.text}</p>
              {t.question && (
                <p>
                  {t.answer === undefined
                    ? "Yanıtlanmadı"
                    : "Cevabın " +
                      t.question[1][t.answer] +
                      " · " +
                      feedback(t)}
                </p>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="tutorGrid">
          <aside>
            <h2>Kesirler</h2>
            <div className="tutorTopics">
              {topics.map((id, i) => (
                <button
                  key={id}
                  aria-pressed={index === i}
                  disabled={busy}
                  onClick={() => a.choose(id)}
                >
                  <span aria-hidden="true">0{i + 1}</span>
                  {lessons[i].title}
                </button>
              ))}
            </div>
            <div className="tutorStats">
              <strong>
                {a.level} · {a.settings.minutes} dk / gün
              </strong>
              <p>
                {a.answered
                  ? a.answered + " soruda " + a.correct + " doğru"
                  : "İlk sorunu çözerek başla."}
              </p>
            </div>
            <button className="tutorLesson" onClick={() => props.study(index)}>
              Dersi aç <ArrowRight />
            </button>
          </aside>
          <div className="tutorChat">
            <div className="tutorHeading">
              <h2>
                <MessagesSquare />
                {lessons[index].title}
              </h2>
              <button
                className="evalEntry"
                disabled={busy}
                onClick={coach.open}
              >
                <ClipboardCheck />
                {coach.label}
              </button>
            </div>
            <div
              aria-live="polite"
              aria-atomic="true"
              className="tutorExchange"
            >
              {last && <p className="tutorPrompt">{last.prompt}</p>}
              <div className="tutorReply">
                <small>
                  {last
                    ? sourceName(last) + " · " + levels[last.level]
                    : "Hazır içerik · 3 konu"}
                </small>
                <p>
                  {last?.text ??
                    (props.prefs
                      ? "Birlikte çalışalım. Profiline göre bir örnek seçebilir, sana soru sorabilir veya bir çalışma planı hazırlayabilirim."
                      : "Bir konu seç ve ne yapmak istediğini yaz. Profilim bölümünde ilgi alanlarını seçersen örnekleri sana göre uyarlayabilirim.")}
                </p>
                {last?.text && (
                  <div className="tutorAccess">
                    <button type="button" onClick={() => openAccessPanel(last.text, "sign")}>
                      <Hand aria-hidden="true" /> İşaret diliyle izle
                    </button>
                    <button type="button" onClick={() => openAccessPanel(last.text, "speak")}>
                      <Volume2 aria-hidden="true" /> Sesli dinle
                    </button>
                  </div>
                )}
                {last?.question && (
                  <>
                    <div className="tutorAnswers">
                      {last.question[1].map((o, i) => (
                        <button
                          key={i}
                          disabled={busy || last.answer !== undefined}
                          aria-pressed={last.answer === i}
                          onClick={() => a.answer(i)}
                        >
                          {o}
                        </button>
                      ))}
                    </div>
                    {last.answer !== undefined && (
                      <p className="tutorWhy">{feedback(last)}</p>
                    )}
                  </>
                )}
              </div>
            </div>
            <div className="tutorActions">
              {Object.values(actions).map((label, i) => {
                const Icon = icons[i];
                return (
                  <button
                    key={label}
                    disabled={busy}
                    onClick={() => a.send(label)}
                  >
                    <Icon />
                    {label}
                  </button>
                );
              })}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                a.send();
              }}
            >
              <input
                aria-label="Asistana yaz"
                maxLength={240}
                disabled={busy}
                value={a.input}
                placeholder="Örneğin, payda nedir?"
                onChange={(e) => a.setInput(e.target.value)}
              />
              <button aria-label="Gönder" disabled={busy || !a.input.trim()}>
                <Send />
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
