import LoginForm from './LoginForm';
export const metadata = { title: 'Admin Login' };
export default function LoginPage() {
  return (
    <div className="min-h-screen grid place-items-center bg-ivory px-5">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-soft">
        <p className="tracking-[0.3em] text-xs text-mocha uppercase text-center">Presence of Love</p>
        <h1 className="font-serif text-3xl text-center mt-1">Admin Login</h1>
        <p className="text-sm text-center text-charcoal/60 mt-2">Secure area. Super Admin provisions accounts via Supabase Auth.</p>
        <div className="mt-6"><LoginForm /></div>
        <p className="text-xs text-charcoal/50 mt-5 text-center">Without Supabase configured, demo mode grants access as Demo Admin.</p>
      </div>
    </div>
  );
}
