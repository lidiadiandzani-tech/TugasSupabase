"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { AuthState } from "@/app/auth-actions";

type Props = {
  mode: "masuk" | "daftar";
  action: (prev: AuthState, fd: FormData) => Promise<AuthState>;
};

export default function AuthForm({ mode, action }: Props) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const daftar = mode === "daftar";

  return (
    <form action={formAction} className="auth">
      <h2>{daftar ? "Daftar Akun" : "Masuk ke DapurKu"}</h2>
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" autoComplete="email" required />
      <label htmlFor="password">Kata sandi</label>
      <input
        id="password"
        name="password"
        type="password"
        minLength={daftar ? 6 : undefined}
        autoComplete={daftar ? "new-password" : "current-password"}
        required
      />
      {daftar && (
        <>
          <label htmlFor="ulang">Ulangi kata sandi</label>
          <input id="ulang" name="ulang" type="password" autoComplete="new-password" required />
        </>
      )}
      {state?.error && <div className="err">{state.error}</div>}
      {state?.info && <div className="info">{state.info}</div>}
      <div className="row">
        <button className="btn" disabled={pending}>
          {pending ? "Memproses..." : daftar ? "Daftar" : "Masuk"}
        </button>
      </div>
      <p className="muted">
        {daftar ? "Sudah punya akun? " : "Belum punya akun? "}
        <Link href={daftar ? "/login" : "/daftar"} className="tautan">
          {daftar ? "Masuk" : "Daftar"}
        </Link>
      </p>
    </form>
  );
}
