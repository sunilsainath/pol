import './globals.css';
import type { Metadata, Viewport } from 'next';
import { getSettings } from '@/lib/data';
import { SEO_KEYWORDS } from '@/lib/seo';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#F5EDE4',
};

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://presenceoflove.example.com';

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  const description = `${s.tagline} Presence of Love is a boutique photography studio in Hyderabad — among the best photographers in Hyderabad for weddings, best kids photography, newborn, maternity, pre-wedding and corporate stories.`;
  return {
    metadataBase: new URL(BASE_URL),
    title: { default: `${s.brand_name} | Best Photographers in Hyderabad`, template: `%s | ${s.brand_name}` },
    description,
    keywords: SEO_KEYWORDS,
    applicationName: s.brand_name,
    authors: [{ name: s.brand_name }],
    creator: s.brand_name,
    publisher: s.brand_name,
    category: 'Photography',
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      title: `${s.brand_name} | Best Photographers in Hyderabad`,
      description,
      type: 'website',
      url: BASE_URL,
      siteName: s.brand_name,
      locale: 'en_IN',
      images: [{ url: '/logo.png', width: 776, height: 773, alt: `${s.brand_name} — Best Photographers in Hyderabad` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${s.brand_name} | Best Photographers in Hyderabad`,
      description,
      images: ['/logo.png'],
    },
    icons: { icon: '/logo.png', apple: '/logo.png' },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
