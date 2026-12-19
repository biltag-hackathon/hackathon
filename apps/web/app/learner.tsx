"use client";

import {
  ArrowRight,
  Check,
  ChartNoAxesColumn,
  RefreshCw,
  PencilLine,
} from "lucide-react";
import { type Book, outcome, summary } from "@esitai/shared/src/booklets";
import { MapReview } from "./knowledge-map";
import { client } from "./account";
import type { Profile } from "@esitai/shared/src/account";
import {
  fieldNames,
  planOwner,
  versionSummary,
  steps,
  allFields,
  chosen,
  describe,
  planFields,
  defaults,
  guidance,
  type Field,
  type Preferences,
} from "@esitai/shared/src/learning";
import {
  useSharedPlans,
  useSurvey,
  type Learner,
} from "@esitai/shared/src/use-learning";
import type { Scores } from "@esitai/shared";
import type { Study } from "@esitai/shared/src/use-study";
import type { PersonalContext, SupportNeed } from "@esitai/shared/src/support";
import { SupportProfileCard } from "./personalize";

function Choices({
  field,
  data,
  choose,
  teacher = false,
}: {
  field: Field;
  data: Preferences;
  choose: (field: Field, id: string) => void;
  teacher?: boolean;
}) {
  return (
    <fieldset className={"choices " + field.id}>
      <legend>
        {teacher
          ? (
              {
                grade: "Sınıf",
                minutes: "Günlük süre",
                goal: "Hedef",
              } as Record<string, string>
            )[field.id]
          : field.label}
      </legend>
      <div>
        {Object.entries(field.choices).map(([id, label]) => {
          const active = chosen(data, field, id);
          return (
            <button
              type="button"
              key={id}
              aria-pressed={active}
              onClick={() => choose(field, id)}
            >
              {active && field.multi && <Check />}
              {label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
export function LearnerProfile({
  books,
  model,
  reading,
  scores,
  study,
  readerModel,
  personalContext,
  onSelectNeeds,
  onOpenWizard,
}: {
  books: Book[];
  model: Learner;
  reading: string[];
  scores: Scores;
  study: (index: number) => void;
  readerModel?: Study;
  personalContext?: PersonalContext;
  onSelectNeeds?: (needs: SupportNeed[]) => void;
  onOpenWizard?: () => void;
}) {
  const v = useSurvey(model, scores, reading);
  const { data, step, level } = v;
  const move = (n: number) => {
    if (v.move(n)) window.scrollTo(0, 0);
  };
  if (!model.loaded) return <p role="status">Profil yükleniyor…</p>;
  return (
    <section className="learner">
      <div className="learnerHeading">
        <h1>Öğrenme profilim</h1>
        <button aria-label="Profili yenile" onClick={model.sync}>
          <span role="status">{model.status}</span>
          <RefreshCw />
        </button>
      </div>
      {books.length > 0 && (
        <section className="paperHistory">
          <h2>Basılı çalışmalarım</h2>
          {books
            .slice(-3)
            .reverse()
            .map((b) => (
              <div key={b.id}>
                <strong>{outcome(b)}</strong>
                <p>{summary(b)}</p>
              </div>
            ))}
        </section>
      )}
      {model.conflict && (
        <div className="conflict" role="alert">
          <strong>Profilin başka bir cihazda da değişti.</strong>
          {model.conflict.settings && (
            <p>
              Bu cihaz · {versionSummary(model.record, model.record.rooms)}
              <br />
              Sunucu · {versionSummary(model.conflict, model.record.rooms)}
            </p>
          )}
          <button
            onClick={() => {
              v.cancel();
              model.resolve(false);
            }}
          >
            Bu cihazdakini koru
          </button>
          <button
            onClick={() => {
              v.cancel();
              model.resolve(true);
            }}
          >
            Sunucudakini kullan
          </button>
        </div>
      )}
      {personalContext && readerModel && onSelectNeeds && onOpenWizard && (
        <SupportProfileCard
          context={personalContext}
          study={readerModel}
          onSelectNeeds={onSelectNeeds}
          onOpenWizard={onOpenWizard}
        />
      )}
      <div className="learnerGrid">
        <div className="survey">
          {v.editing ? (
            <>
              <div className="surveySteps">
                {steps.map((part, i) => (
                  <i key={part.title} className={i <= step ? "on" : ""} />
                ))}
              </div>
              <p className="eyebrow">ADIM {step + 1} / 3</p>
              <h2>{steps[step].title}</h2>
              {steps[step].fields.map((field) => (
                <Choices
                  key={field.id}
                  field={field}
                  choose={v.choose}
                  data={data}
                />
              ))}
              {step === 2 && (
                <>
                  <p className="hint">
                    İstersen birden çok seçenek seçebilirsin. Sağlık bilgisi
                    gerekmez.
                  </p>
                  <fieldset className="choices">
                    <legend>Çalışma planımı kim düzenleyebilir?</legend>
                    <div>
                      <button
                        aria-pressed={!v.sharedClass}
                        onClick={() => v.share(null)}
                      >
                        Yalnızca ben
                      </button>
                      {model.record.rooms.map((r) => (
                        <button
                          key={r.id}
                          aria-pressed={r.id === v.sharedClass}
                          onClick={() => v.share(r.id)}
                        >
                          {r.teacher} · {r.name}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <p className="hint">
                    Seçtiğin öğretmen yalnızca sınıf düzeyini, hedefini ve
                    günlük süreni görebilir ve değiştirebilir. Paylaşım
                    değişiklikleri eşitlemeden sonra geçerli olur.
                  </p>
                </>
              )}
              {v.error && (
                <p className="classError" role="alert">
                  {v.error}
                </p>
              )}
              <div className="surveyActions">
                {step > 0 && (
                  <button onClick={() => move(step - 1)}>Geri</button>
                )}
                {model.record.settings && (
                  <button onClick={v.cancel}>Vazgeç</button>
                )}
                <button
                  className="courseAction"
                  disabled={!!model.conflict}
                  onClick={() => move(step + 1)}
                >
                  {step === 2 ? "Profili kaydet" : "Devam"}
                  <ArrowRight />
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h2>Tercihlerim</h2>
                <button className="editPlan" onClick={() => move(0)}>
                  <PencilLine /> Düzenle
                </button>
              </div>
              <p className="planAdvice">{guidance(data)}</p>
              <dl>
                {allFields.map((f, i) => (
                  <div key={f.id}>
                    <dt>{fieldNames[i]}</dt>
                    <dd>
                      {describe(data, f)}
                      {i === 0 ? ". sınıf" : ""}
                    </dd>
                  </div>
                ))}
                <div>
                  <dt>Planı düzenleyen</dt>
                  <dd>{planOwner(v.sharedClass, model.record.rooms)}</dd>
                </div>
              </dl>
            </>
          )}
        </div>
        <aside>
          <ChartNoAxesColumn />
          <p className="eyebrow">KESİRLER · 5. SINIF</p>
          <h2>{level.title}</h2>
          <p>{level.count} / 3 test tamamlandı</p>
          <progress
            max="3"
            value={level.count}
            aria-label="Kesirler testleri"
          />
          {!!level.total && (
            <p>
              En iyi sonuçlarınla {level.total} soruda {level.correct} doğru.
            </p>
          )}
          <p>{level.suggestion}</p>
          <button className="primary" onClick={() => study(level.next)}>
            {!level.total ? "İlk derse git" : "Derse git"}
            <ArrowRight />
          </button>
          <small>
            Bu gösterge yalnızca tamamladığın kesirler testlerine göre
            güncellenir.
          </small>
        </aside>
      </div>
    </section>
  );
}
export function SharedPlans({
  profile,
  room,
}: {
  profile: Profile;
  room: string;
}) {
  const m = useSharedPlans(client, profile, room);
  if (!m.plans.length && !m.message) return null;
  return (
    <section className="sharedPlans">
      <h3>Paylaşılan çalışma planları</h3>
      {m.plans.map((p) => (
        <button key={p.id} className="editPlan" onClick={() => m.edit(p)}>
          <PencilLine />
          {p.name}
        </button>
      ))}
      {m.current && (
        <>
          <strong>{m.current.name}</strong>
          <MapReview
            key={room + m.current.id}
            room={room}
            owner={profile.id}
            learner={m.current.id}
          />
          {planFields.map((f) => (
            <Choices
              key={f.id}
              field={f}
              data={{ ...defaults, ...m.current! }}
              choose={m.choose}
              teacher
            />
          ))}
          <div className="surveyActions">
            <button onClick={() => m.edit(null)}>Vazgeç</button>
            <button className="courseAction" disabled={m.busy} onClick={m.save}>
              Planı kaydet
            </button>
          </div>
        </>
      )}
      {m.message && <p role="status">{m.message}</p>}
    </section>
  );
}
