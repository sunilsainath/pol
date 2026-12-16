'use client';
import { useMemo, useState } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryImage, Service } from '@/lib/types';

export default function Gallery({ images, services }: { images: GalleryImage[]; services: Service[] }) {
  const [filter, setFilter] = useState<string>('all');
  const [visible, setVisible] = useState(12);
  const [light, setLight] = useState<number | null>(null);

  const filtered = useMemo(() => filter === 'all' ? images : images.filter(g => g.service_id === filter), [images, filter]);
  const shown = filtered.slice(0, visible);

  return (
    <div>
      <div className="flex gap-2 flex-wrap justify-center mb-8">
        <button onClick={() => { setFilter('all'); setVisible(12); }}
          className={`px-5 py-2 rounded-full text-sm border ${filter==='all'?'bg-charcoal text-ivory border-charcoal':'border-mocha/30'}`}>All</button>
        {services.map(s => (
          <button key={s.id} onClick={() => { setFilter(s.id); setVisible(12); }}
            className={`px-5 py-2 rounded-full text-sm border ${filter===s.id?'bg-charcoal text-ivory border-charcoal':'border-mocha/30'}`}>{s.name}</button>
        ))}
      </div>
      {shown.length === 0 && <p className="text-center text-mocha py-16">No photographs yet in this collection. Check back soon.</p>}
      <div className="masonry">
        {shown.map((g, idx) => (
          <button key={g.id} onClick={() => setLight(idx)} className="block w-full text-left group img-zoom rounded-2xl overflow-hidden bg-white shadow-soft">
            <div className="relative w-full" style={{ aspectRatio: '4/5' }}>
              <Image src={g.thumbnail_path || g.image_path} alt={g.title || 'Photograph'} fill
                className="object-cover" sizes="(max-width:768px) 100vw, 33vw" loading="lazy" />
            </div>
            {(g.title || g.description) && (
              <div className="p-4"><p className="font-serif text-lg leading-tight">{g.title}</p>
              {g.description && <p className="text-sm text-charcoal/60 mt-1">{g.description}</p>}</div>
            )}
          </button>
        ))}
      </div>
      {visible < filtered.length && (
        <div className="text-center mt-10">
          <button onClick={() => setVisible(v => v + 12)} className="px-8 py-3 rounded-full border border-charcoal hover:bg-charcoal hover:text-ivory transition">Load More</button>
        </div>
      )}
      {light !== null && shown[light] && (
        <div className="fixed inset-0 z-[80] bg-black/90 flex items-center justify-center p-4" onClick={() => setLight(null)}>
          <button className="absolute top-5 right-5 text-white" aria-label="Close"><X /></button>
          <button aria-label="Prev" className="absolute left-3 text-white" onClick={e => { e.stopPropagation(); setLight((light! - 1 + shown.length) % shown.length); }}><ChevronLeft size={36}/></button>
          <div className="relative max-w-5xl w-full h-[82vh]" onClick={e => e.stopPropagation()}>
            <Image src={shown[light].image_path} alt={shown[light].title || ''} fill className="object-contain" sizes="100vw" />
          </div>
          <button aria-label="Next" className="absolute right-3 text-white" onClick={e => { e.stopPropagation(); setLight((light! + 1) % shown.length); }}><ChevronRight size={36}/></button>
        </div>
      )}
    </div>
  );
}
