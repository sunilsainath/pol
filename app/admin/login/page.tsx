import Image from 'next/image';
import LoginForm from './LoginForm';
export const metadata = { title: 'Admin Login' };
export default function LoginPage() {
  return (
    <div className="min-h-screen grid place-items-center bg-ivory px-5 py-10">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-soft">
        <div className="flex justify-center">
          <Image src="/logo.png" alt="Presence of Love" width={104} height={104} priority className="object-contain" />
        </div>
        <p className="tracking-[0.3em] text-xs text-mocha uppercase text-center mt-4">Presence of Love</p>
        <h1 className="font-serif text-3xl text-center mt-1">Admin Login</h1>
        <p className="text-sm text-center text-charcoal/60 mt-2">Secure area. Super Admin provisions accounts via Supabase Auth.</p>
        <div className="mt-6"><LoginForm /></div>
        <p className="text-xs text-charcoal/50 mt-5 text-center">Without Supabase configured, demo mode grants access as Demo Admin.</p>
      </div>
    </div>
  );
}
