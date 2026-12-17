import { supabaseServer, supabaseAdmin, hasServerConfig } from './supabase-server';
import type { Role } from './types';

export interface AdminSession { id: string; email: string; role: Role; full_name: string }

const perms: Record<Role, string[]> = {
  super_admin: ['*'],
  gallery_manager: ['gallery.read', 'gallery.write', 'categories.read', 'categories.write', 'featured.read', 'featured.write'],
  enquiry_manager: ['enquiries.read', 'enquiries.write'],
  content_editor: ['carousel.read', 'carousel.write', 'testimonials.read', 'testimonials.write', 'settings.read', 'settings.write', 'about.write', 'featured.read', 'featured.write'],
};

export function can(role: Role, perm: string) {
  const p = perms[role] || [];
  return p.includes('*') || p.includes(perm);
}

export async function getAdmin(): Promise<AdminSession | null> {
  if (!hasServerConfig()) return { id: 'demo-admin', email: 'admin@demo.local', role: 'super_admin', full_name: 'Demo Admin' };
  try {
    const sb = await supabaseServer();
    const { data: { user } } = await sb.auth.getUser();
    if (!user) return null;
    const db = supabaseAdmin();
    const { data } = await db.from('profiles').select('*').eq('id', user.id).single();
    if (!data || !data.is_active) return null;
    return { id: data.id, email: data.email, role: data.role as Role, full_name: data.full_name };
  } catch { return null; }
}

export async function audit(adminId: string | null, action: string, entity_type: string, entity_id?: string, metadata?: any) {
  if (!hasServerConfig()) return;
  try {
    await supabaseAdmin().from('audit_logs').insert({ admin_id: adminId, action, entity_type, entity_id, metadata });
  } catch {}
}
