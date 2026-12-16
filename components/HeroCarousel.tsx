'use client';
import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { CarouselSlide } from '@/lib/types';
import { AnimatePresence, motion } from 'framer-motion';

export default function HeroCarousel({ slides }: { slides: CarouselSlide[] }) {
  const [i, setI] = useState(0);
  const active = slides.length ? slides[i % slides.length] : null;
  const next = useCallback(() => setI(v => (v + 1) % Math.max(slides.length, 1)), [slides.length]);
  const prev = () => setI(v => (v - 1 + slides.length) % Math.max(slides.length, 1));
  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next, slides.length]);
  if (!active) return null;
  return (
    <section className="relative h-[100svh] max-h-[920px] min-h-[560px] w-full overflow-hidden bg-charcoal">
      <AnimatePresence mode="popLayout">
        <motion.div key={active.id + i} className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }} transition={{ duration: 1 }}>
          <Image src={active.image_path} alt={active.title || 'Presence of Love'} fill priority
            className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-black/10" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-20 sm:pb-24 text-center text-white px-4 sm:px-5">
        <p className="tracking-[0.3em] sm:tracking-[0.35em] text-[10px] sm:text-xs text-blush uppercase mb-3 sm:mb-4">Presence of Love</p>
        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl max-w-3xl leading-tight">{active.title}</h1>
        {active.subtitle && <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-white/80">{active.subtitle}</p>}
        <div className="mt-5 sm:mt-6 flex flex-wrap justify-center gap-2.5 sm:gap-3">
          {active.cta_label && <Link href={active.cta_url || '/book'} className="bg-ivory text-charcoal px-5 sm:px-7 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm hover:bg-white">{active.cta_label}</Link>}
          <Link href="/events" className="border border-white/60 px-5 sm:px-7 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm hover:bg-white/10">View Work</Link>
        </div>
      </div>
      <button onClick={prev} aria-label="Previous slide" className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 text-white grid place-items-center hover:bg-white/30"><ChevronLeft size={22} /></button>
      <button onClick={next} aria-label="Next slide" className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 text-white grid place-items-center hover:bg-white/30"><ChevronRight size={22} /></button>
      <div className="absolute bottom-6 sm:bottom-8 inset-x-0 flex justify-center gap-2">
        {slides.map((s, idx) => (
          <button key={s.id} aria-label={`Slide ${idx+1}`} onClick={() => setI(idx)}
            className={`h-1.5 rounded-full transition-all ${idx === i % slides.length ? 'w-10 bg-ivory' : 'w-4 bg-white/40'}`} />
        ))}
      </div>
    </section>
  );
}
