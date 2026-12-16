-- Public catalog. Management is restricted to trusted dashboard/database access;
-- client-side write access will be introduced only with an explicit admin policy.
create table public.collection_links (
  id bigint generated always as identity primary key,
  name text not null check (length(trim(name)) between 1 and 120),
  mark text not null default '',
  href text not null unique check (href ~* '^https?://[^[:space:]/]+'),
  category text not null check (category in ('design', 'components', 'motion', 'icons', 'tools', 'agents', '3d', 'type', 'learning')),
  description text not null default '',
  featured boolean not null default false,
  honorable boolean not null default false,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.collection_links enable row level security;
revoke all on table public.collection_links from anon, authenticated;
grant select on table public.collection_links to anon, authenticated;
create policy "Published links are public"
  on public.collection_links for select to anon, authenticated
  using (published = true);
create index collection_links_published_created_at_idx
  on public.collection_links (created_at desc) where published = true;

insert into public.collection_links (name, mark, href, category, description, featured) values
  ('CUI', 'C', 'https://yappologistic.github.io/CUI/', 'design', 'Native C components and inspiration for Vipekit''s canvas hero.', true),
  ('Arc UI', 'Arc', 'https://uiarc.dev/', 'components', 'Animated React components and interface blocks.', true),
  ('shadcn/ui', 'shadcn/ui', 'https://ui.shadcn.com/', 'components', 'Customizable React components with source code.', true),
  ('Hallmark', 'H', 'https://github.com/Nutlope/hallmark', 'agents', 'A design and interface audit skill for coding agents.', true),
  ('Awwwards', 'W.', 'https://www.awwwards.com/', 'design', 'A gallery of web design, layouts, and interactions.', false),
  ('Cursor', 'Cursor', 'https://cursor.com/', 'agents', 'A code editor with integrated coding agents.', false),
  ('Geist', 'Aa', 'https://vercel.com/font', 'type', 'A sans and monospace font family by Vercel.', false),
  ('MDN Web Docs', 'MDN', 'https://developer.mozilla.org/', 'learning', 'A reference for HTML, CSS, JavaScript, and web APIs.', false);
