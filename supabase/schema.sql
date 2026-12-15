-- ============================================================================
-- WANJU VALERIO — ESQUEMA DE BASE DE DATOS PARA SUPABASE (PostgreSQL)
-- ============================================================================
-- Instrucciones:
--   1. Abre tu proyecto en https://supabase.com/dashboard
--   2. Ve a "SQL Editor" -> "New query"
--   3. Pega y ejecuta este archivo completo (schema.sql)
--   4. Después ejecuta supabase/seed.sql para cargar tus 147 productos
-- ============================================================================

-- Extensión para UUIDs (ya viene habilitada en Supabase)
create extension if not exists pgcrypto;

-- Función reutilizable para actualizar updated_at (SECURITY INVOKER por seguridad)
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================================
-- 1. CONFIGURACIÓN GENERAL DE LA TIENDA
-- ============================================================================
create table if not exists public.store_settings (
  id integer primary key default 1 check (id = 1),
  name text not null default 'Wanju Valerio',
  tagline text not null default 'Coleccionables, Dulces y Regalos',
  currency text not null default 'MXN',
  currency_symbol text not null default '$',
  advisor_name text not null default 'Emanuel',
  whatsapp_number text not null default '522761222946',
  whatsapp_display text not null default '+52 276 122 2946',
  whatsapp_hours text not null default 'Lun a Sáb · 10:00 – 20:00',
  logo_url text not null default 'assets/images/logo.png',
  banner_url text not null default 'assets/images/banner-hero.jpg',
  display_font text not null default 'Outfit',
  primary_color text not null default '#e04b66',
  hide_out_of_stock boolean not null default false,
  enable_exit_survey boolean not null default true,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_store_settings_updated_at on public.store_settings;
create trigger trg_store_settings_updated_at
  before update on public.store_settings
  for each row execute function public.set_updated_at();

-- ============================================================================
-- 2. SECCIONES / CATEGORÍAS
-- ============================================================================
create table if not exists public.categories (
  id text primary key,
  label text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 3. LUGARES DE ENTREGA (República Mexicana, Libres, Norte/Sur/Este/Oeste)
-- ============================================================================
create table if not exists public.delivery_locations (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  zone text not null check (zone in ('Fijo', 'Norte', 'Sur', 'Este', 'Oeste')),
  is_fixed_top boolean not null default false,
  requires_mexico_shipping boolean not null default false,
  sort_order integer not null default 0,
  is_active boolean not null default true
);

create index if not exists idx_delivery_locations_zone_order
  on public.delivery_locations (is_fixed_top desc, zone, sort_order, name);

-- ============================================================================
-- 4. PRODUCTOS DEL CATÁLOGO (147 productos iniciales + altas futuras)
-- ============================================================================
create table if not exists public.products (
  id text primary key,
  sku text not null,
  title text not null,
  category_id text not null references public.categories(id) on update cascade,
  price numeric(10, 2) not null check (price >= 0),
  stock integer not null default 0 check (stock >= 0),
  badge text,
  image_url text not null,
  colors jsonb not null default '[]'::jsonb,
  description text not null default '',
  specs jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_category_id on public.products (category_id);
create index if not exists idx_products_stock on public.products (stock);
create index if not exists idx_products_sku on public.products (sku);

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- ============================================================================
-- 5. CUENTAS DE CLIENTAS Y SEMÁFORO PRIVADO (SEPARADOS POR SEGURIDAD)
-- ============================================================================
create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users(id) on delete set null,
  full_name text not null,
  location text not null,
  phone text not null,
  email text not null,
  shipping jsonb,
  -- Descripción visible para la clienta, editable únicamente por la administradora
  client_description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_clients_user_id on public.clients (user_id);
create index if not exists idx_clients_email on public.clients (lower(email));
create index if not exists idx_clients_phone on public.clients (phone);

drop trigger if exists trg_clients_updated_at on public.clients;
create trigger trg_clients_updated_at
  before update on public.clients
  for each row execute function public.set_updated_at();

-- Tabla separada EXCLUSIVA para la administradora (semáforo privado)
-- Ninguna clienta puede consultar esta tabla por RLS
create table if not exists public.client_traffic_lights (
  client_id uuid primary key references public.clients(id) on delete cascade,
  traffic_light text not null default 'green' check (traffic_light in ('green', 'yellow', 'red')),
  internal_note text not null default '',
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_client_traffic_updated_at on public.client_traffic_lights;
create trigger trg_client_traffic_updated_at
  before update on public.client_traffic_lights
  for each row execute function public.set_updated_at();

-- ============================================================================
-- 6. VENTAS E INGRESOS (Privado para administradora; clientas solo insertan pedido)
-- ============================================================================
create table if not exists public.sales (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete set null,
  client_name text not null,
  client_phone text not null default '',
  location text not null default '',
  items_summary text not null,
  category_breakdown jsonb not null default '{}'::jsonb,
  total numeric(10, 2) not null check (total >= 0),
  status text not null default 'Pendiente' check (status in ('Pendiente', 'Pagado', 'Entregado')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_sales_client_id on public.sales (client_id);
create index if not exists idx_sales_status on public.sales (status);
create index if not exists idx_sales_created_at on public.sales (created_at desc);

drop trigger if exists trg_sales_updated_at on public.sales;
create trigger trg_sales_updated_at
  before update on public.sales
  for each row execute function public.set_updated_at();

-- ============================================================================
-- 7. CALIFICACIONES CON ESTRELLAS Y RECOMENDACIONES
-- ============================================================================
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  author text not null,
  rating integer not null check (rating between 1 and 5),
  comment text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_reviews_created_at on public.reviews (created_at desc);

-- ============================================================================
-- 8. BUZÓN DE DUDAS DE CLIENTAS
-- ============================================================================
create table if not exists public.customer_questions (
  id uuid primary key default gen_random_uuid(),
  author text not null,
  contact text not null default '',
  question text not null,
  answer text not null default '',
  created_at timestamptz not null default now(),
  answered_at timestamptz
);

create index if not exists idx_customer_questions_created_at
  on public.customer_questions (created_at desc);

-- ============================================================================
-- 9. ENCUESTA DE SALIDA ("¿Cómo te enteraste de nosotros?")
-- ============================================================================
create table if not exists public.exit_survey_votes (
  id uuid primary key default gen_random_uuid(),
  source text not null check (source in ('amigos', 'familia', 'facebook', 'instagram', 'tiktok')),
  created_at timestamptz not null default now()
);

create index if not exists idx_exit_survey_votes_source on public.exit_survey_votes (source);

-- ============================================================================
-- 10. SEGURIDAD: ROW LEVEL SECURITY (RLS) EN TODAS LAS TABLAS
-- Nota: El rol admin se asigna en auth.users.raw_app_meta_data = '{"role":"admin"}'
-- (NUNCA en user_metadata).
-- ============================================================================

alter table public.store_settings enable row level security;
alter table public.categories enable row level security;
alter table public.delivery_locations enable row level security;
alter table public.products enable row level security;
alter table public.clients enable row level security;
alter table public.client_traffic_lights enable row level security;
alter table public.sales enable row level security;
alter table public.reviews enable row level security;
alter table public.customer_questions enable row level security;
alter table public.exit_survey_votes enable row level security;

-- ---- store_settings ----
drop policy if exists "store_settings_public_read" on public.store_settings;
create policy "store_settings_public_read"
  on public.store_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "store_settings_admin_write" on public.store_settings;
create policy "store_settings_admin_write"
  on public.store_settings for all
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ---- categories ----
drop policy if exists "categories_public_read" on public.categories;
create policy "categories_public_read"
  on public.categories for select
  to anon, authenticated
  using (is_active = true or (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "categories_admin_write" on public.categories;
create policy "categories_admin_write"
  on public.categories for all
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ---- delivery_locations ----
drop policy if exists "delivery_locations_public_read" on public.delivery_locations;
create policy "delivery_locations_public_read"
  on public.delivery_locations for select
  to anon, authenticated
  using (is_active = true or (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "delivery_locations_admin_write" on public.delivery_locations;
create policy "delivery_locations_admin_write"
  on public.delivery_locations for all
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ---- products ----
drop policy if exists "products_public_read" on public.products;
create policy "products_public_read"
  on public.products for select
  to anon, authenticated
  using (is_active = true or (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "products_admin_write" on public.products;
create policy "products_admin_write"
  on public.products for all
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ---- clients (cada clienta ve/edita SOLO su cuenta; admin ve/edita TODAS) ----
drop policy if exists "clients_select_own_or_admin" on public.clients;
create policy "clients_select_own_or_admin"
  on public.clients for select
  to authenticated
  using (
    (select auth.uid()) = user_id
    or (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

drop policy if exists "clients_insert_own_or_admin" on public.clients;
create policy "clients_insert_own_or_admin"
  on public.clients for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    or (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

drop policy if exists "clients_update_own_or_admin" on public.clients;
create policy "clients_update_own_or_admin"
  on public.clients for update
  to authenticated
  using (
    (select auth.uid()) = user_id
    or (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  )
  with check (
    (select auth.uid()) = user_id
    or (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

drop policy if exists "clients_delete_admin_only" on public.clients;
create policy "clients_delete_admin_only"
  on public.clients for delete
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Trigger para impedir que una clienta modifique su propia client_description
create or replace function public.protect_client_description()
returns trigger
language plpgsql
security invoker
as $$
begin
  if (select auth.jwt() -> 'app_metadata' ->> 'role') is distinct from 'admin' then
    if tg_op = 'INSERT' then
      new.client_description := '';
    elsif tg_op = 'UPDATE' then
      new.client_description := old.client_description;
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_protect_client_description on public.clients;
create trigger trg_protect_client_description
  before insert or update on public.clients
  for each row execute function public.protect_client_description();

-- ---- client_traffic_lights (EXCLUSIVO ADMIN) ----
drop policy if exists "traffic_lights_admin_only" on public.client_traffic_lights;
create policy "traffic_lights_admin_only"
  on public.client_traffic_lights for all
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ---- sales (clientas pueden crear pedido; solo admin ve/edita/borra ingresos) ----
drop policy if exists "sales_public_insert" on public.sales;
create policy "sales_public_insert"
  on public.sales for insert
  to anon, authenticated
  with check (true);

drop policy if exists "sales_admin_manage" on public.sales;
create policy "sales_admin_manage"
  on public.sales for select
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "sales_admin_update" on public.sales;
create policy "sales_admin_update"
  on public.sales for update
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "sales_admin_delete" on public.sales;
create policy "sales_admin_delete"
  on public.sales for delete
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ---- reviews (público lee y publica; solo admin borra) ----
drop policy if exists "reviews_public_read" on public.reviews;
create policy "reviews_public_read"
  on public.reviews for select
  to anon, authenticated
  using (true);

drop policy if exists "reviews_public_insert" on public.reviews;
create policy "reviews_public_insert"
  on public.reviews for insert
  to anon, authenticated
  with check (true);

drop policy if exists "reviews_admin_delete" on public.reviews;
create policy "reviews_admin_delete"
  on public.reviews for delete
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ---- customer_questions (público lee y pregunta; solo admin responde/borra) ----
drop policy if exists "questions_public_read" on public.customer_questions;
create policy "questions_public_read"
  on public.customer_questions for select
  to anon, authenticated
  using (true);

drop policy if exists "questions_public_insert" on public.customer_questions;
create policy "questions_public_insert"
  on public.customer_questions for insert
  to anon, authenticated
  with check (answer = '');

drop policy if exists "questions_admin_update" on public.customer_questions;
create policy "questions_admin_update"
  on public.customer_questions for update
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "questions_admin_delete" on public.customer_questions;
create policy "questions_admin_delete"
  on public.customer_questions for delete
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ---- exit_survey_votes (visitantes votan; SOLO admin consulta gráficas/borra) ----
drop policy if exists "survey_public_insert" on public.exit_survey_votes;
create policy "survey_public_insert"
  on public.exit_survey_votes for insert
  to anon, authenticated
  with check (true);

drop policy if exists "survey_admin_select" on public.exit_survey_votes;
create policy "survey_admin_select"
  on public.exit_survey_votes for select
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "survey_admin_delete" on public.exit_survey_votes;
create policy "survey_admin_delete"
  on public.exit_survey_votes for delete
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- ============================================================================
-- 11. STORAGE BUCKET PARA FOTOS DE PRODUCTOS, LOGO Y PORTADA
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('catalog-media', 'catalog-media', true)
on conflict (id) do nothing;

drop policy if exists "catalog_media_public_read" on storage.objects;
create policy "catalog_media_public_read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'catalog-media');

drop policy if exists "catalog_media_admin_insert" on storage.objects;
create policy "catalog_media_admin_insert"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'catalog-media'
    and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

drop policy if exists "catalog_media_admin_update" on storage.objects;
create policy "catalog_media_admin_update"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'catalog-media'
    and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  )
  with check (
    bucket_id = 'catalog-media'
    and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );

drop policy if exists "catalog_media_admin_delete" on storage.objects;
create policy "catalog_media_admin_delete"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'catalog-media'
    and (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
  );
