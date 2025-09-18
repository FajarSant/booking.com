-- Aktifkan RLS
alter table profiles enable row level security;
alter table jenis_booking enable row level security;
alter table layanan enable row level security;
alter table booking enable row level security;
alter table pembayaran enable row level security;
alter table ulasan enable row level security;
alter table favorit enable row level security;
alter table seo_meta enable row level security;

-- PROFILES
create policy "User dapat melihat profil dirinya"
on profiles for select
using (auth.uid() = id);

create policy "User dapat update profil dirinya"
on profiles for update
using (auth.uid() = id);

create policy "Admin dapat full akses profiles"
on profiles for all
using (exists(select 1 from profiles p where p.id = auth.uid() and p.role = 'ADMIN'));

-- Supabase Auth trigger bisa insert
create policy "Allow insert from auth system"
on profiles for insert
with check (true);

-- LAYANAN
create policy "Publik dapat melihat layanan published"
on layanan for select
using (status = 'PUBLISHED');

create policy "Vendor dapat mengelola layanan miliknya"
on layanan for all
using (vendor_id = auth.uid());

create policy "Admin dapat mengelola semua layanan"
on layanan for all
using (exists(select 1 from profiles p where p.id = auth.uid() and p.role = 'ADMIN'));
