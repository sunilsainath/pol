-- Featured Photography collections (curated categories shown on the homepage)
create table if not exists featured_collections (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text not null unique,
  description text,
  cover_image text,
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists idx_featured_collections_order on featured_collections(display_order);

create table if not exists featured_collection_images (
  id uuid primary key default uuid_generate_v4(),
  collection_id uuid not null references featured_collections(id) on delete cascade,
  image_path text not null,
  title text,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists idx_featured_collection_images_collection on featured_collection_images(collection_id, display_order);

alter table featured_collections enable row level security;
alter table featured_collection_images enable row level security;

drop policy if exists "public read active collections" on featured_collections;
create policy "public read active collections" on featured_collections
  for select using (is_active = true);

drop policy if exists "public read collection images" on featured_collection_images;
create policy "public read collection images" on featured_collection_images
  for select using (
    exists (select 1 from featured_collections c where c.id = collection_id and c.is_active = true)
  );

drop policy if exists "admin all collections" on featured_collections;
create policy "admin all collections" on featured_collections
  for all to authenticated using (true) with check (true);

drop policy if exists "admin all collection images" on featured_collection_images;
create policy "admin all collection images" on featured_collection_images
  for all to authenticated using (true) with check (true);

grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to anon, authenticated, service_role;
grant all on all sequences in schema public to anon, authenticated, service_role;
grant all on all functions in schema public to anon, authenticated, service_role;
