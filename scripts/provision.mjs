// Provisions storage buckets + seed rows via service_role (PostgREST).
// Tables/RLS must first be created by running supabase/migrations/*.sql in Supabase SQL Editor.
import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://bjlljjbhqilrmgrpqkrj.supabase.co';
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!service) { console.error('Missing SUPABASE_SERVICE_ROLE_KEY'); process.exit(1); }
const db = createClient(url, service);

const buckets = ['gallery', 'carousel', 'misc'];
for (const b of buckets) {
  const { error } = await db.storage.createBucket(b, { public: true });
  console.log(error ? `bucket ${b}: ${error.message}` : `bucket ${b}: created`);
}

const services = [
  ['Weddings', 'weddings', 'Timeless wedding stories', 'events', 1],
  ['Pre-wedding Photography', 'pre-wedding', 'Romantic pre-wedding shoots', 'events', 2],
  ['Birthday & Events', 'birthday-events', 'Joyful celebrations', 'events', 3],
  ['Corporate Photography', 'corporate', 'Polished corporate stories', 'events', 4],
  ['Traditional Events', 'traditional', 'Culture and rituals', 'events', 5],
  ['Family Portraits', 'family', 'Warm family moments', 'events', 6],
  ['Kids Portraits', 'kids-portraits', 'Playful kids portraits', 'kids', 1],
  ['Baby Photography', 'baby', 'Tender baby moments', 'kids', 2],
  ['Newborn Photography', 'newborn', 'First days, forever', 'kids', 3],
  ['Maternity Photography', 'maternity', 'Glowing motherhood', 'kids', 4],
];
for (const [name, slug, description, parent_section, display_order] of services) {
  const { error } = await db.from('services').upsert({ name, slug, description, parent_section, display_order }, { onConflict: 'slug' });
  console.log(error ? `service ${slug}: ${error.message}` : `service ${slug}: ok`);
}

const settings = {
  brand_name: 'Presence of Love',
  tagline: 'Every Moment Deserves to Be Remembered.',
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  email: 'hello@presenceoflove.in',
  address: 'Hyderabad, India',
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
  youtube: 'https://youtube.com',
  about_preview: 'Presence of Love is a boutique photography agency devoted to emotion, light and legacy. We capture weddings, childhood and celebration with an editorial, cinematic eye.',
  events_cover: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop',
  kids_cover: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=1400&auto=format&fit=crop',
};
for (const [k, v] of Object.entries(settings)) {
  const { error } = await db.from('website_settings').upsert({ setting_key: k, setting_value: v }, { onConflict: 'setting_key' });
  console.log(error ? `setting ${k}: ${error.message}` : `setting ${k}: ok`);
}
console.log('Done. If you see "relation does not exist", run the SQL migrations first (see README).');
