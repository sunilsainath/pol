'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const links = [
  { href: '/', label: 'Home' },
  { href: '/events', label: 'Events' },
  { href: '/kids', label: 'Kids' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar({ brand }: { brand: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-ivory/85 backdrop-blur-md border-b border-mocha/15">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo brand={brand} size={40} />
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm tracking-wide">
          {links.map(l => <Link key={l.href} href={l.href} className="hover:text-mocha transition">{l.label}</Link>)}
          <Link href="/book" className="bg-charcoal text-ivory px-5 py-2.5 rounded-full hover:bg-mocha transition">Book Now</Link>
        </nav>
        <button className="md:hidden p-2 -mr-2 rounded-full hover:bg-beige/50" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X size={24} /> : <Menu size={24} />}</button>
      </div>
      {open && (
        <div className="md:hidden bg-ivory border-t border-mocha/15 px-5 py-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] flex flex-col shadow-soft max-h-[calc(100dvh-4rem)] overflow-y-auto">
          {links.map(l => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-3.5 border-b border-beige/70 text-[15px] active:text-mocha">{l.label}</Link>)}
          <Link href="/book" onClick={() => setOpen(false)} className="bg-charcoal text-ivory text-center px-5 py-3.5 rounded-full mt-4 text-sm">Book Now</Link>
        </div>
      )}
    </header>
  );
}
