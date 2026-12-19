import { NextResponse } from 'next/server';
import { isEmail, sanitize } from '@/lib/validation';
import { rateLimit } from '@/lib/rate-limit';
import { hasServerConfig, supabaseAdmin } from '@/lib/supabase-server';

// Free email delivery via FormSubmit (https://formsubmit.co) — no API key required.
// The first submission triggers a one-time activation email to CONTACT_EMAIL.
const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'presenceoflovephotography@gmail.com';
const FORMSUBMIT_ENDPOINT = process.env.FORMSUBMIT_ENDPOINT || `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_EMAIL)}`;

async function sendContactEmail(data: { name: string; email: string; phone: string; message: string }) {
  try {
    const res = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: `New contact message from ${data.name} — Presence of Love`,
        _template: 'table',
        _captcha: 'false',
        _replyto: data.email,
        Name: data.name,
        Email: data.email,
        Phone: data.phone || 'Not provided',
        Message: data.message,
      }),
      signal: AbortSignal.timeout(10000),
    });
    const result = await res.json().catch(() => null);
    if (!res.ok) {
      console.error('FormSubmit email failed:', res.status, result);
      return false;
    }
    // FormSubmit returns success:"true" when accepted; on first use it may ask for activation.
    const accepted = !result || result.success === true || result.success === 'true';
    if (!accepted) console.warn('FormSubmit response:', result);
    return accepted;
  } catch (err) {
    console.error('FormSubmit request error:', err);
    return false;
  }
}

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

    // Save to the database for the admin portal.
    if (hasServerConfig()) {
      try {
        const db = supabaseAdmin();
        await db.from('contact_messages').insert({ name, email, phone, message });
      } catch (err) { console.error('Contact message DB save failed:', err); }
    }

    // Send the email notification to CONTACT_EMAIL via FormSubmit (unless the browser already sent it).
    const emailed = b.skipEmail === true ? true : await sendContactEmail({ name, email, phone, message });

    return NextResponse.json({ ok: true, emailed });
  } catch (e: any) {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
