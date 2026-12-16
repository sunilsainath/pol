-- Seed default services + settings (images are replaceable via admin)
insert into services (name, slug, description, parent_section, display_order) values
 ('Weddings','weddings','Timeless wedding stories','events',1),
 ('Pre-wedding Photography','pre-wedding','Romantic pre-wedding shoots','events',2),
 ('Birthday & Events','birthday-events','Joyful celebrations','events',3),
 ('Corporate Photography','corporate','Polished corporate stories','events',4),
 ('Traditional Events','traditional','Culture and rituals','events',5),
 ('Family Portraits','family','Warm family moments','events',6),
 ('Kids Portraits','kids-portraits','Playful kids portraits','kids',1),
 ('Baby Photography','baby','Tender baby moments','kids',2),
 ('Newborn Photography','newborn','First days, forever','kids',3),
 ('Maternity Photography','maternity','Glowing motherhood','kids',4)
on conflict (slug) do nothing;

insert into website_settings (setting_key, setting_value) values
 ('brand_name','Presence of Love'),
 ('tagline','Every Moment Deserves to Be Remembered.'),
 ('phone','+91 98765 43210'),
 ('whatsapp','919876543210'),
 ('email','hello@presenceoflove.in'),
 ('address','Hyderabad, India'),
 ('instagram','https://instagram.com'),
 ('facebook','https://facebook.com'),
 ('youtube','https://youtube.com'),
 ('about_preview','Presence of Love is a boutique photography agency devoted to emotion, light and legacy.'),
 ('events_cover',''),
 ('kids_cover','')
on conflict (setting_key) do nothing;
