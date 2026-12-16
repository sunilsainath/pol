import Gallery from '@/components/Gallery';
import { getGallery, getServices } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Kids Gallery', description: 'Kids portraits, baby, newborn, maternity and family photography.' };

export default async function KidsPage() {
  const [images, services] = await Promise.all([getGallery('kids'), getServices('kids')]);
  return (
    <div className="max-w-7xl mx-auto px-5 py-14">
      <p className="tracking-[0.3em] text-xs uppercase text-mocha text-center">Gallery</p>
      <h1 className="font-serif text-5xl text-center mt-2">Kids & Family</h1>
      <p className="text-center text-charcoal/65 max-w-2xl mx-auto mt-4">Playful yet elegant — newborns, babies, maternity and family stories kept forever.</p>
      <div className="mt-10"><Gallery images={images} services={services} /></div>
    </div>
  );
}
