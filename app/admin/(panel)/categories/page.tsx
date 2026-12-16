import Manager from './Manager';
export const metadata = { title: 'Categories' };
export default function Page() {
  return <div><h1 className="font-serif text-3xl sm:text-4xl">Photography Categories</h1>
  <p className="text-sm text-charcoal/60 mt-1">Create, reorder, activate and assign cover images. Deletion is blocked while photos use a category.</p>
  <div className="mt-6"><Manager /></div></div>;
}
