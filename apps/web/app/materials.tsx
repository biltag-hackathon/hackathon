"use client";
import { useRef } from "react";
import { Upload, Volume2, Square, ChevronRight, Lightbulb } from "lucide-react";
import { variants, formats } from "@esitai/shared/src/materials";
import {
  useReader,
  type ReaderProps,
  type Source,
  type Voice,
} from "@esitai/shared/src/use-materials";

const speech: Voice = {
  speak(text, done, fail) {
    if (!window.speechSynthesis) return fail();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "tr-TR";
    utterance.rate = 0.9;
    utterance.onend = done;
    utterance.onerror = fail;
    window.speechSynthesis.speak(utterance);
  },
  stop: () => window.speechSynthesis?.cancel(),
};
export function SourceEditor({ m }: { m: Source }) {
  const file = useRef<HTMLInputElement>(null);
  if (m.draft)
    return (
      <>
        <div className="sourceRow">
          <h2>Materyal önizlemesi</h2>
          <button type="button" onClick={m.back}>
            Kaynağa dön
          </button>
        </div>
        <p>
          {m.draft.title} · Öğrenciler için üç düzeyi inceleyip
          düzenleyebilirsin. Kaynağa dönersen önizlemedeki düzenlemeler silinir.
        </p>
        <MaterialReader
          topics={m.draft.topics}
          material={m.draft.material}
          preview={m}
          prefs={null}
          scores={{}}
        />
        <label className="sourceConsent">
          <input
            type="checkbox"
            checked={m.approved}
            onChange={(e) => m.approve(e.target.checked)}
          />
          Tüm bölümleri ve düzeyleri onaylıyorum
        </label>
      </>
    );
  return (
    <div className="sourceForm">
      <h2>Kaynaktan ders hazırla</h2>
      <div className="sourceDrop">
        <input
          hidden
          ref={file}
          type="file"
          accept=".pdf,.pptx,.docx,.txt,.md"
          aria-label="Kaynak dosya"
          onChange={(e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (f)
              void m.load(
                f,
                process.env.NEXT_PUBLIC_API_URL ??
                  (["127.0.0.1", "localhost"].includes(location.hostname)
                    ? "http://127.0.0.1:8100"
                    : undefined),
              );
          }}
        />
        <button
          type="button"
          disabled={m.busy}
          onClick={() => file.current?.click()}
        >
          <Upload />
          {m.busy ? "Okunuyor…" : "Dosya seç"}
        </button>
        <span>{formats}</span>
        <small>
          PDF, sunum ve Word dosyaları metin çıkarma servisine gider. TXT ve MD
          cihazda açılır.
        </small>
      </div>
      {m.sections.length ? (
        <div className="sourceSections">
          <div className="sourceRow">
            <strong>{m.message}</strong>
            <button type="button" onClick={m.resetFile}>
              Dosyayı kaldır
            </button>
          </div>
          <p>
            {m.selected.length} / {m.sections.length} bölüm seçildi · En fazla
            20
          </p>
          {m.sections.map((s, i) => (
            <label key={i}>
              <input
                type="checkbox"
                checked={m.selected.includes(i)}
                onChange={() => m.toggle(i)}
              />
              <b>{s.ref}</b> {s.text.slice(0, 95)}
            </label>
          ))}
        </div>
      ) : (
        <label>
          Ders notu
          <textarea
            rows={5}
            maxLength={90000}
            placeholder="Dosya yerine ders notunu buraya yapıştırabilirsin."
            value={m.note}
            onChange={(e) => m.setNote(e.target.value)}
          />
        </label>
      )}
      <label>
        Ders adı
        <input
          value={m.title}
          maxLength={100}
          onChange={(e) => m.setTitle(e.target.value)}
          placeholder="Örn. Kesirlerin dünyası"
        />
      </label>
      <label>
        Ortak öğrenme hedefi
        <input
          maxLength={180}
          placeholder="Örn. Bir bütünün boyalı kısmını kesirle ifade et."
          value={m.goal}
          onChange={(e) => m.setGoal(e.target.value)}
        />
      </label>
      {!!m.error && (
        <p className="classError" role="alert">
          {m.error}
        </p>
      )}
      <button
        type="button"
        className="courseAction"
        disabled={m.busy}
        onClick={() => {
          if (m.prepare()) window.scrollTo(0, 0);
        }}
      >
        Materyale dönüştür <ChevronRight />
      </button>
    </div>
  );
}
export function MaterialReader(props: ReaderProps) {
  const m = useReader(props, speech),
    { topic, level, data, answer, q } = m;
  const { material, preview, topics } = props;
  return (
    <div className="material">
      <div className="matHead">
        <small>ORTAK HEDEF</small>
        <strong>{material.goal}</strong>
        <div className="sourceRow">
          <span>
            {material.refs[m.page]} · {m.page + 1} / {topics.length}
          </span>
          {topics.length > 1 && (
            <div className="matButtons">
              <button
                type="button"
                disabled={!m.page}
                onClick={() => m.move(m.page - 1)}
              >
                Önceki
              </button>
              <button
                type="button"
                disabled={m.page === topics.length - 1}
                onClick={() => m.move(m.page + 1)}
              >
                Sonraki
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="matTabs">
        {variants.map((v, i) => (
          <button
            key={v}
            type="button"
            aria-pressed={level === i}
            onClick={() => m.select(i)}
          >
            {v}
          </button>
        ))}
      </div>
      {preview ? (
        <div className="matEdit">
          <label>
            Bölüm başlığı
            <input
              value={topic.title}
              maxLength={100}
              onChange={(e) => preview.edit("title", e.target.value)}
            />
          </label>
          <label>
            Kaynak metni
            <textarea
              rows={4}
              value={topic.body}
              maxLength={5000}
              onChange={(e) => preview.edit("body", e.target.value)}
            />
          </label>
          <label>
            {variants[level]} yönergesi
            <textarea
              rows={2}
              value={material.notes[level]}
              maxLength={400}
              onChange={(e) => preview.edit("note", e.target.value)}
            />
          </label>
        </div>
      ) : (
        <small>Önerilen düzey · {variants[m.auto]}</small>
      )}
      <div className="sourceRow">
        <h3>{topic.title}</h3>
        <button type="button" onClick={m.listen}>
          {m.speaking ? <Square /> : <Volume2 />}
          {m.speaking ? "Durdur" : "Sesli dinle"}
        </button>
      </div>
      {m.error && <p role="alert">{m.error}</p>}
      <div className="matReading">
        <small>Kaynak özeti · {data.minutes} dk</small>
        <p>{data.summary}</p>
        {data.bar ? (
          <figure>
            <div
              className="matBar"
              role="img"
              aria-label={
                data.bar.d + " eş parçanın " + data.bar.n + " tanesi boyalı"
              }
            >
              {Array.from({ length: data.bar.d }, (_, i) => (
                <i key={i} data-on={i < data.bar!.n} />
              ))}
            </div>
            <figcaption>
              {data.bar.n}/{data.bar.d}
            </figcaption>
          </figure>
        ) : (
          <>
            {!!data.keys.length && (
              <small>Bir kavram seç ve kaynaktaki cümleyi gör.</small>
            )}
            <div className="matKeys">
              {data.keys.map((k, i) => (
                <button
                  type="button"
                  key={k}
                  aria-pressed={m.keyword === i}
                  onClick={() => m.highlight(m.keyword === i ? null : i)}
                >
                  {k}
                </button>
              ))}
            </div>
            {m.keyword !== null && (
              <p className="matExample">{data.links[m.keyword]}</p>
            )}
          </>
        )}
        <strong>
          <Lightbulb /> Çalışma yönergesi
        </strong>
        <p>{data.guidance}</p>
        {data.activity && (
          <p className="matExample">Etkinlik · {data.activity}</p>
        )}
      </div>
      {q ? (
        <div className="matQuiz">
          <strong>
            Kaynak testi · {m.step + 1} / {data.quiz.length}
          </strong>
          <p>Metindeki boşluğu hangi sözcük tamamlar?</p>
          <b>{q[0]}</b>
          <div className="matButtons">
            {q[1].map((opt, i) => (
              <button
                type="button"
                key={opt}
                aria-pressed={answer === i}
                disabled={answer !== undefined}
                onClick={() => m.respond(i)}
              >
                {opt}
              </button>
            ))}
          </div>
          {answer !== undefined && (
            <div role="status">
              <strong>
                {answer === q[2] ? "Doğru!" : "Doğru cevap " + q[1][q[2]] + "."}
              </strong>
              <p>
                {material.refs[m.page]} · {q[3]}
              </p>
              {m.end && (
                <strong>
                  {m.score} / {data.quiz.length} doğru
                </strong>
              )}
              <button type="button" onClick={m.next}>
                {m.end ? "Tekrar çöz" : "Sonraki soru"}
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
      ) : (
        <small>
          Soru hazırlamak için bu bölümde daha fazla metin gerekiyor.
        </small>
      )}
      <details key={m.page}>
        <summary>Kaynak metnin tamamı</summary>
        <p>{topic.body}</p>
      </details>
      <details>
        <summary>Kısa not · SMS için</summary>
        <p>{data.sms}</p>
      </details>
    </div>
  );
}
