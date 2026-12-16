'use client';
import { useState } from 'react';
import type { Service } from '@/lib/types';

export default function BookingForm({ services, whatsapp }: { services: Service[]; whatsapp: string }) {
  const [form, setForm] = useState({ full_name: '', phone: '', email: '', service_id: '', event_date: '', location: '', estimated_budget: '', message: '' });
  const [state, setState] = useState<'idle'|'sending'|'done'|'error'>('idle');
  const [err, setErr] = useState('');
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setState('sending'); setErr('');
    if (!form.full_name.trim() || !form.phone.trim() || !form.email.trim()) { setState('error'); setErr('Name, phone and email are required.'); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) { setState('error'); setErr('Enter a valid email.'); return; }
    if (!/^[+\d][\d\s-]{6,16}$/.test(form.phone.trim())) { setState('error'); setErr('Enter a valid phone number.'); return; }
    try {
      const r = await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || 'Submission failed');
      setState('done');
    } catch (e: any) { setState('error'); setErr(e.message); }
  };

  if (state === 'done') return (
    <div className="bg-white rounded-3xl p-10 text-center shadow-soft">
      <h2 className="font-serif text-3xl">Thank you! Your enquiry is received.</h2>
      <p className="text-charcoal/65 mt-3">We&apos;ll contact you shortly to confirm availability.</p>
      <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hi! I just booked (${form.full_name}). Please confirm my date ${form.event_date}.`)}`} target="_blank" rel="noreferrer"
        className="inline-block mt-6 bg-[#25D366] text-white px-8 py-3 rounded-full text-sm">Confirm on WhatsApp</a>
    </div>
  );

  const input = 'w-full border border-beige rounded-xl px-4 py-3 text-sm outline-none focus:border-mocha bg-ivory/40';
  return (
    <form onSubmit={submit} className="bg-white rounded-3xl p-5 sm:p-7 shadow-soft grid gap-3 sm:gap-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <input className={input} placeholder="Full Name *" value={form.full_name} onChange={e => set('full_name', e.target.value)} required />
        <input className={input} placeholder="Phone Number *" value={form.phone} onChange={e => set('phone', e.target.value)} required />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <input className={input} type="email" placeholder="Email Address *" value={form.email} onChange={e => set('email', e.target.value)} required />
        <select className={input} value={form.service_id} onChange={e => set('service_id', e.target.value)}>
          <option value="">Photography Type</option>
          {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <input className={input} type="date" value={form.event_date} onChange={e => set('event_date', e.target.value)} />
        <input className={input} placeholder="Location / Venue" value={form.location} onChange={e => set('location', e.target.value)} />
      </div>
      <input className={input} placeholder="Estimated Budget (e.g. ₹50,000)" value={form.estimated_budget} onChange={e => set('estimated_budget', e.target.value)} />
      <textarea className={input} rows={4} placeholder="Tell us about your event…" value={form.message} onChange={e => set('message', e.target.value)} />
      <button disabled={state==='sending'} className="bg-charcoal text-ivory rounded-full py-3.5 text-sm hover:bg-mocha disabled:opacity-60">{state==='sending'?'Submitting…':'Submit Enquiry'}</button>
      {state==='error' && <p className="text-red-600 text-sm">{err}</p>}
    </form>
  );
}
