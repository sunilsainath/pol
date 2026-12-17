'use client';
import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Minimize2 } from 'lucide-react';
import CardPack, { type Pack, type PackCard } from '@/components/ui/card-pack';
import type { FeaturedCollection, FeaturedCollectionImage } from '@/lib/types';

const PACK_NAMES: Record<string, string> = {
  'weddings-through-our-lens': 'Weddings',
  'emotions-captured': 'Emotions',
  'moments-that-spread-joy': 'Joy',
  'capturing-first-steps': 'First Steps',
  'the-haldi-chronicles': 'Haldi',
  'corporate-stories': 'Corporate',
  'a-beautiful-beginning': 'Beginnings',
  'before-forever': 'Before Forever',
  'movies-through-our-lens': 'Movies',
  'unposed-clicks': 'Unposed',
  'cake-smash-stories': 'Cake Smash',
};

const PACK_COLORS: Record<string, string> = {
  'weddings-through-our-lens': 'linear-gradient(160deg, #b0465a, #7d1f35 55%, #4c0f20)',
  'emotions-captured': 'linear-gradient(160deg, #e9a78f, #c26a58 55%, #8a3c32)',
  'moments-that-spread-joy': 'linear-gradient(160deg, #f4bb62, #d9892a 55%, #9f5815)',
  'capturing-first-steps': 'linear-gradient(160deg, #9ab896, #5f8562 55%, #39573c)',
  'the-haldi-chronicles': 'linear-gradient(160deg, #f2c650, #d29a1f 55%, #996611)',
  'corporate-stories': 'linear-gradient(160deg, #566b91, #2d405f 55%, #162237)',
  'a-beautiful-beginning': 'linear-gradient(160deg, #b997b3, #8a6586 55%, #563954)',
  'before-forever': 'linear-gradient(160deg, #d99778, #b46045 55%, #7c3a27)',
  'movies-through-our-lens': 'linear-gradient(160deg, #47858d, #26545c 55%, #0e2d33)',
  'unposed-clicks': 'linear-gradient(160deg, #b78f75, #8a6654 55%, #593c2f)',
  'cake-smash-stories': 'linear-gradient(160deg, #f398b4, #df6086 55%, #ac345a)',
};

const FALLBACK_COLORS = [
  'linear-gradient(160deg, #b0465a, #7d1f35 55%, #4c0f20)',
  'linear-gradient(160deg, #566b91, #2d405f 55%, #162237)',
  'linear-gradient(160deg, #d99778, #b46045 55%, #7c3a27)',
];
const TONES = ['#f6efe6', '#e9f0ea', '#f7ece6', '#eaeef6', '#f6f1e2'];

