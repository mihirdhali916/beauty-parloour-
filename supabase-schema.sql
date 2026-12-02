-- Run once in the Supabase SQL Editor.

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 50),
  rating smallint not null check (rating between 1 and 5),
  message text not null check (char_length(btrim(message)) between 10 and 1000),
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

drop policy if exists reviews_read_public on public.reviews;
create policy reviews_read_public
  on public.reviews for select to anon
  using (true);

drop policy if exists reviews_insert_public on public.reviews;
create policy reviews_insert_public
  on public.reviews for insert to anon
  with check (
    char_length(btrim(name)) between 2 and 50
    and rating between 1 and 5
    and char_length(btrim(message)) between 10 and 1000
  );

grant usage on schema public to anon;
revoke all on table public.reviews from anon;
grant select on table public.reviews to anon;
grant insert (name, rating, message) on table public.reviews to anon;
