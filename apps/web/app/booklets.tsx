"use client";
import { useState } from "react";
import {
  BookOpenCheck,
  Download,
  RefreshCw,
  ScanLine,
  FilePlus2,
} from "lucide-react";
import {
  useDesk,
  useReview,
  type DeskProps,
  type Desk,
  reasons,
} from "@esitai/shared/src/use-books";
import {
  exercises,
  type Book,
  codeOf,
  summary,
  outcome,
  notes,
} from "@esitai/shared/src/booklets";
import { curriculum, skills } from "@esitai/shared/src/knowledge";
import { learnerStore } from "./device-store";
import { client } from "./account";
const device = {
  ...learnerStore,
  api:
    process.env.NEXT_PUBLIC_API_URL ??
    (typeof location !== "undefined" &&
    ["localhost", "127.0.0.1"].includes(location.hostname)
      ? "http://127.0.0.1:8100"
      : undefined),
  async pdf(book: Book) {
    const { bookletPDF } = await import("@esitai/shared/src/book-pdf");
    const file = new Blob([new Uint8Array(await bookletPDF(book))], {
      type: "application/pdf",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = "EsitAI-" + codeOf(book) + ".pdf";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  },
};
async function read(file: File) {
  if (file.size > 20 * 1024 * 1024) throw Error();
  const img = await createImageBitmap(file);
  const ratio = Math.min(1, 1900 / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = img.width * ratio;
  canvas.height = img.height * ratio;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  img.close();
  return canvas.toDataURL("image/jpeg", 0.85).split(",")[1];
}
export function Booklets(props: DeskProps) {
  const [open, show] = useState(false);
  return (
    <div className="paper">
      <button
        className="paperToggle"
        aria-expanded={open}
        onClick={() => show(!open)}
      >
        <BookOpenCheck size={19} />
        Çalışma kitapçıkları<span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      {open && <Panel {...props} />}
    </div>
  );
}
function Panel(props: DeskProps) {
  const m = useDesk(props, client, device);
  const { draft, book, current, latest } = m;
  const [preview, show] = useState(false);
  return (
    <div className="paperPanel">
      <div className="paperRow">
        <label>
          Öğrenci
          <select
            disabled={m.busy}
            value={current?.id ?? ""}
            onChange={(e) => {
              m.choose(e.target.value);
              show(false);
            }}
          >
            <option value="">Öğrenci seç</option>
            {m.list.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} · {p.paper ? "Kâğıt" : "Sınıf"} · {p.id.slice(0, 4)}
              </option>
            ))}
          </select>
        </label>
        <button
          disabled={m.busy}
          onClick={m.refresh}
          aria-label="Kitapçıkları yenile"
        >
          <RefreshCw size={17} />
        </button>
      </div>
      <details>
        <summary>Hesabı olmayan öğrenci ekle</summary>
        <div className="paperRow">
          <input
            aria-label="Öğrenci takma adı"
            placeholder="Takma ad"
            value={m.alias}
            maxLength={32}
            onChange={(e) => m.name(e.target.value)}
          />
          <button disabled={!m.alias.trim() || m.busy} onClick={m.add}>
            <FilePlus2 size={16} />
            Kayıt aç
          </button>
        </div>
      </details>
      {!!m.message && <p role="status">{m.message}</p>}
      {current && draft && (
        <>
          {latest && (
            <div className="paperResult">
              <strong>{outcome(latest)}</strong>
              <p>{summary(latest)}</p>
            </div>
          )}
          {book ? (
            <>
              <div className="paperBanner">
                <small>ONAYLANDI · {codeOf(book)}</small>
                <h3>
                  {book.week}. hafta · {current.name}
                </h3>
                <p>{summary(book)}</p>
                <button disabled={m.busy} onClick={m.pdf}>
                  <Download size={18} />
                  PDF indir
                </button>
              </div>
              <Review key={book.id} owner={props.owner} book={book} desk={m} />
            </>
          ) : (
            <>
              <div className="paperBanner">
                <small>HAFTALIK TASLAK · 2 SAYFA</small>
                <h3>
                  {draft.week}. hafta · {current.name}
                </h3>
                <p>
                  {latest
                    ? "Son kitapçığa göre"
                    : current.marks
                      ? "Paylaşılan haritaya göre"
                      : "Başlangıç çalışması"}{" "}
                  · 3 konu, 6 soru
                </p>
              </div>
              <div className="paperDays">
                {draft.topics.map((k, i) => (
                  <label key={i}>
                    {i + 1}. gün
                    <select
                      value={k}
                      onChange={(e) => {
                        m.replace(i, e.target.value as typeof k);
                        show(false);
                      }}
                    >
                      {skills.map((id) => (
                        <option key={id} value={id}>
                          {curriculum[id].name}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
              <button aria-expanded={preview} onClick={() => show(!preview)}>
                {preview ? "Önizlemeyi kapat" : "Taslağı incele"}
              </button>
              {preview && (
                <div className="paperPreview">
                  {draft.topics.map((k) => (
                    <div key={k}>
                      <strong>{curriculum[k].name}</strong>
                      <p>{notes[k]}</p>
                      <p>{curriculum[k].tip}</p>
                    </div>
                  ))}
                  <strong>Öğretmen cevap anahtarı</strong>
                  {exercises(draft).map((q, i) => (
                    <div key={i}>
                      <p>
                        {i + 1}. {q.prompt}
                      </p>
                      {q.options.map((o, j) => (
                        <span key={j}>
                          {j === q.correct ? "✓ " : ""}
                          {j + 1}) {o}　
                        </span>
                      ))}
                    </div>
                  ))}
                  <button
                    className="paperMain"
                    disabled={m.busy || m.offline}
                    onClick={() => {
                      void m.approve();
                      show(false);
                    }}
                  >
                    Kitapçığı onayla
                  </button>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
function Review({
  desk,
  book,
  owner,
}: {
  desk: Desk;
  book: Book;
  owner: string;
}) {
  const r = useReview(client, desk, book, owner);
  return (
    <div className="paperReview">
      <h3>Yanıtları kontrol et</h3>
      <p>
        İkinci sayfanın dört köşesi de görünsün. Fotoğrafı seçince cihazda
        saklarız. Okuma için sunucuya gönderilir.
      </p>
      <label className="paperFile">
        <ScanLine size={18} />
        Fotoğraf seç
        <input
          aria-label="Cevap fotoğrafı"
          type="file"
          accept="image/jpeg,image/png"
          disabled={r.busy}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void r.attach(() => read(file));
            e.target.value = "";
          }}
        />
      </label>
      {r.photo && (
        <div className="paperRow">
          <button disabled={r.busy} onClick={r.scan}>
            Fotoğrafı oku
          </button>
          <button disabled={r.busy} onClick={() => r.attach(async () => "")}>
            Kaldır
          </button>
        </div>
      )}
      {!!r.message && <p role="status">{r.message}</p>}
      <div className={r.photo ? "paperPair" : ""}>
        {r.photo && (
          <img
            alt="Seçilen cevap sayfası"
            src={"data:image/jpeg;base64," + r.photo}
          />
        )}
        {!r.mismatch && (
          <div>
            {r.questions.map((q, i) => (
              <fieldset key={i} disabled={r.busy}>
                <legend>
                  {i + 1}. {q.prompt}
                </legend>
                <div className="paperRow">
                  {[0, 1, 2, -1].map((j) => (
                    <button
                      key={j}
                      aria-pressed={r.rows[i].choice === j}
                      onClick={() => r.choose(i, j)}
                    >
                      {j < 0 ? "Boş" : j + 1 + ") " + q.options[j]}
                    </button>
                  ))}
                </div>
                <small>
                  {reasons[r.rows[i].source]} · Doğru yanıt {q.correct + 1}){" "}
                  {q.options[q.correct]}
                </small>
              </fieldset>
            ))}
            <p>
              {r.pending
                ? r.pending + " yanıtı kontrol et."
                : r.right +
                  " doğru · " +
                  r.rows.filter((v) => v.choice === -1).length +
                  " boş"}
            </p>
            <button
              className="paperMain"
              disabled={!!r.pending || r.busy}
              onClick={r.verify}
            >
              Sonuçları doğrula
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
