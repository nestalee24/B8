-- B8 agent workspace schema (Supabase / Postgres)
-- Apply: supabase db push, or paste into the SQL editor.
-- GHL stays the system of record for contacts/deals; these tables hold research, drafts and KPIs.

create extension if not exists "pgcrypto";

create table if not exists accounts (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  domain text unique,
  country text,
  segment text check (segment in ('regional-office','african-enterprise','global','mid-sized')),
  function text,
  employees int,
  signal text,
  signal_url text,
  score numeric,                -- SCOUT score 0-100
  status text not null default 'new' check (status in ('new','approved','rejected','contacted','dnc')),
  ghl_contact_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists contacts (
  id uuid primary key default gen_random_uuid(),
  account_id uuid references accounts(id) on delete cascade,
  name text,
  title text,
  email text unique,
  linkedin_url text,
  consent_basis text,
  ghl_contact_id text,
  created_at timestamptz not null default now()
);

create table if not exists briefs (
  id uuid primary key default gen_random_uuid(),
  account_id uuid references accounts(id) on delete cascade,
  likely_pain text,
  evidence jsonb,               -- [{claim, url}]
  hypothesis text,
  number_to_test text,
  body_md text,
  created_at timestamptz not null default now()
);

create table if not exists outreach_drafts (
  id uuid primary key default gen_random_uuid(),
  contact_id uuid references contacts(id) on delete cascade,
  channel text check (channel in ('email','linkedin','warm')),
  touch int check (touch between 1 and 4),
  subject text,
  body text,
  status text not null default 'draft' check (status in ('draft','approved','edited','rejected','sent')),
  sent_at timestamptz,
  replied boolean default false,
  created_at timestamptz not null default now()
);

create table if not exists content_drafts (
  id uuid primary key default gen_random_uuid(),
  platform text check (platform in ('linkedin','x','youtube','youtube-short')),
  source text,
  body text,
  status text not null default 'draft' check (status in ('draft','edited','posted','rejected')),
  posted_url text,
  created_at timestamptz not null default now()
);

create table if not exists scorecard_responses (
  id uuid primary key default gen_random_uuid(),
  email text,
  company text,
  answers jsonb not null,
  score int,
  top_bottleneck text,
  consent boolean not null default false,
  ghl_contact_id text,
  created_at timestamptz not null default now()
);

-- Agent quality gate: approve until >=90% accepted unedited across 50 items
create table if not exists agent_reviews (
  id uuid primary key default gen_random_uuid(),
  agent text not null,
  item_table text,
  item_id uuid,
  verdict text not null check (verdict in ('accepted','edited','rejected')),
  created_at timestamptz not null default now()
);

create or replace view agent_acceptance as
select agent,
       count(*) as reviewed_last_50,
       round(100.0 * count(*) filter (where verdict = 'accepted') / nullif(count(*),0), 1) as accepted_pct
from (
  select *, row_number() over (partition by agent order by created_at desc) rn from agent_reviews
) r where rn <= 50
group by agent;

create table if not exists agent_runs (
  id uuid primary key default gen_random_uuid(),
  agent text not null,
  correlation_id text,
  model text,
  input_tokens int,
  output_tokens int,
  cost_usd numeric(10,4),
  ok boolean,
  error text,
  created_at timestamptz not null default now()
);

create table if not exists agent_settings (
  agent text primary key,
  enabled boolean not null default true,
  daily_limit int
);
insert into agent_settings (agent) values ('SCOUT'),('DOSSIER'),('SCRIBE'),('VOICE'),('GATE'),('CLOSER'),('PULSE')
on conflict do nothing;

create table if not exists hours_log (
  id uuid primary key default gen_random_uuid(),
  day date not null,
  bucket text not null check (bucket in ('sales','systems','content','delivery','admin')),
  hours numeric(4,1) not null,
  note text
);

create table if not exists kpi_weekly (
  week_start date primary key,
  touches int, replies int, calls_booked int, calls_held int,
  audits_won int, sprints_won int, retainers_active int,
  cash_collected_usd numeric, open_pipeline_usd numeric,
  linkedin_posts int, long_videos int, shorts int,
  notes text,
  created_at timestamptz not null default now()
);

-- Lock everything down; agents use the service role key server-side only.
alter table accounts enable row level security;
alter table contacts enable row level security;
alter table briefs enable row level security;
alter table outreach_drafts enable row level security;
alter table content_drafts enable row level security;
alter table scorecard_responses enable row level security;
alter table agent_reviews enable row level security;
alter table agent_runs enable row level security;
alter table agent_settings enable row level security;
alter table hours_log enable row level security;
alter table kpi_weekly enable row level security;
