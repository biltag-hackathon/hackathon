import { useGraphics } from "./graphics";
import { covers } from "./covers";
import { useState, useEffect, useRef, lazy, Suspense } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Search,
  Clock3,
  Check,
  Lightbulb,
  RotateCcw,
  Play,
  Gamepad2,
  BookOpen,
  Target,
  GraduationCap,
  MessagesSquare,
} from "lucide-react";
import { type App, view, lessons } from "@esitai/shared";
import {
  catalogue,
  learningOverview,
  subjects,
  swatches,
} from "@esitai/shared/src/library";
import { useLibrary } from "@esitai/shared/src/use-library";
import { useGames } from "@esitai/shared/src/use-games";
import {
  palette,
  games,
  rounds,
  puzzle,
  type Board,
} from "@esitai/shared/src/games";
import { gameDrawing, vista } from "@esitai/shared/src/studio-art";
import { LabBoundary } from "@esitai/shared/src/lab-boundary";
import type { Preferences } from "@esitai/shared/src/learning";
import type { Reader } from "@esitai/shared/src/reader";
import { studyLesson } from "@esitai/shared/src/reader";
import { topicItem, useQuizHelp } from "@esitai/shared/src/use-quiz-help";
import { client } from "./account";
import { QuizHelper, quizApi } from "./quiz-help";
import { AnswerKey } from "./answer-key";
import { labs } from "@esitai/shared/src/lab";
import { grades } from "@esitai/shared/src/curriculum";
// İşaret dili bileşenleri yalnız işitme desteği açıkken gerekir: sonradan yüklenir
const signPanel = () => import("./sign-panel");
const OptionSignBadge = lazy(() =>
  signPanel().then((m) => ({ default: m.OptionSignBadge })),
);
const SignLessonPanel = lazy(() =>
  signPanel().then((m) => ({ default: m.SignLessonPanel })),
);
const VisualFeedbackCue = lazy(() =>
  signPanel().then((m) => ({ default: m.VisualFeedbackCue })),
);
const Canvas = lazy(() => import("./game-canvas"));
const img = (svg: string) => "data:image/svg+xml," + encodeURIComponent(svg);
type Shelf = ReturnType<typeof useLibrary>;
export function Overview({
  s,
  shelf,
  prefs,
  reader,
  teacher,
  onlyStats = false,
  learner = false,
}: {
  s: App;
  shelf: Shelf;
  prefs?: Preferences | null;
  reader: Reader;
  teacher: boolean;
  onlyStats?: boolean;
  /** Giriş yapmış öğrenci: asistan kısayolu gösterilir. */
  learner?: boolean;
}) {
  const { nextIndex, done } = view(s);
  const o = learningOverview(
    s.practice,
    s.scores,
    nextIndex,
    prefs,
    shelf.grade,
  );
  const scoped = shelf.grade !== undefined && o.gradeTotal > 0;
  const start = () => {
    if (o.next) {
      s.go("library");
      shelf.open(o.next.id);
    } else s.open(Math.max(0, nextIndex));
  };
  const isNew = !o.next && !done && !s.practice.recent;
  const l = studyLesson(Math.max(0, nextIndex), reader, prefs);
  const name = o.next?.title ?? (isNew ? "Kesirlerle tanış" : l.title);
  const stats = (
    <section className="overviewStats">
      <h2>{teacher ? "Önizleme özeti" : "Çalışma özeti"}</h2>
      <div className="meterRow">
        <span
          className="meterCircle"
          style={{
            background:
              "conic-gradient(#078979 " +
              (scoped ? o.gradePercentage : o.percentage) +
              "%,#e1f0ec 0%)",
          }}
        >
          <b>%{scoped ? o.gradePercentage : o.percentage}</b>
        </span>
        <div>
          <strong>
            {scoped
              ? o.inGrade + " / " + o.gradeTotal + " konu"
              : o.count + " / " + catalogue.length + " konu"}
          </strong>
          <p>
            {scoped
              ? shelf.grade +
                ". sınıf · " +
                (o.inGrade ? "Tamamlandı" : "İlk konunu seç")
              : o.count
                ? "Tamamlandı"
                : "İlk konunu seç"}
          </p>
        </div>
      </div>
      <div className="statsLine">
        <Target />
        Doğru yanıt{" "}
        <strong>
          {o.questions ? o.earned + " / " + o.questions : "Henüz yok"}
        </strong>
      </div>
      <div className="statsLine">
        <Gamepad2 />
        Oyun rekorları{" "}
        <strong>
          {Object.values(s.practice.games).reduce((a, b) => a + b, 0)} /{" "}
          {games.length * rounds} tur
        </strong>
      </div>
      {!onlyStats && (
        <button onClick={() => s.go("progress")}>
          Ayrıntıları gör <ArrowRight />
        </button>
      )}
    </section>
  );
  if (onlyStats)
    return (
      <div className="overviewGrid detailsGrid">
        {stats}
        <section className="overviewStats">
          <h2>Konu sonuçları</h2>
          {shelf.courses.map(({ subject: i }) => {
            const name = subjects[i];
            const list = catalogue.filter(
              (t) => t.subject === i && t.level === shelf.viewing,
            );
            return (
              <div className="statsLine" key={name}>
                {name}
                <strong>
                  {list.filter((t) => o.finished[t.id] !== undefined).length} /{" "}
                  {list.length}
                </strong>
              </div>
            );
          })}
          <button onClick={() => s.go("library")}>
            Kütüphaneyi aç <ArrowRight />
          </button>
        </section>
      </div>
    );
  return (
    <>
      {!teacher && (
        <div className="overviewGrid">
          <section className="hero studioHero">
            <div>
              <p className="eyebrow">
                <BookOpen />
                {teacher
                  ? "DERS ÖNİZLEME"
                  : isNew
                    ? "İLK ADIM"
                    : o.pending
                      ? "KALDIĞIN YER"
                      : learner
                        ? "BUGÜNKÜ DERSİN"
                        : "SIRADAKİ KONU"}
              </p>
              <h1>{name}</h1>
              <p>
                {o.next ? subjects[o.next.subject] : "Matematik"} ·{" "}
                {o.next ? o.next.level + ". sınıf · " : ""}
                {o.next?.minutes ?? l.minutes} dk ·{" "}
                {o.next?.questions.length ?? l.questions.length} soru
              </p>
              <button className="primary" onClick={start}>
                {isNew
                  ? "Derse başla"
                  : nextIndex < 0 && !o.next
                    ? "Dersleri tekrarla"
                    : o.pending || s.practice.recent || done
                      ? "Devam et"
                      : "Derse başla"}
                <ArrowRight />
              </button>
              {learner && (
                <div className="heroExtras">
                  {prefs && <span>Günlük hedefin · {prefs.minutes} dk</span>}
                  <button onClick={() => s.go("assistant")}>
                    <MessagesSquare />
                    Takıldım, asistana sor
                  </button>
                </div>
              )}
            </div>
            {!reader.lite && !reader.focus && <img alt="" src={img(vista)} />}
          </section>
          {stats}
        </div>
      )}
      <div className="discoverTitle">
        <h2>{teacher ? "Öğretim araçları" : "Keşfet"}</h2>
      </div>
      <section className="discoverGrid">
        {(
          [
            [
              "library",
              "Kütüphane",
              (shelf.grade ?? shelf.viewing) +
                ". sınıf · " +
                shelf.courses.length +
                " ders",
              covers.books,
            ],
            [
              "lab",
              "Sanal laboratuvar",
              Object.keys(labs).length + " deney ve atölye",
              covers.bench,
            ],
            [
              "games",
              "Oyun odası",
              games.length + " eğitici oyun",
              covers.orbit,
            ],
          ] as const
        ).map(([id, title, detail, art]) => (
          <button key={id} onClick={() => s.go(id)}>
            {!reader.lite && !reader.focus && <img src={art} alt="" />}
            <span>
              <strong>{title}</strong>
              <small>{detail}</small>
            </span>
            <ArrowRight />
          </button>
        ))}
      </section>
    </>
  );
}
export function Library({
  s,
  m,
  reader,
  teacher = false,
}: {
  s: App;
  m: Shelf;
  reader?: Reader;
  teacher?: boolean;
}) {
  const { t, question: q, index: i } = m;
  const focus = useRef<HTMLHeadingElement>(null);
  const help = useQuizHelp(
    client,
    quizApi,
    topicItem(t, i),
    m.grade ?? t?.level ?? 5,
  );
  useEffect(() => {
    if (t) focus.current?.focus();
  }, [t, i, m.testing]);
  if (t) {
    const signLines = !m.testing
      ? [t.title, t.intro, t.example]
      : q
        ? m.review
          ? [
              m.row[i] === q.correct
                ? "Doğru!"
                : "Doğru yanıt: " + q.options[q.correct],
              q.why,
            ]
          : [q.prompt, ...q.options.map((opt, idx) => "ABC"[idx] + ". " + opt)]
        : [t.title + " tamamlandı · " + m.result + " / " + t.questions.length];
    return (
      <div className="topicReader">
        <button className="returnLink" onClick={m.back}>
          <ArrowLeft />
          Konulara dön
        </button>
        <article
          className="study"
          style={{ "--tint": swatches[t.subject][0] } as React.CSSProperties}
        >
          <small>
            {subjects[t.subject]} · {t.title}
          </small>
          {reader?.sign && (
            <Suspense fallback={null}>
              <SignLessonPanel
                lines={signLines}
                en={reader.language === "en"}
                quizState={
                  m.testing && q
                    ? {
                        answered: m.review,
                        correct: m.row[i] === q.correct,
                      }
                    : undefined
                }
                textHint={[t.title, t.intro, q?.prompt ?? ""].join(" ")}
              />
            </Suspense>
          )}
          {!m.testing ? (
            <>
              <h1 ref={focus} tabIndex={-1}>
                {t.title}
              </h1>
              <p>{t.intro}</p>
              <div className="tip">
                <strong>Bir örnek</strong>
                <p>{t.example}</p>
              </div>
              {teacher ? (
                <AnswerKey questions={t.questions} />
              ) : (
                <button className="primary" onClick={m.begin}>
                  {m.complete
                    ? "Tekrar çöz"
                    : m.row.length
                      ? "Teste devam et"
                      : "Teste başla"}
                  <ArrowRight />
                </button>
              )}
            </>
          ) : q ? (
            <>
              <p>
                Soru {i + 1} / {t.questions.length}
              </p>
              <h1 tabIndex={-1} ref={focus}>
                {q.prompt}
              </h1>
              {q.options.map((o, j) => (
                <button
                  key={o}
                  onClick={() => m.answer(j)}
                  disabled={m.review}
                  className={
                    "option " +
                    (m.review && q.correct === j
                      ? "right"
                      : m.row[i] === j
                        ? "wrong"
                        : "")
                  }
                >
                  <span>{"ABC"[j]}</span>
                  {reader?.sign && (
                    <Suspense fallback={null}>
                      <OptionSignBadge index={j} />
                    </Suspense>
                  )}
                  {o}
                  {m.review && j === q.correct && <Check />}
                </button>
              ))}
              <QuizHelper h={help} answered={m.review} chosen={m.row[i]} />
              {m.review && (
                <div role="status">
                  {reader?.sign && (
                    <Suspense fallback={null}>
                      <VisualFeedbackCue
                        correct={q.correct === m.row[i]}
                        en={reader.language === "en"}
                      />
                    </Suspense>
                  )}
                  <p>
                    <strong>
                      {q.correct === m.row[i]
                        ? "Doğru!"
                        : "Doğru yanıt " + q.options[q.correct] + "."}
                    </strong>{" "}
                    {q.why}
                  </p>
                  <button className="primary" onClick={m.advance}>
                    {m.complete ? "Sonucu gör" : "Sonraki soru"}
                    <ArrowRight />
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              <h1 ref={focus} tabIndex={-1}>
                {m.result} / {t.questions.length} doğru
              </h1>
              <p>
                {m.result === t.questions.length
                  ? "Konuyu tamamladın."
                  : "Açıklamayı gözden geçirip tekrar deneyebilirsin."}
              </p>
              <div className="flex gap-4 flex-wrap">
                <button className="primary" onClick={m.back}>
                  Kütüphaneye dön
                </button>
                <button onClick={() => m.open(t.id)}>Konuyu tekrar aç</button>
              </div>
            </>
          )}
        </article>
      </div>
    );
  }
  return (
    <section className="libraryPage">
      <div className="pageIntro">
        <div>
          <h1>Kütüphane</h1>
          <p>
            {m.viewing}. sınıf · {m.courses.length} ders ·{" "}
            {m.courses.reduce((a, c) => a + c.units.length, 0)} ünite
          </p>
        </div>
        <label>
          <Search />
          <input
            type="search"
            aria-label="Konu ara"
            placeholder="Konu ara"
            value={m.query}
            onChange={(e) => m.search(e.target.value)}
          />
        </label>
      </div>
      <div className="filters gradeFilters" role="group" aria-label="Sınıf">
        {grades.map((g) => (
          <button
            key={g}
            aria-pressed={m.viewing === g}
            onClick={() => m.browse(g)}
          >
            {g}. sınıf
            {m.grade === g ? " · Benim" : ""}
          </button>
        ))}
      </div>
      <div className="filters" role="group" aria-label="Ders">
        {[-1, ...m.gradeSubjects].map((i) => (
          <button
            key={i}
            aria-pressed={m.filter === i}
            onClick={() => m.setFilter(i)}
          >
            {i < 0 ? "Tüm dersler" : subjects[i]}
          </button>
        ))}
        <button aria-pressed={m.saved} onClick={() => m.toggle(!m.saved)}>
          <Bookmark />
          Kaydettiklerim
        </button>
      </div>
      {m.sections.map((course) => (
        <section className="courseBlock" key={course.subject}>
          <h2
            style={
              {
                "--tone": swatches[course.subject][1],
                "--soft": swatches[course.subject][0],
              } as React.CSSProperties
            }
          >
            <GraduationCap />
            {subjects[course.subject]}
          </h2>
          {course.units.map((unit, n) => (
            <div className="unitBlock" key={unit.id}>
              <h3>
                <span>Ünite {n + 1}</span>
                {unit.title}
                {!unit.items.length && <em>Yakında</em>}
              </h3>
              {unit.items.length > 0 && (
                <div className="libraryGrid">
                  {unit.items.map((item) => {
                    const pinned = s.practice.bookmarks.includes(item.id),
                      score = m.finished[item.id];
                    const length = item.length;
                    return (
                      <article
                        key={item.id}
                        style={
                          {
                            "--tone": swatches[item.subject][1],
                            "--soft": swatches[item.subject][0],
                          } as React.CSSProperties
                        }
                      >
                        <button
                          className="topicCard"
                          onClick={() => m.open(item.id)}
                        >
                          <small>
                            <GraduationCap />
                            {subjects[item.subject]}
                          </small>
                          <strong>
                            {item.core >= 0
                              ? studyLesson(item.core, s.reader).title
                              : item.title}
                          </strong>
                          <span>
                            <Clock3 />
                            {item.minutes} dk ·{" "}
                            {score === undefined
                              ? (
                                  s.practice.drafts[item.id] ??
                                  s.answers[item.id]
                                )?.length
                                ? "Devam et"
                                : length + " soru"
                              : score + "/" + length + " doğru"}
                            <ArrowRight />
                          </span>
                        </button>
                        <button
                          className="bookmark"
                          aria-label={item.title + " kaydet"}
                          aria-pressed={pinned}
                          onClick={() => m.bookmark(item.id)}
                        >
                          <Bookmark fill={pinned ? "currentColor" : "none"} />
                        </button>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </section>
      ))}
      {!m.sections.length && (
        <div className="overviewStats">
          <h2>{m.saved ? "Bu seçimde kayıtlı konu yok" : "Konu bulunamadı"}</h2>
          <button onClick={m.reset}>Tüm konuları göster</button>
        </div>
      )}
      <p className="storageNote">
        Yer imiyle konuları kaydedebilirsin. Ek konuların sonuçları bu cihazda
        tutulur. “Yakında” yazan ünitelerin içerikleri hazırlanıyor.
      </p>
    </section>
  );
}
export function GradePicker({
  current,
  choose,
  cancel,
}: {
  current?: number;
  choose: (n: number) => void;
  cancel?: () => void;
}) {
  return (
    <section className="gradePicker" aria-labelledby="grade-title">
      <div className="gradeHead">
        <h2 id="grade-title">Kaçıncı sınıftasın?</h2>
        <p>Derslerini ve konularını sınıfına göre gösterelim.</p>
      </div>
      <div className="filters">
        {grades.map((g) => (
          <button
            key={g}
            aria-pressed={current === g}
            onClick={() => choose(g)}
          >
            {g}. sınıf
          </button>
        ))}
        {cancel && <button onClick={cancel}>Vazgeç</button>}
      </div>
    </section>
  );
}
export function CourseCards({
  s,
  shelf,
  change,
}: {
  s: App;
  shelf: Shelf;
  change: () => void;
}) {
  return (
    <>
      <div className="pickHeading">
        <h2>{shelf.viewing}. sınıf derslerim</h2>
        <button onClick={change}>
          {shelf.fromProfile ? "Profilde değiştir" : "Sınıfı değiştir"}
          <ArrowRight />
        </button>
      </div>
      <div className="pickGrid courseGrid">
        {shelf.courses.map((c) => {
          const items = c.units.flatMap((u) => u.items);
          const done = items.filter(
            (t) => shelf.finished[t.id] !== undefined,
          ).length;
          return (
            <button
              key={c.subject}
              onClick={() => {
                shelf.openCourse(c.subject);
                s.go("library");
              }}
            >
              <span
                style={{
                  background: swatches[c.subject][0],
                  color: swatches[c.subject][1],
                }}
              >
                {subjects[c.subject]}
              </span>
              <strong>{c.units.length} ünite</strong>
              <small>
                {items.length
                  ? done + " / " + items.length + " konu tamamlandı"
                  : "İçerikler yakında"}
              </small>
            </button>
          );
        })}
      </div>
    </>
  );
}
function Stage({
  board,
  reader,
  m,
}: {
  board: Board;
  reader: Reader;
  m: ReturnType<typeof useGames>;
}) {
  const [reduced, reduce] = useState(true),
    [flat, preferFlat] = useState(false);
  const { supported, failed } = useGraphics(reader.lite);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => reduce(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [reader.lite]);
  const draw = <img alt="" src={img(gameDrawing(board))} />;
  return (
    <>
      <div className="gameStage" aria-hidden="true">
        {supported && !flat ? (
          <LabBoundary onFailure={failed} fallback={draw}>
            <Suspense fallback={draw}>
              <Canvas
                board={board}
                reduced={reduced}
                choose={m.choose}
                route={m.route}
                visit={m.visit}
              />
            </Suspense>
          </LabBoundary>
        ) : (
          draw
        )}
      </div>
      {supported && (
        <div className="viewSwitch">
          <button onClick={() => preferFlat(!flat)}>
            {flat ? "3D görünüm" : "2D görünüm"}
          </button>
          {!flat && (
            <span>
              {
                {
                  robot: "Komut eklemek için komşu kareye dokun.",
                  orbit: "Yanıtını seçmek için geçide dokun.",
                  cubes: "Küp eklemek için kuleye dokun.",
                }[board.game]
              }
            </span>
          )}
        </div>
      )}
    </>
  );
}
export function Games({ s, reader }: { s: App; reader: Reader }) {
  const m = useGames(s, () => window.scrollTo(0, 0));
  const { info, board: b } = m;
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (
        !b ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        document.querySelector("dialog[open]")
      )
        return;
      const i =
        b.game === "robot"
          ? ["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft"].indexOf(e.key)
          : ["1", "2", "3", "4"].indexOf(e.key);
      if (i >= 0) {
        e.preventDefault();
        if (!e.repeat) m.choose(i);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  if (!info || !b)
    return (
      <section className="gameHub">
        <div className="pageIntro">
          <div>
            <h1>Oyun odası</h1>
            <p>Her oyunda {rounds} tur var. Süre sınırı yok.</p>
          </div>
        </div>
        <div className="gameGrid">
          {games.map((g) => (
            <button key={g.id} onClick={() => m.play(g.id)}>
              <img
                alt=""
                src={
                  reader.lite
                    ? img(
                        gameDrawing({
                          game: g.id,
                          position: 12,
                          stage: puzzle(0, 2),
                          pick: -1,
                          blocks: [2, 4, 3, 1],
                          won: false,
                        }),
                      )
                    : covers[g.id]
                }
              />
              <span>
                <small style={{ color: g.color, background: g.tint }}>
                  {g.skill}
                </small>
                <strong>{g.title}</strong>
                {g.intro}
                <b>
                  <Play />
                  {s.practice.games[g.id]
                    ? "En iyi tur " + s.practice.games[g.id] + " / " + rounds
                    : "Oyuna başla"}
                  <ArrowRight />
                </b>
              </span>
            </button>
          ))}
        </div>
        <p className="storageNote">
          En iyi turların bu cihazda saklanır. Hafif görünümde oyunlar 2D
          açılır.
        </p>
      </section>
    );
  return (
    <section className="playing">
      <div className="gameHeader">
        <button className="returnLink" onClick={m.back}>
          <ArrowLeft />
          Oyunlara dön
        </button>
        <h1>{info.title}</h1>
        <b>
          Tur {m.level + 1} / {rounds}
        </b>
      </div>
      <div className="gameLayout">
        <div>
          <Stage board={b} reader={reader} m={m} />
          <div className="roundDots">
            {Array.from({ length: rounds }, (_, i) => (
              <i
                key={i}
                className={
                  i < m.level || (i === m.level && m.won)
                    ? "cleared"
                    : i === m.level
                      ? "here"
                      : ""
                }
              />
            ))}
          </div>
        </div>
        <section className="overviewStats gameControls">
          <small>{info.skill}</small>
          <h2>{m.prompt}</h2>
          <p>{m.detail}</p>
          {b.game === "robot" && (
            <p className="boardDesc">
              Robot {Math.floor(b.position / 4) + 1}. satır,{" "}
              {(b.position % 4) + 1}. sütunda. Hedef üst sırada{" "}
              {b.stage.goal + 1}. sütun.{" "}
              {reader.descriptions &&
                "Kayalar (satır, sütun) " +
                  b.stage.rocks
                    .map((n) => [Math.floor(n / 4) + 1, (n % 4) + 1].join(","))
                    .join(" · ")}
            </p>
          )}
          <div className={"gameChoices " + b.game}>
            {m.choices.map((text, i) => (
              <button
                key={i}
                data-choice={i}
                onClick={() => m.choose(i)}
                aria-pressed={b.pick === i}
                disabled={
                  m.moving ||
                  m.won ||
                  (b.game === "robot" && m.steps.length >= 12)
                }
              >
                <i style={{ background: palette[i] }} />
                {text}
              </button>
            ))}
          </div>
          {m.note && (
            <div className="tip" role="status">
              {m.note}
            </div>
          )}
          {m.won ? (
            <button className="studioMain" onClick={m.next}>
              {m.final ? "Yeniden oyna" : "Sonraki tur"}
              <ArrowRight />
            </button>
          ) : (
            <>
              {b.game !== "orbit" && (
                <button
                  className="studioMain"
                  disabled={m.moving || (b.game === "robot" && !m.steps.length)}
                  onClick={m.run}
                >
                  {b.game === "robot" ? "Çalıştır" : "Kontrol et"}
                  <Play />
                </button>
              )}
              <div className="gameTools">
                {b.game === "robot" && (
                  <button
                    disabled={m.moving || !m.steps.length}
                    onClick={m.undo}
                  >
                    Geri al
                  </button>
                )}
                <button onClick={m.reset}>
                  <RotateCcw />
                  Sıfırla
                </button>
                <button aria-pressed={m.hint} onClick={m.toggle}>
                  <Lightbulb />
                  {m.hint ? "Gizle" : "Çözümü gör"}
                </button>
              </div>
              {m.hint && <p className="gameHint">{m.solution}</p>}
            </>
          )}
        </section>
      </div>
    </section>
  );
}
