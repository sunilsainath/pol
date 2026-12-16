'use client';
import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { supabaseBrowser, isSupabaseConfigured } from '@/lib/supabase';

export default function LogoutButton({ className = '' }: { className?: string }) {
  const router = useRouter();
  const logout = async () => {
    try {
      if (isSupabaseConfigured()) await supabaseBrowser().auth.signOut();
    } catch {}
    router.push('/admin/login');
    router.refresh();
  };
  return (
    <button onClick={logout} className={`flex items-center gap-2 ${className}`}>
      <LogOut size={15} /> Sign out
    </button>
  );
}
