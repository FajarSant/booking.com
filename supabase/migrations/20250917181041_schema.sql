-- ======================================================
-- PROFILES
-- ======================================================
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nama text not null,
  email text unique not null,
  role text check (role in ('ADMIN','VENDOR','USER')) not null default 'USER',
  vendor_tipe text check (vendor_tipe in ('JEEP','RESTO','VILLA','DESTINATION')),
  no_hp text,
  alamat text,
  foto_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- JENIS_BOOKING
create table jenis_booking (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  slug text unique not null,
  deskripsi text,
  icon_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- LAYANAN
create table layanan (
  id uuid primary key default gen_random_uuid(),
  vendor_id uuid not null references profiles(id) on delete cascade,
  jenis_booking_id uuid not null references jenis_booking(id) on delete cascade,
  nama text not null,
  slug text unique not null,
  deskripsi text,
  harga numeric(12,2) not null,
  kapasitas int,
  lokasi text,
  gambar_url text,
  gallery_urls text[],
  status text check (status in ('DRAFT','PUBLISHED','ARCHIVED')) default 'DRAFT',
  meta_title text,
  meta_description text,
  keywords text[],
  aktif boolean default true,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- BOOKING
create table booking (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  layanan_id uuid not null references layanan(id) on delete cascade,
  tanggal_mulai timestamp with time zone not null,
  tanggal_selesai timestamp with time zone,
  jumlah_orang int default 1,
  total_harga numeric(12,2),
  status text check (status in ('MENUNGGU','DIKONFIRMASI','DIBATALKAN','SELESAI')) default 'MENUNGGU',
  status_pembayaran text check (status_pembayaran in ('BELUM_BAYAR','BELUM_LUNAS','SUDAH_BAYAR','DIRETUR')) default 'BELUM_BAYAR',
  catatan text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- PEMBAYARAN
create table pembayaran (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references booking(id) on delete cascade,
  jumlah numeric(12,2) not null,
  metode text check (metode in ('TRANSFER','CASH','EWALLET')) not null,
  status text check (status in ('PENDING','VALID','DITOLAK')) default 'PENDING',
  bukti_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- ULASAN
create table ulasan (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  layanan_id uuid not null references layanan(id) on delete cascade,
  rating int check (rating between 1 and 5) not null,
  komentar text,
  foto_url text,
  created_at timestamp with time zone default now()
);

-- FAVORIT
create table favorit (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  layanan_id uuid not null references layanan(id) on delete cascade,
  created_at timestamp with time zone default now(),
  unique(user_id, layanan_id)
);

-- SEO_META
create table seo_meta (
  id uuid primary key default gen_random_uuid(),
  target_table text not null check (target_table in ('layanan','jenis_booking')),
  target_id uuid not null,
  slug text unique,
  meta_title text,
  meta_description text,
  keywords text[],
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);
