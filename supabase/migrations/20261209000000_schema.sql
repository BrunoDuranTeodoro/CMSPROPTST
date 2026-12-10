-- =============================================================
-- Essência Blog — schema, RLS e storage
-- =============================================================

create extension if not exists "pgcrypto";

-- -------------------------------------------------------------
-- Tipos
-- -------------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_type where typname = 'post_status') then
    create type public.post_status as enum ('draft', 'published');
  end if;
end$$;

-- -------------------------------------------------------------
-- Administradores autorizados
-- Apenas usuários presentes nesta tabela podem gerenciar conteúdo.
-- -------------------------------------------------------------
create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- -------------------------------------------------------------
-- Categorias
-- -------------------------------------------------------------
create table if not exists public.categories (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 2 and 60),
  slug       text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  created_at timestamptz not null default now()
);

-- -------------------------------------------------------------
-- Posts
-- -------------------------------------------------------------
create table if not exists public.posts (
  id              uuid primary key default gen_random_uuid(),
  title           text not null check (char_length(title) between 3 and 160),
  slug            text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  excerpt         text not null default '' check (char_length(excerpt) <= 320),
  content         text not null default '',
  cover_image_url text,
  category_id     uuid references public.categories (id) on delete set null,
  author_id       uuid references auth.users (id) on delete set null default auth.uid(),
  author_name     text not null check (char_length(author_name) between 2 and 80),
  status          public.post_status not null default 'draft',
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  published_at    timestamptz
);

create index if not exists posts_status_published_at_idx
  on public.posts (status, published_at desc);
create index if not exists posts_category_id_idx
  on public.posts (category_id);

-- -------------------------------------------------------------
-- Funções e gatilhos
-- -------------------------------------------------------------

-- Retorna true se o usuário autenticado for administrador.
-- security definer: consulta a tabela admins sem depender de RLS.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$;

-- Mantém updated_at e define published_at na primeira publicação.
create or replace function public.handle_post_timestamps()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  if new.status = 'published' and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end;
$$;

drop trigger if exists posts_timestamps on public.posts;
create trigger posts_timestamps
  before insert or update on public.posts
  for each row execute function public.handle_post_timestamps();

-- -------------------------------------------------------------
-- Permissões da Data API
-- Necessárias quando o projeto não concede acesso automático a novas tabelas.
-- O que cada papel pode ver ou alterar é restringido pelas políticas RLS abaixo.
-- -------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select on public.posts, public.categories to anon, authenticated;
grant insert, update, delete on public.posts, public.categories to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- -------------------------------------------------------------
-- Row Level Security
-- -------------------------------------------------------------
alter table public.admins     enable row level security;
alter table public.categories enable row level security;
alter table public.posts      enable row level security;

-- admins: cada usuário só enxerga o próprio registro. Sem políticas de escrita:
-- novos administradores são adicionados pelo SQL Editor (service role).
drop policy if exists "admins_select_self" on public.admins;
create policy "admins_select_self" on public.admins
  for select to authenticated
  using (user_id = (select auth.uid()));

-- categories: leitura pública, escrita apenas por administradores.
drop policy if exists "categories_select_all" on public.categories;
create policy "categories_select_all" on public.categories
  for select to anon, authenticated
  using (true);

drop policy if exists "categories_insert_admin" on public.categories;
create policy "categories_insert_admin" on public.categories
  for insert to authenticated
  with check ((select public.is_admin()));

drop policy if exists "categories_update_admin" on public.categories;
create policy "categories_update_admin" on public.categories
  for update to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "categories_delete_admin" on public.categories;
create policy "categories_delete_admin" on public.categories
  for delete to authenticated
  using ((select public.is_admin()));

-- posts: visitantes veem apenas publicados; administradores veem e gerenciam tudo.
drop policy if exists "posts_select_published_or_admin" on public.posts;
create policy "posts_select_published_or_admin" on public.posts
  for select to anon, authenticated
  using (status = 'published' or (select public.is_admin()));

drop policy if exists "posts_insert_admin" on public.posts;
create policy "posts_insert_admin" on public.posts
  for insert to authenticated
  with check ((select public.is_admin()));

drop policy if exists "posts_update_admin" on public.posts;
create policy "posts_update_admin" on public.posts
  for update to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "posts_delete_admin" on public.posts;
create policy "posts_delete_admin" on public.posts
  for delete to authenticated
  using ((select public.is_admin()));

-- -------------------------------------------------------------
-- Storage: bucket público "media" para capas e imagens do editor
-- -------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Arquivos de bucket público são servidos pela URL pública sem política de SELECT,
-- o que evita que visitantes listem o conteúdo do bucket.
drop policy if exists "media_insert_admin" on storage.objects;
create policy "media_insert_admin" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'media' and (select public.is_admin()));

drop policy if exists "media_update_admin" on storage.objects;
create policy "media_update_admin" on storage.objects
  for update to authenticated
  using (bucket_id = 'media' and (select public.is_admin()))
  with check (bucket_id = 'media' and (select public.is_admin()));

drop policy if exists "media_delete_admin" on storage.objects;
create policy "media_delete_admin" on storage.objects
  for delete to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));
