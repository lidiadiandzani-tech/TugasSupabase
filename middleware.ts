import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

const HALAMAN_PUBLIK = ["/login", "/daftar"];

export async function middleware(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  // Jika .env.local belum diisi, biarkan halaman menampilkan pesan error yang jelas.
  if (!url || !key) return NextResponse.next();

  let res = NextResponse.next({ request: req });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll(list) {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });

  // getUser() memverifikasi token ke server Supabase (lebih aman daripada getSession()).
  const { data: { user } } = await supabase.auth.getUser();
  const publik = HALAMAN_PUBLIK.includes(req.nextUrl.pathname);

  const alihkan = (path: string) => {
    const r = NextResponse.redirect(new URL(path, req.url));
    res.cookies.getAll().forEach((c) => r.cookies.set(c));
    return r;
  };

  if (!user && !publik) return alihkan("/login");
  if (user && publik) return alihkan("/");
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
