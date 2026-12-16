'use client';
import { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle'|'sending'|'done'|'error'>( 'idle');
  const [msg, setMsg] = useState('');
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setStatus('sending'); setMsg('');
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || 'Failed');
      setStatus('done'); setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err: any) { setStatus('error'); setMsg(err.message); }
  };
  return (
    <form onSubmit={submit} className="bg-white rounded-3xl p-5 sm:p-7 shadow-soft space-y-4">
      <h2 className="font-serif text-2xl">Send a message</h2>
      <input required placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full border border-beige rounded-xl px-4 py-3 text-sm outline-none focus:border-mocha" />
      <div className="grid sm:grid-cols-2 gap-4">
        <input required type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full border border-beige rounded-xl px-4 py-3 text-sm outline-none focus:border-mocha" />
        <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full border border-beige rounded-xl px-4 py-3 text-sm outline-none focus:border-mocha" />
      </div>
      <textarea required placeholder="How can we help?" rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="w-full border border-beige rounded-xl px-4 py-3 text-sm outline-none focus:border-mocha" />
      <button disabled={status==='sending'} className="w-full bg-charcoal text-ivory rounded-full py-3 text-sm hover:bg-mocha disabled:opacity-60">{status==='sending'?'Sending…':'Send Message'}</button>
      {status==='done' && <p className="text-green-700 text-sm">Thank you! We received your message and will reply soon.</p>}
      {status==='error' && <p className="text-red-600 text-sm">{msg}</p>}
    </form>
  );
}
