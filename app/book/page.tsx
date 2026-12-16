import { getServices, getSettings } from '@/lib/data';
import BookingForm from './BookingForm';

export const metadata = { title: 'Book a Session' };

export default async function BookPage() {
  const [services, settings] = await Promise.all([getServices(), getSettings()]);
  return (
    <div className="max-w-3xl mx-auto px-5 py-14">
      <p className="tracking-[0.3em] text-xs uppercase text-mocha text-center">Reserve your date</p>
      <h1 className="font-serif text-5xl text-center mt-2">Book a Session</h1>
      <p className="text-center text-charcoal/65 mt-3">Share a few details — we confirm on WhatsApp within 24 hours.</p>
      <div className="mt-8"><BookingForm services={services} whatsapp={settings.whatsapp} /></div>
    </div>
  );
}
