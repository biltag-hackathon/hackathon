"use client";
import { lazy, useEffect } from "react";
import { get, set } from "idb-keyval";
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { useCourses, type CourseCache } from "@esitai/shared/src/courses";
import type { Profile } from "@esitai/shared/src/account";
import type { Personalization } from "@esitai/shared/src/use-materials";
const SourceEditor = lazy(() =>
  import("./materials").then((m) => ({ default: m.SourceEditor })),
);
const MaterialReader = lazy(() =>
  import("./materials").then((m) => ({ default: m.MaterialReader })),
);
import { client } from "./account";

const cache: CourseCache = {
  read: (key) => get(key),
  write: (key, data) => set(key, data),
};
type Props = Personalization & {
  children: React.ReactNode;
  visitClasses: () => void;
  visitPanel: () => void;
};
export function Courses(props: Props & { profile: Profile | null }) {
  if (!props.profile) return <>{props.children}</>;
  return (
    <Library {...props} profile={props.profile}>
      {props.children}
    </Library>
  );
}
function Library({
  profile,
  visitClasses,
  visitPanel,
  children,
  prefs,
  scores,
}: Props & { profile: Profile }) {
  const m = useCourses(client, profile, cache);
  const { mode, active } = m;
  useEffect(() => {
    const reload = () => void m.refresh();
    window.addEventListener("online", reload);
    return () => window.removeEventListener("online", reload);
  }, [m.refresh]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [mode]);
  const emptyStudent =
    mode === "list" &&
    !m.teacher &&
    !m.courses.length &&
    m.status !== "loading" &&
    !m.notice &&
    m.status !== "offline";
  return (
    <>
      {emptyStudent && children}
      <section className="courseShelf" aria-label={m.heading}>
        {mode === "list" && m.teacher && (
          <div className="teacherStart">
            <div>
              <span>ÖĞRETMEN</span>
              <h1>Sınıf çalışma alanı</h1>
              <p>
                {m.status === "loading"
                  ? "Derslerin hazırlanıyor…"
                  : m.roomCount
                    ? m.roomCount +
                      " sınıf · " +
                      m.courses.length +
                      " ders · " +
                      m.assignedCount +
                      " ders paylaşıldı"
                    : "Sınıfını oluşturup katılım kodunu öğrencilerinle paylaş."}
              </p>
            </div>
            <button onClick={visitClasses}>
              <BookOpen />
              {m.roomCount ? "Sınıfları yönet" : "İlk sınıfını oluştur"}
            </button>
            <button onClick={visitPanel}>
              Panele git <ChevronRight />
            </button>
          </div>
        )}
        <div className="courseHeader">
          {mode === "list" ? (
            <h2>{m.heading}</h2>
          ) : (
            <button
              type="button"
              disabled={m.busy}
              onClick={() => m.navigate("list")}
            >
              <ArrowLeft />
              Derslere dön
            </button>
          )}
          <button
            type="button"
            className="refreshCourses"
            aria-label="Dersleri yenile"
            disabled={m.busy}
            onClick={m.refresh}
          >
            <RefreshCw />
          </button>
          {m.teacher && mode === "list" && (
            <button
              className="sourceStart"
              onClick={() => m.navigate("source")}
            >
              Kaynaktan hazırla
            </button>
          )}
          {m.teacher && mode === "list" && (
            <button
              className="courseAction"
              onClick={() => m.navigate("create")}
            >
              <Plus /> Ders oluştur
            </button>
          )}
        </div>
        {m.status === "offline" && (
          <p role="status">
            Dersler güncellenemedi. Son kaydedilen listeyi görüyorsun.
          </p>
        )}
        {m.notice && (
          <p role="status" className="classNotice">
            {m.notice}
          </p>
        )}
        {mode === "list" ? (
          <>
            {!m.courses.length && (
              <p className="emptyCourses">
                {m.status === "loading" ? "Dersler yükleniyor…" : m.empty}
              </p>
            )}
            {emptyStudent && (
              <button className="returnLink joinPrompt" onClick={visitClasses}>
                Kodla sınıfa katıl <ChevronRight />
              </button>
            )}
            <div className="courseRows">
              {m.courses.map((c) => (
                <button
                  className="courseRow"
                  key={c.id}
                  onClick={() => m.navigate("read", c.id)}
                >
                  <span className="lessonIcon">
                    <BookOpen />
                  </span>
                  <span className="courseInfo">
                    <strong>{c.title}</strong>
                    <small>
                      {c.rooms.map((r) => r.name).join(", ") ||
                        "Henüz atanmadı"}
                      {!m.teacher && " · " + c.teacher} · {c.topics.length} konu
                    </small>
                  </span>
                  <ChevronRight />
                </button>
              ))}
            </div>
          </>
        ) : mode === "read" ? (
          active && (
            <article className="courseDetail">
              <p className="eyebrow">
                {active.rooms.map((r) => r.name).join(", ") || "Henüz atanmadı"}{" "}
                · {active.teacher}
              </p>
              <h2>{active.title}</h2>
              {m.teacher && m.available.length > 0 && (
                <button
                  className="courseAction"
                  onClick={() => m.navigate("assign", active.id)}
                >
                  Sınıfa ata
                </button>
              )}
              {active.material ? (
                <MaterialReader
                  material={active.material}
                  topics={active.topics}
                  prefs={prefs}
                  scores={scores}
                />
              ) : (
                active.topics.map((t, i) => (
                  <section key={i}>
                    <h3>
                      {i + 1}. {t.title}
                    </h3>
                    <p>{t.body}</p>
                  </section>
                ))
              )}
            </article>
          )
        ) : (
          <form
            className="courseEditor"
            onSubmit={(e) => {
              e.preventDefault();
              void m.submit();
            }}
          >
            <fieldset disabled={m.busy}>
              {mode === "source" ? (
                <SourceEditor m={m.source} />
              ) : (
                <h2>{mode === "create" ? "Yeni ders" : active?.title}</h2>
              )}
              {mode === "create" && (
                <>
                  <label>
                    Ders adı
                    <input
                      autoComplete="off"
                      maxLength={100}
                      placeholder="Örn. Fen bilimleri"
                      value={m.title}
                      onChange={(e) => m.setTitle(e.target.value)}
                    />
                  </label>
                  {m.topics.map((t, i) => (
                    <div className="topicEditor" key={i}>
                      <div className="flex justify-between items-center">
                        <span className="eyebrow">KONU {i + 1}</span>
                        {m.topics.length > 1 && (
                          <button
                            type="button"
                            aria-label={"Konu " + (i + 1) + " sil"}
                            onClick={() => m.remove(i)}
                          >
                            <Trash2 />
                          </button>
                        )}
                      </div>
                      <label>
                        Konu başlığı
                        <input
                          maxLength={100}
                          placeholder="Örn. Suyun hâlleri"
                          value={t.title}
                          onChange={(e) =>
                            m.editTopic(i, "title", e.target.value)
                          }
                        />
                      </label>
                      <label>
                        Konu anlatımı
                        <textarea
                          maxLength={5000}
                          rows={4}
                          placeholder="Öğrencilerin okuyacağı metni yaz."
                          value={t.body}
                          onChange={(e) =>
                            m.editTopic(i, "body", e.target.value)
                          }
                        />
                      </label>
                    </div>
                  ))}
                  {m.topics.length < 20 && (
                    <button className="addTopic" type="button" onClick={m.add}>
                      <Plus />
                      Konu ekle
                    </button>
                  )}
                </>
              )}
              {(mode !== "source" || m.source.draft) && (
                <>
                  <h3>Sınıflar</h3>
                  <div className="roomChoices">
                    {m.available.map((r) => (
                      <label key={r.id}>
                        <input
                          type="checkbox"
                          checked={m.selected.includes(r.id)}
                          onChange={() => m.toggle(r.id)}
                        />
                        {r.name}
                      </label>
                    ))}
                  </div>
                  {!m.available.length ? (
                    <p>
                      Önce dersi kaydet. Sınıflarım sekmesinde sınıf
                      oluşturduktan sonra dersi açıp atayabilirsin.
                    </p>
                  ) : (
                    mode === "create" && (
                      <p>Sınıf seçmezsen dersi yalnızca sen görebilirsin.</p>
                    )
                  )}
                  {m.error && (
                    <p className="classError" role="alert">
                      {m.error}
                    </p>
                  )}
                  <button className="courseAction" type="submit">
                    {m.submitText}
                  </button>
                </>
              )}
            </fieldset>
          </form>
        )}
      </section>
      {mode === "list" && !emptyStudent && children}
    </>
  );
}
