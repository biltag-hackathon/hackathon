"use client";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  Check,
  EarOff,
  Eye,
  Hand,
  Heart,
  SlidersHorizontal,
  Sparkles,
  Target,
} from "lucide-react";
import {
  defaults as learningDefaults,
  steps as learningSteps,
  type Preferences,
} from "@esitai/shared/src/learning";
import { grades } from "@esitai/shared/src/curriculum";
import type { Study } from "@esitai/shared/src/use-study";
import type { Learner } from "@esitai/shared/src/use-learning";
import {
  activeNeedsList,
  applySupportNeeds,
  describeNeeds,
  emptyContext,
  parseContext,
  supportProfiles,
  toggleSupportNeed,
  type PersonalContext,
  type SupportNeed,
} from "@esitai/shared/src/support";

export const signupFlagKey = "esitai:just-registered";

const interestChoices = learningSteps[1].fields[0].choices;
const goalChoices = learningSteps[0].fields[1].choices;
const minuteChoices = [10, 15, 20, 30, 45];

function needIcon(id: SupportNeed) {
  switch (id) {
    case "deaf":
      return <EarOff />;
    case "low_vision":
      return <Eye />;
    case "dyslexia":
      return <BookOpenText />;
    case "adhd":
      return <Target />;
    case "motor":
      return <Hand />;
    default:
      return <SlidersHorizontal />;
  }
}

export function usePersonalContext(ownerId: string | null) {
  const storageKey = "esitai:context:v1:" + (ownerId ?? "guest");
  const [context, setContext] = useState<PersonalContext>(emptyContext);
  const [ready, setReady] = useState(false);
  const [wizardOpen, setWizardOpen] = useState(false);

  useEffect(() => {
    const saved = parseContext(localStorage.getItem(storageKey));
    setContext(saved);
    const justRegistered =
      !!ownerId && sessionStorage.getItem(signupFlagKey) === "1";
    if (justRegistered) {
      sessionStorage.removeItem(signupFlagKey);
      if (!saved.completed) setWizardOpen(true);
    }
    setReady(true);
  }, [storageKey, ownerId]);

  const persist = useCallback(
    (next: PersonalContext) => {
      setContext(next);
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {}
    },
    [storageKey],
  );

  const applyNeeds = useCallback(
    (nextNeeds: SupportNeed[], study: Study) => {
      const next: PersonalContext = { ...context, needs: nextNeeds };
      persist(next);
      study.apply(applySupportNeeds(nextNeeds, study.r));
    },
    [context, persist],
  );

  return {
    context,
    ready,
    wizardOpen,
    openWizard: () => setWizardOpen(true),
    closeWizard: () => setWizardOpen(false),
    persist,
    applyNeeds,
  };
}

