// Converts existing carousel slide images to true 4:5 (1080x1350) JPEG copies in Supabase Storage.
// Safe to re-run: images already under carousel-45/ are skipped.
import sharp from 'sharp';
import { createClient } from '@supabase/supabase-js';

const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

const { data: slides, error } = await db.from('carousel_slides').select('id, image_path').order('display_order');
if (error || !slides) { console.error(error?.message); process.exit(1); }

const map = new Map();
for (const s of slides) {
  const src = s.image_path;
  if (!src || src.includes('/carousel-45/') || map.has(src)) continue;
  try {
    const res = await fetch(src);
    if (!res.ok) throw new Error('fetch ' + res.status);
    const buf = Buffer.from(await res.arrayBuffer());
    const meta = await sharp(buf).metadata();
    const out = await sharp(buf)
      .rotate()
      .resize(1080, 1350, { fit: 'cover', position: 'attention' })
      .jpeg({ quality: 88, mozjpeg: true })
      .toBuffer();
    const path = `carousel-45/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
    const { error: upErr } = await db.storage.from('carousel').upload(path, out, { contentType: 'image/jpeg' });
    if (upErr) throw new Error(upErr.message);
    const { data: pub } = db.storage.from('carousel').getPublicUrl(path);
    map.set(src, pub.publicUrl);
    console.log(`converted ${meta.width}x${meta.height} -> 1080x1350: ${pub.publicUrl}`);
  } catch (e) {
    console.log('failed for', s.id, e.message);
  }
}

let updated = 0;
for (const s of slides) {
  const next = map.get(s.image_path);
  if (!next || next === s.image_path) continue;
  const { error: e2 } = await db.from('carousel_slides').update({ image_path: next, updated_at: new Date().toISOString() }).eq('id', s.id);
  if (e2) console.log('update failed', s.id, e2.message); else updated++;
}
console.log('unique images converted:', map.size, '| slides updated:', updated);
