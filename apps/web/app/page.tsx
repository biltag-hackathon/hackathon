"use client";
import { useMemo, useEffect, useRef, useState } from "react";
import { get, set } from "idb-keyval";
import {
  ArrowRight,
  ArrowLeft,
  Users,
  UserRound,
  MessagesSquare,
  BookOpen,
  ChartNoAxesColumn,
  Check,
  ChevronRight,
  Clock3,
  CloudCheck,
  Download,
  Type,
  RotateCcw,
  WifiOff,
} from "lucide-react";
import {
  createLearningApp,
  lessons,
  view,
  art,
  mark,
  cover,
} from "@esitai/shared";

import { KnowledgeMap } from "./knowledge-map";
import { Assistant } from "./assistant";
import { LearnerProfile, learnerStore } from "./learner";
import { useLearning } from "@esitai/shared/src/use-learning";
import { exampleFor, select, steps } from "@esitai/shared/src/learning";
import { Classrooms } from "./classrooms";
import { Courses } from "./courses";
import { Account, client } from "./account";
import {
  useIdentity,
  scoreSync,
  type Profile,
} from "@esitai/shared/src/account";

const img = (svg: string) => "data:image/svg+xml," + encodeURIComponent(svg);

export default function Home() {
  const { profile, ready, error, logout, retry } = useIdentity(
    client,
    typeof window === "undefined" ? undefined : window.localStorage,
  );
  if (error)
    return (
      <main className="study">
        <p role="alert">{error}</p>
        <button className="primary" onClick={retry}>
          Tekrar dene
        </button>{" "}
        <button onClick={logout}>Çıkış yap</button>
      </main>
    );
  if (!ready)
    return (
      <main className="shell" role="status">
        Oturum kontrol ediliyor…
      </main>
    );
  return (
    <Student key={profile?.id ?? "guest"} profile={profile} logout={logout} />
  );
}
function Student({
  profile,
  logout,
}: {
  profile: Profile | null;
  logout: () => Promise<void>;
}) {
  const { useApp, connect, sync } = useMemo(createLearningApp, []);
  const key = profile ? "esitai:v2:" + profile.id : "esitai:demo:v1";
  const teacher = profile?.role === "teacher";
  const s = useApp(),
    v = view(s),
    { screen, go, open } = s;
  const { lesson, nextIndex, done, questionIndex, choice, correct } = v;
  const home = screen === "home",
    progress = screen === "progress",
    q = screen === "quiz";
  const model = useLearning(client, profile, learnerStore);
  const prefs = model.record.settings;
  const large = prefs ? prefs.reading.includes("large") : s.large;
  const [offline, setOffline] = useState(false);
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    const stop = connect(
      { read: () => get(key), write: (data) => set(key, data) },
      scoreSync(client, profile),
    );
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then(() => navigator.serviceWorker.ready)
        .then(() => setOffline(true))
        .catch(() => setOffline(false));
    }
    window.addEventListener("online", model.sync);
    window.addEventListener("online", sync);
    return () => {
      stop();
      window.removeEventListener("online", model.sync);
      window.removeEventListener("online", sync);
    };
  }, [key, connect, sync, profile, model.sync]);
  useEffect(() => {
    main.current?.focus();
    window.scrollTo(0, 0);
  }, [screen, questionIndex]);
  const label =
    nextIndex < 0
      ? "Dersleri tekrarla"
      : done || Object.keys(s.answers).length
        ? "Devam et"
        : "Derse başla";
  return (
    <div
      className={[
        large ? "large" : "",
        prefs?.reading.includes("spacing") ? "spaced" : "",
        prefs?.reading.includes("focus") ? "focus" : "",
      ].join(" ")}
    >
      <header>
        <div className="shell bar flex items-center justify-between">
          <button
            className="brand flex items-center"
            onClick={() => go("home")}
          >
            <img width="41" src={img(mark)} alt="" />
            Eşit<span>AI</span>
          </button>
          <nav className="flex">
            {(
              [
                ["home", "Derslerim", BookOpen],
                ...(profile ? [["classes", "Sınıflarım", Users] as const] : []),
                [
                  "progress",
                  teacher ? "Sonuçlar" : "İlerlemem",
                  ChartNoAxesColumn,
                ],
                ...(profile && !teacher
                  ? [
                      ["assistant", "Asistan", MessagesSquare] as const,
                      ["profile", "Profilim", UserRound] as const,
                    ]
                  : []),
              ] as const
            ).map(([id, title, Icon]) => (
              <button
                key={id}
                aria-current={
                  id ===
                  (screen === "profile" ||
                  screen === "classes" ||
                  screen === "assistant" ||
                  progress
                    ? screen
                    : "home")
                    ? "page"
                    : undefined
                }
                onClick={() => go(id)}
              >
                <Icon />
                {title}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <button
              className="size"
              title="Büyük yazı"
              aria-label="Büyük yazı"
              aria-pressed={large}
              onClick={() =>
                prefs
                  ? model.save({
                      ...model.record,
                      settings: select(prefs, steps[2].fields[0], "large"),
                    })
                  : s.toggleSize()
              }
            >
              <Type />
            </button>
            <Account profile={profile} logout={logout} />
          </div>
        </div>
      </header>
      <main className="shell" tabIndex={-1} ref={main}>
        {!s.ready ? (
          <p role="status">Dersler hazırlanıyor…</p>
        ) : screen === "assistant" && profile && !teacher ? (
          <Assistant
            owner={profile.id}
            prefs={prefs}
            scores={s.scores}
            study={open}
          />
        ) : screen === "profile" && profile && !teacher ? (
          <LearnerProfile
            model={model}
            scores={s.scores}
            large={large}
            study={open}
          />
        ) : screen === "classes" && profile ? (
          <Classrooms profile={profile} />
        ) : (
          <Courses
            profile={home ? profile : null}
            prefs={prefs}
            scores={s.scores}
          >
            <div className="line flex justify-between items-center">
              {home || progress ? (
                <span className="flex items-center gap-2">
                  {teacher ? "Öğretmen · Ders önizleme" : "Matematik"}{" "}
                  <ChevronRight /> 5. sınıf
                </span>
              ) : (
                <button onClick={() => go("home")}>
                  <ArrowLeft /> Derslerim
                </button>
              )}
              <span className="status">
                {s.savingError ? (
                  <WifiOff />
                ) : s.sync === "done" ? (
                  <CloudCheck />
                ) : (
                  <Download />
                )}
                {s.savingError || s.sync !== "local"
                  ? v.status
                  : offline
                    ? "Çevrimdışı kullanıma hazır"
                    : "Bu cihazda"}
              </span>
            </div>
            {home && (
              <section className="hero">
                <div>
                  <p className="eyebrow">ÜNİTE 01</p>
                  <h1>Kesirlerin dünyası</h1>
                  <p>
                    Bütünü parçalara ayır, denk kesirleri keşfet ve karşılaştır.
                  </p>
                  <button
                    className="primary"
                    onClick={() => open(Math.max(0, nextIndex))}
                  >
                    {label}
                    <ArrowRight />
                  </button>
                </div>
                <img src={img(cover)} alt="" />
              </section>
            )}
            {home || progress ? (
              <section>
                {progress && (
                  <div className="summary">
                    <h1>{teacher ? "Önizleme sonuçları" : "İlerlemem"}</h1>
                    <p>
                      {done} ders tamamlandı · En iyi sonuçlarınla toplam{" "}
                      {Object.values(s.scores).reduce((x, y) => x + y, 0)} doğru
                      / 9 soru
                    </p>
                    <progress
                      value={done}
                      max="3"
                      aria-label="Tamamlanan dersler"
                    />
                  </div>
                )}
                {progress && profile && !teacher && (
                  <KnowledgeMap
                    progress={s}
                    owner={profile.id}
                    room={model.record.sharedClass}
                    minutes={prefs?.minutes ?? 15}
                    study={open}
                  />
                )}
                <div className="heading flex justify-between items-center">
                  <h2>
                    {home
                      ? teacher
                        ? "Ders materyalleri"
                        : "Ders yolculuğum"
                      : "Ders sonuçları"}
                  </h2>
                  <div className="count">
                    <span>{done} / 3 tamamlandı</span>
                    <progress
                      value={done}
                      max="3"
                      aria-label="Ders ilerlemesi"
                    />
                  </div>
                </div>
                <div className="cards">
                  {lessons.map((l, i) => {
                    const best = s.scores[l.id],
                      answered = s.answers[l.id]?.length ?? 0;
                    return (
                      <button
                        className={"card color" + i}
                        key={l.id}
                        onClick={() => open(i)}
                      >
                        <div className="thumb">
                          <img src={img(art[i])} alt="" />
                          <span className="tag">DERS 0{i + 1}</span>
                          {best !== undefined && <Check className="check" />}
                        </div>
                        <div className="cardbody">
                          <h3>{l.title}</h3>
                          <div className="flex items-center justify-between">
                            <span className="meta">
                              <Clock3 />
                              {l.minutes} dk <b>·</b>{" "}
                              {best !== undefined
                                ? best + "/3 doğru"
                                : answered
                                  ? answered + "/3 yanıtlandı"
                                  : "3 soru"}
                            </span>
                            <span className="arrow">
                              <ArrowRight />
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ) : (
              <article className={"study color" + s.index}>
                <p className="eyebrow">
                  {q
                    ? "SORU 0" + (questionIndex + 1) + " / 03"
                    : "DERS 0" + (s.index + 1)}
                </p>
                {screen === "lesson" ? (
                  <>
                    <h1>{lesson.title}</h1>
                    <p>{lesson.intro}</p>
                    <figure>
                      <div
                        className="fraction"
                        aria-label={lesson.filled + " bölü " + lesson.parts}
                      >
                        {Array.from({ length: lesson.parts }, (_, i) => (
                          <i
                            key={i}
                            className={i < lesson.filled ? "filled" : ""}
                          />
                        ))}
                      </div>
                      <strong>{lesson.caption}</strong>
                    </figure>
                    <p>{exampleFor(s.index, prefs)}</p>
                    <button className="primary" onClick={v.start}>
                      {v.startText}
                      <ArrowRight />
                    </button>
                  </>
                ) : q ? (
                  <>
                    <h1>{v.prompt}</h1>
                    {v.options.map((o, i) => (
                      <button
                        className={
                          "option " +
                          (choice === undefined
                            ? ""
                            : correct === i
                              ? "right"
                              : choice === i
                                ? "wrong"
                                : "")
                        }
                        disabled={choice !== undefined}
                        key={o}
                        onClick={() => s.answer(i)}
                      >
                        <span>{"ABC"[i]}</span>
                        {o}
                        {choice !== undefined && correct === i && <Check />}
                      </button>
                    ))}
                    {choice !== undefined && (
                      <div role="status">
                        <p>
                          <strong>
                            {choice === correct
                              ? "Doğru!"
                              : "Doğru yanıt " + v.options[correct] + "."}
                          </strong>{" "}
                          {v.why}
                        </p>
                        <button className="primary" onClick={s.next}>
                          {questionIndex === 2 ? "Sonucu gör" : "Sonraki soru"}
                          <ArrowRight />
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <h1>{v.result} / 3 doğru</h1>
                    <p>
                      {v.result === 3
                        ? "Tüm soruları doğru yanıtladın."
                        : "Dersi tekrar edebilir veya bir sonraki konuya geçebilirsin."}
                    </p>
                    <div className="flex gap-4 flex-wrap">
                      <button
                        className="primary"
                        onClick={() => go("progress")}
                      >
                        {teacher ? "Önizleme sonuçları" : "İlerlemem"}
                        <ArrowRight />
                      </button>
                      <button onClick={s.retry}>
                        <RotateCcw /> Tekrar çöz
                      </button>
                    </div>
                  </>
                )}
              </article>
            )}
          </Courses>
        )}
      </main>
    </div>
  );
}
