import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import SqueezeHero from '@/components/SqueezeHero';
import { SEO_KEYWORDS } from '@/lib/seo';

export const metadata: Metadata = {
  title: { absolute: 'Presence of Love | Best Photographers in Hyderabad' },
  description: 'Presence of Love — best photographers in Hyderabad for weddings, best kids photography, newborn, maternity, pre-wedding and corporate stories. Decent photographers you can trust to remember every moment.',
  keywords: SEO_KEYWORDS,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Presence of Love | Best Photographers in Hyderabad',
    description: 'Best photographers in Hyderabad for weddings, best kids photography, newborn, maternity and pre-wedding sessions.',
    url: '/',
    type: 'website',
  },
};
import Testimonials from '@/components/Testimonials';
import FeaturedCollections from '@/components/FeaturedCollections';
import { getAllCollectionImages, getCollections, getSettings, getSlides, getTestimonials } from '@/lib/data';

export default async function Home() {
  const [slides, settings, testimonials, collections, collectionImages] = await Promise.all([
    getSlides(), getSettings(), getTestimonials(), getCollections(), getAllCollectionImages()
  ]);
  return (
    <div>
      {/* Hero squeeze carousel — dynamic from carousel_slides */}
      <section className="max-w-7xl mx-auto px-4 sm:px-5 pt-5 sm:pt-9">
        <SqueezeHero slides={slides} />
      </section>

      {/* Category containers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-5 mt-10 sm:mt-16 grid md:grid-cols-2 gap-4 sm:gap-6">
        {([
          { title: 'KIDS', cta: 'Explore Kids', href: '/kids', img: settings.kids_cover },
          { title: 'EVENTS', cta: 'Explore Events', href: '/events', img: settings.events_cover },
        ] as const).map(c => (
          <Link key={c.title} href={c.href} aria-label={c.cta}
            className="group relative flex flex-col items-center justify-between rounded-3xl overflow-hidden h-[340px] sm:h-[420px] shadow-soft bg-ivory px-4 pt-5 pb-5 sm:px-6 sm:pt-7 sm:pb-7">
            {/* identical square frame for both logos */}
            <div className="relative w-[200px] h-[200px] sm:w-[260px] sm:h-[260px] shrink-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
              <Image src={c.img} alt={c.title} fill className="object-contain" sizes="(max-width:640px) 200px, 260px" />
            </div>
            <span className="inline-flex items-center justify-center rounded-full bg-charcoal/90 text-ivory px-7 sm:px-9 py-3 sm:py-3.5 text-xs sm:text-sm tracking-[0.15em] uppercase shadow-soft border border-white/20 transition group-hover:bg-mocha shrink-0">
              {c.cta}
            </span>
          </Link>
        ))}
      </section>

      <Testimonials items={testimonials} />

      {/* About preview */}
      <section className="max-w-5xl mx-auto px-4 sm:px-5 mt-16 sm:mt-24 text-center">
        <p className="tracking-[0.3em] text-[10px] sm:text-xs uppercase text-mocha">Our Philosophy</p>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl mt-3">Presence of Love</h2>
        <div className="editorial-line w-40 mx-auto mt-5" />
        <p className="mt-5 sm:mt-6 text-base sm:text-lg text-charcoal/75 leading-relaxed">{settings.about_preview}</p>
        <Link href="/about" className="inline-block mt-6 sm:mt-7 px-8 py-3 rounded-full bg-charcoal text-ivory text-sm hover:bg-mocha">About Us</Link>
      </section>

      {/* Featured Photography — curated collections */}
      <section id="featured" className="max-w-7xl mx-auto px-4 sm:px-5 mt-16 sm:mt-24 scroll-mt-20">
        <p className="tracking-[0.3em] text-[10px] sm:text-xs uppercase text-mocha text-center">Curated Collections</p>
        <h2 className="font-serif text-3xl sm:text-4xl text-center mt-2">Featured Photography</h2>
        <p className="text-center text-charcoal/60 text-sm sm:text-base mt-2">Tap a story to open its pack of five photographs</p>
        <FeaturedCollections collections={collections} images={collectionImages} />
      </section>

      {/* Booking CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-5 mt-16 sm:mt-24">
        <div className="rounded-3xl bg-charcoal text-ivory px-5 sm:px-8 py-10 sm:py-14 text-center relative overflow-hidden">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl">Let&apos;s create something unforgettable</h2>
          <p className="text-ivory/70 mt-3 text-sm sm:text-base">Dates fill fast in wedding season — reserve your story today.</p>
          <div className="mt-6 sm:mt-7 flex flex-wrap justify-center gap-2.5 sm:gap-3">
            <Link href="/book" className="bg-ivory text-charcoal px-6 sm:px-8 py-3 rounded-full text-sm">Book a Session</Link>
            <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" className="border border-ivory/50 px-6 sm:px-8 py-3 rounded-full text-sm hover:bg-white/10">WhatsApp Us</a>
          </div>
        </div>
      </section>
    </div>
  );
}
