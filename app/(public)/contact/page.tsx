import { getSettings } from '@/lib/data';
import ContactForm from './ContactForm';

export const metadata = {
  title: 'Contact — Best Photographers in Hyderabad',
  description: 'Contact Presence of Love, Hyderabad — best photographers for weddings, best kids photography and decent photographers for every celebration. Call or WhatsApp 90639 15239.',
  keywords: ['best photographers in Hyderabad', 'best kids photography', 'decent photographers', 'contact Presence of Love', 'photographer Hyderabad phone number'],
  alternates: { canonical: '/contact' },
};

export default async function ContactPage({ searchParams }: { searchParams?: { sent?: string } }) {
  const s = await getSettings();
  const sent = searchParams?.sent === '1';
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-5 py-8 sm:py-14 grid md:grid-cols-2 gap-6 sm:gap-10">
      <div>
        <p className="tracking-[0.3em] text-xs uppercase text-mocha">Get in touch</p>
        <h1 className="font-serif text-4xl sm:text-5xl mt-2">Contact</h1>
        <p className="text-charcoal/65 mt-4 text-sm sm:text-base">Tell us about your celebration — we reply within 24 hours.</p>
        <div className="mt-6 space-y-3 text-sm bg-white rounded-3xl p-5 sm:p-6 shadow-soft break-words">
          <p><b>Phone:</b> {s.phone}</p>
          <p><b>Email:</b> {s.email}</p>
          <p><b>Address:</b> {s.address}</p>
          <p><b>WhatsApp:</b> <a className="underline" target="_blank" href={`https://wa.me/${s.whatsapp}`}>{s.whatsapp}</a></p>
          <p><b>Instagram:</b> <a className="underline" href={s.instagram}>Follow us</a></p>
        </div>
      </div>
      <ContactForm sent={sent} />
    </div>
  );
}
