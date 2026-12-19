'use client';
import { useState } from 'react';

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'presenceoflovephotography@gmail.com';
const IFRAME_NAME = 'formsubmit-target';

export default function ContactForm({ sent = false }: { sent?: boolean }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>(sent ? 'done' : 'idle');

  const handleSubmit = () => {
    // Do NOT preventDefault: the browser natively posts the form to FormSubmit inside the
    // hidden iframe below (works reliably, with a real site Origin; no AJAX/CORS issues).
    setStatus('sending');
    // Also save the message in our database for the admin portal (survives the navigation).
    try {
      const blob = new Blob([JSON.stringify({ ...form, skipEmail: true })], { type: 'application/json' });
      navigator.sendBeacon('/api/contact', blob);
    } catch { /* ignore beacon failure */ }
    // Show our own confirmation without waiting on the cross-origin iframe response.
    window.setTimeout(() => {
      setStatus('done');
      setForm({ name: '', email: '', phone: '', message: '' });
    }, 1600);
  };

  const inputCls = 'w-full border border-beige rounded-xl px-4 py-3 text-sm outline-none focus:border-mocha';
  return (
    <>
      <form
        action={`https://formsubmit.co/${CONTACT_EMAIL}`}
        method="POST"
        target={IFRAME_NAME}
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl p-5 sm:p-7 shadow-soft space-y-4"
      >
        <h2 className="font-serif text-2xl">Send a message</h2>

        {/* FormSubmit configuration */}
        <input type="hidden" name="_subject" value={`New contact message from ${form.name || 'website visitor'} — Presence of Love`} />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_replyto" value={form.email} />
        {/* honeypot for bots */}
        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

        <input required name="Name" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputCls} />
        <div className="grid sm:grid-cols-2 gap-4">
          <input required type="email" name="Email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={inputCls} />
          <input name="Phone" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className={inputCls} />
        </div>
        <textarea required name="Message" placeholder="How can we help?" rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className={inputCls} />
        <button type="submit" disabled={status === 'sending'} className="w-full bg-charcoal text-ivory rounded-full py-3 text-sm hover:bg-mocha disabled:opacity-60">
          {status === 'sending' ? 'Sending…' : 'Send Message'}
        </button>
        {status === 'done' && <p className="text-green-700 text-sm">Thank you! We received your message and will reply soon.</p>}
      </form>
      {/* Hidden target so the visitor stays on this page after FormSubmit receives the form */}
      <iframe name={IFRAME_NAME} title="Form submission" className="hidden" aria-hidden="true" tabIndex={-1} />
    </>
  );
}
