import Manager from './Manager';
export const metadata = { title: 'Carousel' };
export default function Page() {
  return <div><h1 className="font-serif text-3xl sm:text-4xl">Hero Carousel</h1>
  <p className="text-sm text-charcoal/60 mt-1">Upload slides, reorder with display order, toggle active. Changes reflect instantly on homepage.</p>
  <div className="mt-6"><Manager /></div></div>;
}
