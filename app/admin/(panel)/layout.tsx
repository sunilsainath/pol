import Link from 'next/link';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { LayoutDashboard, Images, Layers, LayoutGrid, MessageSquareHeart, Inbox, Users, Settings, ScrollText } from 'lucide-react';
import { getAdmin } from '@/lib/auth';
import LogoutButton from '@/components/LogoutButton';

const nav = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/carousel', label: 'Carousel', icon: Images },
  { href: '/admin/gallery', label: 'Gallery', icon: Layers },
  { href: '/admin/categories', label: 'Categories', icon: Layers },
  { href: '/admin/collections', label: 'Featured Categories', icon: LayoutGrid },
  { href: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareHeart },
  { href: '/admin/enquiries', label: 'Enquiries', icon: Inbox },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
  { href: '/admin/audit-logs', label: 'Audit Logs', icon: ScrollText },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await getAdmin();
  if (!admin) redirect('/admin/login');

  return (
    <div className="min-h-screen bg-ivory flex">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-60 shrink-0 bg-charcoal text-ivory p-5 flex-col gap-1 fixed inset-y-0">
        <Link href="/admin/dashboard" className="flex items-center gap-2.5 px-2 py-3">
          <Image src="/logo.png" alt="Presence of Love" width={40} height={40} className="object-contain shrink-0" />
          <span className="font-serif text-xl leading-tight">Presence of Love <span className="block text-[11px] font-sans tracking-widest text-blush">ADMIN</span></span>
        </Link>
        {nav.map(n => (
          <Link key={n.href} href={n.href} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-white/10">
            <n.icon size={17} /> {n.label}
          </Link>
        ))}
        <div className="mt-auto flex flex-col gap-2">
          <Link href="/" className="text-xs text-ivory/60 px-3 py-2">← View Website</Link>
          <LogoutButton className="text-sm px-3 py-2 text-ivory/70 hover:text-ivory" />
        </div>
      </aside>

      <div className="flex-1 min-w-0 md:ml-60">
        {/* Mobile / tablet top bar */}
        <div className="md:hidden bg-charcoal text-ivory sticky top-0 z-40">
          <div className="flex items-center justify-between px-4 pt-3">
            <Link href="/admin/dashboard" className="flex items-center gap-2">
              <Image src="/logo.png" alt="Presence of Love" width={30} height={30} className="object-contain shrink-0" />
              <span className="font-serif text-lg">Presence of Love <span className="text-[10px] font-sans tracking-widest text-blush ml-1">ADMIN</span></span>
            </Link>
            <div className="flex items-center gap-3 text-xs text-ivory/75">
              <Link href="/" className="py-2">View Site</Link>
              <LogoutButton className="py-2" />
            </div>
          </div>
          <nav className="flex gap-1.5 overflow-x-auto no-scrollbar px-4 py-2.5 text-sm">
            {nav.map(n => (
              <Link key={n.href} href={n.href} className="whitespace-nowrap px-3.5 py-2 rounded-full bg-white/10 active:bg-white/20">{n.label}</Link>
            ))}
          </nav>
        </div>

        <div className="p-4 sm:p-5 md:p-8 pb-16 max-w-6xl">{children}</div>
      </div>
    </div>
  );
}
