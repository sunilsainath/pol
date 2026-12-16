import Link from 'next/link';
import Image from 'next/image';
import HeroCarousel from '@/components/HeroCarousel';
import Testimonials from '@/components/Testimonials';
import { getGallery, getServices, getSettings, getSlides, getTestimonials } from '@/lib/data';

export default async function Home() {
  const [slides, settings, testimonials, featured] = await Promise.all([
    getSlides(), getSettings(), getTestimonials(), getGallery(undefined, true)
  ]);
  return (
    <div>
      <HeroCarousel slides={slides} />

      {/* Category containers */}
      <section className="max-w-7xl mx-auto px-5 mt-16 grid md:grid-cols-2 gap-6">
        {([
          { title: 'EVENTS', desc: 'Weddings, celebrations, rituals and corporate stories — cinematic and timeless.', href: '/events', img: settings.events_cover },
          { title: 'KIDS', desc: 'Newborns, babies, kids and family — tender, playful and full of wonder.', href: '/kids', img: settings.kids_cover },
        ] as const).map(c => (
          <Link key={c.title} href={c.href} className="group relative rounded-3xl overflow-hidden h-[420px] img-zoom shadow-soft">
            <Image src={c.img} alt={c.title} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-0 p-8 text-white">
              <p className="tracking-[0.35em] text-xs text-blush">{c.title === 'EVENTS' ? 'Weddings · Celebrations' : 'Kids · Family'}</p>
              <h2 className="font-serif text-4xl mt-1">{c.title}</h2>
              <p className="text-white/80 text-sm mt-2 max-w-sm">{c.desc}</p>
              <span className="inline-block mt-4 border border-white/70 rounded-full px-6 py-2.5 text-sm group-hover:bg-ivory group-hover:text-charcoal transition">Explore {c.title === 'EVENTS' ? 'Events' : 'Kids'} →</span>
            </div>
          </Link>
        ))}
      </section>

      <Testimonials items={testimonials} />

      {/* About preview */}
      <section className="max-w-5xl mx-auto px-5 mt-24 text-center">
        <p className="tracking-[0.3em] text-xs uppercase text-mocha">Our Philosophy</p>
        <h2 className="font-serif text-4xl md:text-5xl mt-3">Presence of Love</h2>
        <div className="editorial-line w-40 mx-auto mt-5" />
        <p className="mt-6 text-lg text-charcoal/75 leading-relaxed">{settings.about_preview}</p>
        <Link href="/about" className="inline-block mt-7 px-8 py-3 rounded-full bg-charcoal text-ivory text-sm hover:bg-mocha">About Us</Link>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-5 mt-24">
        <h2 className="font-serif text-4xl text-center">Featured Photography</h2>
        <p className="text-center text-charcoal/60 mt-2">Handpicked frames, chosen with love</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {featured.slice(0, 8).map(g => (
            <div key={g.id} className="rounded-2xl overflow-hidden bg-white shadow-soft img-zoom">
              <div className="relative aspect-[4/5]"><Image src={g.image_path} alt={g.title || 'Featured'} fill className="object-cover" sizes="25vw" loading="lazy" /></div>
              <div className="p-4"><p className="font-serif text-lg">{g.title}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* Booking CTA */}
      <section className="max-w-7xl mx-auto px-5 mt-24">
        <div className="rounded-3xl bg-charcoal text-ivory px-8 py-14 text-center relative overflow-hidden">
          <h2 className="font-serif text-4xl md:text-5xl">Let&apos;s create something unforgettable</h2>
          <p className="text-ivory/70 mt-3">Dates fill fast in wedding season — reserve your story today.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/book" className="bg-ivory text-charcoal px-8 py-3 rounded-full text-sm">Book a Session</Link>
            <a href={`https://wa.me/${settings.whatsapp}`} target="_blank" rel="noreferrer" className="border border-ivory/50 px-8 py-3 rounded-full text-sm hover:bg-white/10">WhatsApp Us</a>
          </div>
        </div>
      </section>
    </div>
  );
}
