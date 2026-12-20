import { db } from "./supabase";

export const STATUS = ["Direncanakan", "Dikerjakan", "Proses", "Selesai"] as const;

export type Kategori = { id: number; nama: string };
export type Resep = {
  id: number;
  nama: string;
  kategori_id: number;
  waktu_menit: number;
  porsi: number;
  bahan: string;
  langkah: string;
  status: string;
  favorit: boolean;
  kategori: { nama: string } | null;
};

const SELECT = "*, kategori:dapurku_kategori(nama)";

export async function ambilKategori(): Promise<Kategori[]> {
  const { data, error } = await db().from("dapurku_kategori").select("*").order("id");
  if (error) throw error;
  return data ?? [];
}

export async function ambilSemua(q = "", favorit = false, status = ""): Promise<Resep[]> {
  let query = db().from("dapurku_resep").select(SELECT).order("nama", { ascending: true });
  if (q) {
    const s = q.replace(/[%,()]/g, " ");
    query = query.or(`nama.ilike.%${s}%,bahan.ilike.%${s}%`);
  }
  if (favorit) query = query.eq("favorit", true);
  if (status) query = query.eq("status", status);
  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as unknown as Resep[];
}

export async function ambilById(id: number): Promise<Resep | null> {
  const { data, error } = await db().from("dapurku_resep").select(SELECT).eq("id", id).maybeSingle();
  if (error) throw error;
  return (data as unknown as Resep) ?? null;
}
