import { getSettings, getServices } from '@/lib/data';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  const services = await getServices();
  return (
    <>
      <Navbar brand={settings.brand_name} />
      <main className="pt-16 min-h-[70vh] overflow-x-clip">{children}</main>
      <Footer settings={settings} services={services} />
      <WhatsAppFloat number={settings.whatsapp} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        '@id': `${process.env.NEXT_PUBLIC_SITE_URL || 'https://presenceoflove.example.com'}/#business`,
        name: settings.brand_name,
        alternateName: 'Presence of Love Photography Hyderabad',
        description: `${settings.tagline} Best photographers in Hyderabad for weddings, best kids photography, newborn, maternity, pre-wedding and corporate photography.`,
        slogan: settings.tagline,
        url: process.env.NEXT_PUBLIC_SITE_URL || 'https://presenceoflove.example.com',
        image: '/logo.png',
        logo: '/logo.png',
        telephone: settings.phone,
        email: settings.email,
        priceRange: '₹₹',
        address: { '@type': 'PostalAddress', streetAddress: settings.address, addressLocality: 'Hyderabad', addressRegion: 'Telangana', addressCountry: 'IN' },
        areaServed: { '@type': 'City', name: 'Hyderabad' },
        sameAs: [settings.instagram, settings.facebook, settings.youtube].filter(Boolean),
        knowsAbout: ['Wedding photography', 'Kids photography', 'Newborn photography', 'Maternity photography', 'Pre-wedding photography', 'Corporate photography', 'Family portraits', 'Birthday photography'],
        makesOffer: services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name } })),
      }) }} />
    </>
  );
}
