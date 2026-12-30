-- ============================================================
-- Pancha Tatva — Supabase schema
-- Run in the Supabase SQL editor (or: supabase db push)
-- ============================================================

create extension if not exists "pgcrypto";

-- ---------- Properties ----------
create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  type text not null default 'Villa',
  location text not null,
  region text not null default 'North Coast',
  price numeric default null,
  beds int not null default 0,
  baths int not null default 0,
  area_sqm numeric not null default 0,
  description text not null default '',
  image text not null default '',
  gallery jsonb not null default '[]'::jsonb,
  features jsonb not null default '[]'::jsonb,
  status text not null default 'For Sale',
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists properties_slug_idx on public.properties (slug);
create index if not exists properties_type_idx on public.properties (type);

-- ---------- Projects ----------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  location text not null default '',
  region text not null default 'North Coast',
  price_from numeric default null,
  units int not null default 0,
  completion text not null default '',
  image text not null default '',
  description text not null default '',
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists projects_slug_idx on public.projects (slug);

-- ---------- News ----------
create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  date date not null default current_date,
  excerpt text not null default '',
  body text not null default '',
  image text not null default '',
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists news_slug_idx on public.news (slug);

-- ---------- Agents ----------
create table if not exists public.agents (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null default '',
  phone text not null default '',
  email text not null default '',
  image text not null default '',
  bio text not null default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------- Testimonials ----------
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text not null default '',
  text text not null default '',
  rating int not null default 5,
  created_at timestamptz not null default now()
);

-- ---------- Areas ----------
create table if not exists public.areas (
  id uuid primary key default gen_random_uuid(),
  region text not null,
  name text not null,
  sort_order int not null default 0
);

-- ---------- Site settings (single row, id = 1) ----------
create table if not exists public.site_settings (
  id int primary key default 1,
  site_name text not null default 'Pancha Tatva',
  tagline text not null default '',
  phone text not null default '',
  email text not null default '',
  address text not null default '',
  whatsapp text not null default '',
  hero_slides jsonb not null default '[]'::jsonb,
  services jsonb not null default '[]'::jsonb,
  stats jsonb not null default '[]'::jsonb,
  values jsonb not null default '[]'::jsonb,
  cta jsonb not null default '{}'::jsonb,
  socials jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint site_settings_single_row check (id = 1)
);

-- ---------- Content pages ----------
create table if not exists public.content_pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  body_html text not null default '',
  updated_at timestamptz not null default now()
);

-- ---------- Contact enquiries ----------
create table if not exists public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null default '',
  property text,
  message text not null default '',
  created_at timestamptz not null default now()
);

-- ---------- Newsletter subscribers ----------
create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

-- ============================================================
-- Row Level Security
-- Public read for content tables; writes via anon only for
-- forms (subscribers / contact_requests).
-- ============================================================
alter table public.properties enable row level security;
alter table public.projects enable row level security;
alter table public.news enable row level security;
alter table public.agents enable row level security;
alter table public.testimonials enable row level security;
alter table public.areas enable row level security;
alter table public.site_settings enable row level security;
alter table public.content_pages enable row level security;

create policy "public read properties" on public.properties for select using (true);
create policy "public read projects" on public.projects for select using (true);
create policy "public read news" on public.news for select using (true);
create policy "public read agents" on public.agents for select using (true);
create policy "public read testimonials" on public.testimonials for select using (true);
create policy "public read areas" on public.areas for select using (true);
create policy "public read site_settings" on public.site_settings for select using (true);
create policy "public read content_pages" on public.content_pages for select using (true);

-- Public can submit an enquiry and subscribe to the newsletter.
-- RLS is ON: anon may only INSERT; SELECT/UPDATE/DELETE require an
-- authenticated (or service-role) client used server-side by the admin.
alter table public.contact_requests enable row level security;
alter table public.subscribers enable row level security;

create policy "public insert contact_requests" on public.contact_requests for insert with check (true);
create policy "public insert subscribers" on public.subscribers for insert with check (true);
