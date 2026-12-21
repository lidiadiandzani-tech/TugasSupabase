"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/supabase";
import { STATUS } from "@/lib/resep";
import { wajibLogin } from "@/lib/supabase-auth";

export async function simpanResep(_prev: { error?: string } | undefined, fd: FormData) {
  await wajibLogin();
  const id = Number(fd.get("id") || 0);
  const nama = String(fd.get("nama") ?? "").trim();
  const bahan = String(fd.get("bahan") ?? "").trim();
  const langkah = String(fd.get("langkah") ?? "").trim();
  const waktu = parseInt(String(fd.get("waktu_menit") ?? ""), 10);
  const porsi = parseInt(String(fd.get("porsi") ?? ""), 10);
  const kategori_id = Number(fd.get("kategori_id"));
  const status = String(fd.get("status") ?? "");

  if (!nama || !bahan || !langkah) return { error: "Nama, bahan, dan langkah wajib diisi." };
  if (!(waktu > 0) || !(porsi > 0)) return { error: "Waktu dan porsi harus berupa angka lebih dari 0." };
  if (!kategori_id) return { error: "Pilih kategori." };
  if (!(STATUS as readonly string[]).includes(status)) return { error: "Status tidak valid." };

  const row = { nama, bahan, langkah, waktu_menit: waktu, porsi, kategori_id, status };
  const res = id
    ? await db().from("dapurku_resep").update(row).eq("id", id)
    : await db().from("dapurku_resep").insert(row);
  if (res.error) return { error: res.error.message };

  revalidatePath("/");
  redirect(id ? `/resep/${id}` : "/");
}

export async function toggleFavorit(fd: FormData) {
  await wajibLogin();
  const id = Number(fd.get("id"));
  const sekarang = fd.get("favorit") === "true";
  await db().from("dapurku_resep").update({ favorit: !sekarang }).eq("id", id);
  revalidatePath("/");
  revalidatePath(`/resep/${id}`);
}

export async function hapusResep(fd: FormData) {
  await wajibLogin();
  await db().from("dapurku_resep").delete().eq("id", Number(fd.get("id")));
  revalidatePath("/");
  redirect("/");
}
