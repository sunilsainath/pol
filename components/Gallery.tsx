'use client';
import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryImage, Service } from '@/lib/types';

export default function Gallery({ images, services }: { images: GalleryImage[]; services: Service[] }) {
  const [filter, setFilter] = useState<string>('all');
  const [visible, setVisible] = useState(12);
  const [light, setLight] = useState<number | null>(null);

  const filtered = useMemo(() => filter === 'all' ? images : images.filter(g => g.service_id === filter), [images, filter]);
  const shown = filtered.slice(0, visible);
  const active = light !== null ? shown[light] : null;

  useEffect(() => {
    if (light === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLight(null);
      if (e.key === 'ArrowRight') setLight(v => (v === null ? v : (v + 1) % shown.length));
      if (e.key === 'ArrowLeft') setLight(v => (v === null ? v : (v - 1 + shown.length) % shown.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [light, shown.length]);

  return (
    <div>
      {/* category filter */}
      {services.length > 1 && (
        <div className="flex gap-2 flex-wrap justify-center mb-8">
          <button onClick={() => { setFilter('all'); setVisible(12); }}
            className={`px-5 py-2 rounded-full text-xs uppercase tracking-widest border transition ${filter === 'all' ? 'bg-charcoal text-ivory border-charcoal' : 'border-mocha/30 hover:border-mocha'}`}>All</button>
          {services.map(s => (
            <button key={s.id} onClick={() => { setFilter(s.id); setVisible(12); }}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-widest border transition ${filter === s.id ? 'bg-charcoal text-ivory border-charcoal' : 'border-mocha/30 hover:border-mocha'}`}>{s.name}</button>
          ))}
        </div>
      )}

      {shown.length === 0 && <p className="text-center text-mocha py-16">No photographs yet in this collection. Check back soon.</p>}

      {/* clean masonry — photos only, like an editorial gallery */}
      <div className="masonry !gap-3 [column-gap:0.75rem]">
        {shown.map((g, idx) => (
          <button key={g.id} onClick={() => setLight(idx)}
            className="group relative block w-full overflow-hidden bg-beige/40 [margin-bottom:0.75rem] focus:outline-none">
            <Image src={g.thumbnail_path || g.image_path} alt={g.title || 'Photograph'} width={900} height={1100}
              className="w-full h-auto object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
              sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" loading="lazy" />
            <span className="pointer-events-none absolute inset-0 bg-black/0 group-hover:bg-black/15 transition" />
          </button>
        ))}
      </div>

      {visible < filtered.length && (
        <div className="text-center mt-12">
          <button onClick={() => setVisible(v => v + 12)}
            className="px-10 py-3.5 rounded-full border border-charcoal text-xs uppercase tracking-[0.25em] hover:bg-charcoal hover:text-ivory transition">
            Load More Photos
          </button>
          <p className="text-xs text-charcoal/50 mt-3">{shown.length} of {filtered.length} photographs</p>
        </div>
      )}

      {/* full-screen lightbox */}
      {active && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center" onClick={() => setLight(null)}>
          <div className="absolute top-0 inset-x-0 flex items-center justify-between p-5 text-white/80 text-sm z-10">
            <span className="tracking-widest text-xs">{light! + 1} / {shown.length}</span>
            <button aria-label="Close" onClick={() => setLight(null)} className="w-10 h-10 rounded-full bg-white/10 grid place-items-center hover:bg-white/20"><X /></button>
          </div>
          <button aria-label="Previous photo" className="absolute left-2 md:left-6 z-10 w-11 h-11 rounded-full bg-white/10 text-white grid place-items-center hover:bg-white/25"
            onClick={e => { e.stopPropagation(); setLight((light! - 1 + shown.length) % shown.length); }}><ChevronLeft /></button>
          <div className="relative w-full h-full max-w-6xl max-h-[86vh] m-auto p-4" onClick={e => e.stopPropagation()}>
            <Image src={active.image_path} alt={active.title || ''} fill className="object-contain" sizes="100vw" priority />
          </div>
          <button aria-label="Next photo" className="absolute right-2 md:right-6 z-10 w-11 h-11 rounded-full bg-white/10 text-white grid place-items-center hover:bg-white/25"
            onClick={e => { e.stopPropagation(); setLight((light! + 1) % shown.length); }}><ChevronRight /></button>
          {(active.title || active.service?.name) && (
            <div className="absolute bottom-0 inset-x-0 p-5 text-center text-white/85 text-sm bg-gradient-to-t from-black/80 to-transparent pt-14 pointer-events-none">
              <span className="font-serif text-xl">{active.title}</span>
              {active.service?.name && <span className="block text-xs tracking-widest uppercase text-blush mt-1">{active.service.name}</span>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
