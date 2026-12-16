import './globals.css';
import type { Metadata, Viewport } from 'next';
import { getSettings } from '@/lib/data';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#F5EDE4',
};

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    title: { default: `${s.brand_name} | ${s.tagline}`, template: `%s | ${s.brand_name}` },
    description: s.tagline + ' Premium wedding, kids, newborn, maternity and corporate photography.',
    openGraph: { title: s.brand_name, description: s.tagline, type: 'website' },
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
