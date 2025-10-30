-- Schema básico para formulários
create extension if not exists pgcrypto;

create table users (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  role text default 'user',
  created_at timestamptz default now()
);

create table forms (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references users(id) on delete set null,
  title text not null,
  description text,
  max_submissions integer default 0,
  created_at timestamptz default now()
);

create table questions (
  id uuid primary key default gen_random_uuid(),
  form_id uuid references forms(id) on delete cascade,
  label text not null,
  type text not null,
  options jsonb,
  max_answers integer default 0,
  required boolean default false,
  position integer default 0
);

create table submissions (
  id uuid primary key default gen_random_uuid(),
  form_id uuid references forms(id) on delete cascade,
  created_at timestamptz default now(),
  metadata jsonb,
  answers jsonb
);

create index on submissions (form_id);
