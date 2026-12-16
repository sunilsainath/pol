import { NextResponse } from 'next/server';
import { isEmail, sanitize } from '@/lib/validation';
import { rateLimit } from '@/lib/rate-limit';
import { hasServerConfig, supabaseAdmin } from '@/lib/supabase-server';

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for') || 'anon';
  if (!rateLimit('contact:' + ip)) return NextResponse.json({ error: 'Too many requests.' }, { status: 429 });
  try {
    const b = await req.json();
    const name = sanitize(String(b.name || ''));
    const email = sanitize(String(b.email || ''));
    const message = sanitize(String(b.message || ''));
    const phone = sanitize(String(b.phone || ''));
    if (!name || !email || !message) return NextResponse.json({ error: 'Name, email and message are required.' }, { status: 400 });
    if (!isEmail(email)) return NextResponse.json({ error: 'Invalid email.' }, { status: 400 });
    if (hasServerConfig()) {
      const db = supabaseAdmin();
      await db.from('contact_messages').insert({ name, email, phone, message });
    }
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
