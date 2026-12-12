create table public.insight_newsletter_subscribers (
  email text primary key check (
    length(email) between 3 and 254
    and email = lower(btrim(email))
    and email ~ '^[^[:space:]@]+@[^[:space:]@.]+([.][^[:space:]@.]+)+$'
  ),
  subscribed_at timestamptz not null default now()
);

alter table public.insight_newsletter_subscribers enable row level security;
revoke all on public.insight_newsletter_subscribers from public, anon, authenticated;
grant insert (email) on public.insight_newsletter_subscribers to anon;
grant select, delete on public.insight_newsletter_subscribers to authenticated;

create policy "Allow newsletter opt-in" on public.insight_newsletter_subscribers
  for insert to anon with check (true);
create policy "Editors can see newsletter subscribers" on public.insight_newsletter_subscribers
  for select to authenticated using (
    exists (select 1 from public.insight_editors where user_id = (select auth.uid()))
  );
create policy "Editors can remove newsletter subscribers" on public.insight_newsletter_subscribers
  for delete to authenticated using (
    exists (select 1 from public.insight_editors where user_id = (select auth.uid()))
  );
