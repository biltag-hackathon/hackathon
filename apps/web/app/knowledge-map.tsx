"use client";
import { smsSummary } from "@esitai/shared/src/access";
import { useRef } from "react";
import { get, set } from "idb-keyval";
import {
  ArrowRight,
  BookOpen,
  Check,
  CircleDashed,
  Compass,
  Flag,
  Lightbulb,
  MapPinned,
  RefreshCw,
} from "lucide-react";
import {
  curriculum,
  labels,
  skills,
  type Status,
} from "@esitai/shared/src/knowledge";
import {
  useMap,
  useMapReview,
  type MapProps,
  type Sharing,
} from "@esitai/shared/src/use-map";
import { RadarConsent } from "./radar";
import { client } from "./account";

const store = {
  getItem: async (key: string) => (await get<string>(key)) ?? null,
  setItem: (key: string, value: string) => set(key, value),
};
const icons = {
  unknown: CircleDashed,
  checking: Compass,
  support: Flag,
  shown: Check,
};
export function KnowledgeMap(props: MapProps) {
  const m = useMap(props, store);
  const detail = useRef<HTMLDivElement>(null);
  function focus(action: () => void) {
    action();
    requestAnimationFrame(() => {
      detail.current?.focus({ preventScroll: true });
      detail.current?.scrollIntoView({ block: "nearest" });
    });
  }
  if (!m.ready) return <p role="status">Bilgi haritan hazırlanıyor…</p>;
  const q = m.question;
  return (
    <section className="knowledge">
      <div className="mapTitle">
        <h2>
          <MapPinned />
          Bilgi haritam
        </h2>
        <span>{m.shown} / 6 beceri gösterildi</span>
      </div>
      {m.error && (
        <p role="alert">
          Asistan geçmişi okunamadı. Diğer cevaplarınla devam edebilirsin.
        </p>
      )}
      <div className="mapNodes" role="group" aria-label="Kesir becerileri">
        {skills.map((id) => {
          const state = m.status[id],
            Icon = icons[state];
          return (
            <button
              key={id}
              aria-pressed={m.skill === id}
              data-state={state}
              onClick={() => focus(() => m.choose(id))}
            >
              <span>
                <Icon />
              </span>
              <strong>{curriculum[id].name}</strong>
              <small>{labels[state]}</small>
            </button>
          );
        })}
      </div>
      <div className="mapGrid">
        <div className="mapRoute">
          <h3>
            <Compass />
            Kişisel rotam
          </h3>
          <p>{m.reason}</p>
          {!!m.today.length && (
            <>
              <strong>Bugün · {props.minutes} dk</strong>
              <ol>
                {m.today.map((id, i) => (
                  <li key={id}>
                    <button
                      aria-current={m.skill === id ? "step" : undefined}
                      onClick={() => focus(() => m.choose(id))}
                    >
                      <b>{i + 1}</b>
                      {curriculum[id].name}
                      <ArrowRight />
                    </button>
                  </li>
                ))}
              </ol>
              {m.route.length > m.today.length && (
                <small>
                  Sonraki günlere {m.route.length - m.today.length} adım kaldı.
                </small>
              )}
            </>
          )}
        </div>
        <div tabIndex={-1} className="mapDetail" ref={detail}>
          <small>
            {m.next === m.skill ? "Sıradaki adım" : "Seçtiğin beceri"} ·{" "}
            {labels[m.status[m.skill]]}
          </small>
          <h3>{m.item.name}</h3>
          {!q ? (
            <>
              <p>{m.summary}</p>
              {!!m.hint && (
                <p className="mapHint">
                  <Lightbulb />
                  {m.hint}
                </p>
              )}
              <div className="mapNeeds">
                {m.item.needs.length ? "Önce gerekenler" : "Başlangıç becerisi"}
                {m.item.needs.map((id) => (
                  <button key={id} onClick={() => focus(() => m.choose(id))}>
                    {curriculum[id].name}
                  </button>
                ))}
              </div>
              <p>{m.item.tip}</p>
            </>
          ) : (
            <>
              <strong>{q[0]}</strong>
              <div className="mapChoices">
                {q[1].map((option, i) => (
                  <button
                    key={i}
                    disabled={m.answer !== undefined}
                    aria-pressed={m.answer === i}
                    onClick={() => m.respond(i)}
                  >
                    {option}
                  </button>
                ))}
              </div>
              {m.answer !== undefined && (
                <div role="status" className="mapFeedback">
                  <strong>
                    {m.answer === q[2]
                      ? "Doğru!"
                      : "Doğru cevap " + q[1][q[2]] + "."}
                  </strong>{" "}
                  {q[3]}
                  {m.hint && <p>{m.hint}</p>}
                </div>
              )}
            </>
          )}
          <div className="mapControls">
            {(!q || m.answer !== undefined) && (
              <button className="mapGo" onClick={() => focus(m.start)}>
                {q ? "Yeni soru" : "Kısa soru çöz"}
                <ArrowRight />
              </button>
            )}
            {m.canFollow && (
              <button onClick={() => focus(m.follow)}>Rotama dön</button>
            )}
            {!q && (
              <button onClick={() => props.study(m.item.lesson)}>
                <BookOpen />
                Dersi aç
              </button>
            )}
          </div>
        </div>
      </div>
      <p className="mapNote">
        Bu cihazdaki son iki doğru yanıt beceriyi gösterir. Son yanlış, tekrar
        önerisi verir. Harita soruları ders puanını değiştirmez.
      </p>
      {props.room && (
        <MapReview
          key={props.room}
          room={props.room}
          owner={props.owner}
          learner={props.owner}
          status={m.status}
        />
      )}
      {!props.room && (
        <p className="mapNote">
          Radar paylaşımı isteğe bağlıdır. Kullanmak için Profilim bölümünden
          çalışma planını bir sınıfla paylaş. Hangi bilgileri göndereceğini
          burada ayrıca seçebilirsin.
        </p>
      )}
      {props.room && props.radar && (
        <RadarConsent
          key={"radar" + props.room}
          owner={props.owner}
          room={props.room}
          trials={m.trials}
          sms={smsSummary(props.access ?? [])}
          {...props.radar}
        />
      )}
    </section>
  );
}
export function MapReview(props: Sharing) {
  const r = useMapReview(client, props);
  const student = !!props.status;
  return (
    <section className="mapReview">
      <h3>{student ? "Öğretmen desteği" : "Bilgi haritasını değerlendir"}</h3>
      {r.error ? (
        <p role="alert">
          Harita paylaşımına erişilemedi. Bağlantıyı ve paylaşım iznini kontrol
          et.
        </p>
      ) : r.busy ? (
        <p role="status">Güncelleniyor…</p>
      ) : student ? (
        <p>
          {r.snapshot
            ? "Özet paylaşıldı. Yeniden paylaşırsan eski değerlendirme silinir."
            : "Planını paylaştığın öğretmene yalnızca altı becerinin şu anki durumunu gönderebilirsin."}
        </p>
      ) : !r.snapshot ? (
        <p>Öğrenci henüz bir harita paylaşmadı.</p>
      ) : (
        <p>
          Paylaşılan özeti inceleyip kendi değerlendirmeni kaydet. Öğrencinin
          otomatik rotası değişmez.
        </p>
      )}
      {r.snapshot && r.draft && (
        <>
          {student && (
            <strong>
              {r.snapshot.reviewed
                ? "Öğretmen değerlendirmesi"
                : "Paylaşılan özet"}
            </strong>
          )}
          <div className="mapMarks">
            {skills.map((id) => (
              <label key={id}>
                {curriculum[id].name}
                {student ? (
                  <b>{labels[r.draft![id]]}</b>
                ) : (
                  <>
                    <small>{labels[r.snapshot!.snapshot[id]]}</small>
                    <select
                      aria-label={curriculum[id].name}
                      disabled={r.busy}
                      value={r.draft![id]}
                      onChange={(e) =>
                        r.edit({ ...r.draft!, [id]: e.target.value as Status })
                      }
                    >
                      {Object.entries(labels).map(([key, label]) => (
                        <option key={key} value={key}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </>
                )}
              </label>
            ))}
          </div>
        </>
      )}
      <div className="mapControls">
        {student && !r.error && (
          <button disabled={r.busy} onClick={r.share}>
            {r.snapshot ? "Özeti güncelle" : "Özeti paylaş"}
          </button>
        )}
        {student && r.snapshot && (
          <button disabled={r.busy} onClick={r.remove}>
            Paylaşımı kaldır
          </button>
        )}
        {!student && r.snapshot && (
          <button disabled={r.busy} onClick={r.save}>
            Değerlendirmeyi kaydet
          </button>
        )}
        <button disabled={r.busy} onClick={r.refresh}>
          <RefreshCw />
          Haritayı yenile
        </button>
      </div>
      {r.saved && <p role="status">Değerlendirme kaydedildi.</p>}
    </section>
  );
}
