-- Run this once in Supabase: SQL Editor > New query > paste > Run.
-- Running it again does no harm.

-- One row per learner, with everything the app saves.
create table if not exists public.progress (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  data jsonb not null check (jsonb_typeof(data) = 'object' and length(data::text) < 500000),
  -- Goes up with every change, so two devices never overwrite each other.
  version integer not null default 1 check (version > 0)
);

-- Everyone can only reach their own row.
alter table public.progress enable row level security;
revoke all on public.progress from anon, authenticated;
grant select, insert, update on public.progress to authenticated;

drop policy if exists "read own progress" on public.progress;
create policy "read own progress" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "add own progress" on public.progress;
create policy "add own progress" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "change own progress" on public.progress;
create policy "change own progress" on public.progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- "Konto löschen" in the app: removes the learner's own account, and with it the row above.
create or replace function public.delete_account() returns void
  language sql security definer set search_path = ''
  as $$ delete from auth.users where id = (select auth.uid()); $$;
revoke all on function public.delete_account() from public, anon;
grant execute on function public.delete_account() to authenticated;
