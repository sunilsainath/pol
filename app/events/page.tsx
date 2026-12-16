import Gallery from '@/components/Gallery';
import { getGallery, getServices } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Events Gallery', description: 'Weddings, pre-wedding, birthday, traditional, corporate and family photography.' };

export default async function EventsPage() {
  const [images, services] = await Promise.all([getGallery('events'), getServices('events')]);
  return (
    <div className="max-w-7xl mx-auto px-5 py-14">
      <p className="tracking-[0.3em] text-xs uppercase text-mocha text-center">Gallery</p>
      <h1 className="font-serif text-5xl text-center mt-2">Events</h1>
      <p className="text-center text-charcoal/65 max-w-2xl mx-auto mt-4">Weddings, celebrations and rituals — every frame curated directly from our published collection. Tap any photograph to view it full-screen.</p>
      <div className="mt-10"><Gallery images={images} services={services} /></div>
    </div>
  );
}
