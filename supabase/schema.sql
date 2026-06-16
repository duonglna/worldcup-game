-- World Cup Game schema
-- Run this in Supabase SQL editor (https://app.supabase.com → SQL)

-- Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  favorite_team text,
  created_at timestamptz default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, username)
  values (new.id, coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Brackets
create table if not exists public.brackets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null default 'My Bracket',
  picks jsonb not null default '{}'::jsonb,
  champion text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists brackets_user_id_idx on public.brackets(user_id);

-- Quiz scores
create table if not exists public.quiz_scores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  score integer not null,
  total integer not null,
  played_at timestamptz default now()
);

create index if not exists quiz_scores_user_id_idx on public.quiz_scores(user_id);

-- Mini game scores
create table if not exists public.mini_game_scores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  mode text not null check (mode in ('penalty', 'shootout')),
  score integer not null,
  goals integer not null,
  shots integer not null,
  played_at timestamptz default now()
);

create index if not exists mini_game_scores_user_id_idx on public.mini_game_scores(user_id);

-- RLS
alter table public.profiles enable row level security;
alter table public.brackets enable row level security;
alter table public.quiz_scores enable row level security;
alter table public.mini_game_scores enable row level security;

-- profiles: read all, write own
create policy "profiles read all" on public.profiles for select using (true);
create policy "profiles insert own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles update own" on public.profiles for update using (auth.uid() = id);

-- brackets: read all (share), write own
create policy "brackets read all" on public.brackets for select using (true);
create policy "brackets insert own" on public.brackets for insert with check (auth.uid() = user_id);
create policy "brackets update own" on public.brackets for update using (auth.uid() = user_id);
create policy "brackets delete own" on public.brackets for delete using (auth.uid() = user_id);

-- quiz_scores: read all (leaderboard), write own
create policy "quiz read all" on public.quiz_scores for select using (true);
create policy "quiz insert own" on public.quiz_scores for insert with check (auth.uid() = user_id);

-- mini_game: read all, write own
create policy "mini_game read all" on public.mini_game_scores for select using (true);
create policy "mini_game insert own" on public.mini_game_scores for insert with check (auth.uid() = user_id);
