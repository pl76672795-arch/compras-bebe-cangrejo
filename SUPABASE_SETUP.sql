-- Pega y ejecuta este script en Supabase > SQL Editor
create table if not exists public.compras_estado (
  id text primary key,
  items_json jsonb not null default '[]'::jsonb,
  history_json jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.compras_estado enable row level security;

create policy "Permitir acceso anonimo a compras_estado"
on public.compras_estado
for all
using (true)
with check (true);
