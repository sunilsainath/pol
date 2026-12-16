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
        '@context': 'https://schema.org', '@type': 'ProfessionalService',
        name: settings.brand_name, description: settings.tagline,
        telephone: settings.phone, email: settings.email, address: settings.address
      }) }} />
    </>
  );
}
