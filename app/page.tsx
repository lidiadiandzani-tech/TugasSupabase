import Link from "next/link";
import { ambilSemua, STATUS } from "@/lib/resep";
import { toggleFavorit } from "./actions";

export const dynamic = "force-dynamic";

export default async function Home({ searchParams }: { searchParams: Promise<{ q?: string; fav?: string; status?: string }> }) {
  const { q = "", fav, status = "" } = await searchParams;
  const favorit = fav === "1";
  const daftar = await ambilSemua(q, favorit, status);

  const href = (o: { fav?: string; status?: string }) => {
    const p = new URLSearchParams();
    if (q) p.set("q", q);
    const f = "fav" in o ? o.fav : fav;
    const s = "status" in o ? o.status : status;
    if (f) p.set("fav", f);
    if (s) p.set("status", s);
    return `/?${p.toString()}`;
  };

  return (
    <>
      <form>
        <input name="q" defaultValue={q} placeholder="Cari nama resep atau bahan..." />
        {favorit && <input type="hidden" name="fav" value="1" />}
        {status && <input type="hidden" name="status" value={status} />}
      </form>
      <div className="chips">
        <Link className={`chip ${favorit ? "on" : ""}`} href={href({ fav: favorit ? "" : "1" })}>★ Favorit</Link>
        {STATUS.map((s) => (
          <Link key={s} className={`chip ${status === s ? "on" : ""}`} href={href({ status: status === s ? "" : s })}>{s}</Link>
        ))}
      </div>

      {daftar.length === 0 && <p className="muted">Belum ada resep yang cocok.</p>}
      {daftar.map((r) => (
        <div className="card" key={r.id}>
          <Link href={`/resep/${r.id}`} style={{ flex: 1 }}>
            <h3>{r.nama}</h3>
            <div className="muted">{r.kategori?.nama} · {r.waktu_menit} menit · {r.porsi} porsi · {r.status}</div>
          </Link>
          <form action={toggleFavorit}>
            <input type="hidden" name="id" value={r.id} />
            <input type="hidden" name="favorit" value={String(r.favorit)} />
            <button className="star" aria-label="Favorit">{r.favorit ? "★" : "☆"}</button>
          </form>
        </div>
      ))}
      <Link href="/resep/baru" className="fab" aria-label="Tambah resep">+</Link>
    </>
  );
}
