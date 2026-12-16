import Link from 'next/link';
import Image from 'next/image';
import { Camera, Heart, ShieldCheck, Sparkles, Users, BadgeCheck } from 'lucide-react';
import { getGallery, getSettings } from '@/lib/data';

export const metadata = { title: 'About Us' };

const lines = (v?: string) => (v || '').split('\n').map(s => s.trim()).filter(Boolean);

export default async function AboutPage() {
  const [settings, featured] = await Promise.all([getSettings(), getGallery(undefined, true)]);
  let team: { name: string; role: string; bio: string; photo: string }[] = [];
  try { team = JSON.parse(settings.team || '[]'); } catch { team = []; }

  return (
    <div>
      {/* Hero */}
      <div className="max-w-6xl mx-auto px-5 pt-14 text-center">
        <p className="tracking-[0.3em] text-xs uppercase text-mocha">Our Story</p>
        <h1 className="font-serif text-5xl mt-2">Presence of Love</h1>
        <p className="text-charcoal/65 max-w-2xl mx-auto mt-4">{settings.tagline} We believe the smallest glances carry the deepest meaning.</p>
        <div className="grid md:grid-cols-3 gap-5 mt-10">
          {featured.slice(0, 3).map(g => (
            <div key={g.id} className="rounded-3xl overflow-hidden relative h-96 img-zoom">
              <Image src={g.image_path} alt={g.title || 'About'} fill className="object-cover" sizes="33vw" />
            </div>
          ))}
        </div>
      </div>

      {/* Philosophy */}
      <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-10 mt-16">
        <div>
          <p className="tracking-[0.3em] text-xs uppercase text-mocha">Philosophy</p>
          <h2 className="font-serif text-4xl mt-2">Quiet observers, honest storytellers</h2>
          <p className="mt-4 text-charcoal/75 leading-relaxed">{settings.about_preview}</p>
          <p className="mt-3 text-charcoal/75 leading-relaxed">We work quietly and attentively — observing real emotion, shaping gentle light, and composing editorial frames that feel both cinematic and honest. No stiff poses, no rushed moments. Just presence.</p>
        </div>
        <div className="bg-white rounded-3xl p-8 shadow-soft">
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
      <div className="bg-charcoal text-ivory mt-20">
        <div className="max-w-6xl mx-auto px-5 py-16">
          <p className="tracking-[0.3em] text-xs uppercase text-blush flex items-center gap-2"><Sparkles size={14} /> What makes us different</p>
          <h2 className="font-serif text-4xl md:text-5xl mt-2 max-w-2xl">Not just another studio with cameras</h2>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-8 mt-10">
            {lines(settings.about_difference).map((d, i) => (
              <div key={i} className="flex gap-5">
                <span className="font-serif text-4xl text-blush/70">0{i + 1}</span>
                <p className="text-ivory/85 leading-relaxed pt-1">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Equipment */}
      <div className="max-w-6xl mx-auto px-5 mt-20">
        <p className="tracking-[0.3em] text-xs uppercase text-mocha flex items-center gap-2"><Camera size={14} /> Equipment we use</p>
        <h2 className="font-serif text-4xl md:text-5xl mt-2">Pro gear, invisible in use</h2>
        <p className="text-charcoal/65 mt-3 max-w-2xl">Cinema-grade tools that never get in the way of the moment. Everything below travels with us to every shoot.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {lines(settings.equipment_list).map((e, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow-soft text-sm leading-relaxed">
              <Camera size={18} className="text-mocha mb-2" />{e}
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="max-w-6xl mx-auto px-5 mt-20">
        <p className="tracking-[0.3em] text-xs uppercase text-mocha flex items-center gap-2"><Users size={14} /> Our team</p>
        <h2 className="font-serif text-4xl md:text-5xl mt-2">The people behind the lens</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {team.map(m => (
            <div key={m.name} className="bg-white rounded-3xl overflow-hidden shadow-soft img-zoom">
              {m.photo ? (
                <div className="relative h-80">
                  <Image src={m.photo} alt={m.name} fill className="object-cover" sizes="33vw" />
                </div>
              ) : (
                <div className="h-80 bg-charcoal text-ivory grid place-items-center">
                  <span className="font-serif text-8xl text-blush">{m.name.charAt(0)}</span>
                </div>
              )}
              <div className="p-6">
                <h3 className="font-serif text-2xl">{m.name}</h3>
                <p className="text-xs uppercase tracking-widest text-mocha mt-1">{m.role}</p>
                <p className="text-sm text-charcoal/70 mt-3 leading-relaxed">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Commitment */}
      <div className="max-w-6xl mx-auto px-5 mt-20">
        <div className="rounded-3xl bg-ivory border border-mocha/20 px-8 py-12 md:px-14">
          <p className="tracking-[0.3em] text-xs uppercase text-mocha flex items-center gap-2"><ShieldCheck size={14} /> Our commitment</p>
          <h2 className="font-serif text-4xl md:text-5xl mt-2 flex items-center gap-3">Promises in writing <Heart size={28} className="text-mocha" /></h2>
          <div className="grid md:grid-cols-2 gap-4 mt-8">
            {lines(settings.commitment).map((c, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 shadow-soft text-sm leading-relaxed flex gap-3">
                <ShieldCheck size={18} className="text-mocha shrink-0 mt-0.5" />{c}
              </div>
            ))}
          </div>
          <Link href="/book" className="inline-block mt-8 px-8 py-3 rounded-full bg-charcoal text-ivory text-sm hover:bg-mocha">Book a Session</Link>
        </div>
      </div>
    </div>
  );
}
