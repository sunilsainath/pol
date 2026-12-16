import { NextResponse } from 'next/server';
import { getAdmin } from '@/lib/auth';
import { hasServerConfig, supabaseAdmin } from '@/lib/supabase-server';

const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
const MAX = 8 * 1024 * 1024;

export async function POST(req: Request) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!hasServerConfig()) return NextResponse.json({ error: 'Connect Supabase Storage to upload.' }, { status: 400 });
  const form = await req.formData();
  const file = form.get('file') as File | null;
  const bucket = String(form.get('bucket') || 'gallery');
  if (!file) return NextResponse.json({ error: 'No file' }, { status: 400 });
  if (!ALLOWED.includes(file.type)) return NextResponse.json({ error: 'Only JPG/PNG/WebP/AVIF allowed.' }, { status: 400 });
  if (file.size > MAX) return NextResponse.json({ error: 'Max 8MB per image.' }, { status: 400 });
  const ext = file.name.split('.').pop() || 'jpg';
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const buf = Buffer.from(await file.arrayBuffer());
  const db = supabaseAdmin();
  const { error } = await db.storage.from(bucket).upload(path, buf, { contentType: file.type, upsert: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  const { data } = db.storage.from(bucket).getPublicUrl(path);
  return NextResponse.json({ url: data.publicUrl, path });
}
