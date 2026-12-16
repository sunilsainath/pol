'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, Mouse } from 'lucide-react';
import type { GalleryImage, Service } from '@/lib/types';

/**
 * Scroll-driven spiral gallery.
 * Photos sit around an expanding 3D helix; scrolling unwinds the spiral while
 * every frame keeps the same 4:5 dimensions. Clicking any photo opens the lightbox.
 */
export default function Gallery({ images, services }: { images: GalleryImage[]; services: Service[] }) {
  const [filter, setFilter] = useState<string>('all');
  const [light, setLight] = useState<number | null>(null);

  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const spiralRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => filter === 'all' ? images : images.filter(g => g.service_id === filter), [images, filter]);
  const shown = filtered;
  const active = light !== null ? shown[light] : null;

  // Reset card refs whenever the visible list changes.
  cardRefs.current = [];

  const selectFilter = (id: string) => {
    setFilter(id);
    setLight(null);
    // Jump back to the top of the gallery section so the spiral starts from the first photo.
    requestAnimationFrame(() => {
      const el = sectionRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  };

  /* ---------- scroll-driven 3D layout ---------- */
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const spiral = spiralRef.current;
    if (!section || !stage || !spiral) return;

    const n = shown.length;
    let raf = 0;

    const update = () => {
      raf = 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobile = vw < 640;

      const tileW = mobile ? Math.min(150, Math.round(vw * 0.4)) : 196;
      const yStep = mobile ? 54 : 76;
      const radiusBase = mobile ? Math.max(190, Math.round(vw * 0.56)) : 360;
      const radiusStep = mobile ? 2.4 : 5.2;
      const angleStep = mobile ? 0.66 : 0.58;

      // The section is tall; its sticky stage unwinds the spiral as you scroll.
      const travel = Math.max(1, n - 1) * yStep;
      section.style.height = `${Math.round(vh + travel)}px`;

      const H = stage.clientHeight || vh - 64;
      section.style.setProperty('--gal-h', `${H}px`);
      stage.style.perspective = mobile ? '900px' : '1500px';

      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - vh);
      const p = Math.min(1, Math.max(0, -rect.top / scrollable));

      const rotation = p * Math.PI * 2 * (mobile ? 1.3 : 1.85);
      const offsetY = -H * 0.13;
      const half = H / 2;
      const fadeRange = H * 0.24;

      for (let i = 0; i < n; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const angle = i * angleStep + rotation;
        const radius = radiusBase + i * radiusStep;
        const y = (i - p * (n - 1)) * yStep + offsetY;

        // Cards fade as they leave the viewport vertically.
        const fade = Math.max(0, Math.min(1, (half - Math.abs(y)) / fadeRange));
        // Cards on the far side of the helix are dimmer (depth cue).
        const cos = Math.cos(angle);
        const depth = 0.5 + 0.5 * (cos * 0.5 + 0.5);
        const opacity = fade * depth;

        el.style.width = `${tileW}px`;
        el.style.transform =
          `translate(-50%, -50%) translateY(${y.toFixed(1)}px) rotateY(${angle.toFixed(4)}rad) translateZ(${radius.toFixed(1)}px) rotateY(${(-angle).toFixed(4)}rad)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.pointerEvents = opacity < 0.1 ? 'none' : 'auto';
      }

      if (progressRef.current) progressRef.current.style.transform = `scaleY(${p.toFixed(4)})`;
      if (hintRef.current) hintRef.current.style.opacity = `${Math.max(0, 1 - p * 5)}`;
      section.dataset.progress = p.toFixed(3);
    };

    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [shown]);

  /* ---------- lightbox keyboard ---------- */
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
        <div className="flex gap-2 flex-wrap justify-center mb-6 sm:mb-8">
          <button onClick={() => selectFilter('all')}
            className={`px-4 sm:px-5 py-2 rounded-full text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest border transition ${filter === 'all' ? 'bg-charcoal text-ivory border-charcoal' : 'border-mocha/30 hover:border-mocha'}`}>All</button>
          {services.map(s => (
            <button key={s.id} onClick={() => selectFilter(s.id)}
              className={`px-4 sm:px-5 py-2 rounded-full text-[11px] sm:text-xs uppercase tracking-wider sm:tracking-widest border transition ${filter === s.id ? 'bg-charcoal text-ivory border-charcoal' : 'border-mocha/30 hover:border-mocha'}`}>{s.name}</button>
          ))}
        </div>
      )}

      {shown.length === 0 && <p className="text-center text-mocha py-16">No photographs yet in this collection. Check back soon.</p>}

      {shown.length > 0 && (
        <div
          ref={sectionRef}
          className="relative"
          style={{ height: `calc(100svh + ${Math.max(0, shown.length - 1) * 76}px)` }}
        >
          <div
            ref={stageRef}
            className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden rounded-3xl bg-gradient-to-b from-ivory via-beige/40 to-ivory"
          >
            {/* subtle radial glow behind the helix */}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.75),transparent_65%)]" />

            {/* stage UI */}
            <div className="absolute left-4 top-4 sm:left-6 sm:top-6 z-10 pointer-events-none">
              <p className="tracking-[0.25em] text-[10px] uppercase text-mocha">Spiral Gallery</p>
              <p className="text-[11px] sm:text-xs text-charcoal/55 mt-1">{shown.length} photographs · scroll to unwind</p>
            </div>
            <div className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-3 pointer-events-none">
              <span className="text-[10px] tracking-widest text-charcoal/40">SCROLL</span>
              <div className="relative h-28 w-[2px] rounded-full bg-charcoal/10 overflow-hidden">
                <div ref={progressRef} className="absolute inset-0 origin-top bg-mocha" style={{ transform: 'scaleY(0)' }} />
              </div>
            </div>

            {/* 3D helix */}
            <div ref={spiralRef} className="absolute inset-0 [transform-style:preserve-3d]">
              {shown.map((g, idx) => (
                <button
                  key={g.id}
                  ref={el => { cardRefs.current[idx] = el; }}
                  onClick={() => setLight(idx)}
                  aria-label={`View ${g.title || 'photograph'}`}
                  className="absolute left-1/2 top-1/2 aspect-[4/5] w-[42vw] sm:w-[196px] overflow-hidden rounded-xl sm:rounded-2xl bg-beige/50 shadow-[0_18px_50px_-18px_rgba(41,37,34,0.45)] outline-none ring-offset-2 focus-visible:ring-2 focus-visible:ring-mocha will-change-transform"
                  style={{ opacity: 0 }}
                >
                  <Image src={g.thumbnail_path || g.image_path} alt={g.title || 'Photograph'} fill
                    className="object-cover object-center" sizes="(max-width:640px) 40vw, 200px" loading="lazy" draggable={false} />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 hover:opacity-100" />
                </button>
              ))}
            </div>

            {/* scroll hint */}
            <div ref={hintRef} className="pointer-events-none absolute bottom-6 inset-x-0 z-10 flex flex-col items-center gap-2 text-charcoal/55">
              <Mouse size={18} className="animate-bounce" />
              <span className="text-[10px] uppercase tracking-[0.3em]">Scroll to explore</span>
            </div>
          </div>
        </div>
      )}

      {/* full-screen lightbox — shows the full-resolution uncropped image */}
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
