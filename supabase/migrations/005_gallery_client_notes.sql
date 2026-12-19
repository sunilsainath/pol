-- Per-photo client note shown beside the photograph in the gallery lightbox
alter table gallery_images add column if not exists client_name text;
alter table gallery_images add column if not exists client_testimonial text;
