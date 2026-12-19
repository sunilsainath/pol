'use client';
import { SqueezeCarousel, type SqueezeSlide } from '@/components/ui/carousel-squeeze';
import type { CarouselSlide } from '@/lib/types';

/** Brand wordmark shown in the corner of the open panel. */
const overlay = (
  <span className="flex items-center gap-2 text-white">
    <span className="font-serif text-2xl leading-none tracking-wide">PL</span>
    <span className="text-[10px] uppercase tracking-[0.28em] text-white/85">Presence of Love</span>
  </span>
);

export default function SqueezeHero({ slides }: { slides: CarouselSlide[] }) {
  if (!slides.length) return null;
  const items: SqueezeSlide[] = slides.map((s, i) => ({
    id: s.id ?? i,
    title: s.title || 'Presence of Love',
    description: s.subtitle || undefined,
    image: s.image_path,
    imageAlt: s.title || 'Presence of Love photography',
    overlay,
    action: s.cta_label || undefined,
    href: s.cta_url || undefined,
  }));

  return (
    <SqueezeCarousel
      slides={items}
      label="Featured photography"
      height="clamp(190px, 46cqi, 680px)"
      gap={12}
      slatGap={8}
      slatWidth={8}
      radius={14}
      duration={900}
      hoverGrow
      autoplay
      interval={6000}
      controls
      accent="#292522"
      accentForeground="#F5EDE4"
    />
  );
}
