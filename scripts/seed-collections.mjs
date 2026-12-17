// Seeds the 11 Featured Photography collections and populates each with photos from the gallery.
// Idempotent: existing collections are kept; photos are only seeded when a collection is empty.
import { createClient } from '@supabase/supabase-js';

const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

const DEFS = [
  { title: 'Weddings Through Our Lens', slug: 'weddings-through-our-lens', description: 'Timeless wedding stories — the vows, the tears, the first dance. Every frame from our wedding archive.', slugs: ['weddings'], limit: 5, offset: 0 },
  { title: 'Emotions Captured', slug: 'emotions-captured', description: 'The unspoken looks, the quiet tears, the laughter in between — real feelings caught as they happened.', slugs: ['weddings', 'family', 'pre-wedding'], limit: 5, offset: 5 },
  { title: 'Moments That Spread Joy', slug: 'moments-that-spread-joy', description: 'Birthdays, celebrations and the kind of laughter that fills a room. Joy, caught mid-air.', slugs: ['birthday-events', 'kids-portraits', 'family'], limit: 5, offset: 2 },
  { title: 'Capturing First Steps', slug: 'capturing-first-steps', description: 'From wobbly steps to first birthdays — the tiny milestones that grow up far too fast.', slugs: ['kids-portraits', 'baby'], limit: 5, offset: 0 },
  { title: 'The Haldi Chronicles', slug: 'the-haldi-chronicles', description: 'Vibrant turmeric mornings, rituals and the golden glow of tradition — a celebration of colour and culture.', slugs: ['traditional'], limit: 5, offset: 0 },
  { title: 'Corporate Stories', slug: 'corporate-stories', description: 'Leadership, culture and the people behind the brand — polished corporate stories with a human edge.', slugs: ['corporate'], limit: 5, offset: 0 },
  { title: 'A Beautiful Beginning', slug: 'a-beautiful-beginning', description: 'The first chapter of forever — maternity glow, fresh beginnings and the quiet wonder of what is next.', slugs: ['pre-wedding', 'maternity'], limit: 5, offset: 0 },
  { title: 'Before Forever', slug: 'before-forever', description: 'Engagement shoots and pre-wedding sessions — the anticipation, the chemistry, the promise of forever.', slugs: ['pre-wedding', 'weddings'], limit: 5, offset: 7 },
  { title: 'Movies Through Our Lens', slug: 'movies-through-our-lens', description: 'Cinematic frames that feel like film stills — dramatic light, wide scenes and larger-than-life moments.', slugs: ['weddings', 'corporate', 'traditional'], limit: 5, offset: 9 },
  { title: 'Unposed Clicks', slug: 'unposed-clicks', description: 'No poses, no prompts. Just honest, in-between moments captured as they truly happened.', slugs: ['family', 'kids-portraits', 'weddings'], limit: 5, offset: 4 },
  { title: 'Cake Smash Stories', slug: 'cake-smash-stories', description: 'First birthdays, tiny hands in frosting and the messiest, most joyful milestone of year one.', slugs: ['birthday-events', 'kids-portraits', 'baby'], limit: 5, offset: 6 },
];

const { data: gallery, error: gErr } = await db
  .from('gallery_images')
  .select('title, image_path, section, display_order, service:services(slug)')
  .eq('is_published', true)
  .order('display_order', { ascending: true });
if (gErr) { console.error(gErr.message); process.exit(1); }

const pools = {};
for (const g of gallery) {
  const slug = g.service?.slug;
  if (!slug) continue;
  (pools[slug] ||= []).push(g);
}

function pick(def) {
  const lists = def.slugs.map(s => {
    const p = pools[s] || [];
    if (!p.length) return [];
    const off = def.offset % p.length;
    return [...p.slice(off), ...p.slice(0, off)];
  });
  const out = [];
  const seen = new Set();
  const maxLen = Math.max(0, ...lists.map(l => l.length));
  for (let i = 0; i < maxLen && out.length < def.limit; i++) {
    for (const l of lists) {
      const item = l[i];
      if (!item) continue;
      if (seen.has(item.image_path)) continue;
      seen.add(item.image_path);
      out.push(item);
      if (out.length >= def.limit) break;
    }
  }
  // Safety: if pools were too small, top up from any remaining gallery photos.
  for (const g of gallery) {
    if (out.length >= def.limit) break;
    if (seen.has(g.image_path)) continue;
    seen.add(g.image_path);
    out.push(g);
  }
  return out;
}

let order = 0;
for (const def of DEFS) {
  order++;
  const picks = pick(def);
  const cover = picks[0]?.image_path || null;

  const { data: existing } = await db.from('featured_collections').select('id').eq('slug', def.slug).maybeSingle();
  let id = existing?.id;
  if (!id) {
    const { data, error } = await db.from('featured_collections').insert({
      title: def.title, slug: def.slug, description: def.description, cover_image: cover,
      display_order: order, is_active: true,
    }).select('id').single();
    if (error) { console.log('ERR collection', def.slug, error.message); continue; }
    id = data.id;
    console.log('collection created:', def.title);
  } else {
    console.log('collection exists:', def.title);
  }

  const { count } = await db.from('featured_collection_images').select('id', { count: 'exact', head: true }).eq('collection_id', id);
  if (!count) {
    const rows = picks.map((p, i) => ({ collection_id: id, image_path: p.image_path, title: p.title, display_order: i + 1 }));
    if (rows.length) {
      const { error } = await db.from('featured_collection_images').insert(rows);
      console.log(error ? '  images ERR ' + error.message : `  seeded ${rows.length} photos`);
    }
  } else {
    console.log(`  already has ${count} photos`);
  }
}
console.log('Done.');
