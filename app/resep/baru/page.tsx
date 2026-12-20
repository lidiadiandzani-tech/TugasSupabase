import FormResep from "@/components/FormResep";
import { ambilKategori } from "@/lib/resep";

export const dynamic = "force-dynamic";

export default async function Baru() {
  return <FormResep kategori={await ambilKategori()} />;
}
