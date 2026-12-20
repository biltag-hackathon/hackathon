"use client";
import { mark } from "@esitai/shared/src/art";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Eye,
  EyeOff,
  LogOut,
  UserRound,
  X,
} from "lucide-react";
import {
  accountClient,
  useCredentials,
  roles,
  type Profile,
} from "@esitai/shared/src/account";
import { signupFlagKey } from "./personal-context";

export const client =
  typeof window === "undefined"
    ? null
    : accountClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
      );

/** The account button opens a small menu: page settings first, then the account. */
export function Account({
  profile,
  logout,
  children,
}: {
  profile: Profile | null;
  logout: () => Promise<void>;
  /** Extra menu items, e.g. accessibility settings. */
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!menu) return;
    const away = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) setMenu(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", key);
    };
  }, [menu]);
  return (
    <div className="accountMenuBox" ref={box}>
      <button
        className="accountButton"
        aria-haspopup="menu"
        aria-expanded={menu}
        onClick={() => setMenu((m) => !m)}
      >
        {profile ? (
          <>
            <span>{profile.display_name[0].toLocaleUpperCase("tr")}</span>
            {roles[profile.role]}
          </>
        ) : (
          "Giriş yap"
        )}
      </button>
      {menu && (
        <div
          className="accountMenu"
          role="menu"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("[role=menuitem]"))
              setMenu(false);
          }}
        >
          {profile && (
            <p className="accountMenuName">
              <strong>{profile.display_name}</strong>
              {roles[profile.role]}
            </p>
          )}
          {children}
          <button role="menuitem" onClick={() => setOpen(true)}>
            <UserRound aria-hidden />
            {profile ? "Hesabım" : "Giriş yap"}
          </button>
        </div>
      )}
      {open && (
        <AccountDialog
          profile={profile}
          close={() => setOpen(false)}
          logout={logout}
        />
      )}
    </div>
  );
}
function AccountDialog({
  profile,
  close,
  logout,
}: {
  profile: Profile | null;
  close: () => void;
  logout: () => Promise<void>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useCredentials(client);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  const title = form.register ? "Hesap oluştur" : "Giriş yap";
  return (
    <dialog
      ref={dialog}
      className="accountDialog"
      aria-labelledby="accountTitle"
      onCancel={(e) => {
        if (form.busy) e.preventDefault();
      }}
      onClose={close}
    >
      <button
        aria-label="Kapat"
        className="dismiss"
        disabled={form.busy}
        onClick={() => dialog.current?.close()}
      >
        <X />
      </button>
      <p className="eyebrow">
        <img
          src={"data:image/svg+xml," + encodeURIComponent(mark)}
          width="28"
          height="28"
          alt=""
        />{" "}
        EŞİTAI ·{" "}
        {profile ? roles[profile.role].toLocaleUpperCase("tr") : "HESAP"}
      </p>
      {profile ? (
        <>
          <h2 id="accountTitle">{profile.display_name}</h2>
          <p>{profile.email}</p>
          <p>
            {profile.role === "teacher"
              ? "Derslerim sekmesinden ders oluşturup sınıflarına atayabilirsin."
              : "En iyi puanların hesabınla eşitlenir."}
          </p>
          <button className="submit" onClick={logout}>
            Çıkış yap <LogOut />
          </button>
        </>
      ) : (
        <form
          noValidate
          onSubmit={async (e) => {
            e.preventDefault();
            const signedUpStudent = await form.submit();
            if (signedUpStudent) {
              try {
                sessionStorage.setItem(signupFlagKey, "1");
              } catch {}
            }
          }}
        >
          <h2 id="accountTitle">{title}</h2>
          <p>
            {form.register
              ? "EşitAI’ı nasıl kullanacaksın?"
              : "Derslerine ve kayıtlı çalışmalarına erişmek için hesabını aç."}
          </p>
          {form.register && (
            <>
              <fieldset disabled={form.busy} aria-label="Hesap türü">
                {(["student", "teacher"] as const).map((role) => (
                  <button
                    key={role}
                    type="button"
                    aria-pressed={form.role === role}
                    onClick={() => form.setRole(role)}
                  >
                    {role === "student" ? <GraduationCap /> : <BookOpen />}
                    {roles[role]}
                  </button>
                ))}
              </fieldset>
              <label>
                Ad soyad
                <input
                  autoComplete="name"
                  value={form.name}
                  maxLength={60}
                  placeholder="Adın ve soyadın"
                  onChange={(e) => form.setName(e.target.value)}
                />
              </label>
            </>
          )}
          <label>
            E-posta
            <input
              type="email"
              autoComplete="email"
              placeholder="ornek@okul.edu.tr"
              value={form.email}
              onChange={(e) => form.setEmail(e.target.value)}
            />
          </label>
          <label htmlFor="password">Şifre</label>
          <div className="passwordWrap">
            <input
              id="password"
              autoComplete={form.register ? "new-password" : "current-password"}
              type={visible ? "text" : "password"}
              placeholder="En az 8 karakter"
              value={form.password}
              onChange={(e) => form.setPassword(e.target.value)}
            />
            <button
              type="button"
              aria-label={visible ? "Şifreyi gizle" : "Şifreyi göster"}
              onClick={() => setVisible(!visible)}
            >
              {visible ? <EyeOff /> : <Eye />}
            </button>
          </div>
          {form.error && <p role="alert">{form.error}</p>}
          {form.message && <p role="status">{form.message}</p>}
          <button className="submit" disabled={form.busy}>
            {form.busy ? "Lütfen bekle…" : title}
            <ArrowRight />
          </button>
          <div className="switchMode">
            {form.register ? "Zaten hesabın var mı?" : "Hesabın yok mu?"}{" "}
            <button
              type="button"
              onClick={() => {
                setVisible(false);
                form.toggle();
              }}
              disabled={form.busy}
            >
              {form.register ? "Giriş yap" : "Kayıt ol"}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
