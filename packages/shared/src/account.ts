import { useEffect, useState } from "react";
import {
  createClient,
  type SupabaseClient,
  type SupportedStorage,
} from "@supabase/supabase-js";
import type { Scores } from "./index";

export type Role = "student" | "teacher";
export const roles = { student: "Öğrenci", teacher: "Öğretmen" } as const;
export type Profile = {
  id: string;
  display_name: string;
  role: Role;
  email: string;
};

export function accountClient(
  url?: string,
  key?: string,
  storage?: SupportedStorage,
) {
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: {
      storageKey:
        "esitai-auth-" + new URL(url).host.replace(/[^a-z0-9.-]/gi, "-"),
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
      ...(storage ? { storage } : {}),
    },
  });
}
type Client = SupabaseClient | null;
export function scoreSync(client: Client, profile: Profile | null) {
  if (!client || profile?.role !== "student") return;
  return async (scores: Scores, signal: AbortSignal) => {
    const { data, error } = await client
      .rpc("sync_scores", { expected_user: profile.id, scores })
      .abortSignal(signal);
    if (error) throw error;
    return data as Scores;
  };
}

export function useIdentity(client: Client, cache?: SupportedStorage) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [generation, reload] = useState(0);
  useEffect(() => {
    if (!client) {
      setReady(true);
      return;
    }
    let serial = 0,
      currentId = "";
    const { data } = client.auth.onAuthStateChange((event, session) => {
      if (session && currentId === session.user.id) return;
      currentId = session?.user.id ?? "";
      const version = ++serial;
      setError("");
      if (!session) {
        setProfile(null);
        setReady(true);
        return;
      }
      setReady(false);
      // Issue the profile query outside the auth callback and its lock.
      setTimeout(async () => {
        if (serial !== version) return;
        const { id, email } = session.user;
        const key = "esitai.profile." + id;
        let cached: Pick<Profile, "role" | "display_name"> | null = null;
        try {
          cached = JSON.parse((await cache?.getItem(key)) ?? "null");
        } catch {}
        if (serial !== version) return;
        if (cached) {
          setProfile({
            id,
            role: cached.role,
            display_name: cached.display_name,
            email: email ?? "",
          });
          setReady(true);
        }
        const {
          data: row,
          error,
          status,
        } = await client
          .from("profiles")
          .select("id,display_name,role")
          .eq("id", id)
          .single();
        if (serial !== version) return;
        if (error || !row) {
          if (cached && status === 0) return;
          setProfile(null);
          setError(
            "Hesap bilgileri alınamadı. Bağlantını kontrol edip tekrar dene.",
          );
        } else {
          if (
            !cached ||
            cached.role !== row.role ||
            cached.display_name !== row.display_name
          )
            setProfile({ ...row, email: email ?? "" });
          try {
            await cache?.setItem(
              key,
              JSON.stringify({
                role: row.role,
                display_name: row.display_name,
              }),
            );
          } catch {}
        }
        setReady(true);
      }, 0);
    });
    return () => {
      serial++;
      data.subscription.unsubscribe();
    };
  }, [client, generation, cache]);
  async function logout() {
    if (!client) return;
    try {
      const { error } = await client.auth.signOut({ scope: "local" });
      if (error) throw error;
    } catch {
      setError("Oturum kapatılamadı. Bağlantını kontrol edip tekrar dene.");
    }
  }
  return { profile, ready, error, logout, retry: () => reload((n) => n + 1) };
}

export function useCredentials(client: Client) {
  const [register, setRegister] = useState(false);
  const [role, setRole] = useState<Role>("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  function toggle() {
    setRegister(!register);
    setError("");
    setMessage("");
    setPassword("");
  }
  async function submit() {
    if (busy) return;
    setError("");
    setMessage("");
    const address = email.trim();
    if (!client)
      return setError(
        "Supabase bağlantısı yapılandırılmadı. Misafir olarak devam edebilirsin.",
      );
    if (register && (name.trim().length < 2 || name.trim().length > 60))
      return setError("Adın 2 ile 60 karakter arasında olmalı.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address))
      return setError("Geçerli bir e-posta adresi gir.");
    if (password.length < 8) return setError("Şifren en az 8 karakter olmalı.");
    setBusy(true);
    try {
      const credentials = { email: address, password };
      const { data, error } = register
        ? await client.auth.signUp({
            ...credentials,
            options: { data: { role, display_name: name.trim() } },
          })
        : await client.auth.signInWithPassword(credentials);
      if (error) {
        const errors: Record<string, string> = {
          invalid_credentials: "E-posta veya şifre hatalı.",
          user_already_exists: "Bu e-posta kayıtlı. Giriş yapmayı dene.",
          weak_password: "Daha güçlü bir şifre seç.",
          email_not_confirmed:
            "Önce e-postana gelen bağlantıyla hesabını doğrula.",
          email_address_invalid: "Geçerli bir e-posta adresi gir.",
          over_request_rate_limit:
            "Çok fazla deneme yaptın. Biraz sonra tekrar dene.",
        };
        return setError(
          errors[error.code ?? ""] ??
            "İşlem tamamlanamadı. Bağlantını kontrol edip tekrar dene.",
        );
      }
      if (!data.session) {
        setRegister(false);
        setPassword("");
        setMessage(
          "E-postana gelen bağlantıyla hesabını doğruladıktan sonra giriş yapabilirsin.",
        );
        return false;
      }
      return register && role === "student";
    } catch {
      setError("Sunucuya ulaşılamadı. İnternet bağlantını kontrol et.");
      return false;
    } finally {
      setBusy(false);
    }
  }
  return {
    register,
    role,
    setRole,
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    busy,
    error,
    message,
    toggle,
    submit,
  };
}
