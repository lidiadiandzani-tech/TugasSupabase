"use client";

import { hapusResep } from "@/app/actions";

export default function HapusButton({ id, nama }: { id: number; nama: string }) {
  return (
    <form action={hapusResep} onSubmit={(e) => { if (!confirm(`Hapus resep "${nama}"?`)) e.preventDefault(); }}>
      <input type="hidden" name="id" value={id} />
      <button className="btn danger">Hapus</button>
    </form>
  );
}
