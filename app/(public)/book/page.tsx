import { getServices, getSettings } from '@/lib/data';
import BookingForm from './BookingForm';

export const metadata = {
  title: 'Book a Session — Best Photographers in Hyderabad',
  description: 'Book a photography session with Presence of Love, Hyderabad — weddings, best kids photography, newborn, maternity, pre-wedding and corporate photography.',
  keywords: ['book photographer Hyderabad', 'best photographers in Hyderabad', 'best kids photography', 'decent photographers', 'photography booking Hyderabad'],
  alternates: { canonical: '/book' },
};

export default async function BookPage() {
  const [services, settings] = await Promise.all([getServices(), getSettings()]);
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-5 py-8 sm:py-14">
      <p className="tracking-[0.3em] text-xs uppercase text-mocha text-center">Reserve your date</p>
      <h1 className="font-serif text-4xl sm:text-5xl text-center mt-2">Book a Session</h1>
      <p className="text-center text-charcoal/65 mt-3 text-sm sm:text-base">Share a few details — we confirm on WhatsApp within 24 hours.</p>
      <div className="mt-8"><BookingForm services={services} whatsapp={settings.whatsapp} /></div>
    </div>
  );
}
