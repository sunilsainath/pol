import Gallery from '@/components/Gallery';
import GalleryHero from '@/components/GalleryHero';
import { getGallery, getServices, getSettings, getTestimonials } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Events Gallery', description: 'Weddings, pre-wedding, birthday, traditional, corporate and family photography.' };

const fmt = (d?: string) => d ? new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : undefined;

export default async function EventsPage() {
  const [images, services, settings, testimonials] = await Promise.all([getGallery('events'), getServices('events'), getSettings(), getTestimonials()]);
  const updated = fmt(images.map(i => i.created_at).sort().at(-1));
  return (
    <div>
      <GalleryHero
        title="Events"
        kicker="Family · Weddings · Celebrations"
        intro="Weddings, pre-weddings, birthdays, rituals and corporate stories — every frame in this collection is published directly from our studio archive. No albums to click through; simply scroll and let the moments unfold."
        cover={settings.events_cover}
        updated={updated}
      />
      <div className="max-w-6xl mx-auto px-3 sm:px-5 py-7 sm:py-10">
        <Gallery images={images} services={services} testimonials={testimonials} />
      </div>
    </div>
  );
}
