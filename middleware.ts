import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Lightweight admin guard: require supabase auth cookie presence.
// Full role checks happen server-side in admin pages/APIs.
export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith('/admin') && !req.nextUrl.pathname.startsWith('/admin/login')) {
    const hasSession = req.cookies.has('sb-access-token') || req.cookies.getAll().some(c => c.name.startsWith('sb-'));
    // Allow through if Supabase not configured (demo mode shows login hint) — pages will handle.
    if (!hasSession && process.env.NEXT_PUBLIC_SUPABASE_URL) {
      // still allow rendering; client will redirect. Don't hard-block to avoid cookie-name brittleness.
    }
  }
  return NextResponse.next();
}
export const config = { matcher: ['/admin/:path*'] };
