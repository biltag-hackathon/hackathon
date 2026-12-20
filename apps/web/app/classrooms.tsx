"use client";
import { useEffect, useState } from "react";
import { get, set } from "idb-keyval";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  GraduationCap,
  Plus,
  RefreshCw,
  Users,
} from "lucide-react";
import {
  displayCode,
  useClassrooms,
  type ClassCache,
} from "@esitai/shared/src/classrooms";
import { helpLabels } from "@esitai/shared/src/use-quiz-help";
import type { Profile } from "@esitai/shared/src/account";
import { Booklets } from "./booklets";
import { SharedPlans } from "./learner";
import { client } from "./account";

const cache: ClassCache = {
  read: (key) => get(key),
  write: (key, list) => set(key, list),
};

export function Classrooms({ profile }: { profile: Profile }) {
  const m = useClassrooms(client, profile, cache);
  const [copied, setCopied] = useState("");
  const [copyError, setCopyError] = useState(false);
  useEffect(() => {
    const reload = () => void m.refresh();
    window.addEventListener("online", reload);
    return () => window.removeEventListener("online", reload);
  }, [m.refresh]);
  async function copy(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopyError(false);
      setCopied(code);
    } catch {
      setCopyError(true);
    }
  }
  return (
    <section className="classPage">
      <div className="classIntro">
        <div>
          <p className="eyebrow">{m.teacher ? "ÖĞRETMEN" : "ÖĞRENCİ"}</p>
          <h1>{m.title}</h1>
          <p>{m.description}</p>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void m.submit();
          }}
        >
          <label htmlFor="classInput">{m.label}</label>
          <div className="classFields">
            <input
              id="classInput"
              autoComplete="off"
              maxLength={m.teacher ? 64 : 24}
              placeholder={m.placeholder}
              value={m.input}
              onChange={(e) => m.setInput(e.target.value)}
              disabled={m.busy}
            />
            <button type="submit" disabled={m.busy} className="primary">
              {m.teacher ? <Plus /> : <ArrowRight />}
              {m.busy ? "Bekle…" : m.title}
            </button>
          </div>
        </form>
      </div>
      {m.error && (
        <p className="classError" role="alert">
          {m.error}
        </p>
      )}
      {m.notice && (
        <p className="classNotice" role="status">
          <Check />
          {m.notice}
        </p>
      )}
      <div className="heading flex items-center justify-between">
        <h2>Sınıflarım</h2>
        <button className="reload" onClick={m.refresh} disabled={m.busy}>
          <RefreshCw /> Yenile
        </button>
      </div>
      {m.offline && <p role="status">{m.stale}</p>}
      {copyError && (
        <p role="alert">Kod kopyalanamadı. Kodu seçerek kopyalayabilirsin.</p>
      )}
      {m.loading ? (
        <p role="status">Sınıflar yükleniyor…</p>
      ) : !m.rooms.length && !m.offline ? (
        <div className="classEmpty">
          <Users />
          {m.teacher
            ? "Henüz sınıf oluşturmadın."
            : "Henüz bir sınıfa katılmadın."}
        </div>
      ) : null}
      <div className="classList">
        {m.rooms.map((room) => {
          const open = m.expanded === room.id;
          return (
            <article
              key={room.id}
              className={"room " + (m.highlight === room.id ? "highlight" : "")}
            >
              <div className="roomTitle">
                <span>
                  <GraduationCap />
                </span>
                <h3>{room.name}</h3>
              </div>
              {room.teacher && <p>Öğretmen · {room.teacher}</p>}
              {room.code && (
                <div className="roomCode">
                  <div>
                    <span>Sınıf kodu</span>
                    <strong>{displayCode(room.code)}</strong>
                  </div>
                  <button onClick={() => copy(room.code!)}>
                    {copied === room.code ? (
                      <>
                        <Check />
                        Kopyalandı
                      </>
                    ) : (
                      <>
                        <Copy />
                        Kopyala
                      </>
                    )}
                  </button>
                </div>
              )}
              {room.members && (
                <>
                  <button
                    className="members"
                    aria-expanded={open}
                    onClick={() => m.setExpanded(open ? "" : room.id)}
                  >
                    <Users />
                    {room.members.length} öğrenci
                    <ChevronDown />
                  </button>
                  {open &&
                    (room.members.length ? (
                      <ol>
                        {room.members.map((name, i) => (
                          <li key={i}>{name}</li>
                        ))}
                      </ol>
                    ) : (
                      <p>Henüz katılan öğrenci yok.</p>
                    ))}
                </>
              )}
              {m.teacher && room.help && (
                <fieldset className="quizHelpSetting">
                  <legend>Testlerde yapay zekâ yardımı</legend>
                  <select
                    aria-label="Yardım düzeyi"
                    value={room.help}
                    onChange={(e) =>
                      m.setHelp(
                        room.id,
                        e.target.value as typeof room.help & string,
                        room.hints ?? 2,
                      )
                    }
                  >
                    {(["yok", "ipucu", "cevap"] as const).map((k) => (
                      <option key={k} value={k}>
                        {helpLabels[k]}
                      </option>
                    ))}
                  </select>
                  {room.help !== "yok" && (
                    <select
                      aria-label="Soru başına ipucu"
                      value={room.hints ?? 2}
                      onChange={(e) =>
                        m.setHelp(room.id, room.help!, Number(e.target.value))
                      }
                    >
                      {[1, 2, 3].map((n) => (
                        <option key={n} value={n}>
                          Soru başına en fazla {n} ipucu
                        </option>
                      ))}
                    </select>
                  )}
                </fieldset>
              )}
              {m.teacher && <Booklets owner={profile.id} room={room.id} />}
              {m.teacher && open && (
                <SharedPlans profile={profile} room={room.id} />
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
