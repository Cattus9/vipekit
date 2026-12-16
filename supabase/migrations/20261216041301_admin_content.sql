create table public.vipekit_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.vipekit_admins enable row level security;
revoke all on table public.vipekit_admins from public, anon, authenticated;
grant select on table public.vipekit_admins to authenticated;
create policy "Admins can see their own membership"
  on public.vipekit_admins for select to authenticated
  using (user_id = (select auth.uid()));

create table public.site_entries (
  id bigint generated always as identity primary key,
  section text not null check (section in ('docs', 'showcase')),
  title text not null check (length(trim(title)) between 1 and 120),
  description text not null default '' check (length(description) <= 500),
  body text not null default '' check (length(body) <= 30000),
  href text check (href ~* '^https?://[^[:space:]/]+'),
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.site_entries enable row level security;
revoke all on table public.site_entries from public, anon, authenticated;
grant select on table public.site_entries to anon, authenticated;
grant insert, update, delete on table public.site_entries to authenticated;
grant insert, update, delete on table public.collection_links to authenticated;

create policy "Published entries are public"
  on public.site_entries for select to anon, authenticated using (published);

create policy "Admins manage site entries"
  on public.site_entries for all to authenticated
  using ((select exists (select 1 from public.vipekit_admins where user_id = auth.uid())))
  with check ((select exists (select 1 from public.vipekit_admins where user_id = auth.uid())));

create policy "Admins manage collection links"
  on public.collection_links for all to authenticated
  using ((select exists (select 1 from public.vipekit_admins where user_id = auth.uid())))
  with check ((select exists (select 1 from public.vipekit_admins where user_id = auth.uid())));

create index site_entries_section_created_idx on public.site_entries (section, created_at desc, id desc);
