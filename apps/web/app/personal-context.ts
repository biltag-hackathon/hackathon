"use client";
import { useCallback, useEffect, useState } from "react";
import type { Study } from "@esitai/shared/src/use-study";
import {
  emptyContext,
  parseContext,
  type PersonalContext,
  type SupportNeed,
} from "@esitai/shared/src/support-context";

export const signupFlagKey = "esitai:just-registered";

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
      // Profil tanımları ilk açılışta gerekmez: seçim yapılınca yüklenir
      void import("@esitai/shared/src/support").then((m) =>
        study.apply(m.applySupportNeeds(nextNeeds, study.r)),
      );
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
