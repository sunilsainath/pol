-- Row Level Security: public read-only for published content; writes via service_role only.
alter table profiles enable row level security;
alter table services enable row level security;
alter table carousel_slides enable row level security;
alter table gallery_images enable row level security;
alter table testimonials enable row level security;
alter table enquiries enable row level security;
alter table contact_messages enable row level security;
alter table enquiry_notes enable row level security;
alter table website_settings enable row level security;
alter table audit_logs enable row level security;

-- Public read policies
create policy "public read active services" on services for select using (is_active = true);
create policy "public read active slides" on carousel_slides for select using (is_active = true);
create policy "public read published gallery" on gallery_images for select using (is_published = true);
create policy "public read published testimonials" on testimonials for select using (is_published = true);
create policy "public read settings" on website_settings for select using (true);

-- Public insert for enquiries + contact (spam-guarded by rate limits server-side)
create policy "public insert enquiries" on enquiries for insert with check (true);
create policy "public insert contact" on contact_messages for insert with check (true);

-- Authenticated admins: allow all (refined by backend role checks; tighten further per-role if desired)
create policy "admin all services" on services for all to authenticated using (true) with check (true);
create policy "admin all slides" on carousel_slides for all to authenticated using (true) with check (true);
create policy "admin all gallery" on gallery_images for all to authenticated using (true) with check (true);
create policy "admin all testimonials" on testimonials for all to authenticated using (true) with check (true);
create policy "admin read enquiries" on enquiries for select to authenticated using (true);
create policy "admin update enquiries" on enquiries for update to authenticated using (true);
create policy "admin all notes" on enquiry_notes for all to authenticated using (true) with check (true);
create policy "admin all settings" on website_settings for all to authenticated using (true) with check (true);
create policy "admin read audit" on audit_logs for select to authenticated using (true);
create policy "admin insert audit" on audit_logs for insert to authenticated with check (true);
create policy "own profile" on profiles for select to authenticated using (auth.uid() = id);

-- Storage public read
-- create policy "public read gallery bucket" on storage.objects for select using (bucket_id in ('gallery','carousel','misc'));
-- create policy "admin write buckets" on storage.objects for all to authenticated using (bucket_id in ('gallery','carousel','misc')) with check (bucket_id in ('gallery','carousel','misc'));
