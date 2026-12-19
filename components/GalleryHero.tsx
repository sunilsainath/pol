import Image from 'next/image';
import Link from 'next/link';

export default function GalleryHero({
  title, kicker, intro, cover, updated,
}: { title: string; kicker: string; intro: string; cover?: string; updated?: string }) {
  return (
    <header>
      {/* Optional full-width cover image (omitted on Events / Kids pages) */}
      {cover && (
        <div className="relative w-full h-[36vh] sm:h-[55vh] min-h-[240px] sm:min-h-[340px] max-h-[680px] overflow-hidden bg-charcoal">
          <Image src={cover} alt={title} fill priority className="object-cover object-center" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
          <div className="absolute bottom-5 sm:bottom-6 inset-x-0">
            <div className="max-w-6xl mx-auto px-4 sm:px-5">
              <p className="text-[10px] sm:text-[11px] tracking-[0.25em] sm:tracking-[0.3em] uppercase text-blush">{kicker}</p>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-5 pt-5 sm:pt-6">
        {/* Breadcrumb like Fearless Photographers */}
        <nav className="text-[11px] sm:text-xs text-charcoal/55 flex flex-wrap gap-1.5 items-center">
          <Link href="/" className="hover:text-mocha">Home</Link>
          <span>/</span>
          <span>Galleries</span>
          <span>/</span>
          <span className="text-charcoal/80">{title}</span>
        </nav>

        <div className="mt-2.5 sm:mt-3 pb-5 sm:pb-6 border-b border-mocha/15">
          {!cover && (
            <p className="text-[10px] sm:text-[11px] tracking-[0.25em] sm:tracking-[0.3em] uppercase text-mocha mb-2">{kicker}</p>
          )}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-none">{title}</h1>
          <p className="mt-3 sm:mt-5 text-sm sm:text-[15px] leading-relaxed text-charcoal/75 max-w-3xl">{intro}</p>
          {updated && <p className="mt-3 sm:mt-4 text-xs italic text-charcoal/50">Updated on {updated}.</p>}
        </div>
      </div>
    </header>
  );
}
