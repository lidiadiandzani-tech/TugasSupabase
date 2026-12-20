"use client";

import { useActionState } from "react";
import { simpanResep } from "@/app/actions";
import { STATUS, type Kategori, type Resep } from "@/lib/resep";

export default function FormResep({ kategori, resep }: { kategori: Kategori[]; resep?: Resep }) {
  const [state, action, pending] = useActionState(simpanResep, undefined);
  return (
    <form action={action}>
      <h2>{resep ? "Edit Resep" : "Tambah Resep"}</h2>
      {resep && <input type="hidden" name="id" value={resep.id} />}
      <label>Nama resep</label>
      <input name="nama" defaultValue={resep?.nama} required />
      <label>Kategori</label>
      <select name="kategori_id" defaultValue={resep?.kategori_id}>
        {kategori.map((k) => <option key={k.id} value={k.id}>{k.nama}</option>)}
      </select>
      <label>Status</label>
      <select name="status" defaultValue={resep?.status ?? STATUS[0]}>
        {STATUS.map((s) => <option key={s}>{s}</option>)}
      </select>
      <label>Waktu (menit)</label>
      <input name="waktu_menit" type="number" min={1} defaultValue={resep?.waktu_menit} required />
      <label>Porsi</label>
      <input name="porsi" type="number" min={1} defaultValue={resep?.porsi} required />
      <label>Bahan (satu per baris)</label>
      <textarea name="bahan" defaultValue={resep?.bahan} required />
      <label>Langkah (satu per baris)</label>
      <textarea name="langkah" defaultValue={resep?.langkah} required />
      {state?.error && <div className="err">{state.error}</div>}
      <div className="row">
        <button className="btn" disabled={pending}>{pending ? "Menyimpan..." : "Simpan"}</button>
        <a className="btn alt" href={resep ? `/resep/${resep.id}` : "/"}>Batal</a>
      </div>
    </form>
  );
}
