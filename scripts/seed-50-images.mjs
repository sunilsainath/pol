// Ensures BOTH /events and /kids have 50 published photos (100 total). Uses Picsum CDN images.
import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !service) { console.error('Missing Supabase env'); process.exit(1); }
const db = createClient(url, service);
const TARGET_PER_SECTION = 50;

const { data: services } = await db.from('services').select('id,slug');
const idOf = (slug) => (services || []).find(s => s.slug === slug)?.id || null;

const { data: existing } = await db.from('gallery_images').select('id,section,display_order');
let order = Math.max(0, ...(existing || []).map(r => r.display_order || 0));
const counts = { events: 0, kids: 0 };
for (const r of existing || []) counts[r.section] = (counts[r.section] || 0) + 1;
console.log('existing:', counts);

const plan = {
  events: [['weddings', 'Wedding Story'], ['pre-wedding', 'Pre-Wedding Session'], ['birthday-events', 'Birthday Celebration'], ['corporate', 'Corporate Event'], ['traditional', 'Traditional Moment'], ['family', 'Family Portrait']],
  kids: [['kids-portraits', 'Little Portrait'], ['baby', 'Baby Session'], ['newborn', 'Newborn Story'], ['maternity', 'Maternity Glow']],
};

const ok = async (u) => { try { const r = await fetch(u, { method: 'GET', headers: { Range: 'bytes=0-1023' } }); return r.ok || r.status === 206; } catch { return false; } };

let added = 0, n = 0;
while (counts.events < TARGET_PER_SECTION || counts.kids < TARGET_PER_SECTION) {
  const section = counts.events <= counts.kids && counts.events < TARGET_PER_SECTION ? 'events' : (counts.kids < TARGET_PER_SECTION ? 'kids' : 'events');
  if (counts[section] >= TARGET_PER_SECTION) break;
  const list = plan[section];
  const [slug, label] = list[n % list.length];
  n++;
  const seed = `pol-${section}-${String(n).padStart(2, '0')}`;
  const image_path = `https://picsum.photos/seed/${seed}/1200/1500`;
  if (!(await ok(image_path))) { console.log('bad url', image_path); if (n > 400) break; continue; }
  order++;
  const { error } = await db.from('gallery_images').insert({
    title: `${label} ${String(n).padStart(2, '0')}`,
    description: label,
    image_path,
    section,
    service_id: idOf(slug),
    is_featured: false,
    display_order: order,
    is_published: true,
  });
  if (!error) { added++; counts[section]++; } else { console.log('insert error:', error.message); break; }
}
console.log('added', added, 'totals:', counts);
