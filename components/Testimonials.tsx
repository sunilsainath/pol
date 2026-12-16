'use client';
import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import type { Testimonial } from '@/lib/types';

export default function Testimonials({ items }: { items: Testimonial[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d, behavior: 'smooth' });
  if (!items.length) return null;
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-5 mt-16 sm:mt-24">
      <p className="tracking-[0.3em] text-[10px] sm:text-xs uppercase text-mocha text-center">Love Notes</p>
      <h2 className="font-serif text-3xl sm:text-4xl text-center mt-2">What families say</h2>
      <div className="relative mt-6 sm:mt-8">
        <div ref={ref} className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {items.map(t => (
            <div key={t.id} className="snap-center shrink-0 w-[86%] sm:w-[420px] bg-white rounded-3xl p-5 sm:p-7 shadow-soft">
              <div className="flex gap-1 text-mocha">{Array.from({length: t.rating || 5}).map((_,k)=><Star key={k} size={15} fill="currentColor"/>)}</div>
              <p className="font-serif text-lg sm:text-xl mt-3 leading-relaxed">“{t.feedback}”</p>
              <p className="mt-4 text-sm font-medium">— {t.client_name}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-3 mt-5">
          <button onClick={() => scroll(-440)} aria-label="Prev" className="w-11 h-11 rounded-full border border-mocha/30 grid place-items-center hover:bg-mocha hover:text-white"><ChevronLeft/></button>
          <button onClick={() => scroll(440)} aria-label="Next" className="w-11 h-11 rounded-full border border-mocha/30 grid place-items-center hover:bg-mocha hover:text-white"><ChevronRight/></button>
        </div>
      </div>
    </section>
  );
}
