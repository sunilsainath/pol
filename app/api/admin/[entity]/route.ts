import { NextResponse } from 'next/server';
import { getAdmin, can, audit } from '@/lib/auth';
import { hasServerConfig, supabaseAdmin } from '@/lib/supabase-server';

const table: Record<string, string> = {
  services: 'services', carousel: 'carousel_slides', gallery: 'gallery_images',
  testimonials: 'testimonials', enquiries: 'enquiries', notes: 'enquiry_notes',
  settings: 'website_settings', users: 'profiles', logs: 'audit_logs', contact: 'contact_messages',
  collections: 'featured_collections', 'collection-images': 'featured_collection_images',
};

const readPerm: Record<string, string> = {
  services: 'categories.read', carousel: 'carousel.read', gallery: 'gallery.read',
  testimonials: 'testimonials.read', enquiries: 'enquiries.read', notes: 'enquiries.read',
  settings: 'settings.read', users: '*', logs: '*', contact: 'enquiries.read',
  collections: 'featured.read', 'collection-images': 'featured.read',
};
const writePerm: Record<string, string> = {
  services: 'categories.write', carousel: 'carousel.write', gallery: 'gallery.write',
  testimonials: 'testimonials.write', enquiries: 'enquiries.write', notes: 'enquiries.write',
  settings: 'settings.write', users: '*', logs: '*', contact: 'enquiries.write',
  collections: 'featured.write', 'collection-images': 'featured.write',
};

// Tables that do not have an updated_at column.
const noUpdatedAt = new Set(['enquiry_notes', 'featured_collection_images', 'audit_logs', 'contact_messages']);

export async function GET(req: Request, { params }: { params: { entity: string } }) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const need = readPerm[params.entity] || '*';
  if (need !== '*' && !can(admin.role, need) && admin.role !== 'super_admin')
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  if (!hasServerConfig()) return NextResponse.json({ data: [], demo: true });
  const t = table[params.entity];
  if (!t) return NextResponse.json({ error: 'Unknown entity' }, { status: 400 });
  const url = new URL(req.url);
  const limit = Math.min(Number(url.searchParams.get('limit') || 200), 500);
  const db = supabaseAdmin();
  let q = db.from(t).select('*').order('created_at', { ascending: false }).limit(limit);
  // ordering overrides
  if (['services', 'carousel', 'gallery', 'testimonials', 'collections', 'collection-images'].includes(params.entity)) {
    q = db.from(t).select('*').order('display_order', { ascending: true }).limit(limit);
  }
  const collectionId = url.searchParams.get('collection_id');
  if (collectionId && params.entity === 'collection-images') q = q.eq('collection_id', collectionId);
  const status = url.searchParams.get('status');
  if (status && params.entity === 'enquiries') q = q.eq('status', status);
  const search = url.searchParams.get('search');
  if (search && params.entity === 'enquiries') q = q.or(`full_name.ilike.%${search}%,phone.ilike.%${search}%,email.ilike.%${search}%`);
  const { data, error } = await q;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data });
}

export async function POST(req: Request, { params }: { params: { entity: string } }) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const need = writePerm[params.entity] || '*';
  if (need !== '*' && !can(admin.role, need) && admin.role !== 'super_admin')
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  if (!hasServerConfig()) return NextResponse.json({ error: 'Connect Supabase to persist changes (demo mode).' }, { status: 400 });
  const t = table[params.entity];
  if (!t) return NextResponse.json({ error: 'Unknown entity' }, { status: 400 });
  const body = await req.json();
  delete body.id;
  const db = supabaseAdmin();
  const query = params.entity === 'settings'
    ? db.from(t).upsert(body, { onConflict: 'setting_key' }).select().single()
    : db.from(t).insert(body).select().single();
  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await audit(admin.id, `create ${params.entity}`, t, data.id, body);
  return NextResponse.json({ data });
}

export async function PATCH(req: Request, { params }: { params: { entity: string } }) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const need = writePerm[params.entity] || '*';
  if (need !== '*' && !can(admin.role, need) && admin.role !== 'super_admin')
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  if (!hasServerConfig()) return NextResponse.json({ error: 'Demo mode.' }, { status: 400 });
  const t = table[params.entity];
  const body = await req.json();
  const { id, ...rest } = body;
  if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 });
  const patch = noUpdatedAt.has(t) ? rest : { ...rest, updated_at: new Date().toISOString() };
  const { data, error } = await supabaseAdmin().from(t).update(patch).eq('id', id).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await audit(admin.id, `update ${params.entity}`, t, id, rest);
  return NextResponse.json({ data });
}

export async function DELETE(req: Request, { params }: { params: { entity: string } }) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const need = writePerm[params.entity] || '*';
  if (need !== '*' && !can(admin.role, need) && admin.role !== 'super_admin')
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  if (!hasServerConfig()) return NextResponse.json({ error: 'Demo mode.' }, { status: 400 });
  const t = table[params.entity];
  const url = new URL(req.url);
  const id = url.searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 });
  if (params.entity === 'services') {
    const { count } = await supabaseAdmin().from('gallery_images').select('id', { count: 'exact', head: true }).eq('service_id', id);
    if ((count || 0) > 0) return NextResponse.json({ error: `Cannot delete: ${count} photograph(s) still use this category. Reassign them first.` }, { status: 400 });
  }
  const { error } = await supabaseAdmin().from(t).delete().eq('id', id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  await audit(admin.id, `delete ${params.entity}`, t, id);
  return NextResponse.json({ ok: true });
}
