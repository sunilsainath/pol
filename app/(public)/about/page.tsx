import Link from 'next/link';
import Image from 'next/image';
import { Camera, Heart, ShieldCheck, Sparkles, Users, BadgeCheck } from 'lucide-react';
import { getGallery, getSettings } from '@/lib/data';
import ExplodedCamera from '@/components/ExplodedCamera';

export const metadata = {
  title: 'About Us — Best Photographers in Hyderabad',
  description: 'Meet Presence of Love — decent photographers and storytellers in Hyderabad, among the best photographers for weddings and best kids photography.',
  keywords: ['best photographers in Hyderabad', 'best kids photography', 'decent photographers', 'Presence of Love Hyderabad', 'photography studio Hyderabad'],
  alternates: { canonical: '/about' },
};

const lines = (v?: string) => (v || '').split('\n').map(s => s.trim()).filter(Boolean);

export default async function AboutPage() {
  const [settings, featured] = await Promise.all([getSettings(), getGallery(undefined, true)]);
  let team: { name: string; role: string; bio: string; photo: string }[] = [];
  try { team = JSON.parse(settings.team || '[]'); } catch { team = []; }

  // Equipment is stored as role blocks separated by blank lines (editable in Admin → Settings).
  const equipment = (settings.equipment_list || '')
    .split(/\n\s*\n/)
    .map(b => b.split('\n').map(l => l.trim()).filter(Boolean))
    .filter(b => b.length)
    .map(b => ({
      role: b[0],
      specs: b.slice(1).map(l => {
        const i = l.indexOf(':');
        return i > 0 ? { label: l.slice(0, i).trim(), value: l.slice(i + 1).trim() } : { label: '', value: l };
      }),
    }));

  return (
    <div>
      {/* Hero */}
      <div className="max-w-6xl mx-auto px-4 sm:px-5 pt-8 sm:pt-14 text-center">
        <p className="tracking-[0.3em] text-[10px] sm:text-xs uppercase text-mocha">Our Story</p>
        <h1 className="font-serif text-4xl sm:text-5xl mt-2">Presence of Love</h1>
        <p className="text-charcoal/65 max-w-2xl mx-auto mt-3 sm:mt-4 text-sm sm:text-base">{settings.tagline} We believe the smallest glances carry the deepest meaning.</p>
        <div className="grid grid-cols-3 gap-2 sm:gap-5 mt-7 sm:mt-10">
          {featured.slice(0, 3).map(g => (
            <div key={g.id} className="rounded-2xl sm:rounded-3xl overflow-hidden relative h-40 sm:h-72 md:h-96 img-zoom">
              <Image src={g.image_path} alt={g.title || 'About'} fill className="object-cover" sizes="(max-width:640px) 33vw, 33vw" />
            </div>
          ))}
        </div>
      </div>

      {/* Philosophy */}
      <div className="max-w-6xl mx-auto px-4 sm:px-5 grid md:grid-cols-2 gap-6 sm:gap-10 mt-10 sm:mt-16">
        <div>
          <p className="tracking-[0.3em] text-[10px] sm:text-xs uppercase text-mocha">Philosophy</p>
          <h2 className="font-serif text-3xl sm:text-4xl mt-2 leading-tight">Quiet observers, honest storytellers</h2>
          <p className="mt-4 text-charcoal/75 leading-relaxed text-sm sm:text-base">{settings.about_preview}</p>
          <p className="mt-3 text-charcoal/75 leading-relaxed text-sm sm:text-base">We work quietly and attentively — observing real emotion, shaping gentle light, and composing editorial frames that feel both cinematic and honest. No stiff poses, no rushed moments. Just presence.</p>
        </div>
        <div className="bg-white rounded-3xl p-5 sm:p-8 shadow-soft">
          <p className="tracking-[0.3em] text-xs uppercase text-mocha">Why choose us</p>
          <ul className="mt-4 space-y-3 text-charcoal/80">
            {[
              'Editorial, cinematic style with true-to-life emotion',
              'Specialists across weddings, kids, newborn & corporate',
              'Gentle, patient direction — especially with children',
              'Premium retouching with fast, reliable delivery',
              'Transparent pricing and WhatsApp-first communication',
              'Backup of every frame, contracts that protect you',
            ].map(x => (
              <li key={x} className="flex gap-3 items-start"><BadgeCheck size={18} className="text-mocha shrink-0 mt-0.5" />{x}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* What makes us different */}
      <div className="bg-charcoal text-ivory mt-12 sm:mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-5 py-10 sm:py-16">
          <p className="tracking-[0.3em] text-[10px] sm:text-xs uppercase text-blush flex items-center gap-2"><Sparkles size={14} /> What makes us different</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl mt-2 max-w-2xl leading-tight">Not just another studio with cameras</h2>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-5 sm:gap-y-8 mt-7 sm:mt-10">
            {lines(settings.about_difference).map((d, i) => (
              <div key={i} className="flex gap-4 sm:gap-5">
                <span className="font-serif text-3xl sm:text-4xl text-blush/70 shrink-0">0{i + 1}</span>
                <p className="text-ivory/85 leading-relaxed pt-1 text-sm sm:text-base">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Equipment */}
      <div className="max-w-6xl mx-auto px-4 sm:px-5 mt-12 sm:mt-20">
        <p className="tracking-[0.3em] text-[10px] sm:text-xs uppercase text-mocha flex items-center gap-2"><Camera size={14} /> Equipment we use</p>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl mt-2 leading-tight">Pro gear, invisible in use</h2>
        <p className="text-charcoal/65 mt-3 max-w-2xl text-sm sm:text-base">Cinema-grade tools that never get in the way of the moment. Every role on our team carries a dedicated, calibrated kit.</p>

        {/* Exploded view of the lead camera */}
        <div className="mt-6 sm:mt-8 bg-white rounded-3xl shadow-soft border border-mocha/10 overflow-hidden">
          <div className="flex items-baseline justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7">
            <p className="tracking-[0.25em] text-[10px] sm:text-xs uppercase text-mocha">Exploded view · Nikon Z8</p>
            <span className="hidden sm:block text-[11px] text-charcoal/45">Full-frame mirrorless · 45.7 MP</span>
          </div>
          <ExplodedCamera className="w-full h-auto px-2 sm:px-6 pt-2" />
          <p className="px-5 pb-5 sm:px-8 sm:pb-7 text-[11px] sm:text-xs text-charcoal/55">From lens hood to full-frame sensor — the lead camera that travels to every shoot, taken apart piece by piece.</p>
        </div>

        {/* Role-based kits */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-4 sm:mt-6">
          {equipment.map((block, i) => (
            <div key={block.role + i} className="bg-white rounded-2xl p-5 shadow-soft border border-mocha/10 flex flex-col">
              <span className="font-serif text-2xl text-blush/80 leading-none">0{i + 1}</span>
              <h3 className="font-serif text-2xl mt-1 leading-tight">{block.role}</h3>
              <div className="editorial-line w-16 my-3 opacity-60" />
              <dl className="space-y-2.5 text-xs sm:text-sm">
                {block.specs.map((s, j) => (
                  <div key={j}>
                    {s.label && <dt className="text-[10px] uppercase tracking-[0.2em] text-mocha">{s.label}</dt>}
                    <dd className="text-charcoal/80 leading-relaxed mt-0.5">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        {!equipment.length && <p className="text-sm text-charcoal/60 mt-6">Equipment list coming soon.</p>}
      </div>

      {/* Team */}
      <div className="max-w-6xl mx-auto px-4 sm:px-5 mt-12 sm:mt-20">
        <p className="tracking-[0.3em] text-[10px] sm:text-xs uppercase text-mocha flex items-center gap-2"><Users size={14} /> Our team</p>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl mt-2 leading-tight">The people behind the lens</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-6 sm:mt-8">
          {team.map(m => (
            <div key={m.name} className="bg-white rounded-3xl overflow-hidden shadow-soft img-zoom">
              {m.photo ? (
                <div className="relative h-72 sm:h-80">
                  <Image src={m.photo} alt={m.name} fill className="object-cover" sizes="(max-width:640px) 100vw, 33vw" />
                </div>
              ) : (
                <div className="h-48 sm:h-80 bg-charcoal text-ivory grid place-items-center">
                  <span className="font-serif text-7xl sm:text-8xl text-blush">{m.name.charAt(0)}</span>
                </div>
              )}
              <div className="p-5 sm:p-6">
                <h3 className="font-serif text-2xl">{m.name}</h3>
                <p className="text-xs uppercase tracking-widest text-mocha mt-1">{m.role}</p>
                <p className="text-sm text-charcoal/70 mt-3 leading-relaxed">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Commitment */}
      <div className="max-w-6xl mx-auto px-4 sm:px-5 mt-12 sm:mt-20">
        <div className="rounded-3xl bg-ivory border border-mocha/20 px-5 sm:px-8 py-8 sm:py-12 md:px-14">
          <p className="tracking-[0.3em] text-[10px] sm:text-xs uppercase text-mocha flex items-center gap-2"><ShieldCheck size={14} /> Our commitment</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl mt-2 flex items-center gap-3 leading-tight">Promises in writing <Heart size={26} className="text-mocha shrink-0" /></h2>
          <div className="grid md:grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-8">
            {lines(settings.commitment).map((c, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 sm:p-5 shadow-soft text-xs sm:text-sm leading-relaxed flex gap-3">
                <ShieldCheck size={18} className="text-mocha shrink-0 mt-0.5" />{c}
              </div>
            ))}
          </div>
          <Link href="/book" className="inline-block mt-7 sm:mt-8 px-8 py-3 rounded-full bg-charcoal text-ivory text-sm hover:bg-mocha">Book a Session</Link>
        </div>
      </div>
    </div>
  );
}
