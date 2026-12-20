"use client";
import { Check } from "lucide-react";

export type KeyQuestion = {
  prompt: string;
  options: string[];
  correct: number;
  why: string;
};

/** Teachers read a test with its answers instead of solving it. */
export function AnswerKey({ questions }: { questions: KeyQuestion[] }) {
  return (
    <section className="answerKey" aria-label="Cevap anahtarı">
      <h2>Cevap anahtarı</h2>
      <p className="answerKeyNote">
        Öğrencilerin çözeceği {questions.length} soru. Doğru seçenek işaretli.
      </p>
      <ol>
        {questions.map((q, i) => (
          <li key={i}>
            <strong>{q.prompt}</strong>
            <ul>
              {q.options.map((o, j) => (
                <li key={j} className={j === q.correct ? "right" : undefined}>
                  <span>{"ABCD"[j]}</span>
                  {o}
                  {j === q.correct && <Check aria-label="Doğru seçenek" />}
                </li>
              ))}
            </ul>
            {q.why && <p>{q.why}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
