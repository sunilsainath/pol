import Gallery from '@/components/Gallery';
import GalleryHero from '@/components/GalleryHero';
import { getGallery, getServices, getTestimonials } from '@/lib/data';
import { SEO_KEYWORDS } from '@/lib/seo';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Best Kids Photography in Hyderabad — Kids, Newborn & Maternity',
  description: 'Best kids photography in Hyderabad by Presence of Love — playful yet elegant kids portraits, baby photoshoots, newborn, maternity and family photography. Decent photographers you can trust.',
  keywords: [...SEO_KEYWORDS, 'best kids photography Hyderabad', 'kids photoshoot Hyderabad', 'newborn photographer Hyderabad', 'maternity photographer Hyderabad'],
  alternates: { canonical: '/kids' },
  openGraph: { title: 'Best Kids Photography in Hyderabad | Presence of Love', description: 'Kids portraits, baby, newborn, maternity and family photography in Hyderabad.' },
};

const fmt = (d?: string) => d ? new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : undefined;

export default async function KidsPage() {
  const [images, services, testimonials] = await Promise.all([getGallery('kids'), getServices('kids'), getTestimonials()]);
  const updated = fmt(images.map(i => i.created_at).sort().at(-1));
  return (
    <div>
      <GalleryHero
        title="Kids & Family"
        kicker="Kids · Newborn · Maternity"
        intro="Playful yet elegant — a collection of portraits, newborn first days, baby milestones and growing families. Every photograph is captured gently, with patience and a little bit of wonder."
        updated={updated}
      />
      <div className="max-w-6xl mx-auto px-3 sm:px-5 py-7 sm:py-10">
        <Gallery images={images} services={services} testimonials={testimonials} />
      </div>
    </div>
  );
}
