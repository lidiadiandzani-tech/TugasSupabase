import Link from "next/link";
import { notFound } from "next/navigation";
import { ambilById } from "@/lib/resep";
import HapusButton from "@/components/HapusButton";

export const dynamic = "force-dynamic";

const baris = (t: string) => t.split("\n").map((s) => s.trim()).filter(Boolean);

export default async function Detail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const r = await ambilById(Number(id));
  if (!r) notFound();
  return (
    <>
      <h2>{r.favorit ? "★ " : ""}{r.nama}</h2>
      <p className="muted">{r.kategori?.nama} · {r.waktu_menit} menit · {r.porsi} porsi · {r.status}</p>
      <h3>Bahan</h3>
      <ul className="l">{baris(r.bahan).map((b, i) => <li key={i}>{b}</li>)}</ul>
      <h3>Langkah</h3>
      <ol className="l">{baris(r.langkah).map((b, i) => <li key={i}>{b}</li>)}</ol>
      <div className="row">
        <Link className="btn" href={`/resep/${r.id}/edit`}>Edit</Link>
        <HapusButton id={r.id} nama={r.nama} />
        <Link className="btn alt" href="/">Kembali</Link>
      </div>
    </>
  );
}
