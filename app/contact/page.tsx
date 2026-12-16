import { getSettings } from '@/lib/data';
import ContactForm from './ContactForm';

export const metadata = { title: 'Contact' };

export default async function ContactPage() {
  const s = await getSettings();
  return (
    <div className="max-w-6xl mx-auto px-5 py-14 grid md:grid-cols-2 gap-10">
      <div>
        <p className="tracking-[0.3em] text-xs uppercase text-mocha">Get in touch</p>
        <h1 className="font-serif text-5xl mt-2">Contact</h1>
        <p className="text-charcoal/65 mt-4">Tell us about your celebration — we reply within 24 hours.</p>
        <div className="mt-6 space-y-3 text-sm bg-white rounded-3xl p-6 shadow-soft">
          <p><b>Phone:</b> {s.phone}</p>
          <p><b>Email:</b> {s.email}</p>
          <p><b>Address:</b> {s.address}</p>
          <p><b>WhatsApp:</b> <a className="underline" target="_blank" href={`https://wa.me/${s.whatsapp}`}>{s.whatsapp}</a></p>
          <p><b>Instagram:</b> <a className="underline" href={s.instagram}>Follow us</a></p>
        </div>
      </div>
      <ContactForm />
    </div>
  );
}
