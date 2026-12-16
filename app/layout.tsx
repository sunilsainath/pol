import './globals.css';
import type { Metadata } from 'next';
import { getSettings, getServices } from '@/lib/data';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    title: { default: `${s.brand_name} | ${s.tagline}`, template: `%s | ${s.brand_name}` },
    description: s.tagline + ' Premium wedding, kids, newborn, maternity and corporate photography.',
    openGraph: { title: s.brand_name, description: s.tagline, type: 'website' },
    icons: { icon: '/logo.png', apple: '/logo.png' },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  const services = await getServices();
  return (
    <html lang="en">
      <body>
        <Navbar brand={settings.brand_name} />
        <main className="pt-16 min-h-[70vh]">{children}</main>
        <Footer settings={settings} services={services} />
        <WhatsAppFloat number={settings.whatsapp} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'ProfessionalService',
          name: settings.brand_name, description: settings.tagline,
          telephone: settings.phone, email: settings.email, address: settings.address
        }) }} />
      </body>
    </html>
  );
}
