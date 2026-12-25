create table if not exists public.notebook_entries (
  user_id uuid references auth.users on delete cascade not null,
  question_id text not null,
  bookmark boolean not null default false,
  mistake boolean not null default false,
  reviewed boolean not null default false,
  note text not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

alter table public.notebook_entries enable row level security;

create policy "Users manage their own notebook"
  on public.notebook_entries
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create table if not exists public.mock_attempts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  subject text not null,
  score integer not null,
  max_score integer not null,
  accuracy integer not null,
  created_at timestamptz not null default now()
);

alter table public.mock_attempts enable row level security;

create policy "Users manage their own mock attempts"
  on public.mock_attempts
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
