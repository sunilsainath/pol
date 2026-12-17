import Manager from './Manager';
export const metadata = { title: 'Featured Categories' };
export default function Page() {
  return (
    <div>
      <h1 className="font-serif text-3xl sm:text-4xl">Featured Categories</h1>
      <p className="text-sm text-charcoal/60 mt-1">
        The collections shown under “Featured Photography” on the homepage. Upload cover images and photos from your device — each category opens its own photo list at <code>/featured/&lt;slug&gt;</code>.
      </p>
      <div className="mt-6"><Manager /></div>
    </div>
  );
}
