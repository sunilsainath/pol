-- Presence of Love initial schema
create extension if not exists "uuid-ossp";

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role text not null default 'gallery_manager' check (role in ('super_admin','gallery_manager','enquiry_manager','content_editor')),
  is_active boolean not null default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists services (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text not null unique,
  description text,
  parent_section text not null default 'general' check (parent_section in ('events','kids','general')),
  cover_image text,
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz default now()
);
create index if not exists idx_services_section on services(parent_section, display_order);

create table if not exists carousel_slides (
  id uuid primary key default uuid_generate_v4(),
  title text,
  subtitle text,
  image_path text not null,
  cta_label text,
  cta_url text,
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists gallery_images (
  id uuid primary key default uuid_generate_v4(),
  title text,
  description text,
  image_path text not null,
  thumbnail_path text,
  section text not null check (section in ('events','kids')),
  service_id uuid references services(id) on delete set null,
  is_featured boolean not null default false,
  display_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists idx_gallery_section on gallery_images(section, is_published, display_order);
create index if not exists idx_gallery_service on gallery_images(service_id);

create table if not exists testimonials (
  id uuid primary key default uuid_generate_v4(),
  client_name text not null,
  feedback text not null,
  client_image text,
  rating int check (rating between 1 and 5),
  service_id uuid references services(id) on delete set null,
  display_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists enquiries (
  id uuid primary key default uuid_generate_v4(),
  full_name text not null,
  phone text not null,
  email text not null,
  service_id uuid references services(id) on delete set null,
  event_date date,
  location text,
  estimated_budget text,
  message text,
  status text not null default 'new' check (status in ('new','contacted','follow-up','confirmed','closed')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists idx_enquiries_status on enquiries(status, created_at desc);

create table if not exists contact_messages (
  id uuid primary key default uuid_generate_v4(),
  name text not null, phone text, email text not null, message text not null,
  created_at timestamptz default now()
);

create table if not exists enquiry_notes (
  id uuid primary key default uuid_generate_v4(),
  enquiry_id uuid not null references enquiries(id) on delete cascade,
  admin_id uuid references profiles(id),
  note text not null,
  created_at timestamptz default now()
);

create table if not exists website_settings (
  id uuid primary key default uuid_generate_v4(),
  setting_key text not null unique,
  setting_value text not null default '',
  updated_at timestamptz default now()
);

create table if not exists audit_logs (
  id uuid primary key default uuid_generate_v4(),
  admin_id uuid references profiles(id),
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb,
  created_at timestamptz default now()
);
create index if not exists idx_audit_created on audit_logs(created_at desc);

-- Storage buckets (run in dashboard if SQL fails for storage):
-- insert into storage.buckets (id, name, public) values ('gallery','gallery',true), ('carousel','carousel',true), ('misc','misc',true)
-- on conflict (id) do nothing;
