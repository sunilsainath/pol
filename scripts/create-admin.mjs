// Creates (or resets) a Super Admin auth user + profiles row. Safe to re-run.
import { createClient } from '@supabase/supabase-js';
import { randomBytes } from 'crypto';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !service) { console.error('Missing Supabase env'); process.exit(1); }
const db = createClient(url, service);

const email = process.env.ADMIN_EMAIL || 'admin@presenceoflove.in';
const password = process.env.ADMIN_PASSWORD || ('Love@' + randomBytes(6).toString('hex') + '!');

// find existing user by email
const { data: listed } = await db.auth.admin.listUsers();
const existing = (listed?.users || []).find(u => u.email?.toLowerCase() === email.toLowerCase());
let id;
if (existing) {
  const { error } = await db.auth.admin.updateUserById(existing.id, { password, email_confirm: true });
  if (error) { console.error('update failed:', error.message); process.exit(1); }
  id = existing.id;
  console.log('existing user password reset');
} else {
  const { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) { console.error('create failed:', error.message); process.exit(1); }
  id = data.user.id;
  console.log('user created');
}
const { error: pErr } = await db.from('profiles').upsert({ id, full_name: 'Owner', email, role: 'super_admin', is_active: true }, { onConflict: 'id' });
if (pErr) { console.error('profile failed:', pErr.message); process.exit(1); }
console.log('ADMIN_EMAIL=' + email);
console.log('ADMIN_PASSWORD=' + password);
