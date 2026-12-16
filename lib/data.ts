import { defaultSettings, demoGallery, demoServices, demoSlides, demoTestimonials } from './demo-data';
import { hasServerConfig, supabaseAdmin } from './supabase-server';
import type { CarouselSlide, GalleryImage, Service, Testimonial } from './types';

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
