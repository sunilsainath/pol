'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabaseBrowser, isSupabaseConfigured } from '@/lib/supabase';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr(''); setLoading(true);
    try {
      if (!isSupabaseConfigured()) { router.push('/admin/dashboard'); return; }
      const sb = supabaseBrowser();
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      router.push('/admin/dashboard');
    } catch (e: any) { setErr(e.message || 'Login failed'); } finally { setLoading(false); }
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <input type="email" required placeholder="admin@presenceoflove.in" value={email} onChange={e => setEmail(e.target.value)}
        className="w-full border border-beige rounded-xl px-4 py-3 text-sm outline-none focus:border-mocha" />
      <input type="password" required placeholder="Password" value={password} onChange={e => setPassword(e.target.value)}
        className="w-full border border-beige rounded-xl px-4 py-3 text-sm outline-none focus:border-mocha" />
      <button disabled={loading} className="w-full bg-charcoal text-ivory rounded-full py-3 text-sm hover:bg-mocha disabled:opacity-60">
        {loading ? 'Signing in…' : 'Sign In'}</button>
      {err && <p className="text-red-600 text-sm">{err}</p>}
    </form>
  );
}
