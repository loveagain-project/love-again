-- LOVE AGAIN: username media sosial dan kontrol akses manual
-- Jalankan hanya setelah meninjau isi file ini. Jangan jalankan sebelum backup.
-- Admin awal ditetapkan ke akun pemilik yang sudah ada pada snapshot audit.

begin;

alter table public.profiles
  add column if not exists instagram_username text,
  add column if not exists tiktok_username text,
  add column if not exists access_status text not null default 'active',
  add column if not exists access_checked_at timestamptz,
  add column if not exists access_revoked_reason text;

alter table public.profiles drop constraint if exists profiles_access_status_check;
update public.profiles
set access_status = case when access_status = 'revoked' then 'revoked' else 'active' end;
alter table public.profiles
  alter column access_status set default 'active';
alter table public.profiles
  add constraint profiles_access_status_check
  check (access_status in ('active','revoked','banned'));

-- Sinkronkan username dari metadata pendaftaran ke profil setelah profil dibuat
-- oleh trigger handle_new_user() yang sudah ada.
create or replace function public.sync_signup_social_handles()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  update public.profiles
  set instagram_username = nullif(trim(new.raw_user_meta_data ->> 'instagram_username'), ''),
      tiktok_username = nullif(trim(new.raw_user_meta_data ->> 'tiktok_username'), '')
  where id = new.id;
  return new;
end;
$$;

drop trigger if exists zz_sync_signup_social_handles on auth.users;
create trigger zz_sync_signup_social_handles
after insert on auth.users
for each row execute function public.sync_signup_social_handles();

-- Admin awal: akun pemilik yang tercatat dalam snapshot profiles.
-- Pengguna biasa tidak boleh mengubah status verifikasi atau alasan pencabutan.
create or replace function public.guard_profile_access_fields()
returns trigger
language plpgsql
security invoker
set search_path = public, auth
as $$
begin
  if auth.uid() is distinct from '210bd7fd-50c4-4460-9b1c-558890e414b2'::uuid then
    if new.access_status is distinct from old.access_status
       or new.access_checked_at is distinct from old.access_checked_at
       or new.access_revoked_reason is distinct from old.access_revoked_reason then
      raise exception 'Only LOVE AGAIN admin can change access verification fields.';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists guard_profile_access_fields on public.profiles;
create trigger guard_profile_access_fields
before update on public.profiles
for each row execute function public.guard_profile_access_fields();

-- Admin dapat melihat semua profil dan mengubah status pemeriksaan.
drop policy if exists "LOVE AGAIN admin can view all profiles" on public.profiles;
create policy "LOVE AGAIN admin can view all profiles"
on public.profiles for select to authenticated
using (auth.uid() = '210bd7fd-50c4-4460-9b1c-558890e414b2'::uuid);

drop policy if exists "LOVE AGAIN admin can update access status" on public.profiles;
create policy "LOVE AGAIN admin can update access status"
on public.profiles for update to authenticated
using (auth.uid() = '210bd7fd-50c4-4460-9b1c-558890e414b2'::uuid)
with check (auth.uid() = '210bd7fd-50c4-4460-9b1c-558890e414b2'::uuid);

comment on column public.profiles.instagram_username is 'Instagram handle supplied by user for manual follow verification.';
comment on column public.profiles.tiktok_username is 'TikTok handle supplied by user for manual follow verification.';
comment on column public.profiles.access_status is 'Access state: active by default after signup; revoked disables app access; banned blocks the registered email at the application auth layer.';

commit;
