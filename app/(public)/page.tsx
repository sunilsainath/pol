import Link from 'next/link';
import Image from 'next/image';
import SqueezeHero from '@/components/SqueezeHero';
import Testimonials from '@/components/Testimonials';
import { getGallery, getServices, getSettings, getSlides, getTestimonials } from '@/lib/data';

export default async function Home() {
  const [slides, settings, testimonials, featured] = await Promise.all([
    getSlides(), getSettings(), getTestimonials(), getGallery(undefined, true)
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
          { title: 'EVENTS', desc: 'Weddings, celebrations, rituals and corporate stories — cinematic and timeless.', href: '/events', img: settings.events_cover },
          { title: 'KIDS', desc: 'Newborns, babies, kids and family — tender, playful and full of wonder.', href: '/kids', img: settings.kids_cover },
        ] as const).map(c => (
          <Link key={c.title} href={c.href} className="group relative rounded-3xl overflow-hidden h-[340px] sm:h-[420px] img-zoom shadow-soft">
            <Image src={c.img} alt={c.title} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 p-5 sm:p-8 text-white">
              <p className="tracking-[0.3em] sm:tracking-[0.35em] text-[10px] sm:text-xs text-blush">{c.title === 'EVENTS' ? 'Weddings · Celebrations' : 'Kids · Family'}</p>
              <h2 className="font-serif text-3xl sm:text-4xl mt-1">{c.title}</h2>
              <p className="text-white/80 text-xs sm:text-sm mt-2 max-w-sm">{c.desc}</p>
              <span className="inline-block mt-4 border border-white/70 rounded-full px-5 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm group-hover:bg-ivory group-hover:text-charcoal transition">Explore {c.title === 'EVENTS' ? 'Events' : 'Kids'} →</span>
            </div>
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

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-4 sm:px-5 mt-16 sm:mt-24">
        <h2 className="font-serif text-3xl sm:text-4xl text-center">Featured Photography</h2>
        <p className="text-center text-charcoal/60 text-sm sm:text-base mt-2">Handpicked frames, chosen with love</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-6 sm:mt-8">
          {featured.slice(0, 8).map(g => (
            <div key={g.id} className="rounded-2xl overflow-hidden bg-white shadow-soft img-zoom">
              <div className="relative aspect-[4/5]"><Image src={g.image_path} alt={g.title || 'Featured'} fill className="object-cover" sizes="(max-width:1024px) 50vw, 25vw" loading="lazy" /></div>
              <div className="p-3 sm:p-4"><p className="font-serif text-base sm:text-lg truncate">{g.title}</p></div>
            </div>
          ))}
        </div>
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
