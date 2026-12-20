import { notFound } from "next/navigation";
import FormResep from "@/components/FormResep";
import { ambilById, ambilKategori } from "@/lib/resep";

export const dynamic = "force-dynamic";

export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [r, kategori] = await Promise.all([ambilById(Number(id)), ambilKategori()]);
  if (!r) notFound();
  return <FormResep kategori={kategori} resep={r} />;
}
