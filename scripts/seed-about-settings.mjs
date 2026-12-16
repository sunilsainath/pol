// Upserts the new About-page settings keys. Safe to re-run (does not overwrite existing values).
import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !service) { console.error('Missing Supabase env'); process.exit(1); }
const db = createClient(url, service);

const defaults = {
  about_difference: `We shoot fewer weddings so each couple gets our full heart, not a time slot.
A dedicated kids & newborn specialist — patience trained, safety certified.
Cinematic colour science: every gallery graded like a film, not filtered like a feed.
Same team from first call to final album — no freelancers you have never met.
Preview within 48 hours, full gallery in 14 days — guaranteed in writing.`,
  equipment_list: `Lead Cinematographer
Camera: Nikon Z8
Lenses: 17-28mm f/2.8, 35mm f/1.4, 50mm f/1.4, 85mm f/1.4

Lead Candid Photographer
Camera: Nikon Z8 or Nikon Z7 II
Lenses: 17-28mm f/2.8, 35mm f/1.4, 50mm f/1.2, 85mm f/1.2

Traditional Photographer
Camera: Nikon Z6 III or Nikon Z7 II
Lenses: 28-75mm f/2.8

Traditional Videographer
Camera: Nikon Z6 III or Nikon Z7 II
Lenses: 28-75mm f/2.8`,
  team: JSON.stringify([
    { name: 'Sunil', role: 'Founder & Lead Photographer', bio: '10+ years turning weddings into cinema. Believes the best poses are the unposed ones.', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop' },
    { name: 'Priya Sharma', role: 'Kids & Newborn Specialist', bio: 'Trained in newborn safety and happier with toddlers than most adults. Patience is her superpower.', photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop' },
    { name: 'Arjun Rao', role: 'Editor & Client Experience', bio: 'Colour-grades every frame like a film still and makes sure you never wait for an update.', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop' },
  ]),
  commitment: `On-time, every time — or your preview gallery is free.
Your raw emotions stay yours — we never sell or misuse your images.
Backup of every frame in three places for one full year.
One point of contact from booking to album delivery.
If you do not love your preview, we re-shoot the session free.`,
};

for (const [k, v] of Object.entries(defaults)) {
  const { data: existing } = await db.from('website_settings').select('setting_key').eq('setting_key', k).maybeSingle();
  if (existing) { console.log(`${k}: kept your value`); continue; }
  const { error } = await db.from('website_settings').insert({ setting_key: k, setting_value: v });
  console.log(error ? `${k}: ${error.message}` : `${k}: seeded`);
}
console.log('Done.');
