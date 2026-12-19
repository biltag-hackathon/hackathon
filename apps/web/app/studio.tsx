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
import { labs } from "@esitai/shared/src/lab";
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
}: {
  s: App;
  shelf: Shelf;
  prefs?: Preferences | null;
  reader: Reader;
  teacher: boolean;
  onlyStats?: boolean;
}) {
  const { nextIndex, done } = view(s);
  const o = learningOverview(s.practice, s.scores, nextIndex, prefs);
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
              "conic-gradient(#078979 " + o.percentage + "%,#e1f0ec 0%)",
          }}
        >
          <b>%{o.percentage}</b>
        </span>
        <div>
          <strong>
            {o.count} / {catalogue.length} konu
          </strong>
          <p>{o.count ? "Tamamlandı" : "İlk konunu seç"}</p>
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
          {subjects.map((name, i) => {
            const list = catalogue.filter((t) => t.subject === i);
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
                    : "SIRADAKİ KONU"}
            </p>
            <h1>{name}</h1>
            <p>
              {o.next ? subjects[o.next.subject] : "Matematik"} ·{" "}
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
          </div>
          {!reader.lite && !reader.focus && <img alt="" src={img(vista)} />}
        </section>
        {stats}
      </div>
      <div className="discoverTitle">
        <h2>{teacher ? "Öğretim araçları" : "Keşfet"}</h2>
      </div>
      <section className="discoverGrid">
        {(
          [
            [
              "library",
              "Kütüphane",
              subjects.length + " alan · " + catalogue.length + " konu",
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
export function Library({ s, m }: { s: App; m: Shelf }) {
  const { t, question: q, index: i } = m;
  const focus = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (t) focus.current?.focus();
  }, [t, i, m.testing]);
  if (t)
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
              <button className="primary" onClick={m.begin}>
                {m.complete
                  ? "Tekrar çöz"
                  : m.row.length
                    ? "Teste devam et"
                    : "Teste başla"}
                <ArrowRight />
              </button>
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
                  {o}
                  {m.review && j === q.correct && <Check />}
                </button>
              ))}
              {m.review && (
                <div role="status">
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
  return (
    <section className="libraryPage">
      <div className="pageIntro">
        <div>
          <h1>Kütüphane</h1>
          <p>
            {catalogue.length} konu · {subjects.length} alan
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
      <div className="filters">
        {["Tümü", ...subjects].map((name, i) => (
          <button
            key={name}
            aria-pressed={m.filter === i - 1}
            onClick={() => m.setFilter(i - 1)}
          >
            {name}
          </button>
        ))}
        <button aria-pressed={m.saved} onClick={() => m.toggle(!m.saved)}>
          <Bookmark />
          Kaydettiklerim
        </button>
      </div>
      <div className="libraryGrid">
        {m.matches.map((item) => {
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
              <button className="topicCard" onClick={() => m.open(item.id)}>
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
                    ? (s.practice.drafts[item.id] ?? s.answers[item.id])?.length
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
      {!m.matches.length && (
        <div className="overviewStats">
          <h2>{m.saved ? "Bu seçimde kayıtlı konu yok" : "Konu bulunamadı"}</h2>
          <button onClick={m.reset}>Tüm konuları göster</button>
        </div>
      )}
      <p className="storageNote">
        Yer imiyle konuları kaydedebilirsin. Ek konuların sonuçları bu cihazda
        tutulur.
      </p>
    </section>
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
