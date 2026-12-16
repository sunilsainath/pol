import Link from 'next/link';
import { getAdmin } from '@/lib/auth';
import { hasServerConfig, supabaseAdmin } from '@/lib/supabase-server';
import { getGallery } from '@/lib/data';

export const metadata = { title: 'Admin Dashboard' };

async function stats() {
  if (!hasServerConfig()) {
    const g = await getGallery();
    return {
      total: g.length, events: g.filter(x => x.section === 'events').length,
      kids: g.filter(x => x.section === 'kids').length,
      slides: 3, testimonials: 3, enquiries: 12, newEnq: 4, confirmed: 3,
      recent: [], demo: true,
    };
  }
  const db = supabaseAdmin();
  const [gal, slides, testi, enq] = await Promise.all([
    db.from('gallery_images').select('id,section', { count: 'exact' }),
    db.from('carousel_slides').select('id', { count: 'exact' }).eq('is_active', true),
    db.from('testimonials').select('id', { count: 'exact' }).eq('is_published', true),
    db.from('enquiries').select('id,status,full_name,created_at', { count: 'exact' }).order('created_at', { ascending: false }).limit(8),
  ]);
  const all = (gal.data || []) as any[];
  return {
    total: gal.count || 0,
    events: all.filter(g => g.section === 'events').length,
    kids: all.filter(g => g.section === 'kids').length,
    slides: slides.count || 0, testimonials: testi.count || 0,
    enquiries: enq.count || 0,
    newEnq: (enq.data || []).filter((e: any) => e.status === 'new').length,
    confirmed: (enq.data || []).filter((e: any) => e.status === 'confirmed').length,
    recent: enq.data || [], demo: false,
  };
}

export default async function Dashboard() {
  const admin = await getAdmin();
  const s = await stats();
  const cards = [
    ['Total Photographs', s.total], ['Events Photos', s.events], ['Kids Photos', s.kids],
    ['Active Slides', s.slides], ['Testimonials', s.testimonials], ['Total Enquiries', s.enquiries],
    ['New Enquiries', s.newEnq], ['Confirmed', s.confirmed],
  ] as const;
  return (
    <div>
      <h1 className="font-serif text-3xl sm:text-4xl">Dashboard</h1>
      <p className="text-sm text-charcoal/60 mt-1">Welcome, {admin?.full_name} ({admin?.role}) {s.demo && '· Demo mode (connect Supabase for live data)'}</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {cards.map(([k, v]) => (
          <div key={k} className="bg-white rounded-2xl p-5 shadow-soft">
            <p className="text-xs uppercase tracking-widest text-mocha">{k}</p>
            <p className="font-serif text-3xl sm:text-4xl mt-1">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 bg-white rounded-2xl p-6 shadow-soft">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl sm:text-2xl">Recent enquiries</h2>
          <Link href="/admin/enquiries" className="text-sm underline">View all</Link>
        </div>
        {!s.recent.length && <p className="text-sm text-charcoal/60 mt-3">No enquiries yet. Share your /book link to start receiving bookings.</p>}
        <div className="mt-3 space-y-2">
          {(s.recent as any[]).map(r => (
            <div key={r.id} className="flex justify-between text-sm border-b border-beige/60 py-2">
              <span>{r.full_name} <span className="text-charcoal/50">· {r.status}</span></span>
              <span className="text-charcoal/50">{new Date(r.created_at).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
