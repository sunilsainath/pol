import Link from 'next/link';
import { Instagram, Facebook, Youtube, Phone, Mail, MapPin } from 'lucide-react';
import Logo from './Logo';

export default function Footer({ settings, services }: { settings: Record<string,string>; services: {name:string;slug:string}[] }) {
  return (
    <footer className="bg-charcoal text-ivory/90 mt-20">
      <div className="max-w-7xl mx-auto px-5 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <div className="[&_span]:!text-ivory"><Logo brand={settings.brand_name} size={44} /></div>
          <p className="text-sm mt-3 text-ivory/70">{settings.tagline}</p>
          <div className="flex gap-3 mt-5">
            <a href={settings.instagram} aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/10 grid place-items-center hover:bg-mocha"><Instagram size={16}/></a>
            <a href={settings.facebook} aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/10 grid place-items-center hover:bg-mocha"><Facebook size={16}/></a>
            <a href={settings.youtube} aria-label="YouTube" className="w-9 h-9 rounded-full bg-white/10 grid place-items-center hover:bg-mocha"><Youtube size={16}/></a>
          </div>
        </div>
        <div>
          <h4 className="text-sm tracking-widest uppercase text-blush">Explore</h4>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            <Link href="/events">Events Gallery</Link><Link href="/kids">Kids Gallery</Link>
            <Link href="/about">About Us</Link><Link href="/contact">Contact</Link><Link href="/book">Book a Session</Link>
          </div>
        </div>
        <div>
          <h4 className="text-sm tracking-widest uppercase text-blush">Services</h4>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            {services.slice(0,6).map(s => <span key={s.slug}>{s.name}</span>)}
          </div>
        </div>
        <div className="text-sm space-y-3">
          <h4 className="text-sm tracking-widest uppercase text-blush">Contact</h4>
          <p className="flex gap-2 items-center"><Phone size={15}/> {settings.phone}</p>
          <p className="flex gap-2 items-center"><Mail size={15}/> {settings.email}</p>
          <p className="flex gap-2 items-center"><MapPin size={15}/> {settings.address}</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-ivory/60">© {new Date().getFullYear()} {settings.brand_name}. {settings.tagline}</div>
    </footer>
  );
}
