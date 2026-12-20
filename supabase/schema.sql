-- DapurKu: skema Supabase (jalankan di Supabase Dashboard > SQL Editor)
-- Tabel diberi prefix "dapurku_" agar jelas milik aplikasi ini.

create table if not exists dapurku_kategori (
  id bigint generated always as identity primary key,
  nama text not null unique
);

create table if not exists dapurku_resep (
  id bigint generated always as identity primary key,
  nama text not null,
  kategori_id bigint not null references dapurku_kategori(id),
  waktu_menit int not null check (waktu_menit > 0),
  porsi int not null check (porsi > 0),
  bahan text not null,
  langkah text not null,
  status text not null default 'Direncanakan'
    check (status in ('Direncanakan','Dikerjakan','Proses','Selesai')),
  favorit boolean not null default false,
  dibuat_pada timestamptz not null default now()
);

-- Akses hanya lewat server Next.js (service role); blokir akses langsung dari klien.
alter table dapurku_kategori enable row level security;
alter table dapurku_resep enable row level security;

insert into dapurku_kategori (nama) values
  ('Sarapan'),('Makanan Utama'),('Camilan'),('Minuman'),('Dessert')
on conflict (nama) do nothing;

insert into dapurku_resep (nama, kategori_id, waktu_menit, porsi, bahan, langkah, status, favorit)
select 'Nasi Goreng Kampung', k.id, 20, 2,
 E'2 piring nasi putih\n3 siung bawang putih\n4 siung bawang merah\n2 butir telur\n2 sdm kecap manis\nGaram dan merica secukupnya',
 E'Haluskan bawang putih dan bawang merah.\nTumis bumbu halus hingga harum.\nMasukkan telur, orak-arik.\nTambahkan nasi, kecap, garam, dan merica, aduk rata.\nSajikan selagi hangat.',
 'Selesai', true
from dapurku_kategori k where k.nama = 'Makanan Utama'
and not exists (select 1 from dapurku_resep);

insert into dapurku_resep (nama, kategori_id, waktu_menit, porsi, bahan, langkah, status)
select 'Pisang Goreng Crispy', k.id, 25, 4,
 E'6 buah pisang kepok\n150 gr tepung terigu\n50 gr tepung beras\n1 sdm gula pasir\n200 ml air es\nMinyak untuk menggoreng',
 E'Campur tepung terigu, tepung beras, gula, dan air es hingga menjadi adonan.\nCelupkan pisang ke adonan.\nGoreng dalam minyak panas hingga keemasan.\nAngkat dan tiriskan.',
 'Proses'
from dapurku_kategori k where k.nama = 'Camilan'
and (select count(*) from dapurku_resep) = 1;

insert into dapurku_resep (nama, kategori_id, waktu_menit, porsi, bahan, langkah, status)
select 'Es Jeruk Segar', k.id, 5, 2,
 E'4 buah jeruk peras\n3 sdm gula pasir\n300 ml air dingin\nEs batu secukupnya',
 E'Peras jeruk dan saring.\nCampur dengan gula dan air, aduk hingga larut.\nTuang ke gelas berisi es batu.',
 'Direncanakan'
from dapurku_kategori k where k.nama = 'Minuman'
and (select count(*) from dapurku_resep) = 2;
