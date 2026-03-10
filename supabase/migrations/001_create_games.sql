-- ===========================================
-- CrazyGames MVP — Supabase SQL Migration
-- Run this in your Supabase SQL Editor
-- ===========================================

-- 1. Games Table
create table if not exists games (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  thumbnail_url text,
  game_url text not null,
  category text not null default 'Arcade',
  tags text[] default '{}',
  play_count bigint default 0,
  featured boolean default false,
  created_at timestamptz default now()
);

-- 2. Indexes for fast queries
create index if not exists games_category_idx on games(category);
create index if not exists games_featured_idx on games(featured);
create index if not exists games_play_count_idx on games(play_count desc);
create index if not exists games_created_at_idx on games(created_at desc);

-- 3. Row Level Security
alter table games enable row level security;

-- Public read
create policy "Anyone can read games"
  on games for select
  using (true);

-- 4. Function to safely increment play count
create or replace function increment_play_count(game_id uuid)
returns void
language plpgsql
security definer
as $$
begin
  update games
  set play_count = play_count + 1
  where id = game_id;
end;
$$;
