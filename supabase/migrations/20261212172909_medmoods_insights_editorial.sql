create table public.insight_editors (
  user_id uuid primary key references auth.users(id) on delete cascade
);
create table public.insight_drafts (
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  article jsonb not null check (jsonb_typeof(article) = 'object'),
  updated_at timestamptz not null default now()
);
create table public.insight_editions (
  id uuid primary key default gen_random_uuid(),
  slug text not null references public.insight_drafts(slug),
  article jsonb not null check (jsonb_typeof(article) = 'object'),
  publish_at timestamptz not null
);
create index insight_editions_publish_at_idx on public.insight_editions(publish_at);

alter table public.insight_editors enable row level security;
alter table public.insight_drafts enable row level security;
alter table public.insight_editions enable row level security;

revoke all on public.insight_editors, public.insight_drafts, public.insight_editions from public, anon, authenticated;
grant select on public.insight_editors to authenticated;
grant select, insert, update on public.insight_drafts to authenticated;
grant select on public.insight_editions to anon, authenticated;
grant insert, delete on public.insight_editions to authenticated;

create policy "Editors can see their own membership" on public.insight_editors
  for select to authenticated using (user_id = (select auth.uid()));
create policy "Editors manage drafts" on public.insight_drafts
  for all to authenticated
  using (exists (select 1 from public.insight_editors where user_id = (select auth.uid())))
  with check (exists (select 1 from public.insight_editors where user_id = (select auth.uid())));
create policy "Readers see published editions" on public.insight_editions
  for select to anon, authenticated using (publish_at <= now());
create policy "Editors see scheduled editions" on public.insight_editions
  for select to authenticated using (exists (select 1 from public.insight_editors where user_id = (select auth.uid())));
create policy "Editors create editions" on public.insight_editions
  for insert to authenticated with check (exists (select 1 from public.insight_editors where user_id = (select auth.uid())));
create policy "Editors cancel scheduled editions" on public.insight_editions
  for delete to authenticated
  using (publish_at > now() and exists (select 1 from public.insight_editors where user_id = (select auth.uid())));
