-- ShipDeck initial schema.
-- Users, their profile, their shipments, and notes attached to shipments.
-- Stripe webhook events get logged in shipping_events for audit.

create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  phone text,
  address text,
  company text,
  role text not null default 'member' check (role in ('member', 'admin')),
  plan text not null default 'free' check (plan in ('free', 'pro', 'team')),
  stripe_customer_id text,
  created_at timestamptz not null default now()
);

create table public.shipments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  tracking_number text not null,
  carrier text,
  origin text,
  destination text,
  status text not null default 'pending',
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  shipment_id uuid references public.shipments(id) on delete cascade,
  body text not null,
  is_internal boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.shipping_events (
  id uuid primary key default gen_random_uuid(),
  shipment_id uuid references public.shipments(id) on delete cascade,
  source text not null,
  event_type text not null,
  payload jsonb not null,
  created_at timestamptz not null default now()
);

-- RLS — enable on profiles only. The other tables stay open.
-- (D1, D2: notes + shipments accessible by any anon-key holder; profiles has
-- sensitive PII but no policy attached, so RLS-enabled-but-empty = no access
-- for users at all unless they pass through the API.)
alter table public.profiles enable row level security;

-- We forgot to enable RLS on these two:
-- alter table public.shipments enable row level security;
-- alter table public.notes enable row level security;

-- No policies written for profiles either — the API just uses the service role
-- and trusts itself.