export default function FeaturedCollections({
  collections,
  images,
}: {
  collections: FeaturedCollection[];
  images: FeaturedCollectionImage[];
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [fullIndex, setFullIndex] = useState<number | null>(null);
  const selected = collections.find(c => c.id === openId) || null;

  const byCollection = useMemo(() => {
    const map: Record<string, FeaturedCollectionImage[]> = {};
    for (const im of images) (map[im.collection_id] ||= []).push(im);
    for (const k of Object.keys(map)) map[k].sort((a, b) => a.display_order - b.display_order);
    return map;
  }, [images]);

  const pack = useMemo<Pack | null>(() => {
    if (!selected) return null;
    const imgs = (byCollection[selected.id] || []).slice(0, 5);
    const idx = collections.findIndex(c => c.id === selected.id);
    const label = PACK_NAMES[selected.slug] || selected.title.split(' ').slice(0, 2).join(' ');
    const color = PACK_COLORS[selected.slug] || FALLBACK_COLORS[Math.max(0, idx) % FALLBACK_COLORS.length];
    const cards: PackCard[] = imgs.map((im, i) => ({
      src: im.image_path,
      alt: im.title || `${selected.title} photograph ${i + 1}`,
      name: im.title || selected.title,
      no: `No. ${String(i + 1).padStart(3, '0')}`,
      rare: i === imgs.length - 1,
      tone: TONES[i % TONES.length],
    }));
    return { name: label, color, cards };
  }, [selected, byCollection, collections]);

  const fullCard = fullIndex !== null && pack ? pack.cards[fullIndex] || null : null;

  const closePopup = () => {
    setOpenId(null);
    setFullIndex(null);
  };

  // Escape minimizes a full-size photo first; a second Escape closes the pack popup.
  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (fullIndex !== null) setFullIndex(null);
      else setOpenId(null);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [openId, fullIndex]);

  return (
    <>
      {/* Category cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-8">
        {collections.map((c, idx) => {
          const count = (byCollection[c.id] || []).length;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => { setFullIndex(null); setOpenId(c.id); }}
              aria-label={`Open ${c.title} photo pack`}
              className={`group relative block text-left overflow-hidden rounded-2xl sm:rounded-3xl shadow-soft img-zoom h-[230px] sm:h-[320px] lg:h-[340px] focus:outline-none focus-visible:ring-2 focus-visible:ring-mocha ${idx === 0 ? 'col-span-2' : ''}`}
            >
              {c.cover_image ? (
                <Image src={c.cover_image} alt={c.title} fill className="object-cover object-center"
                  sizes={idx === 0 ? '(max-width:1024px) 100vw, 50vw' : '(max-width:1024px) 50vw, 25vw'} loading="lazy" />
              ) : (
                <span className="absolute inset-0 bg-gradient-to-br from-charcoal to-mocha" />
              )}
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white">
                <p className="text-[9px] sm:text-[10px] tracking-[0.25em] uppercase text-blush">
                  Collection {String(idx + 1).padStart(2, '0')} · {Math.min(5, count)} photo pack
                </p>
                <h3 className={`font-serif leading-tight mt-1 ${idx === 0 ? 'text-2xl sm:text-4xl' : 'text-lg sm:text-2xl'}`}>{c.title}</h3>
                <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs text-white/85 mt-2 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">Open photo pack →</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Pack popup */}
      {selected && pack && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-charcoal/85 backdrop-blur-sm p-2 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} photo pack`}
          onClick={closePopup}
        >
          <div
            className="relative w-full max-w-5xl h-[94svh] sm:h-[90svh] rounded-3xl overflow-hidden shadow-2xl bg-[#ecebe8] text-[#151515] flex flex-col"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-5 sm:px-8 pt-4 sm:pt-6 shrink-0">
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[0.25em] text-mocha">Featured Collection · Pack of {pack.cards.length}</p>
                <h2 className="font-serif text-2xl sm:text-3xl leading-tight truncate">{selected.title}</h2>
              </div>
              <button onClick={closePopup} aria-label="Close pack"
                className="shrink-0 w-10 h-10 rounded-full bg-charcoal/10 hover:bg-charcoal/20 grid place-items-center transition">
                <X size={20} />
              </button>
            </div>

            <div className="relative flex-1 min-h-0">
              {pack.cards.length > 0 ? (
                <CardPack
                  key={selected.id}
                  packs={[pack]}
                  onCardClick={setFullIndex}
                  className="[--pack-y:36%] [--again:#292522] [--card:min(10rem,38vw)] sm:[--card:min(11.5rem,40vw)]"
                />
              ) : (
                <div className="h-full grid place-items-center px-6 text-center text-sm text-charcoal/60">
                  This photo pack is empty. Add up to 5 photos from Admin → Featured Categories.
                </div>
              )}
            </div>

            <div className="shrink-0 px-5 sm:px-8 py-3 flex items-center justify-between gap-3 text-[11px] sm:text-xs text-charcoal/60 border-t border-charcoal/10 bg-white/40">
              <span>Drag the top strip or click the pack to open · 5 photos in every pack</span>
              <Link href={`/featured/${selected.slug}`} onClick={closePopup} className="shrink-0 underline hover:text-charcoal">
                Full collection →
              </Link>
            </div>

            {pack.cards.length === 0 && (
              <button aria-label="Close" onClick={closePopup} className="absolute top-5 right-5 w-10 h-10 rounded-full bg-charcoal/10 grid place-items-center"><X size={20} /></button>
            )}
          </div>
        </div>
      )}

      {/* Full-size photo lightbox — opened by clicking a dealt card; Minimize returns to the pack */}
      {fullCard && (
        <div
          className="fixed inset-0 z-[120] flex flex-col bg-charcoal/95 backdrop-blur-md text-white"
          role="dialog"
          aria-modal="true"
          aria-label={`${fullCard.name} full size`}
          onClick={() => setFullIndex(null)}
        >
          <div className="shrink-0 flex items-center justify-between gap-4 px-4 sm:px-7 pt-4 sm:pt-5" onClick={e => e.stopPropagation()}>
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.25em] text-blush">Presence of Love · Featured Photograph</p>
              <p className="font-serif text-lg sm:text-2xl truncate">{fullCard.name}</p>
            </div>
            <button
              type="button"
              onClick={() => setFullIndex(null)}
              className="shrink-0 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-medium hover:bg-white/20 transition"
            >
              <Minimize2 size={15} /> Minimize
            </button>
          </div>

          <div className="flex-1 min-h-0 flex items-center justify-center p-4 sm:p-8">
            {/* eslint-disable-next-line @next/next/no-img-element -- full-resolution photograph */}
            <img
              src={fullCard.src}
              alt={fullCard.alt}
              draggable={false}
              className="max-h-full max-w-full object-contain rounded-xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] select-none"
              onClick={e => e.stopPropagation()}
            />
          </div>

          <div className="shrink-0 text-center pb-4 sm:pb-5 px-4 text-[11px] sm:text-xs text-white/50">
            Press Esc or click outside the photo to minimize · {fullCard.no}
          </div>
        </div>
      )}
    </>
  );
}