export function PersonalOnboarding({
  name,
  initial,
  study,
  model,
  setGrade,
  onSave,
  onClose,
}: {
  name?: string;
  initial: PersonalContext;
  study: Study;
  model: Learner;
  setGrade: (n: number) => void;
  onSave: (next: PersonalContext) => void;
  onClose: () => void;
}) {
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<PersonalContext>(initial);

  const chooseNeed = (id: SupportNeed) => {
    const needs = toggleSupportNeed(draft.needs, id);
    const next = { ...draft, needs };
    setDraft(next);
    study.apply(applySupportNeeds(needs, study.r));
  };

  const toggleHobby = (id: string) => {
    const interests = draft.interests.includes(id)
      ? draft.interests.filter((x) => x !== id)
      : [...draft.interests, id];
    setDraft({ ...draft, interests });
  };

  const finish = () => {
    const finalContext: PersonalContext = {
      ...draft,
      customHobby: draft.customHobby.trim().slice(0, 60),
      completed: true,
    };
    const appliedReader = applySupportNeeds(finalContext.needs, study.r);
    study.apply(appliedReader);
    if (finalContext.grade) setGrade(finalContext.grade);
    onSave(finalContext);

    // Sync compatible learning-profile fields if user already has or can save a student profile
    const existing = model.record.settings;
    if (existing) {
      const reading = (["large", "spacing", "focus"] as const).filter(
        (k) => appliedReader[k],
      );
      const updated: Preferences = {
        ...existing,
        grade: finalContext.grade ?? existing.grade,
        goal: finalContext.goal || existing.goal,
        minutes: finalContext.minutes || existing.minutes,
        interests: finalContext.interests.length
          ? finalContext.interests
          : existing.interests,
        reading,
      };
      void model.save({ ...model.record, settings: updated });
    } else if (model.loaded) {
      const reading = (["large", "spacing", "focus"] as const).filter(
        (k) => appliedReader[k],
      );
      const created: Preferences = {
        ...learningDefaults,
        grade: finalContext.grade ?? 5,
        goal: finalContext.goal || "learn",
        minutes: finalContext.minutes || 15,
        interests: finalContext.interests,
        devices: ["computer"],
        network: "regular",
        reading,
      };
      void model.save({ ...model.record, settings: created });
    }
    onClose();
  };

  const activeList = activeNeedsList(draft.needs);

  return (
    <section
      className="onboardCard"
      aria-labelledby="onboard-heading"
    >
      <div className="onboardTop">
        <div>
          <span className="onboardEyebrow">
            <Sparkles />
            KİŞİSEL ÖĞRENME ORTAMI · ADIM {step + 1} / 3
          </span>
          <h2 id="onboard-heading">
            {step === 0
              ? (name ? `Hoş geldin ${name}! ` : "") +
                "EşitAI’ı senin ihtiyacına göre uyarlayalım"
              : step === 1
                ? "Hobilerini ve sınıfını seç"
                : "Ortamın hazır, son dokunuşlar"}
          </h2>
          <p className="onboardSub">
            {step === 0
              ? "Bir destek seçtiğinde arayüz anında değişir. Profilim bölümünden istediğin zaman değiştirebilirsin."
              : step === 1
                ? "Sevdiğin konular ders örneklerine ve anlatımlara doğrudan yansır."
                : "Günlük hedefini seçip sana özel hazırlanan arayüzle hemen başla."}
          </p>
        </div>
        <button type="button" className="onboardSkip" onClick={onClose}>
          Şimdilik geç
        </button>
      </div>

      <div className="onboardProgress" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <i key={i} className={i <= step ? "on" : ""} />
        ))}
      </div>

      {step === 0 && (
        <div className="needGrid">
          {supportProfiles.map((p) => {
            const active = draft.needs.includes(p.id);
            return (
              <button
                type="button"
                key={p.id}
                className="needCard"
                aria-pressed={active}
                onClick={() => chooseNeed(p.id)}
              >
                <div className="needCardHead">
                  <span className="needIcon" aria-hidden="true">
                    {needIcon(p.id)}
                  </span>
                  <strong>{p.title}</strong>
                  {active && (
                    <span className="needCheck" aria-hidden="true">
                      <Check />
                    </span>
                  )}
                </div>
                <p>{p.subtitle}</p>
                <div className="needTags">
                  {p.adaptations.map((a) => (
                    <span key={a}>{a}</span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {step === 1 && (
        <div className="onboardSection">
          <fieldset className="onboardField">
            <legend>Kaçıncı sınıftasın?</legend>
            <div className="onboardPills">
              {grades.map((g) => (
                <button
                  type="button"
                  key={g}
                  aria-pressed={draft.grade === g}
                  onClick={() => setDraft({ ...draft, grade: g })}
                >
                  {g}. sınıf
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="onboardField">
            <legend>
              <Heart /> Nelerden hoşlanırsın? (Ders örnekleri buna göre değişir)
            </legend>
            <div className="onboardPills">
              {Object.entries(interestChoices).map(([id, label]) => {
                const on = draft.interests.includes(id);
                return (
                  <button
                    type="button"
                    key={id}
                    aria-pressed={on}
                    onClick={() => toggleHobby(id)}
                  >
                    {on && <Check />}
                    {label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <label className="onboardTextLabel">
            Başka sevdiğin bir hobi veya konu (isteğe bağlı)
            <input
              type="text"
              maxLength={60}
              placeholder="Örn: Basketbol, satranç, robotik, çizgi roman…"
              value={draft.customHobby}
              onChange={(e) =>
                setDraft({ ...draft, customHobby: e.target.value })
              }
            />
          </label>
        </div>
      )}

      {step === 2 && (
        <div className="onboardSection">
          <fieldset className="onboardField">
            <legend>Öğrenme hedefin</legend>
            <div className="onboardPills">
              {Object.entries(goalChoices).map(([id, label]) => (
                <button
                  type="button"
                  key={id}
                  aria-pressed={draft.goal === id}
                  onClick={() => setDraft({ ...draft, goal: id })}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="onboardField">
            <legend>Günde kaç dakika ayırabilirsin?</legend>
            <div className="onboardPills">
              {minuteChoices.map((n) => (
                <button
                  type="button"
                  key={n}
                  aria-pressed={draft.minutes === n}
                  onClick={() => setDraft({ ...draft, minutes: n })}
                >
                  {n} dk
                </button>
              ))}
            </div>
          </fieldset>

          <div className="onboardSummary">
            <h3>Senin için hazırlanan ortam</h3>
            <ul>
              <li>
                <strong>Destek profili:</strong> {describeNeeds(draft.needs)}
                {activeList.length > 0 && (
                  <span>
                    {" "}
                    —{" "}
                    {activeList
                      .flatMap((p) => p.adaptations)
                      .slice(0, 4)
                      .join(", ")}
                  </span>
                )}
              </li>
              <li>
                <strong>İlgi alanları:</strong>{" "}
                {[
                  ...draft.interests.map((id) => interestChoices[id] ?? id),
                  ...(draft.customHobby.trim() ? [draft.customHobby.trim()] : []),
                ].join(", ") || "Genel örnekler"}
              </li>
              <li>
                <strong>Hedef ve tempo:</strong>{" "}
                {draft.grade ? `${draft.grade}. sınıf · ` : ""}
                {goalChoices[draft.goal]} · günde {draft.minutes} dk
              </li>
            </ul>
          </div>
        </div>
      )}

      <div className="onboardFoot">
        {step > 0 ? (
          <button
            type="button"
            className="onboardBack"
            onClick={() => setStep(step - 1)}
          >
            <ArrowLeft />
            Geri
          </button>
        ) : (
          <span className="onboardNote">
            Bu bilgiler yalnızca öğrenme ortamını uyarlamak için kullanılır.
          </span>
        )}
        {step < 2 ? (
          <button
            type="button"
            className="onboardNext"
            onClick={() => setStep(step + 1)}
          >
            Sonraki adım
            <ArrowRight />
          </button>
        ) : (
          <button type="button" className="onboardNext" onClick={finish}>
            Ortamımı uygula ve başla
            <Check />
          </button>
        )}
      </div>
    </section>
  );
}

export function SupportProfileCard({
  context,
  study,
  onSelectNeeds,
  onOpenWizard,
}: {
  context: PersonalContext;
  study: Study;
  onSelectNeeds: (needs: SupportNeed[]) => void;
  onOpenWizard: () => void;
}) {
  const toggle = (id: SupportNeed) => {
    const next = toggleSupportNeed(context.needs, id);
    onSelectNeeds(next);
  };
  const hobbies = [
    ...context.interests.map((id) => interestChoices[id] ?? id),
    ...(context.customHobby.trim() ? [context.customHobby.trim()] : []),
  ];

  return (
    <section
      className="supportPanel"
      aria-labelledby="support-panel-title"
    >
      <div className="supportPanelHead">
        <div>
          <span className="supportKicker">ERİŞİLEBİLİRLİK VE DESTEK PROFİLİ</span>
          <h2 id="support-panel-title">
            Arayüzünü ihtiyacına göre anında değiştir
          </h2>
          <p>
            Aktif mod: <strong>{describeNeeds(context.needs)}</strong>
            {study.r.sign && " · El işaretleri + Canlı altyazı açık"}
            {hobbies.length > 0 && ` · İlgi alanların: ${hobbies.join(", ")}`}
          </p>
        </div>
        <button
          type="button"
          className="supportWizardBtn"
          onClick={onOpenWizard}
        >
          <Sparkles />
          Kişisel kurulum sihirbazı
        </button>
      </div>
      <div className="supportGrid">
        {supportProfiles.map((p) => {
          const active = context.needs.includes(p.id);
          return (
            <button
              type="button"
              key={p.id}
              className="supportChoice"
              aria-pressed={active}
              onClick={() => toggle(p.id)}
            >
              <span className="needIcon" aria-hidden="true">
                {needIcon(p.id)}
              </span>
              <span className="supportChoiceBody">
                <strong>{p.title}</strong>
                <small>{p.subtitle}</small>
              </span>
              {active && (
                <span className="needCheck" aria-hidden="true">
                  <Check />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function ActiveContextStrip({
  context,
  onEdit,
}: {
  context: PersonalContext;
  onEdit: () => void;
}) {
  const active = activeNeedsList(context.needs);
  const hobbies = [
    ...context.interests.map((id) => interestChoices[id] ?? id),
    ...(context.customHobby.trim() ? [context.customHobby.trim()] : []),
  ];
  if (!active.length && !hobbies.length && !context.completed) return null;
  return (
    <section className="contextStrip" aria-label="Kişisel öğrenme ortamı">
      <div className="contextTags">
        <span className="contextLabel">
          <Sparkles />
          Senin ortamın:
        </span>
        {active.length ? (
          active.map((p) => (
            <span key={p.id} className="contextChip isSupport">
              {p.shortTitle}
            </span>
          ))
        ) : (
          <span className="contextChip">Standart görünüm</span>
        )}
        {hobbies.slice(0, 4).map((h) => (
          <span key={h} className="contextChip isHobby">
            {h}
          </span>
        ))}
      </div>
      <button type="button" className="contextEditBtn" onClick={onEdit}>
        <SlidersHorizontal />
        Ortamı düzenle
      </button>
    </section>
  );
}
