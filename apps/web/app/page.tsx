"use client";
import { lazy, Suspense, useMemo, useEffect, useRef, useState } from "react";
import { get, set } from "idb-keyval";
import {
  ArrowRight,
  QrCode,
  Gamepad2,
  LibraryBig,
  House,
  ArrowLeft,
  Users,
  UserRound,
  MessagesSquare,
  BookOpen,
  FlaskConical,
  ChartNoAxesColumn,
  LayoutDashboard,
  Accessibility,
  Check,
  Clock3,
  CloudCheck,
  CircleCheck,
  Download,
  Type,
  RotateCcw,
  WifiOff,
} from "lucide-react";
import {
  addScores,
  createLearningApp,
  lessons,
  view,
  art,
  mark,
} from "@esitai/shared";
import { smsScores } from "@esitai/shared/src/access";

import { subjects, swatches } from "@esitai/shared/src/library";
import { useLibrary } from "@esitai/shared/src/use-library";
import { Overview, Library, Games, GradePicker, CourseCards } from "./studio";
import { useBookHistory } from "@esitai/shared/src/use-books";

import { useStudentAccess } from "./access-state";
// SMS ve telefon ekranı yalnız açılınca yüklenir
const Access = lazy(() =>
  import("./access").then((m) => ({ default: m.Access })),
);

import { learnerStore } from "./device-store";
import { useLearning } from "@esitai/shared/src/use-learning";
import {
  defaults as learningDefaults,
  exampleFor,
  type Preferences,
} from "@esitai/shared/src/learning";
import { useStudy } from "@esitai/shared/src/use-study";
import { studyLesson } from "@esitai/shared/src/reader";
import { openEvent, ReaderSettings, speaker } from "./reader";
// Sesli okuma çubuğu yalnız ders ekranında gerekir
const Guide = lazy(() => import("./guide"));
// Ana sayfadaki erişilebilirlik önerisi ilk açılışı ağırlaştırmasın diye ayrı yüklenir
const AccessWelcome = lazy(() => import("./access-welcome"));
// Erişim paneli ve sesli komut ilk açılışı ağırlaştırmasın diye sonradan yüklenir
const AccessPanel = lazy(() =>
  import("./access-panel").then((m) => ({ default: m.AccessPanel })),
);
const VoiceControl = lazy(() =>
  import("./voice-control").then((m) => ({ default: m.VoiceControl })),
);
import { FractionWords, MathText } from "./math-text";
import { usePersonalContext } from "./personal-context";
// Kişisel ortam sihirbazı ve şeridi yalnız gerektiğinde yüklenir
const PersonalOnboarding = lazy(() =>
  import("./personalize").then((m) => ({ default: m.PersonalOnboarding })),
);
const ActiveContextStrip = lazy(() =>
  import("./personalize").then((m) => ({ default: m.ActiveContextStrip })),
);
// İşaret dili bileşenleri yalnız işitme desteği açıkken gerekir: sonradan yüklenir
const signPanel = () => import("./sign-panel");
const OptionSignBadge = lazy(() =>
  signPanel().then((m) => ({ default: m.OptionSignBadge })),
);
const SignHomeBanner = lazy(() =>
  signPanel().then((m) => ({ default: m.SignHomeBanner })),
);
const SignLessonPanel = lazy(() =>
  signPanel().then((m) => ({ default: m.SignLessonPanel })),
);
const VisualFeedbackCue = lazy(() =>
  signPanel().then((m) => ({ default: m.VisualFeedbackCue })),
);

import { Courses } from "./courses";
import { Account, client } from "./account";
import { lessonItem, useQuizHelp } from "@esitai/shared/src/use-quiz-help";
import { QuizHelper, quizApi } from "./quiz-help";
import { AnswerKey } from "./answer-key";
import {
  useIdentity,
  scoreSync,
  type Profile,
} from "@esitai/shared/src/account";

