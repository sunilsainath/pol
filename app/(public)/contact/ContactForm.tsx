'use client';
import { useState } from 'react';

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'presenceoflovephotography@gmail.com';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle'|'sending'|'done'|'error'>( 'idle');
  const [msg, setMsg] = useState('');

  // Send the notification email through FormSubmit's free AJAX API (no API key).
  // Runs in the visitor's browser so FormSubmit receives a real site Origin; the server
  // route is still called to store the message (and retries the email if this fails).
  const sendEmailViaFormSubmit = async (data: typeof form): Promise<boolean> => {
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_EMAIL)}`, {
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
      });
      const result = await res.json().catch(() => null);
      const info = String(result?.message || '').toLowerCase();
      // FormSubmit rejects requests that do not look like they come from a web page.
      if (!res.ok || info.includes('web server') || info.includes('html files')) return false;
      return true; // accepted (first submission triggers the one-time activation email)
    } catch {
      return false;
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setStatus('sending'); setMsg('');
    try {
      const sentDirectly = await sendEmailViaFormSubmit(form);
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, skipEmail: sentDirectly }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || 'Failed');
      setStatus('done'); setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err: any) { setStatus('error'); setMsg(err.message); }
  };

  const inputCls = 'w-full border border-beige rounded-xl px-4 py-3 text-sm outline-none focus:border-mocha';
  return (
    <form onSubmit={submit} className="bg-white rounded-3xl p-5 sm:p-7 shadow-soft space-y-4">
      <h2 className="font-serif text-2xl">Send a message</h2>
      <input required placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputCls} />
      <div className="grid sm:grid-cols-2 gap-4">
        <input required type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={inputCls} />
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className={inputCls} />
      </div>
      <textarea required placeholder="How can we help?" rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className={inputCls} />
      <button disabled={status==='sending'} className="w-full bg-charcoal text-ivory rounded-full py-3 text-sm hover:bg-mocha disabled:opacity-60">{status==='sending'?'Sending…':'Send Message'}</button>
      {status==='done' && <p className="text-green-700 text-sm">Thank you! We received your message and will reply soon.</p>}
      {status==='error' && <p className="text-red-600 text-sm">{msg}</p>}
    </form>
  );
}
