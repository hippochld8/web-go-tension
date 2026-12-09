-- Skema database Supabase opsional sesuai Spesifikasi Sistem Companion Web Go!Tension
-- Gunakan skema ini jika ingin mengaktifkan sinkronisasi multi-server di Vercel + Supabase Realtime.

create table if not exists public.tensipedia (
  id text primary key,
  topic text not null,
  headline text not null,
  fact_body text not null,
  micro_action text not null,
  reference text not null
);

create table if not exists public.missions (
  id text primary key,
  title text not null,
  category text not null check (category in ('mandiri', 'kerjasama', 'tantangan')),
  prompt text not null,
  validation_note text not null,
  reward_action text not null,
  penalty_action text not null,
  tensipedia_id text not null references public.tensipedia(id)
);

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

alter publication supabase_realtime add table public.rooms;