const Optical = lazy(() => import("./optical"));
const LearnerProfile = lazy(() =>
  import("./learner").then((m) => ({ default: m.LearnerProfile })),
);
const Laboratory = lazy(() =>
  import("./lab").then((m) => ({ default: m.Laboratory })),
);
const TeacherPanel = lazy(() =>
  import("./radar").then((m) => ({ default: m.TeacherPanel })),
);
const KnowledgeMap = lazy(() =>
  import("./knowledge-map").then((m) => ({ default: m.KnowledgeMap })),
);
const Assistant = lazy(() =>
  import("./assistant").then((m) => ({ default: m.Assistant })),
);
const Classrooms = lazy(() =>
  import("./classrooms").then((m) => ({ default: m.Classrooms })),
);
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
  const { nextIndex, done, questionIndex, choice, correct } = v;
  const home = screen === "home",
    progress = screen === "progress",
    q = screen === "quiz";
  const reach = useStudentAccess(
    profile && !teacher ? profile.id : null,
    screen === "access",
  );
  const books = useBookHistory(
    client,
    learnerStore,
    profile && !teacher ? profile.id : null,
    screen,
  );
  const model = useLearning(client, profile, learnerStore);
  const prefs = model.record.settings;
  const personal = usePersonalContext(profile?.id ?? null);
  // Erişim paneli ve sesli komut ilk açılışı yavaşlatmasın: öğrenci sayfayla
  // ilk etkileşime geçince ya da birkaç saniye sonra yüklenir
  const [extrasReady, setExtrasReady] = useState(false);
  useEffect(() => {
    const ready = (e?: Event) => {
      // İlk tuş Alt+M ise sesli komut yüklenince kendiliğinden açılsın
      if (e instanceof KeyboardEvent && e.altKey && e.code === "KeyM")
        (window as { esitaiVoicePending?: boolean }).esitaiVoicePending = true;
      setExtrasReady(true);
    };
    const events = ["pointerdown", "keydown", "selectionchange", "touchstart"];
    events.forEach((e) =>
      document.addEventListener(e, ready, { once: true, passive: true }),
    );
    const id = setTimeout(() => ready(), 4000);
    return () => {
      clearTimeout(id);
      events.forEach((e) => document.removeEventListener(e, ready));
    };
  }, []);
  const effectivePrefs: Preferences | null =
    prefs ??
    (personal.context.interests.length || personal.context.grade
      ? {
          ...learningDefaults,
          grade: personal.context.grade ?? 5,
          goal: personal.context.goal,
          minutes: personal.context.minutes,
          interests: personal.context.interests,
        }
      : null);
  // SMS questions follow the student's grade; SMS results count as lesson scores,
  // which reach the teacher through the existing score sync.
  reach.setGrade(prefs?.grade ?? s.practice.grade);
  const smsEarned = useMemo(
    () => smsScores(reach.saved.events),
    [reach.saved.events],
  );
  useEffect(() => addScores(useApp, smsEarned), [useApp, smsEarned, s.ready]);
  const m = useStudy(s, model, speaker);
  const help = useQuizHelp(
    client,
    quizApi,
    q ? lessonItem(lessons[s.index], questionIndex) : undefined,
    prefs?.grade ?? s.practice.grade ?? 5,
  );
  const { r, t, l: lesson } = m;
  const large = r.large;
  const current = useRef<HTMLHeadingElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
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
    const onVisible = () => {
      if (!document.hidden && navigator.onLine) {
        void sync();
        void model.sync();
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("online", model.sync);
    window.addEventListener("online", sync);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("online", model.sync);
      window.removeEventListener("online", sync);
    };
  }, [key, connect, sync, profile, model.sync]);
  useEffect(() => {
    if (m.active) current.current?.focus();
    else main.current?.focus();
    window.scrollTo(0, 0);
  }, [screen, questionIndex, m.step]);
  useEffect(() => {
    if (q && choice !== undefined) feedback.current?.focus();
  }, [q, choice]);
  const shelf = useLibrary(s, effectivePrefs, () => window.scrollTo(0, 0));
  // Teachers start on the class panel; students on their lessons.
  const landed = useRef("");
  useEffect(() => {
    if (!teacher || !profile || landed.current === profile.id) return;
    landed.current = profile.id;
    if (screen === "home") go("panel");
    // Tests and own progress are student screens.
  }, [teacher, profile, screen, go]);
  useEffect(() => {
    if (teacher && (q || progress || screen === "result")) go("home");
  }, [teacher, q, progress, screen, go]);
  const [picking, setPicking] = useState(false);
  // The fraction pilot belongs to 5th grade; other grades see their courses.
  const fractions = teacher || shelf.grade === undefined || shelf.grade === 5;
  const active = screen === "access" ? "assistant" : m.active ? "home" : screen;
  const name = profile?.display_name.split(/\s+/)[0];
  const heading = home
    ? name
      ? "Merhaba, " + name
      : "Öğrenme alanım"
    : {
        library: "Kütüphane",
        games: "Oyun odası",
        optical: "QR ile aktar",
        lab: "Laboratuvar",
        classes: "Sınıflarım",
        profile: "Profilim",
        assistant: "Asistan",
        access: "SMS ve telefon",
        sms: "SMS soruları",
        panel: "Öğretmen paneli",
        progress: teacher ? "Sonuçlar" : "İlerlemem",
        lesson: "Ders",
        quiz: "Test",
        result: "Sonuç",
      }[screen];
  const toHome = () => {
    shelf.back();
    go("home");
  };
  return (
    <div
      className={[
        "studio",
        large ? "large" : "",
        r.spacing || r.readable ? "spaced" : "",
        r.focus || r.lite ? "focus" : "",
        r.contrast ? "contrast" : "",
        r.readable ? "easy" : "",
        r.targets ? "targets" : "",
        r.sign ? "signMode" : "",
        r.calm ? "calm" : "",
      ].join(" ")}
    >
      <a className="skipLink" href="#icerik">
        İçeriğe geç
      </a>
      <header>
        <div className="shell bar flex items-center justify-between">
          <button className="brand flex items-center" onClick={toHome}>
            <img width="41" src={img(mark)} alt="" />
            Eşit<span>AI</span>
          </button>
          <nav className="flex" aria-label="Ana menü">
            {(
              [
                ...(teacher
                  ? [
                      ["panel", "Panel", LayoutDashboard] as const,
                      ...(profile
                        ? [["classes", "Sınıflarım", Users] as const]
                        : []),
                      ["home", "Dersler", House] as const,
                      ["library", "Kütüphane", LibraryBig] as const,
                      ["optical", "QR aktar", QrCode] as const,
                    ]
                  : [
                      ["home", "Derslerim", House] as const,
                      ...(profile
                        ? [["assistant", "Asistan", MessagesSquare] as const]
                        : []),
                      ["progress", "İlerlemem", ChartNoAxesColumn] as const,
                      ["library", "Kütüphane", LibraryBig] as const,
                      ["games", "Oyunlar", Gamepad2] as const,
                      ["lab", "Lab", FlaskConical] as const,
                      ["optical", "QR aktar", QrCode] as const,
                    ]),
                ...(profile && !teacher
                  ? [
                      ["classes", "Sınıflarım", Users] as const,
                      ["profile", "Profilim", UserRound] as const,
                    ]
                  : []),
              ] as const
            ).map(([id, title, Icon]) => (
              <button
                key={id}
                className={id === "library" ? "navMoreStart" : undefined}
                aria-current={active === id ? "page" : undefined}
                onClick={() => {
                  if (id === "library") shelf.back();
                  go(id);
                }}
              >
                <Icon />
                {title}
              </button>
            ))}
          </nav>
          <div className="studioBarTitle">
            <small>
              {teacher ? "Öğretmen" : "Öğrenci"}
              {!teacher && shelf.grade !== undefined
                ? " · " + (prefs?.grade ?? shelf.grade) + ". sınıf"
                : ""}
              {!profile ? " · Misafir" : ""}
            </small>
            <strong>
              {home ? heading : (profile?.display_name ?? "Öğrenme alanım")}
            </strong>
          </div>
          <div className="flex items-center readerActions">
            <ReaderSettings
              m={m}
              button={false}
              activeNeeds={personal.context.needs}
              onSelectNeeds={(needs) => personal.applyNeeds(needs, m)}
            />
            <Account profile={profile} logout={logout}>
              <button
                role="menuitem"
                onClick={() => window.dispatchEvent(new Event(openEvent))}
              >
                <Accessibility aria-hidden />
                Erişilebilirlik
              </button>
              <button
                role="menuitemcheckbox"
                aria-checked={large}
                onClick={() => m.toggle("large")}
              >
                <Type aria-hidden />
                Büyük yazı
                <span className="accountMenuState">
                  {large ? "Açık" : "Kapalı"}
                </span>
              </button>
            </Account>
          </div>
        </div>
      </header>
      <main id="icerik" className="shell" tabIndex={-1} ref={main}>
        <Suspense
          fallback={
            <p className="loadingView" role="status">
              İçerik hazırlanıyor…
            </p>
          }
        >
          {!s.ready ? (
            <p role="status">Dersler hazırlanıyor…</p>
          ) : screen === "optical" ? (
            <Optical back={toHome} />
          ) : screen === "library" ? (
            <Library s={s} m={shelf} reader={r} teacher={teacher} />
          ) : screen === "games" ? (
            <Games s={s} reader={r} />
          ) : screen === "lab" ? (
            <Laboratory
              owner={profile?.id ?? "guest"}
              grade={prefs?.grade}
              role={profile?.role ?? "guest"}
              rooms={model.record.rooms}
              reader={r}
              top={() => window.scrollTo(0, 0)}
            />
          ) : screen === "access" && profile && !teacher ? (
            <Access m={reach} back={() => go("assistant")} />
          ) : screen === "assistant" && profile && !teacher ? (
            <Assistant
              access={() => go("access")}
              owner={profile.id}
              prefs={prefs}
              scores={s.scores}
              study={open}
            />
          ) : screen === "profile" && profile && !teacher ? (
            <LearnerProfile
              reading={m.reading}
              books={books}
              model={model}
              scores={s.scores}
              study={open}
              readerModel={m}
              personalContext={personal.context}
              onSelectNeeds={(needs) => personal.applyNeeds(needs, m)}
              onOpenWizard={() => {
                go("home");
                personal.openWizard();
              }}
            />
          ) : screen === "panel" && profile && teacher ? (
            <TeacherPanel
              owner={profile.id}
              classes={() => go("classes")}
              courses={() => go("home")}
            />
          ) : screen === "classes" && profile ? (
            <Classrooms profile={profile} />
          ) : (
            <Courses
              visitClasses={() => go("classes")}
              visitPanel={() => go("panel")}
              profile={home ? profile : null}
              prefs={prefs}
              scores={s.scores}
            >
              <div className="line flex justify-between items-center">
                {home || progress ? (
                  <span className="flex items-center gap-2">
                    <span className="handheldTitle">{heading}</span>
                    <span className="desktopContext">
                      {teacher
                        ? "Ders yönetimi"
                        : home
                          ? prefs
                            ? "Günlük hedef · " + prefs.minutes + " dk"
                            : "Kendi hızında çalış"
                          : "Öğrenme geçmişi"}
                    </span>
                  </span>
                ) : (
                  <button onClick={() => go("home")}>
                    <ArrowLeft /> {teacher ? "Dersler" : "Derslerim"}
                  </button>
                )}
                <span
                  className={"status" + (s.savingError ? " saveError" : "")}
                >
                  {s.savingError ? (
                    <WifiOff />
                  ) : s.sync === "done" ? (
                    <CloudCheck />
                  ) : offline && s.sync === "local" ? (
                    <CircleCheck />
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
              {home && !teacher && personal.wizardOpen ? (
                <Suspense fallback={null}>
                  <PersonalOnboarding
                    name={name}
                    initial={personal.context}
                    study={m}
                    model={model}
                    setGrade={shelf.setGrade}
                    onSave={personal.persist}
                    onClose={personal.closeWizard}
                  />
                </Suspense>
              ) : (
                <>
                  {home && !teacher && personal.context.completed ? (
                    <Suspense fallback={null}>
                      <ActiveContextStrip
                        context={personal.context}
                        onEdit={personal.openWizard}
                      />
                    </Suspense>
                  ) : (
                    home &&
                    extrasReady && (
                      <Suspense fallback={null}>
                        <AccessWelcome
                          m={m}
                          activeNeeds={personal.context.needs}
                          onSelectNeeds={(needs) =>
                            personal.applyNeeds(needs, m)
                          }
                          onPersonalize={
                            !teacher ? personal.openWizard : undefined
                          }
                        />
                      </Suspense>
                    )
                  )}
                  {home && !teacher && r.sign && (
                    <Suspense fallback={null}>
                      <SignHomeBanner onEdit={personal.openWizard} />
                    </Suspense>
                  )}
                </>
              )}
              {home &&
                !teacher &&
                !personal.wizardOpen &&
                (shelf.grade === undefined || picking) && (
                  <GradePicker
                    current={shelf.grade}
                    choose={(n) => {
                      shelf.setGrade(n);
                      setPicking(false);
                    }}
                    cancel={picking ? () => setPicking(false) : undefined}
                  />
                )}
              {(home || progress) && (
                <Overview
                  s={s}
                  shelf={shelf}
                  teacher={teacher}
                  reader={r}
                  prefs={effectivePrefs}
                  onlyStats={progress}
                  learner={!!profile && !teacher}
                />
              )}
              {home || progress ? (
                <section>
                  {progress && fractions && (
                    <div className="summary">
                      <div
                        className="progressDial"
                        aria-hidden="true"
                        style={{
                          backgroundImage:
                            "conic-gradient(#58e4be " +
                            (done / lessons.length) * 360 +
                            "deg,#ffffff30 0deg)",
                        }}
                      >
                        <strong>
                          %{Math.round((100 * done) / lessons.length)}
                        </strong>
                      </div>
                      <div>
                        <h1>
                          {teacher
                            ? "Kesirler · Önizleme sonuçları"
                            : "Kesirler · İlerlemem"}
                        </h1>
                        <p>
                          {done} ders tamamlandı · En iyi sonuçlarınla toplam{" "}
                          {Object.values(s.scores).reduce((x, y) => x + y, 0)}{" "}
                          doğru /{" "}
                          {lessons.reduce(
                            (sum, l) => sum + l.questions.length,
                            0,
                          )}{" "}
                          soru
                        </p>
                        <progress
                          value={done}
                          max={lessons.length}
                          aria-label="Tamamlanan dersler"
                        />
                      </div>
                    </div>
                  )}
                  {progress && profile && !teacher && (
                    <KnowledgeMap
                      books={books}
                      access={reach.saved.events}
                      progress={s}
                      owner={profile.id}
                      room={model.record.sharedClass}
                      radar={
                        !model.record.pending && model.record.sharedClass
                          ? {
                              revision: model.record.revision,
                              name:
                                model.record.rooms.find(
                                  (c) => c.id === model.record.sharedClass,
                                )?.name ?? "Seçili sınıf",
                            }
                          : undefined
                      }
                      minutes={prefs?.minutes ?? 15}
                      study={open}
                    />
                  )}
                  {home && !teacher && shelf.grade !== undefined && (
                    <CourseCards
                      s={s}
                      shelf={shelf}
                      change={() =>
                        shelf.fromProfile ? go("profile") : setPicking(true)
                      }
                    />
                  )}
                  {fractions && (
                    <>
                      <div className="heading flex justify-between items-center">
                        <h2>
                          {home
                            ? teacher
                              ? "Ders materyalleri"
                              : "Kesirlerin dünyası"
                            : "Ders sonuçları"}
                        </h2>
                        {!teacher && (
                          <div className="count">
                            <span>
                              {done} / {lessons.length} tamamlandı
                            </span>
                            <progress
                              value={done}
                              max={lessons.length}
                              aria-label="Ders ilerlemesi"
                            />
                          </div>
                        )}
                      </div>
                      <div className="cards">
                        {lessons.map((l, i) => {
                          const best = s.scores[l.id],
                            answered = s.answers[l.id]?.length ?? 0;
                          return (
                            <button
                              className={
                                "card color" +
                                i +
                                (best !== undefined ? " finished" : "")
                              }
                              key={l.id}
                              onClick={() => open(i)}
                            >
                              <div className="thumb">
                                {!r.lite && !r.focus && (
                                  <img src={img(art[i])} alt="" />
                                )}
                                <span className="tag">DERS 0{i + 1}</span>
                                {best !== undefined && (
                                  <Check className="check" />
                                )}
                              </div>
                              <div className="cardbody">
                                <h3 lang={r.language}>
                                  {studyLesson(i, r, prefs).title}
                                </h3>
                                <div className="flex items-center justify-between">
                                  <span className="meta">
                                    <Clock3 />
                                    {l.minutes} dk <b>·</b>{" "}
                                    {best !== undefined
                                      ? best +
                                        "/" +
                                        l.questions.length +
                                        " doğru"
                                      : answered
                                        ? answered +
                                          "/" +
                                          l.questions.length +
                                          " yanıtlandı"
                                        : l.questions.length + " soru"}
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
                    </>
                  )}
                  {home && !teacher && shelf.picks.length > 0 && (
                    <>
                      <div className="pickHeading">
                        <h2>Senin için</h2>
                        <button
                          onClick={() => {
                            shelf.reset();
                            shelf.back();
                            go("library");
                          }}
                        >
                          Tüm konular <ArrowRight />
                        </button>
                      </div>
                      <div className="pickGrid">
                        {shelf.picks.map((t) => (
                          <button
                            key={t.id}
                            onClick={() => {
                              go("library");
                              shelf.open(t.id);
                            }}
                          >
                            <span
                              style={{
                                background: swatches[t.subject][0],
                                color: swatches[t.subject][1],
                              }}
                            >
                              {subjects[t.subject]}
                            </span>
                            <strong>{t.title}</strong>
                            <small>
                              {s.practice.bookmarks.includes(t.id)
                                ? "Kaydedildi · "
                                : ""}
                              {t.minutes} dk · {t.questions.length} soru
                            </small>
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </section>
              ) : (
                <article lang={r.language} className={"study color" + s.index}>
                  <p className="eyebrow">
                    {q
                      ? t("SORU 0", "QUESTION 0") +
                        (questionIndex + 1) +
                        " / " +
                        String(lesson.questions.length).padStart(2, "0")
                      : t("DERS 0", "LESSON 0") + (s.index + 1)}
                  </p>
                  <h1 tabIndex={-1} ref={current}>
                    {q ? (
                      <MathText text={m.prompt} />
                    ) : screen === "lesson" ? (
                      lesson.title
                    ) : (
                      m.score
                    )}
                  </h1>
                  <Suspense fallback={null}>
                    <Guide m={m} answer={s.answer} />
                  </Suspense>
                  {r.sign && (
                    <Suspense fallback={null}>
                      <SignLessonPanel
                        lines={m.lines}
                        en={m.en}
                        lessonIndex={screen === "lesson" ? s.index : undefined}
                        quizState={
                          q
                            ? {
                                answered: choice !== undefined,
                                correct: choice === correct,
                              }
                            : undefined
                        }
                      />
                    </Suspense>
                  )}
                  {screen === "lesson" ? (
                    <>
                      {r.focus && (
                        <div className="readerSteps">
                          {t("Adım", "Step")} {m.step + 1} / 3
                        </div>
                      )}
                      {m.intro && (
                        <p>
                          <MathText text={lesson.intro} />
                        </p>
                      )}
                      {m.figure && (
                        <figure>
                          <div
                            className="fraction"
                            role="img"
                            aria-label={m.desc}
                          >
                            {Array.from({ length: lesson.parts }, (_, i) => (
                              <i
                                key={i}
                                className={i < lesson.filled ? "filled" : ""}
                              />
                            ))}
                          </div>
                          <figcaption>
                            <strong>
                              <MathText text={lesson.caption} />
                            </strong>
                            {r.language !== "en" && (
                              <FractionWords text={lesson.caption} />
                            )}
                            {r.descriptions && <p>{m.desc}</p>}
                          </figcaption>
                        </figure>
                      )}
                      {m.example && (
                        <p>
                          <MathText
                            text={
                              r.language === "en"
                                ? lesson.example
                                : exampleFor(s.index, effectivePrefs)
                            }
                          />
                        </p>
                      )}
                      {teacher && m.example && (
                        <AnswerKey
                          questions={lesson.questions.map(
                            ([prompt, options, correct, why]) => ({
                              prompt,
                              options,
                              correct,
                              why,
                            }),
                          )}
                        />
                      )}
                      <div className="readerNext">
                        {m.step > 0 && (
                          <button onClick={m.back}>
                            <ArrowLeft />
                            {t("Önceki adım", "Previous step")}
                          </button>
                        )}
                        {teacher && m.example ? (
                          <button
                            className="primary"
                            onClick={() => go("home")}
                          >
                            Derslere dön
                            <ArrowRight />
                          </button>
                        ) : (
                          <button
                            className="primary"
                            aria-keyshortcuts="Alt+Enter"
                            onClick={m.forward}
                          >
                            {m.action}
                            <ArrowRight />
                          </button>
                        )}
                      </div>
                    </>
                  ) : q ? (
                    <>
                      {m.options.map((o, i) => (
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
                          aria-keyshortcuts={"Alt+" + (i + 1)}
                          disabled={choice !== undefined}
                          key={i}
                          onClick={() => s.answer(i)}
                        >
                          <span>{"ABC"[i]}</span>
                          {r.sign && (
                            <Suspense fallback={null}>
                              <OptionSignBadge index={i} />
                            </Suspense>
                          )}
                          <MathText text={o} />
                          {r.targets && (
                            <kbd className="keyHint">Alt+{i + 1}</kbd>
                          )}
                          {choice !== undefined && correct === i && (
                            <Check aria-label={t("Doğru", "Correct")} />
                          )}
                          {choice === i && i !== correct && (
                            <b aria-label={t("Yanlış", "Incorrect")}>×</b>
                          )}
                        </button>
                      ))}
                      {!teacher && (
                        <QuizHelper
                          h={help}
                          answered={choice !== undefined}
                          chosen={choice}
                        />
                      )}
                      {choice !== undefined && (
                        <div role="status" tabIndex={-1} ref={feedback}>
                          {r.sign && (
                            <Suspense fallback={null}>
                              <VisualFeedbackCue
                                correct={choice === correct}
                                en={m.en}
                              />
                            </Suspense>
                          )}
                          <p>
                            <strong>
                              <MathText text={m.answer} />
                            </strong>{" "}
                            <MathText text={m.why} />
                          </p>
                          <button
                            className="primary"
                            aria-keyshortcuts="Alt+Enter"
                            onClick={s.next}
                          >
                            {m.next}
                            <ArrowRight />
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <p>{m.advice}</p>
                      <div className="flex gap-4 flex-wrap">
                        <button
                          className="primary"
                          onClick={() => go("progress")}
                        >
                          {teacher
                            ? t("Önizleme sonuçları", "Preview results")
                            : t("İlerlemem", "My progress")}
                          <ArrowRight />
                        </button>
                        <button onClick={s.retry}>
                          <RotateCcw />
                          {t("Tekrar çöz", "Try again")}
                        </button>
                      </div>
                    </>
                  )}
                </article>
              )}
            </Courses>
          )}
        </Suspense>
      </main>
      {extrasReady && (
        <Suspense fallback={null}>
          <AccessPanel preferSign={r.sign} />
          <VoiceControl />
        </Suspense>
      )}
    </div>
  );
}
