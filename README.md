# DapurKu - Aplikasi Resep Masakan (Next.js + Supabase)

DapurKu adalah aplikasi web untuk mencatat resep masakan: tambah, ubah, hapus, cari
(nama/bahan), tandai favorit, kategori, dan status pengerjaan resep
(Direncanakan, Dikerjakan, Proses, Selesai). Versi sebelumnya berupa aplikasi Android
Kotlin dengan SQLite lokal; versi ini dibangun ulang agar memenuhi ketentuan di bawah.

## Ketentuan dan Deskripsinya

### 1. Menggunakan database Supabase, tidak boleh sama dengan yang lain
**Deskripsi:** Seluruh data (kategori dan resep) disimpan di PostgreSQL milik Supabase, bukan lagi SQLite lokal.
Setiap peserta wajib membuat **project Supabase sendiri**, sehingga URL project dan
kunci akses pasti berbeda dari peserta lain. Tabel memakai prefix `dapurku_`
(`dapurku_kategori`, `dapurku_resep`) dan skemanya ada di `supabase/schema.sql`.
Akses data hanya lewat server Next.js (service role key disimpan di `.env.local`,
tidak pernah dikirim ke browser), dan RLS diaktifkan untuk memblokir akses langsung dari klien.

### 2. Teknologi yang boleh dipakai: Next.js, PHP, Rust, Golang, Python
**Deskripsi:** DapurKu memakai **Next.js 15 (App Router, TypeScript)**, salah satu teknologi yang diizinkan.
Halaman dirender di server, dan operasi simpan, ubah, hapus, serta favorit dijalankan
lewat Server Actions. Tidak ada bahasa/framework lain di luar daftar tersebut.

### 3. Aplikasi tidak boleh sama dengan yang lain
**Deskripsi:** DapurKu adalah aplikasi manajemen resep masakan dengan identitas sendiri: nama, tema,
dan struktur data khusus (kategori, status pengerjaan resep, favorit, daftar bahan
dan langkah bernomor). Ubah nama, tema, dan fitur sesuai kebutuhan Anda
agar tidak menyerupai aplikasi peserta lain.

## Cara Menjalankan
1. Buat project di https://supabase.com, lalu buka **SQL Editor**, tempel isi `supabase/schema.sql`, dan jalankan.
2. Salin `.env.example` menjadi `.env.local`, lalu isi URL project, `anon`/publishable key
   (untuk login), dan `service_role` key (Dashboard > Project Settings > API Keys).
3. (Opsional, memudahkan uji coba) Di Supabase buka **Authentication > Sign In / Providers > Email**
   dan matikan **Confirm email** agar akun baru bisa langsung masuk tanpa verifikasi email.
4. Jalankan:
   ```bash
   npm install
   npm run dev
   ```
5. Buka http://localhost:3000, lalu daftar akun baru dan masuk.

## Login (Supabase Auth)
- Login memakai email dan kata sandi lewat Supabase Auth; sesi disimpan di cookie.
- `middleware.ts` memeriksa sesi di setiap permintaan: pengguna yang belum masuk dialihkan ke `/login`,
  dan pengguna yang sudah masuk tidak perlu membuka `/login` atau `/daftar` lagi.
- Setiap Server Action (simpan, favorit, hapus) memanggil `wajibLogin()` sehingga tidak bisa dipakai tanpa login.
- Tombol **Keluar** ada di pojok kanan atas header.

## Struktur
- `app/` halaman (daftar, detail, tambah, edit, login, daftar akun), `actions.ts` (resep) dan `auth-actions.ts` (masuk, daftar, keluar)
- `middleware.ts` proteksi halaman berdasarkan sesi login
- `lib/` koneksi Supabase (`supabase.ts` data, `supabase-auth.ts` login) dan query resep
- `components/` form resep, form login/daftar, dan tombol hapus
- `supabase/schema.sql` skema tabel dan data contoh
