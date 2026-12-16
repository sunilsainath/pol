import Manager from './Manager';
export const metadata = { title: 'Gallery' };
export default function Page() {
  return <div><h1 className="font-serif text-3xl sm:text-4xl">Gallery Management</h1>
  <p className="text-sm text-charcoal/60 mt-1">Bulk upload, assign Events/Kids sections, feature on homepage, publish/unpublish.</p>
  <div className="mt-6"><Manager /></div></div>;
}
