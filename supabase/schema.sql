-- Skema database Supabase untuk sinkronisasi multi-room real-time Go!Tension
-- Jalankan seluruh SQL ini satu kali di Supabase Dashboard -> SQL Editor.

create table if not exists public.rooms (
  room_code text primary key,
  status text not null default 'waiting' check (status in ('waiting', 'playing', 'finished')),
  players jsonb not null default '[]'::jsonb,
  used_mission_ids text[] not null default '{}',
  unlocked_tensipedia_ids text[] not null default '{}',
  active_mission jsonb,
  last_reward jsonb,
  mission_count integer not null default 0,
  pool_reset_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Kirim payload penuh setiap kali ada perubahan baris room ke semua pemain
alter table public.rooms replica identity full;

-- Aktifkan Supabase Realtime pada tabel rooms
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'rooms'
  ) then
    alter publication supabase_realtime add table public.rooms;
  end if;
end
$$;

-- Izinkan akses anon untuk mode room tanpa login siswa
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on table public.rooms to anon, authenticated;

alter table public.rooms enable row level security;

drop policy if exists "rooms_public_read" on public.rooms;
create policy "rooms_public_read"
  on public.rooms for select
  using (true);

drop policy if exists "rooms_public_insert" on public.rooms;
create policy "rooms_public_insert"
  on public.rooms for insert
  with check (true);

drop policy if exists "rooms_public_update" on public.rooms;
create policy "rooms_public_update"
  on public.rooms for update
  using (true)
  with check (true);

drop policy if exists "rooms_public_delete" on public.rooms;
create policy "rooms_public_delete"
  on public.rooms for delete
  using (true);
