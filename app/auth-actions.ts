"use server";

import { redirect } from "next/navigation";
import { authClient } from "@/lib/supabase-auth";

export type AuthState = { error?: string; info?: string } | undefined;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function terjemah(pesan: string) {
  const p = pesan.toLowerCase();
  if (p.includes("invalid login credentials")) return "Email atau kata sandi salah.";
  if (p.includes("email not confirmed")) return "Email belum dikonfirmasi. Cek kotak masuk email Anda.";
  if (p.includes("already registered")) return "Email ini sudah terdaftar. Silakan masuk.";
  if (p.includes("rate limit")) return "Terlalu banyak percobaan. Coba lagi beberapa menit lagi.";
  if (p.includes("password")) return "Kata sandi minimal 6 karakter.";
  return pesan;
}

export async function masuk(_prev: AuthState, fd: FormData): Promise<AuthState> {
  const email = String(fd.get("email") ?? "").trim();
  const password = String(fd.get("password") ?? "");
  if (!EMAIL.test(email)) return { error: "Format email tidak valid." };
  if (!password) return { error: "Kata sandi wajib diisi." };

  const supabase = await authClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: terjemah(error.message) };
  redirect("/");
}

export async function daftar(_prev: AuthState, fd: FormData): Promise<AuthState> {
  const email = String(fd.get("email") ?? "").trim();
  const password = String(fd.get("password") ?? "");
  const ulang = String(fd.get("ulang") ?? "");
  if (!EMAIL.test(email)) return { error: "Format email tidak valid." };
  if (password.length < 6) return { error: "Kata sandi minimal 6 karakter." };
  if (password !== ulang) return { error: "Konfirmasi kata sandi tidak sama." };

  const supabase = await authClient();
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return { error: terjemah(error.message) };

  // Jika konfirmasi email aktif di Supabase, sesi baru ada setelah email dikonfirmasi.
  if (!data.session) {
    return { info: "Pendaftaran berhasil. Cek email Anda untuk konfirmasi, lalu masuk." };
  }
  redirect("/");
}

export async function keluar() {
  const supabase = await authClient();
  await supabase.auth.signOut();
  redirect("/login");
}
