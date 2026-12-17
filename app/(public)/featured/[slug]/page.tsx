import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Gallery from '@/components/Gallery';
import GalleryHero from '@/components/GalleryHero';
import { getCollectionBySlug, getCollectionImages, getTestimonials } from '@/lib/data';
import type { GalleryImage } from '@/lib/types';

const fmt = (d?: string) => d ? new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : undefined;

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const c = await getCollectionBySlug(params.slug);
  return { title: c ? `${c.title} — Featured Photography` : 'Featured Collection', description: c?.description || 'Featured photography collection by Presence of Love.' };
}

export default async function CollectionPage({ params }: { params: { slug: string } }) {
  const collection = await getCollectionBySlug(params.slug);
  if (!collection) notFound();

  const [items, testimonials] = await Promise.all([getCollectionImages(collection.id), getTestimonials()]);

  const images: GalleryImage[] = items.map(im => ({
    id: im.id,
    title: im.title,
    description: null,
    image_path: im.image_path,
    thumbnail_path: null,
    section: 'events',
    service_id: null,
    is_featured: false,
    display_order: im.display_order,
    is_published: true,
    created_at: im.created_at || new Date().toISOString(),
  }));

  const cover = collection.cover_image || images[0]?.image_path || '/logo.png';
  const updated = fmt(images.map(i => i.created_at).sort().at(-1));

  return (
    <div>
      <GalleryHero
        title={collection.title}
        kicker={`Featured Collection · ${images.length} photograph${images.length === 1 ? '' : 's'}`}
        intro={collection.description || 'A curated collection of photographs from Presence of Love.'}
        cover={cover}
        updated={updated}
      />
      <div className="max-w-6xl mx-auto px-3 sm:px-5 py-7 sm:py-10">
        <div className="mb-6 text-center">
          <Link href="/#featured" className="text-[11px] uppercase tracking-[0.25em] text-mocha hover:text-charcoal transition">← All collections</Link>
        </div>
        {images.length > 0 ? (
          <Gallery images={images} services={[]} testimonials={testimonials} />
        ) : (
          <p className="text-center text-mocha py-16">Photographs are being curated for this collection. Please check back soon.</p>
        )}
        <div className="mt-10 text-center">
          <Link href="/book" className="inline-block bg-charcoal text-ivory px-8 py-3 rounded-full text-sm hover:bg-mocha transition">Book a Session</Link>
        </div>
      </div>
    </div>
  );
}
