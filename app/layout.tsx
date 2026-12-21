import "./globals.css";
import Link from "next/link";
import { userSaatIni } from "@/lib/supabase-auth";
import { keluar } from "./auth-actions";

export const metadata = { title: "DapurKu - Aplikasi Resep Masakan", description: "Catat dan kelola resep masakan Anda." };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await userSaatIni();
  return (
    <html lang="id">
      <body>
        <header className="bar">
          <Link href="/">🍳 DapurKu</Link>
          {user && (
            <form action={keluar} className="akun">
              <span className="email">{user.email}</span>
              <button className="btn alt kecil">Keluar</button>
            </form>
          )}
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
