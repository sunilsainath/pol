import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://presenceoflove.example.com';
  return ['/', '/events', '/kids', '/about', '/contact', '/book'].map(p => ({ url: base + p, lastModified: new Date() }));
}
