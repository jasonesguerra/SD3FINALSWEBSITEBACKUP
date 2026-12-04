create table if not exists public.campuscare_store (
  id integer primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.campuscare_store enable row level security;

create or replace function public.set_campuscare_store_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace trigger campuscare_store_updated_at
before update on public.campuscare_store
for each row execute function public.set_campuscare_store_updated_at();
