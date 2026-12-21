import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Klien Supabase untuk login. Memakai ANON (publishable) key dan menyimpan sesi di cookie.
// Data resep tetap diakses lewat db() di lib/supabase.ts (service role, hanya di server).
export async function authClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error("Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY di .env.local");
  }
  const store = await cookies();
  return createServerClient(url, key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll(list) {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Dipanggil dari Server Component: cookie sudah diperbarui oleh middleware.
        }
      },
    },
  });
}

export async function userSaatIni() {
  const supabase = await authClient();
  const { data } = await supabase.auth.getUser();
  return data.user;
}

// Dipakai di setiap Server Action agar tidak bisa dipanggil tanpa login.
export async function wajibLogin() {
  const user = await userSaatIni();
  if (!user) redirect("/login");
  return user;
}
