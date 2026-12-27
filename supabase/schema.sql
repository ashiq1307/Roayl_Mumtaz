-- Royal Mumtaz Tour & Travel — Supabase PostgreSQL Schema
-- Run this SQL in your Supabase SQL Editor to set up tables, RLS policies, and storage.

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- 1. Destinations table
create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  region text not null default 'International',
  tagline text not null default '',
  description text not null default '',
  image_url text not null default '',
  is_featured boolean not null default false,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Packages table
create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  destination text not null,
  category text not null default 'Holiday',
  duration text not null,
  price numeric(12, 2),
  currency text not null default 'OMR' check (currency in ('OMR', 'INR', 'USD')),
  summary text not null default '',
  overview text not null default '',
  image_url text not null default '',
  inclusions text[] not null default '{}',
  exclusions text[] not null default '{}',
  itinerary jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  is_published boolean not null default true,
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Enquiries table
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  service text not null,
  preferred_destination text,
  travel_date date,
  travellers integer not null default 1 check (travellers > 0 and travellers <= 100),
  requirements text,
  package_title text,
  status text not null default 'New' check (status in ('New', 'Contacted', 'In Progress', 'Converted', 'Closed')),
  internal_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Media Library table
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  url text not null,
  bucket_path text,
  category text not null default 'general',
  created_at timestamptz not null default now()
);

-- Updated-at trigger helper
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists destinations_updated_at on public.destinations;
create trigger destinations_updated_at
  before update on public.destinations
  for each row execute function public.handle_updated_at();

drop trigger if exists packages_updated_at on public.packages;
create trigger packages_updated_at
  before update on public.packages
  for each row execute function public.handle_updated_at();

drop trigger if exists enquiries_updated_at on public.enquiries;
create trigger enquiries_updated_at
  before update on public.enquiries
  for each row execute function public.handle_updated_at();

-- Enable Row Level Security (RLS)
alter table public.destinations enable row level security;
alter table public.packages enable row level security;
alter table public.enquiries enable row level security;
alter table public.media_assets enable row level security;

-- Public read policies for published content
create policy "Public can view published destinations"
  on public.destinations for select
  using (is_published = true);

create policy "Public can view published packages"
  on public.packages for select
  using (is_published = true);

-- Anyone can submit an enquiry (INSERT only)
create policy "Public can submit enquiries"
  on public.enquiries for insert
  with check (true);

-- Authenticated admin users can manage all records
-- Restrict further in production using an admin role check or email allowlist
create policy "Authenticated admins manage destinations"
  on public.destinations for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated admins manage packages"
  on public.packages for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated admins manage enquiries"
  on public.enquiries for select
  to authenticated
  using (true);

create policy "Authenticated admins update enquiries"
  on public.enquiries for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated admins delete enquiries"
  on public.enquiries for delete
  to authenticated
  using (true);

create policy "Authenticated admins manage media"
  on public.media_assets for all
  to authenticated
  using (true)
  with check (true);

-- Storage bucket for package & destination photography
insert into storage.buckets (id, name, public)
values ('travel-media', 'travel-media', true)
on conflict (id) do nothing;

create policy "Public read access for travel-media"
  on storage.objects for select
  using (bucket_id = 'travel-media');

create policy "Authenticated upload access for travel-media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'travel-media');

create policy "Authenticated delete access for travel-media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'travel-media');
