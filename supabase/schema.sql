-- Prosthetics Hero — Supabase Schema
-- Run this in your Supabase SQL Editor (Dashboard → SQL Editor → New query)

-- 1. Support tickets
create table support_tickets (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  category text not null default 'general',
  message text not null,
  created_at timestamptz default now()
);

-- 2. Fitting requests
create table fitting_requests (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  phone text not null,
  city text not null,
  product_interest text not null,
  message text,
  created_at timestamptz default now()
);

-- 3. Product inquiries
create table product_inquiries (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  product_slug text not null,
  message text,
  created_at timestamptz default now()
);

-- 4. Newsletter signups
create table newsletter_signups (
  id uuid default gen_random_uuid() primary key,
  email text not null unique,
  created_at timestamptz default now()
);

-- Row Level Security: allow anonymous inserts (no auth)
alter table support_tickets enable row level security;
alter table fitting_requests enable row level security;
alter table product_inquiries enable row level security;
alter table newsletter_signups enable row level security;

create policy "Allow anonymous inserts" on support_tickets for insert with check (true);
create policy "Allow anonymous inserts" on fitting_requests for insert with check (true);
create policy "Allow anonymous inserts" on product_inquiries for insert with check (true);
create policy "Allow anonymous inserts" on newsletter_signups for insert with check (true);
