import Gallery from '@/components/Gallery';
import GalleryHero from '@/components/GalleryHero';
import { getGallery, getServices, getSettings, getTestimonials } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Kids Gallery', description: 'Kids portraits, baby, newborn, maternity and family photography.' };

const fmt = (d?: string) => d ? new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : undefined;

export default async function KidsPage() {
  const [images, services, settings, testimonials] = await Promise.all([getGallery('kids'), getServices('kids'), getSettings(), getTestimonials()]);
  const updated = fmt(images.map(i => i.created_at).sort().at(-1));
  return (
    <div>
      <GalleryHero
        title="Kids & Family"
        kicker="Kids · Newborn · Maternity"
        intro="Playful yet elegant — a collection of portraits, newborn first days, baby milestones and growing families. Every photograph is captured gently, with patience and a little bit of wonder."
        cover={settings.kids_cover}
        updated={updated}
      />
      <div className="max-w-6xl mx-auto px-3 sm:px-5 py-7 sm:py-10">
        <Gallery images={images} services={services} testimonials={testimonials} />
      </div>
    </div>
  );
}
