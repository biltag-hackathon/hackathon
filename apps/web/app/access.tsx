"use client";
import { useEffect } from "react";
import {
  ArrowLeft,
  MessagesSquare,
  RefreshCw,
  Phone,
  Volume2,
} from "lucide-react";
import { topics } from "@esitai/shared/src/assistant";
import { lessons } from "@esitai/shared";
import {
  channels,
  modes,
  delays,
  delayLabel,
  planLabels,
  type Mode,
} from "@esitai/shared/src/access";
import { useAccess, type AccessModel } from "@esitai/shared/src/use-access";
import { learnerStore } from "./device-store";
import { client } from "./account";
const device = {
  ...learnerStore,
  id: () => crypto.randomUUID(),
  api:
    process.env.NEXT_PUBLIC_API_URL ??
    (typeof location !== "undefined" &&
    ["127.0.0.1", "localhost"].includes(location.hostname)
      ? "http://127.0.0.1:8100"
      : undefined),
  compose: async (number: string, text: string) => {
    window.location.href =
      "sms:" + number + "?body=" + encodeURIComponent(text);
    return "unknown" as const;
  },
};
export function useStudentAccess(owner: string | null, active: boolean) {
  const m = useAccess(owner, active, client, device);
  useEffect(() => {
    const go = () => {
      if (active || m.saved.pending.length) void m.sync();
    };
    window.addEventListener("online", go);
    return () => window.removeEventListener("online", go);
  }, [active, m.saved.pending.length, m.sync]);
  return m;
}
export function Access({ m, back }: { m: AccessModel; back: () => void }) {
  const { saved: s, busy, call } = m;
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  if (!m.ready) return <p role="status">Geçmiş yükleniyor…</p>;
  return (
    <section className="reach">
      <div className="tutorHeading">
        <button onClick={back}>
          <ArrowLeft />
          Asistana dön
        </button>
        <button disabled={busy || s.mode !== "net"} onClick={() => m.sync()}>
          <RefreshCw />
          Eşitle
        </button>
      </div>
      <h1>Eğitim erişim asistanı</h1>
      <div className="reachTabs">
        {Object.entries(modes).map(([mode, label]) => (
          <button
            key={mode}
            disabled={busy}
            aria-pressed={s.mode === mode}
            onClick={() => m.mode(mode as Mode)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="reachGrid">
        <div className="reachMain">
          <section>
            <h2>
              <MessagesSquare />
              Kısa dersler
            </h2>
            <small>Hazır içerik · Kesirler</small>
            <div className="reachRow">
              {topics.map((topic, i) => (
                <button
                  key={topic}
                  aria-pressed={m.topic === topic}
                  onClick={() => m.select(topic)}
                >
                  {lessons[i].title}
                </button>
              ))}
            </div>
            <p>
              {s.mode === "net"
                ? "Sorunu yaz veya bir etkinlik seç. Bağlantı kesilirse mesajın cihazda bekler."
                : s.mode === "offline"
                  ? "Sorular bu cihazda bekler. İnternet moduna döndüğünde eşitlenir."
                  : "SMS ücretli olabilir. Kişisel bilgi yazma. Mesajlar uygulamasında onaylamadan gönderim yapılmaz."}
            </p>
            <div className="reachRow">
              {["Konuyu anlat", "Soru sor", "Farklı anlat"].map((label) => (
                <button
                  key={label}
                  disabled={busy}
                  onClick={() => m.send(label)}
                >
                  {label}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                m.send();
              }}
            >
              <input
                aria-label="Kısa soru"
                value={m.input}
                onChange={(e) => m.setInput(e.target.value)}
                maxLength={180}
                placeholder="Örn. Payda nedir?"
              />
              <button
                className="reachPrimary"
                disabled={busy || !m.input.trim()}
              >
                {s.mode === "sms"
                  ? "Taslak hazırla"
                  : s.mode === "offline"
                    ? "Sıraya al"
                    : "Gönder"}
              </button>
            </form>
            {s.mode === "sms" && s.draft && (
              <div className="reachAlert">
                <strong>
                  Tahmini {m.parts} SMS · Operatör ücreti uygulanabilir
                </strong>
                <p>{m.text}</p>
                {s.number ? (
                  <button disabled={busy} onClick={m.compose}>
                    Onayla ve Mesajlar’da aç
                  </button>
                ) : (
                  <p>
                    Doğrulanmış bir geçit hattı bağlı değil. Taslak
                    gönderilmedi.
                  </p>
                )}
                <button onClick={m.discard}>Taslağı sil</button>
              </div>
            )}
            <p role="status">{m.message}</p>
            {m.problem && <p role="alert">{m.problem}</p>}
            {s.pending.map((c) => (
              <p key={c.id}>Bekliyor · {c.text}</p>
            ))}
            {s.waiting.map((c) => (
              <p key={c.id}>Teslim doğrulanmadı · {c.text}</p>
            ))}
          </section>
          <section>
            <h2>Ortak geçmiş</h2>
            {!m.rows.length && (
              <p>İnternet, SMS ve telefon çalışmaların burada görünecek.</p>
            )}
            {m.rows.map((r) => {
              const reply = m.answerFor(r.id);
              return (
                <article key={r.id}>
                  <small>
                    {channels[r.channel]} ·{" "}
                    {lessons[topics.indexOf(r.topic)].title} ·{" "}
                    {new Date(r.time).toLocaleString("tr-TR")}
                  </small>
                  <p>{r.text}</p>
                  {r.options && (
                    <div className="reachRow">
                      {r.options.map((o, i) => (
                        <button
                          key={i}
                          disabled={busy || !!reply || m.waitingFor(r.id)}
                          aria-pressed={reply?.choice === i}
                          onClick={() =>
                            m.send("yanit " + r.id + " " + "ABC"[i], r.topic)
                          }
                        >
                          {"ABC"[i]} · {o}
                        </button>
                      ))}
                    </div>
                  )}
                  {reply && <strong>{reply.text}</strong>}
                </article>
              );
            })}
          </section>
        </div>
        <aside>
          <section>
            <h2>SMS kartı</h2>
            <p>
              Gelen EAI1 mesajlarını imzasıyla yapıştır; birden çok kartı aynı
              anda ekleyebilirsin. Eksik parçalar tamamlanana kadar bekler.
            </p>
            {m.summary.answered > 0 && (
              <p role="status">
                {"SMS ile " +
                  m.summary.answered +
                  " soru çözdün, " +
                  m.summary.firstTry +
                  " tanesini ilk denemede bildin. Sonuçlar ilerlemene eklenir."}
              </p>
            )}
            <textarea
              aria-label="SMS yanıtı"
              rows={3}
              maxLength={8000}
              value={m.paste}
              onChange={(e) => m.setPaste(e.target.value)}
              placeholder="EAI1 …"
            />
            <div className="reachRow">
              <button disabled={busy || !m.paste} onClick={() => m.ingest()}>
                SMS’i doğrula
              </button>
              <button
                disabled={busy}
                onClick={async () => {
                  const text = await navigator.clipboard
                    ?.readText()
                    .catch(() => "");
                  if (text?.includes("EAI1 ")) m.ingest(text.slice(0, 8000));
                  else m.setPaste(text ?? "");
                }}
              >
                Panodan yapıştır
              </button>
              {s.mode === "net" && (
                <button disabled={busy} onClick={m.demo}>
                  SMS provası
                </button>
              )}
            </div>
            {!!s.fragment && (
              <button onClick={m.discard}>Eksik parçayı sil</button>
            )}
          </section>
          <section>
            <h2>
              <Phone />
              Telefon provası
            </h2>
            <p>Gerçek arama yapılmaz. Seçtiğin konuyu tuşlarla çalış.</p>
            {call && (
              <>
                <p className="reachAlert">{call.text}</p>
                <button
                  onClick={() => {
                    const u = new SpeechSynthesisUtterance(call.text);
                    u.lang = "tr-TR";
                    window.speechSynthesis.cancel();
                    window.speechSynthesis.speak(u);
                  }}
                >
                  <Volume2 />
                  Sesli dinle
                </button>
              </>
            )}
            {s.mode !== "net" ? (
              <small>Prova için İnternet modunu aç.</small>
            ) : !call || call.done ? (
              <button disabled={busy} onClick={() => m.phone()}>
                Provayı başlat
              </button>
            ) : (
              <div className="reachRow">
                {["1", "2", "3", "4", "9", "Bitir"].map((v) => (
                  <button
                    key={v}
                    disabled={busy}
                    onClick={() => {
                      window.speechSynthesis?.cancel();
                      m.phone(v);
                    }}
                  >
                    {v}
                  </button>
                ))}
              </div>
            )}
          </section>
          <section>
            <h2>Planlı hatırlatmalar</h2>
            {!s.allowed.length ? (
              <p>
                Canlı gönderim kapalı. Doğrulanmış hat ve öğrenci ile veli onayı
                gerekir.
              </p>
            ) : (
              <>
                <small>
                  Seçili konu için tek seferlik hatırlatma. Ücret uygulanabilir.
                </small>
                <div className="reachRow">
                  {delays.map((n) => (
                    <button
                      key={n}
                      aria-pressed={m.delay === n}
                      onClick={() => m.setDelay(n)}
                    >
                      {delayLabel(n)} sonra
                    </button>
                  ))}
                </div>
                {["Öğrenci onayı", "Veli onayı"].map((l, i) => (
                  <label key={i}>
                    <input
                      type="checkbox"
                      checked={m.consents[i]}
                      onChange={() => m.toggle(i)}
                    />{" "}
                    {l}
                  </label>
                ))}
                {s.allowed.map((k) => (
                  <div key={k} className="reachRow">
                    <button
                      disabled={
                        busy || s.mode !== "net" || !m.consents.every(Boolean)
                      }
                      onClick={() => m.plan(k)}
                    >
                      {k === "sms" ? "SMS sorusu planla" : "Arama planla"}
                    </button>
                    <button
                      disabled={busy || s.mode !== "net"}
                      onClick={() => m.plan(k, true)}
                    >
                      {k === "sms" ? "SMS’leri durdur" : "Aramaları durdur"}
                    </button>
                  </div>
                ))}
              </>
            )}
            {s.plans.map((p, i) => (
              <small key={i}>
                {p.kind === "sms" ? "SMS" : "Arama"} ·{" "}
                {new Date(p.due * 1000).toLocaleString("tr-TR")} ·{" "}
                {planLabels[p.state]}
              </small>
            ))}
          </section>
        </aside>
      </div>
    </section>
  );
}
