// Converts all featured collection cover photos to true 4:5 (1080x1350) JPEG files.
import sharp from 'sharp';
import { createClient } from '@supabase/supabase-js';

const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
const { data: cols, error } = await db.from('featured_collections').select('id,title,cover_image').order('display_order');
if (error || !cols) { console.error(error?.message); process.exit(1); }

let updated = 0;
for (const c of cols) {
  if (!c.cover_image || c.cover_image.includes('/collection-covers-45/')) { console.log('skip', c.title); continue; }
  try {
    const res = await fetch(c.cover_image);
    if (!res.ok) throw new Error('fetch ' + res.status);
    const buf = Buffer.from(await res.arrayBuffer());
    const meta = await sharp(buf).metadata();
    const out = await sharp(buf)
      .rotate()
      .resize(1080, 1350, { fit: 'cover', position: 'attention' })
      .jpeg({ quality: 88, mozjpeg: true })
      .toBuffer();
    const path = `collection-covers-45/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.jpg`;
    const { error: upErr } = await db.storage.from('gallery').upload(path, out, { contentType: 'image/jpeg' });
    if (upErr) throw new Error(upErr.message);
    const { data: pub } = db.storage.from('gallery').getPublicUrl(path);
    const { error: updErr } = await db.from('featured_collections').update({ cover_image: pub.publicUrl, updated_at: new Date().toISOString() }).eq('id', c.id);
    if (updErr) throw new Error(updErr.message);
    updated++;
    console.log(`${c.title}: ${meta.width}x${meta.height} -> 1080x1350`);
  } catch (e) {
    console.log('FAILED', c.title, e.message);
  }
}
console.log('updated covers:', updated, 'of', cols.length);
