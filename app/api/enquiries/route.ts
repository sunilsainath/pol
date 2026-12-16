import { NextResponse } from 'next/server';
import { isEmail, isPhone, sanitize } from '@/lib/validation';
import { rateLimit } from '@/lib/rate-limit';
import { hasServerConfig, supabaseAdmin } from '@/lib/supabase-server';

const memory: any[] = [];

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for') || 'anon';
  if (!rateLimit('enq:' + ip)) return NextResponse.json({ error: 'Too many requests. Try again later.' }, { status: 429 });
  try {
    const b = await req.json();
    const full_name = sanitize(String(b.full_name || ''));
    const phone = sanitize(String(b.phone || ''));
    const email = sanitize(String(b.email || ''));
    if (!full_name || !phone || !email) return NextResponse.json({ error: 'Name, phone and email are required.' }, { status: 400 });
    if (!isEmail(email)) return NextResponse.json({ error: 'Invalid email.' }, { status: 400 });
    if (!isPhone(phone)) return NextResponse.json({ error: 'Invalid phone number.' }, { status: 400 });
    // duplicate/spam: same email+phone within 2 minutes
    const recent = memory.find(m => m.email === email && Date.now() - m.t < 120_000);
    if (recent) return NextResponse.json({ error: 'Duplicate submission detected. Please wait a moment.' }, { status: 429 });

    const record = {
      full_name, phone, email,
      service_id: b.service_id || null,
      event_date: b.event_date || null,
      location: sanitize(String(b.location || '')) || null,
      estimated_budget: sanitize(String(b.estimated_budget || '')) || null,
      message: sanitize(String(b.message || '')) || null,
      status: 'new',
    };
    if (hasServerConfig()) {
      const db = supabaseAdmin();
      const { data, error } = await db.from('enquiries').insert(record).select('id').single();
      if (error) throw error;
      memory.push({ email, t: Date.now() });
      return NextResponse.json({ ok: true, id: data.id });
    }
    memory.push({ t: Date.now(), ...record, id: 'demo-' + Date.now() });
    return NextResponse.json({ ok: true, id: 'demo', demo: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Failed' }, { status: 500 });
  }
}
