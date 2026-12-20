import "./globals.css";
import Link from "next/link";

export const metadata = { title: "DapurKu - Aplikasi Resep Masakan", description: "Catat dan kelola resep masakan Anda." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <header className="bar"><Link href="/">🍳 DapurKu</Link></header>
        <main>{children}</main>
      </body>
    </html>
  );
}
