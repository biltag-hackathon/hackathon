"use client";
import { useEffect } from "react";
import {
  ArrowRight,
  ChartNoAxesColumn,
  RefreshCw,
  Users,
  BookOpen,
  Radio,
  ChevronDown,
  Check,
  Lightbulb,
  WifiOff,
  FileText,
  TriangleAlert,
  CircleCheck,
} from "lucide-react";
import { topics } from "@esitai/shared/src/assistant";
import { lessons } from "@esitai/shared";
import {
  tabs,
  filters,
  fields,
  shareLabels,
  type Meter,
  rate,
  percent,
  details,
  recommendations,
  stamp,
} from "@esitai/shared/src/radar";
import {
  useRadar,
  useWorkspace,
  useConsent,
  type ConsentProps,
  type PanelProps,
  type WorkspaceProps,
} from "@esitai/shared/src/use-radar";
import { client } from "./account";
import { learnerStore } from "./device-store";

export function RadarConsent(props: ConsentProps) {
  const m = useConsent(client, props);
  return (
    <section className="radar consent">
      <h3>Radar paylaşımı</h3>
      <p>
        Yalnızca {props.name} öğretmenine, adınla birlikte seçtiğin güncel özeti
        gönder. Sohbet ve tek tek yanıtlar paylaşılmaz. Yeni sonuçlar için
        tekrar paylaşman gerekir. Test puanlarını art arda paylaşırsan
        öğretmenin son iki paylaşımı görebilir.
      </p>
      {m.status && <p>{m.status}</p>}
      <div className="rFilters">
        {fields.map((f) => (
          <button
            key={f}
            disabled={m.busy || !m.ready}
            aria-pressed={m.selected.includes(f)}
            onClick={() => m.toggle(f)}
          >
            {m.selected.includes(f) && <Check />}
            {shareLabels[f]}
          </button>
        ))}
      </div>
      {m.selected.includes("methods") && (
        <p>{m.checks} tamamlanmış yöntem kontrolü</p>
      )}
      <div className="rRow">
        <button
          className="rMain"
          disabled={!m.ready || m.busy || !m.selected.length}
          onClick={m.save}
        >
          {m.saved ? "Radar özetini güncelle" : "Radar özetini paylaş"}
        </button>
        {m.saved && (
          <button disabled={m.busy} onClick={m.remove}>
            Radar paylaşımını kaldır
          </button>
        )}
        <button disabled={m.busy} onClick={m.refresh}>
          Radar durumunu yenile
        </button>
      </div>
      {!!m.message && <p role="status">{m.message}</p>}
    </section>
  );
}
function Bar({ item, kind = "green" }: { item: Meter; kind?: string }) {
  return (
    <div className={"rBar " + kind}>
      <div>
        <strong>{item.label}</strong>
        <b>{rate(item.count, item.total)}</b>
      </div>
      <div className="rTrack" aria-hidden="true">
        <i style={{ width: (percent(item.count, item.total) ?? 0) + "%" }} />
      </div>
      <small>
        {item.count} / {item.total}
        {item.note ? " · " + item.note : ""}
      </small>
    </div>
  );
}
export function TeacherPanel(props: PanelProps) {
  const panel = useRadar(client, learnerStore, props.owner);
  const { room, rooms, updated, busy, error, online } = panel;
  useEffect(() => {
    const reconnect = () => void panel.refresh();
    const visibility = () => (document.hidden ? panel.hide() : reconnect());
    window.addEventListener("online", reconnect);
    window.addEventListener("offline", panel.hide);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.removeEventListener("online", reconnect);
      window.removeEventListener("offline", panel.hide);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [panel.refresh, panel.hide]);
  return (
    <section className="radar panel">
      <div className="rHero">
        <div>
          <div className="rKicker">ÖĞRETMEN</div>
          <h1>Öğretmen paneli</h1>
          <p>
            {updated
              ? (online ? "Son eşitleme · " : "Kayıtlı özet · ") + updated
              : busy
                ? "Sınıflar yükleniyor…"
                : "Güncel özet için bağlantı gerekli."}
          </p>
        </div>
        <div className="rRow">
          {room && (
            <select
              aria-label="Panel sınıfı"
              value={room.id}
              onChange={(e) => panel.choose(e.target.value)}
            >
              {rooms.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          )}
          <button
            onClick={panel.refresh}
            disabled={busy}
            aria-label="Paneli yenile"
          >
            <RefreshCw />
          </button>
          <button onClick={props.classes}>Sınıf yönetimi</button>
          <button onClick={props.courses}>Ders ve atama</button>
        </div>
      </div>
      {error && (
        <p role="status" className="rNotice">
          {error}
        </p>
      )}
      {!room && !busy && online && (
        <div className="rBox">
          <h2>İlk sınıfını oluştur</h2>
          <p>
            Sınıf koduyla öğrenci ekleyebilir veya cihazı olmayan öğrenci için
            kâğıt kaydı açabilirsin.
          </p>
          <button className="rMain" onClick={props.classes}>
            Sınıf oluştur <ArrowRight />
          </button>
        </div>
      )}
      {room && (
        <RoomPanel
          key={room.id}
          owner={props.owner}
          room={room}
          panel={panel}
          classes={props.classes}
        />
      )}
    </section>
  );
}
function RoomPanel(props: WorkspaceProps & { classes: () => void }) {
  const { room: d, panel } = props;
  const { tab, move, online } = panel;
  const api =
    process.env.NEXT_PUBLIC_API_URL ??
    (["localhost", "127.0.0.1"].includes(location.hostname)
      ? "http://127.0.0.1:8100"
      : undefined);
  const m = useWorkspace(
    client,
    learnerStore,
    props,
    () => crypto.randomUUID(),
    api,
  );
  const actions = recommendations(d);
  const gap = d.gaps[0];
  const low = d.scores.filter((x) => x.total && x.count * 3 < x.total * 2);
  const today = [
    d.risks > 0 && {
      Icon: WifiOff,
      tag: "Erişim",
      text: d.risks + " öğrenci erişim kısıtı bildirdi.",
      action: "Radarı aç",
      run: () => move(1),
    },
    !!gap?.count && {
      Icon: Lightbulb,
      tag: "Tekrar",
      text:
        gap.count +
        " öğrenciye " +
        gap.label.toLocaleLowerCase("tr") +
        " tekrarı öneriliyor.",
      action: "Öğrencileri gör",
      run: () => {
        m.change(1);
        m.search("");
        move(2);
      },
    },
    low.length > 0 && {
      Icon: TriangleAlert,
      tag: "Test",
      text: low[0].label + " testinde ortalama üçte ikinin altında.",
      action: "Önerileri gör",
      run: () => move(3),
    },
    d.paper > 0 && {
      Icon: FileText,
      tag: "Kâğıt",
      text: d.paper + " kâğıt kaydı var. Kitapçıkları hazırla.",
      action: "Kitapçıklara git",
      run: props.classes,
    },
  ].filter((x) => !!x);
  return (
    <>
      <section className="rToday" aria-labelledby="today-title">
        <h2 id="today-title">Bugün dikkat etmeniz gerekenler</h2>
        {today.length ? (
          <ul>
            {today.map(({ Icon, tag, text, action, run }) => (
              <li key={tag}>
                <span className="rTodayTag">
                  <Icon aria-hidden="true" />
                  {tag}
                </span>
                <p>{text}</p>
                <button onClick={run}>
                  {action} <ArrowRight aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rTodayCalm">
            <CircleCheck aria-hidden="true" />
            Şu an acil bir durum yok. Öğrenciler sonuç paylaştıkça burada
            görünecek.
          </p>
        )}
      </section>
      <div className="rStats">
        {(
          [
            [Users, d.size, "Öğrenci", "Kâğıt kaydı · " + d.paper],
            [BookOpen, d.courses, "Atanan ders", "Ödevler dahil"],
            [
              ChartNoAxesColumn,
              d.shared,
              "Radar özeti",
              "Hesaplı öğrenci · " + (d.size - d.paper),
            ],
            [
              Radio,
              d.access ? d.risks : "—",
              "Erişim kısıtı",
              d.access + " erişim bildirimi",
            ],
          ] as const
        ).map(([Icon, n, label, hint]) => (
          <div key={label}>
            <Icon />
            <strong>{n}</strong>
            <b>{label}</b>
            <small>{hint}</small>
          </div>
        ))}
      </div>
      <div className="rTabs" role="group" aria-label="Panel bölümleri">
        {tabs.map((v, i) => (
          <button key={v} aria-pressed={i === tab} onClick={() => move(i)}>
            {v}
          </button>
        ))}
      </div>
      {tab === 0 && (
        <>
          <div className="rGrid">
            <section className="rBox">
              <h2>Sınıf başarısı</h2>
              <p>Paylaşılan en iyi test sonuçları · Doğru / toplam soru</p>
              {d.scores.map((row) => (
                <Bar key={row.label} item={row} />
              ))}
              <Bar item={d.paperScore} kind="purple" />
            </section>
            <section className="rBox">
              <h2>Ortak öğrenme eksikleri</h2>
              <p>
                Tekrar önerilen / değerlendirilen öğrenci. Önce paylaşılan
                harita, yoksa doğrulanmış kitapçık kullanılır.
              </p>
              {d.gaps.some((g) => g.total) ? (
                d.gaps
                  .filter((g) => g.total)
                  .map((row) => <Bar key={row.id} item={row} kind="orange" />)
              ) : (
                <p>Henüz harita veya kitapçık verisi yok.</p>
              )}
              <button
                onClick={() => {
                  m.change(1);
                  m.search("");
                  move(2);
                }}
              >
                Tekrar önerilerini incele <ArrowRight />
              </button>
            </section>
            <section className="rBox">
              <h2>Öğretim yöntemleri</h2>
              <p>
                {d.contributors} öğrenci · Aynı kontrolde anlatımdan önce ve
                sonra iki soru. Sonuçlar yöntemlerin etkisini tek başına
                göstermez.
              </p>
              {d.pairs.map((row) => (
                <Bar key={row.label} item={row} kind="purple" />
              ))}
            </section>
            <section className="rBox rAdvice">
              <h2>
                <Lightbulb /> Sınıf için öneriler
              </h2>
              {actions.map((a) => (
                <p key={a}>{a}</p>
              ))}
              <button onClick={() => move(3)}>
                Çalışma hazırla <ArrowRight />
              </button>
            </section>
          </div>
        </>
      )}
      {tab === 1 && (
        <div className="rGrid">
          <section className="rBox">
            <h2>Teknolojik erişim</h2>
            <button
              aria-pressed={m.positive}
              onClick={() => m.onlyPositive(!m.positive)}
            >
              Yalnızca bildirilen ihtiyaçlar
            </button>
            <p>
              {d.access} öğrenci paylaştı. Aynı kişi birden fazla grupta yer
              alabilir.
            </p>
            {!m.needs.length && <p>Bu filtrede erişim bildirimi yok.</p>}
            {m.needs.map((row) => (
              <Bar key={row.label} item={row} kind="orange" />
            ))}
            <button
              onClick={() => {
                m.change(2);
                m.search("");
                move(2);
              }}
            >
              Erişim desteğini incele <ArrowRight />
            </button>
          </section>
          <section className="rBox">
            <h2>Okuma tercihleri</h2>
            <p>
              {d.reading} öğrenci paylaştı. Tercihler materyal hazırlamaya
              yardımcı olur.
            </p>
            {!m.readingNeeds.length && <p>Bu filtrede okuma tercihi yok.</p>}
            {m.readingNeeds.map((row) => (
              <Bar key={row.label} item={row} kind="purple" />
            ))}
            <p>Kâğıt kayıtları ve paylaşılmayan bilgiler oranlara katılmaz.</p>
          </section>
          <section className="rBox rWide">
            <h2>Erişim ve test sonuçları</h2>
            <p>
              Kısıtlı grupta interneti sınırlı olan, cihazı ortak kullanan veya
              kişisel akıllı cihazı olmayanlar yer alır. Aynı testi paylaşan en
              az üçer öğrenci gerekir. Fark, neden göstermez.
            </p>
            {d.comparisons.map((x) => (
              <div key={x.label} className="rCompare">
                <strong>{x.label}</strong>
                <span>{x.info}</span>
                <span>{x.text}</span>
              </div>
            ))}
            <p>{actions[0]}</p>
          </section>
        </div>
      )}
      {tab === 2 && (
        <section className="rBox">
          <h2>Öğrenci gelişimi</h2>
          {!online ? (
            <p>Öğrenci raporları yalnızca bağlantı varken açılır.</p>
          ) : (
            <>
              <input
                type="search"
                aria-label="Öğrenci ara"
                placeholder="Öğrenci ara"
                value={m.query}
                onChange={(e) => m.search(e.target.value)}
              />
              <div className="rFilters">
                {filters.map((f, i) => (
                  <button
                    key={i}
                    aria-pressed={m.filter === i}
                    onClick={() => m.change(i)}
                  >
                    {f}
                  </button>
                ))}
              </div>
              {!m.people.length && <p>Eşleşen öğrenci yok.</p>}
              {m.people.map((p) => {
                const open = m.expanded === p.id,
                  doc = details(p);
                return (
                  <div key={p.id} className="rPerson">
                    <button
                      aria-expanded={open}
                      onClick={() => m.expand(open ? "" : p.id)}
                    >
                      {p.name} · {p.paper ? "Kâğıt" : "Sınıf"} ·{" "}
                      {p.id.slice(0, 4)}
                      <ChevronDown />
                    </button>
                    {open && (
                      <div>
                        {p.at && <small>Radar özeti · {stamp(p.at)}</small>}
                        {doc.rows.map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                        {doc.recommendations.map((a) => (
                          <p className="rNotice" key={a}>
                            {a}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </>
          )}
        </section>
      )}
      {tab === 3 && (
        <div className="rGrid">
          <section className="rBox">
            <h2>Çalışma önerisi</h2>
            <p>{actions[0]}</p>
            <select
              aria-label="Öneri konusu"
              disabled={m.busy}
              value={m.topic}
              onChange={(e) => m.select(e.target.value as typeof m.topic)}
            >
              {topics.map((k, i) => (
                <option key={k} value={k}>
                  {lessons[i].title}
                </option>
              ))}
            </select>
            <button disabled={m.busy} onClick={m.suggest}>
              Örnek hazırla
            </button>
            {m.example && (
              <>
                <strong>
                  {m.example.source === "model"
                    ? "Model önerisi"
                    : "Hazır içerik"}{" "}
                  · {m.example.title}
                </strong>
                <p className="rExample">{m.example.body}</p>
                <button disabled={m.busy || !m.ready} onClick={m.copy}>
                  {m.draft.body || m.draft.title
                    ? "Taslağı örnekle değiştir"
                    : "Ödeve aktar"}
                </button>
              </>
            )}
            <label>
              Özel ders notum
              <textarea
                placeholder="Yalnızca bu cihazda kalır"
                maxLength={1500}
                disabled={!m.ready}
                value={m.draft.note}
                onChange={(e) => m.edit({ note: e.target.value })}
              />
            </label>
          </section>
          <section className="rBox">
            <h2>Ödev taslağı · {d.name}</h2>
            <label>
              Ödev başlığı
              <input
                disabled={!m.ready || m.busy}
                value={m.draft.title}
                maxLength={90}
                onChange={(e) => m.edit({ title: e.target.value })}
              />
            </label>
            <label>
              Yönerge
              <textarea
                rows={6}
                disabled={!m.ready || m.busy}
                value={m.draft.body}
                maxLength={2000}
                onChange={(e) => m.edit({ body: e.target.value })}
              />
            </label>
            <small role="status">{m.saved}</small>
            <p>
              Ödev, bu sınıftaki öğrenci hesaplarına ders olarak atanır. Kâğıt
              kayıtları için basılı çalışma hazırla.
            </p>
            {!online && <p>Yayımlamak için bağlantı gerekli.</p>}
            {m.confirm ? (
              <div className="rRow">
                <button onClick={() => m.ask(false)}>Vazgeç</button>
                <button
                  disabled={!m.valid}
                  className="rMain"
                  onClick={m.publish}
                >
                  {d.name} sınıfına ata
                </button>
              </div>
            ) : (
              <button
                className="rMain"
                disabled={!m.valid}
                onClick={() => m.ask(true)}
              >
                Ödevi yayımla
              </button>
            )}
            {!!m.status && <p role="status">{m.status}</p>}
          </section>
        </div>
      )}
    </>
  );
}
