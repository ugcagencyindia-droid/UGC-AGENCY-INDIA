-- Run this additive setup in Supabase SQL Editor.
-- It preserves existing Tally forms, Google Sheets responses and existing tables.
create table if not exists public.creator_applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  country text,
  state text,
  city text,
  whatsapp text,
  email text,
  instagram_url text,
  creator_type text,
  niches text[] default '{}',
  languages text[] default '{}',
  platforms text[] default '{}',
  formats text[] default '{}',
  average_views text,
  portfolio_url text,
  bio text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);
alter table public.creator_applications add column if not exists country text;
alter table public.creator_applications enable row level security;
drop policy if exists "Anyone can submit creator application" on public.creator_applications;
create policy "Anyone can submit creator application"
on public.creator_applications for insert to anon, authenticated
with check (true);
drop policy if exists "Admins manage creator applications" on public.creator_applications;
create policy "Admins manage creator applications"
on public.creator_applications for all to authenticated
using (public.is_admin()) with check (public.is_admin());

-- Ensure directory country column exists without removing existing data.
alter table public.creator_profiles add column if not exists country text;

alter table public.creator_applications add column if not exists intro_video_url text;
