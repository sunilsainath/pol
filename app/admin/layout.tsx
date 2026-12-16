import Link from 'next/link';
import { LayoutDashboard, Images, Layers, MessageSquareHeart, Inbox, Users, Settings, ScrollText, LogOut } from 'lucide-react';

const nav = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/carousel', label: 'Carousel', icon: Images },
  { href: '/admin/gallery', label: 'Gallery', icon: Layers },
  { href: '/admin/categories', label: 'Categories', icon: Layers },
  { href: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareHeart },
  { href: '/admin/enquiries', label: 'Enquiries', icon: Inbox },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
  { href: '/admin/audit-logs', label: 'Audit Logs', icon: ScrollText },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ivory flex">
      <aside className="w-60 shrink-0 bg-charcoal text-ivory min-h-screen p-5 hidden md:flex flex-col gap-1 fixed inset-y-0">
        <Link href="/admin/dashboard" className="font-serif text-xl px-2 py-3">Presence of Love <span className="block text-[11px] font-sans tracking-widest text-blush">ADMIN</span></Link>
        {nav.map(n => (
          <Link key={n.href} href={n.href} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-white/10">
            <n.icon size={17} /> {n.label}
          </Link>
        ))}
        <div className="mt-auto flex flex-col gap-2">
          <Link href="/" className="text-xs text-ivory/60 px-3">← View Website</Link>
          <a href="/admin/login" className="flex items-center gap-2 text-sm px-3 py-2 text-ivory/70"><LogOut size={15}/> Sign out</a>
        </div>
      </aside>
      <div className="flex-1 md:ml-60">
        <div className="md:hidden bg-charcoal text-ivory px-4 py-3 flex gap-3 overflow-x-auto text-sm sticky top-0 z-40">
          {nav.map(n => <Link key={n.href} href={n.href} className="whitespace-nowrap opacity-90">{n.label}</Link>)}
        </div>
        <div className="p-5 md:p-8 max-w-6xl">{children}</div>
      </div>
    </div>
  );
}
