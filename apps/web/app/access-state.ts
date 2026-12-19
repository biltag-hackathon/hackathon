"use client";
import { useEffect } from "react";
import { useAccess } from "@esitai/shared/src/use-access";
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
