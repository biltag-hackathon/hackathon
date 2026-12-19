"use client";
import { covers } from "./covers";
import { useGraphics, useTurntable } from "./graphics";
import { lazy, Suspense, useRef, useEffect, useState } from "react";
import {
  FlaskConical,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Download,
  Lightbulb,
  RotateCcw,
  Box,
  ArrowDownToLine,
} from "lucide-react";
import {
  labs,
  ids,
  start,
  stages,
  settingText,
  describeLab,
  comparison,
  resultText,
  feedback,
  sharingNotice,
  type Run,
} from "@esitai/shared/src/lab";
import {
  type LabProps,
  type Lab,
  useLab,
  assessment,
  reportLine,
  dateLabel,
} from "@esitai/shared/src/use-lab";
import { diagram, useFrameTime } from "@esitai/shared/src/lab-figure";
import { LabBoundary } from "@esitai/shared/src/lab-boundary";
import { Workshop, WorkshopCard } from "./workshop";
import { contentsText } from "@esitai/shared/src/workshop";
import { learnerStore } from "./device-store";
import { client } from "./account";

const Canvas = lazy(() => import("./lab-canvas"));
const device = {
  ...learnerStore,
  api:
    process.env.NEXT_PUBLIC_API_URL ??
    (typeof location !== "undefined" &&
    ["localhost", "127.0.0.1"].includes(location.hostname)
      ? "http://127.0.0.1:8100"
      : undefined),
};
function Drawing({ r, frame = 0 }: { r: Run; frame?: number }) {
  return (
    <img
      alt=""
      width="440"
      height="250"
      src={"data:image/svg+xml," + encodeURIComponent(diagram(r, frame))}
    />
  );
}
function Scene({ m, reader }: { m: Lab; reader: LabProps["reader"] }) {
  const [reduce, set] = useState(true);
  const turn = useTurntable(m);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => set(media.matches);
    change();
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  const frame = useFrameTime(m.run, m.pulse, reduce || reader.lite);
  const draw = <Drawing r={m.run} frame={frame} />;
  return (
    <>
      <div
        role="img"
        aria-label={describeLab(m.run)}
        {...turn}
        style={{ background: m.lab.tint, ...turn.style }}
        className="labScene"
      >
        {m.view3d ? (
          <LabBoundary
            onFailure={() => m.toggle3d(false)}
            fallback={
              <>
                {draw}
                <span>3B kullanılamıyor</span>
              </>
            }
          >
            <Suspense fallback={draw}>
              <Canvas run={m.run} frame={frame} angle={m.angle} />
            </Suspense>
          </LabBoundary>
        ) : (
          draw
        )}
      </div>
      {reader.descriptions && <p>{describeLab(m.run)}</p>}
      {!reader.lite && (
        <div className="labRow">
          {!m.graphics && (
            <span role="status">
              Bu tarayıcıda 3B görünüm açılamadı. Çizimle devam edebilirsin.
            </span>
          )}
          <button
            aria-pressed={m.view3d}
            disabled={!m.graphics}
            onClick={() => m.toggle3d(!m.view3d)}
          >
            <Box />
            {m.view3d ? "Çizime dön" : "3B görünüm"}
          </button>
          {m.view3d && (
            <>
              <button onClick={() => m.rotate(m.angle - 0.45)}>
                Sola çevir
              </button>
              <button onClick={() => m.rotate(m.angle + 0.45)}>
                Sağa çevir
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
export function Laboratory(props: LabProps) {
  const { supported } = useGraphics(props.reader.lite);
  const m = useLab(props, device, client, supported);
  const { journal, page, run, phase, result, task, lab } = m;
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [page, phase]);
  const teacher = props.role === "teacher";
  return (
    <section className="laboratory">
      <div className="labHead">
        <div>
          <div className="labTag">
            <FlaskConical />
            FEN BİLİMLERİ
          </div>
          <h1 ref={heading} tabIndex={-1}>
            {page === "workshop"
              ? "Karışım atölyesi"
              : page === "run"
                ? task.title
                : page === "list"
                  ? "Sanal laboratuvar"
                  : page === "history"
                    ? "Deney defterim"
                    : teacher
                      ? "Sınıf deneyleri"
                      : "Paylaştığım deneyler"}
          </h1>
          <p>
            {m.saved ||
              (m.ready ? "Cihazda çalışır" : "Deneyler hazırlanıyor…")}
          </p>
        </div>
        <div className="labRow">
          {page !== "list" && (
            <button onClick={() => m.navigate("list")}>
              <ArrowLeft />
              Deneyler
            </button>
          )}
          {page !== "history" && (
            <button onClick={() => m.navigate("history")}>
              <BookOpen />
              Deney defterim
            </button>
          )}
          {props.role !== "guest" && (
            <button disabled={m.busy} onClick={m.reload}>
              {page === "shared"
                ? "Yenile"
                : teacher
                  ? "Sınıf deneyleri"
                  : "Paylaşımlarım"}
            </button>
          )}
        </div>
      </div>
      {page !== "run" && m.message && (
        <p className="labNote" role="status">
          {m.message}
        </p>
      )}
      {page === "workshop" && <Workshop m={m} props={props} />}
      {page === "list" && m.ready && (
        <>
          <WorkshopCard open={() => m.navigate("workshop")} />
          <div className="labRow">
            <button aria-pressed={!m.extra} onClick={() => m.change(false)}>
              Temel deneyler
            </button>
            {journal.pack ? (
              <button aria-pressed={m.extra} onClick={() => m.change(true)}>
                Ek görevler
              </button>
            ) : (
              <button onClick={m.download} disabled={m.busy}>
                <Download />
                {m.busy ? "İndiriliyor…" : "4 ek görev indir"}
              </button>
            )}
          </div>
          <div className="labCards">
            {ids.map((id) => {
              const l = labs[id],
                axis = m.extra ? 1 : 0,
                t = axis && journal.pack ? journal.pack[id] : l;
              const progress = journal.drafts.some(
                (d) => d.id === id && d.axis === axis,
              )
                ? "Devam et"
                : journal.history.some((d) => d.id === id && d.axis === axis)
                  ? "Tekrarla"
                  : "Başla";
              return (
                <button
                  className="labCard"
                  key={id}
                  onClick={() => m.open(id, axis)}
                >
                  <div style={{ background: l.tint }}>
                    {props.reader.lite ? (
                      <Drawing r={start(id)} />
                    ) : (
                      <img className="labPreview" src={covers[id]} alt="" />
                    )}
                  </div>
                  <div>
                    <small style={{ color: l.color }}>{l.subject}</small>
                    <h2>{t.title}</h2>
                    <p>
                      {l.controls[axis].label} ve{" "}
                      {l.metric.toLocaleLowerCase("tr")}
                    </p>
                    <strong>
                      {progress}
                      <ArrowRight />
                    </strong>
                  </div>
                </button>
              );
            })}
          </div>
          <p>
            Her deneyde bir tahmin yap, iki ölçüm al ve sonuçları karşılaştır.
            Temel paket ve indirdiğin görevler çevrimdışı da çalışır.
          </p>
        </>
      )}
      {page === "history" && (
        <>
          {journal.mixtures.map(({ mix, time }, i) => (
            <button
              className="labHistory"
              key={time + "-" + i}
              onClick={() => {
                m.setBench(mix);
                m.navigate("workshop");
              }}
            >
              Karışım · {dateLabel(time)} · {contentsText(mix.contents)}
              <ArrowRight />
            </button>
          ))}
          {!journal.mixtures.length && !journal.history.length && (
            <p>Tamamladığın deneyler burada görünecek.</p>
          )}
          {journal.history.map((r) => (
            <button
              className="labHistory"
              key={r.time}
              onClick={() => m.showReport(r)}
            >
              <span>
                {r.title} · {dateLabel(r.time)}
              </span>
              {assessment(r.pre, r.post)}
              <ArrowRight />
            </button>
          ))}
        </>
      )}
      {page === "shared" && (
        <>
          {!m.shared.length && !m.busy && !m.message && (
            <p>Henüz paylaşılan sonuç yok.</p>
          )}
          {m.shared.map((s) => (
            <div className="labBox" key={s.id}>
              <h2>
                {s.course} · {s.name} · {labs[s.lab].title}
              </h2>
              <p>
                {dateLabel(s.sent)} · {assessment(s.pre, s.post)}
              </p>
              <p>{reportLine(s)}</p>
              {!teacher && (
                <button disabled={m.busy} onClick={() => m.remove(s.id)}>
                  Paylaşımı kaldır
                </button>
              )}
            </div>
          ))}
        </>
      )}
      {page === "run" && (
        <>
          <div className="labSteps">
            {Object.entries(stages).map(([key, label], i) => (
              <span aria-current={phase === key ? "step" : undefined} key={key}>
                {i + 1} · {label}
              </span>
            ))}
          </div>
          <div className="labGrid">
            <div className="labBox">
              <Scene m={m} reader={props.reader} />
              {phase === "measure" && (
                <>
                  {lab.controls.map((c, i) => (
                    <fieldset key={c.label}>
                      <legend>
                        {c.label} · {i === run.axis ? "Değiştir" : "Sabit tut"}
                      </legend>
                      <div className="labRow">
                        {c.options.map((o, j) => (
                          <button
                            key={j}
                            aria-pressed={run.setting[i] === j}
                            onClick={() => m.changeSetting(i, j)}
                          >
                            {o}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  ))}
                  {run.id === "circuit" && (
                    <button
                      role="switch"
                      aria-checked={run.closed}
                      onClick={m.switchCircuit}
                    >
                      {run.closed
                        ? "Anahtar kapalı · Akım var"
                        : "Anahtar açık · 0 A"}
                    </button>
                  )}
                </>
              )}
              {phase !== "before" && (
                <details>
                  <summary>Model nasıl çalışır?</summary>
                  <p>{lab.model}</p>
                </details>
              )}
            </div>
            <div className="labBox">
              {phase === "measure" && (
                <>
                  <h2>{run.first ? "İkinci ölçüm" : "İlk ölçüm"}</h2>
                  <p>{m.instruction}</p>
                </>
              )}
              {run.first && (
                <div className="labRecords" aria-live="polite">
                  {[run.first, run.second].map(
                    (v, i) =>
                      v && (
                        <div key={i}>
                          <small>
                            {i + 1}. ölçüm · {settingText(run.id, v)}
                          </small>
                          <strong>
                            {lab.metric} · {resultText(run.id, v)}
                          </strong>
                        </div>
                      ),
                  )}
                </div>
              )}
              {m.message && (
                <p className="labNote" role="status">
                  {m.message}
                </p>
              )}
              {phase === "measure" && (
                <div className="labRow">
                  <button className="labMain" onClick={m.record}>
                    <ArrowDownToLine />
                    {run.first ? "İkinci ölçümü al" : "İlk ölçümü al"}
                  </button>
                  <button onClick={m.reset}>
                    <RotateCcw />
                    İlk ayarlara dön
                  </button>
                </div>
              )}
              {run.first && run.second && (
                <p>{comparison(run.id, run.axis, run.first, run.second)}</p>
              )}
              {(phase === "before" || phase === "after") && (
                <>
                  <small>
                    {phase === "before" ? "Tahminini seç" : "Sonucunu yorumla"}
                  </small>
                  <h2>{m.question.prompt}</h2>
                  {m.question.choices.map((label, i) => (
                    <button
                      className="labChoice"
                      key={phase + i}
                      onClick={() => m.answer(i)}
                    >
                      <strong>{"ABC"[i]}</strong>
                      {label}
                    </button>
                  ))}
                </>
              )}
              {!result && phase === "measure" && (
                <>
                  <button onClick={m.help} disabled={m.busy}>
                    <Lightbulb />
                    İpucu al
                  </button>
                  {m.hint && (
                    <p className="labNote" role="status">
                      {m.hint}
                    </p>
                  )}
                </>
              )}
              {result && (
                <>
                  <h2>{assessment(result.pre, result.post)}</h2>
                  {feedback(result, task).map((f, i) => (
                    <p
                      key={i}
                      style={{ whiteSpace: "pre-line" }}
                      className={i > 1 ? "labNote" : ""}
                    >
                      {f}
                    </p>
                  ))}
                  <button
                    className="labMain"
                    onClick={() => m.open(run.id, run.axis, true)}
                  >
                    Deneyi tekrarla
                  </button>
                  {props.role === "student" && props.rooms.length > 0 && (
                    <>
                      <label>
                        Sonucu paylaş
                        <select
                          value={m.room}
                          onChange={(e) => m.chooseRoom(e.target.value)}
                        >
                          <option value="">Sınıf seç</option>
                          {props.rooms.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name} · {c.teacher}
                            </option>
                          ))}
                        </select>
                      </label>
                      <p>{sharingNotice}</p>
                      <button disabled={!m.room || m.busy} onClick={m.share}>
                        Öğretmenimle paylaş
                      </button>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
