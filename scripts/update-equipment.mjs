// Updates the About page "Equipment we use" setting.
import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !service) { console.error('Missing Supabase env'); process.exit(1); }
const db = createClient(url, service);

const equipment = `Lead Cinematographer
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
Lenses: 28-75mm f/2.8`;

const { error } = await db.from('website_settings').upsert({ setting_key: 'equipment_list', setting_value: equipment, updated_at: new Date().toISOString() }, { onConflict: 'setting_key' });
console.log(error ? 'ERR ' + error.message : 'equipment_list updated');
