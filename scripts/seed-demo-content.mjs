// Seeds dummy photography (verified Unsplash URLs) into carousel, gallery + testimonials.
// Only inserts when tables are empty. Safe to re-run.
import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !service) { console.error('Missing Supabase env'); process.exit(1); }
const db = createClient(url, service);
const U = (id, w = 1200) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

async function ok(u) {
  try { const r = await fetch(u, { method: 'HEAD' }); return r.ok; }
  catch { return false; }
}

// [unsplashId, section, serviceSlug, title, featured]
const candidates = [
  ['photo-1519741497674-611481863552', 'events', 'weddings', 'Golden Hour Vows', 1],
  ['photo-1522673607200-164d1b6ce486', 'events', 'weddings', 'The Ring Exchange', 1],
  ['photo-1519225421980-715cb0215aed', 'events', 'weddings', 'Reception Details', 0],
  ['photo-1465495976277-4387d4b0b4c6', 'events', 'weddings', 'Sparkler Send-off', 1],
  ['photo-1520854221256-17451cc331bf', 'events', 'pre-wedding', 'The Bride', 1],
  ['photo-1511285560929-80fea0bc', 'events', 'pre-wedding', 'Written In The Stars', 1],
  ['photo-1583939003579-730e3918a45a', 'events', 'traditional', 'Sacred Rituals', 1],
  ['photo-1530103862676-de8c9debad1d', 'events', 'birthday-events', 'Confetti Cheers', 1],
  ['photo-1532712938310-34cb3982ef74', 'events', 'birthday-events', 'Birthday Bash', 0],
  ['photo-1513151233558-d860c5398176', 'events', 'birthday-events', 'Party In Colour', 0],
  ['photo-1540575467063-178a50c2df87', 'events', 'corporate', 'The Summit', 0],
  ['photo-1505373877841-8d25f7d46678', 'events', 'corporate', 'Stage Lights', 0],
  ['photo-1511578314322-379afb476865', 'events', 'corporate', 'Evening Gala', 0],
  ['photo-1511895426328-dc8714191300', 'events', 'family', 'Together Always', 1],
  ['photo-1542037104857-ffbb0b9155fb', 'events', 'family', 'Sunset Kin', 0],
  ['photo-1503454537195-1dcabb73ffb9', 'kids', 'kids-portraits', 'Little Explorer', 1],
  ['photo-1560785496-3c9d27877182', 'kids', 'kids-portraits', 'Giggle Box', 1],
  ['photo-1519689680058-324335c77eba', 'kids', 'baby', 'Pure Innocence', 1],
  ['photo-1544126592-807ade215a0b', 'kids', 'baby', 'Tiny Toes', 0],
  ['photo-1555252333-9f8e92e65df9', 'kids', 'newborn', 'New Beginnings', 1],
  ['photo-1493894473891-10fc1e5dbd22', 'kids', 'maternity', 'Glowing Motherhood', 1],
  ['photo-1527529482837-4698179dc6ce', 'kids', 'kids-portraits', 'Birthday Wishes', 0],
];

const { data: svc } = await db.from('services').select('id,slug');
const idOf = (slug) => (svc || []).find(s => s.slug === slug)?.id || null;

// --- carousel ---
const { count: slideCount } = await db.from('carousel_slides').select('id', { count: 'exact', head: true });
if (!slideCount) {
  const slides = [
    { title: 'Every Moment Deserves to Be Remembered', subtitle: 'Weddings · Portraits · Celebrations', id: 'photo-1519741497674-611481863552', cta_label: 'Book a Session', cta_url: '/book' },
    { title: 'Cinematic Wedding Stories', subtitle: 'Emotion, light and legacy', id: 'photo-1511285560929-80fea0bc', cta_label: 'Explore Events', cta_url: '/events' },
    { title: 'Childhood, Beautifully Kept', subtitle: 'Kids · Newborn · Family', id: 'photo-1503454537195-1dcabb73ffb9', cta_label: 'Explore Kids', cta_url: '/kids' },
  ];
  for (let k = 0; k < slides.length; k++) {
    const s = slides[k];
    const image_path = U(s.id, 2000);
    if (!(await ok(image_path))) { console.log(`slide ${k}: image failed check, skipped`); continue; }
    const { error } = await db.from('carousel_slides').insert({ title: s.title, subtitle: s.subtitle, image_path, cta_label: s.cta_label, cta_url: s.cta_url, display_order: k + 1, is_active: true });
    console.log(error ? `slide ${k}: ${error.message}` : `slide ${k}: ok`);
  }
} else console.log(`carousel: ${slideCount} slides already, skipped`);

// --- gallery ---
const { count: galCount } = await db.from('gallery_images').select('id', { count: 'exact', head: true });
if (!galCount) {
  let order = 0;
  for (const [pid, section, slug, title, featured] of candidates) {
    const image_path = U(pid);
    if (!(await ok(image_path))) { console.log(`gallery ${title}: URL check failed, skipped`); continue; }
    order++;
    const { error } = await db.from('gallery_images').insert({
      title, description: title, image_path, section,
      service_id: idOf(slug), is_featured: Boolean(featured),
      display_order: order, is_published: true,
    });
    console.log(error ? `gallery ${title}: ${error.message}` : `gallery ${title}: ok`);
  }
} else console.log(`gallery: ${galCount} photos already, skipped`);

// --- testimonials ---
const { count: tCount } = await db.from('testimonials').select('id', { count: 'exact', head: true });
if (!tCount) {
  const items = [
    ['Aarav & Diya', 'They didn’t just take photos — they bottled our emotions. Every frame feels like poetry.', 5, 'weddings'],
    ['Meera S.', 'The newborn shoot was so gentle and patient. The pictures made us cry happy tears.', 5, 'newborn'],
    ['Rohan Kapoor', 'Premium, punctual and deeply creative. Our corporate event looked cinematic.', 5, 'corporate'],
  ];
  for (let k = 0; k < items.length; k++) {
    const [client_name, feedback, rating, slug] = items[k];
    const { error } = await db.from('testimonials').insert({ client_name, feedback, rating, service_id: idOf(slug), display_order: k + 1, is_published: true });
    console.log(error ? `testimonial ${client_name}: ${error.message}` : `testimonial ${client_name}: ok`);
  }
} else console.log(`testimonials: ${tCount} already, skipped`);
console.log('Done.');
