import { defaultSettings, demoCollections, demoGallery, demoServices, demoSlides, demoTestimonials } from './demo-data';
import { hasServerConfig, supabaseAdmin } from './supabase-server';
import type { CarouselSlide, FeaturedCollection, FeaturedCollectionImage, GalleryImage, Service, Testimonial } from './types';

async function tryDb<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  if (!hasServerConfig()) return fallback;
  try { return await fn(); } catch { return fallback; }
}

export async function getServices(section?: 'events' | 'kids'): Promise<Service[]> {
  return tryDb<Service[]>(async () => {
    const db = supabaseAdmin();
    let q = db.from('services').select('*').eq('is_active', true).order('display_order');
    if (section) q = q.eq('parent_section', section);
    const { data, error } = await q;
    if (error || !data?.length) return section ? demoServices.filter(s => s.parent_section === section) : demoServices;
    return data as Service[];
  }, section ? demoServices.filter(s => s.parent_section === section) : demoServices);
}

export async function getSlides(): Promise<CarouselSlide[]> {
  return tryDb<CarouselSlide[]>(async () => {
    const db = supabaseAdmin();
    const { data, error } = await db.from('carousel_slides').select('*').eq('is_active', true).order('display_order');
    if (error || !data?.length) return demoSlides;
    return data as CarouselSlide[];
  }, demoSlides);
}

export async function getGallery(section?: 'events' | 'kids', featuredOnly = false): Promise<GalleryImage[]> {
  const fallback = (() => {
    let f = section ? demoGallery.filter(g => g.section === section) : demoGallery;
    if (featuredOnly) f = f.filter(g => g.is_featured);
    return f;
  })();
  return tryDb<GalleryImage[]>(async () => {
    const db = supabaseAdmin();
    let q = db.from('gallery_images').select('*, service:services(*)').eq('is_published', true).order('display_order');
    if (section) q = q.eq('section', section);
    if (featuredOnly) q = q.eq('is_featured', true);
    const { data, error } = await q.limit(200);
    if (error || !data?.length) return fallback;
    return data as GalleryImage[];
  }, fallback);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return tryDb<Testimonial[]>(async () => {
    const db = supabaseAdmin();
    const { data, error } = await db.from('testimonials').select('*').eq('is_published', true).order('display_order');
    if (error || !data?.length) return demoTestimonials;
    return data as Testimonial[];
  }, demoTestimonials);
}

export async function getCollections(): Promise<FeaturedCollection[]> {
  return tryDb<FeaturedCollection[]>(async () => {
    const db = supabaseAdmin();
    const { data, error } = await db.from('featured_collections').select('*').eq('is_active', true).order('display_order');
    if (error || !data?.length) return demoCollections;
    return data as FeaturedCollection[];
  }, demoCollections);
}

export async function getCollectionBySlug(slug: string): Promise<FeaturedCollection | null> {
  const fallback = demoCollections.find(c => c.slug === slug) || null;
  if (!hasServerConfig()) return fallback;
  try {
    const db = supabaseAdmin();
    const { data, error } = await db.from('featured_collections').select('*').eq('slug', slug).eq('is_active', true).maybeSingle();
    if (error || !data) return fallback;
    return data as FeaturedCollection;
  } catch { return fallback; }
}

export async function getCollectionImages(collectionId: string): Promise<FeaturedCollectionImage[]> {
  const fallback: FeaturedCollectionImage[] = demoGallery.slice(0, 6).map((g, i) => ({
    id: `${collectionId}-img-${i}`, collection_id: collectionId, image_path: g.image_path, title: g.title, display_order: i + 1,
  }));
  return tryDb<FeaturedCollectionImage[]>(async () => {
    const db = supabaseAdmin();
    const { data, error } = await db.from('featured_collection_images').select('*').eq('collection_id', collectionId).order('display_order');
    if (error) return fallback;
    return (data || []) as FeaturedCollectionImage[];
  }, fallback);
}

export async function getAllCollectionImages(): Promise<FeaturedCollectionImage[]> {
  const fallback: FeaturedCollectionImage[] = demoCollections.flatMap((c, ci) =>
    Array.from({ length: 5 }, (_, i) => {
      const g = demoGallery[(ci * 2 + i) % demoGallery.length];
      return { id: `${c.id}-img-${i}`, collection_id: c.id, image_path: g.image_path, title: g.title, display_order: i + 1 };
    })
  );
  return tryDb<FeaturedCollectionImage[]>(async () => {
    const db = supabaseAdmin();
    const { data, error } = await db.from('featured_collection_images').select('*').order('collection_id').order('display_order').limit(1000);
    if (error) return fallback;
    return (data || []) as FeaturedCollectionImage[];
  }, fallback);
}

export async function getSettings(): Promise<Record<string, string>> {
  return tryDb(async () => {
    const db = supabaseAdmin();
    const { data } = await db.from('website_settings').select('*');
    if (!data?.length) return defaultSettings;
    const out: Record<string, string> = { ...defaultSettings };
    for (const r of data) out[r.setting_key] = r.setting_value;
    return out;
  }, defaultSettings);
}
