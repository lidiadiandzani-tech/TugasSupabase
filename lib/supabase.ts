import { createClient } from "@supabase/supabase-js";

// Hanya dipakai di server (Server Component / Server Action).
export function db() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("Isi NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di .env.local");
  }
  return createClient(url, key, { auth: { persistSession: false } });
}
