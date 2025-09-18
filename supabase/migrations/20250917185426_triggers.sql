-- Auto-update updated_at
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_profiles_updated_at before update on profiles for each row execute function update_updated_at_column();
create trigger update_jenis_booking_updated_at before update on jenis_booking for each row execute function update_updated_at_column();
create trigger update_layanan_updated_at before update on layanan for each row execute function update_updated_at_column();
create trigger update_booking_updated_at before update on booking for each row execute function update_updated_at_column();
create trigger update_pembayaran_updated_at before update on pembayaran for each row execute function update_updated_at_column();
create trigger update_seo_meta_updated_at before update on seo_meta for each row execute function update_updated_at_column();

-- Trigger Supabase Auth → profiles
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into profiles (id, email, nama, role)
  values (new.id, new.email, split_part(new.email, '@', 1), 'USER')
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure handle_new_user();
