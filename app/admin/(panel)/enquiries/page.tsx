import Manager from './Manager';
export const metadata = { title: 'Enquiries' };
export default function Page() {
  return <div><h1 className="font-serif text-3xl sm:text-4xl">Enquiries</h1>
  <p className="text-sm text-charcoal/60 mt-1">Search, filter, update status, add notes, export CSV, open WhatsApp.</p>
  <div className="mt-6"><Manager /></div></div>;
}
