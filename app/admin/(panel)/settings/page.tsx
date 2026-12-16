import Manager from './Manager';
import { getSettings } from '@/lib/data';
export const metadata = { title: 'Settings' };
export default async function Page() {
  const settings = await getSettings();
  return <div><h1 className="font-serif text-3xl sm:text-4xl">Website Settings</h1>
  <p className="text-sm text-charcoal/60 mt-1">Brand, contact, social links, homepage copy and gallery covers.</p>
  <div className="mt-6"><Manager initial={settings} /></div></div>;
}
