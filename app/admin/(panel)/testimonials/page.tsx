import Manager from './Manager';
export const metadata = { title: 'Testimonials' };
export default function Page() {
  return <div><h1 className="font-serif text-3xl sm:text-4xl">Testimonials</h1>
  <p className="text-sm text-charcoal/60 mt-1">Publish love notes to the homepage carousel.</p>
  <div className="mt-6"><Manager /></div></div>;
}
