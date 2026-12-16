# Presence of Love — Photography Agency Website

Premium, image-first Next.js 14 + Supabase application with public galleries and a full admin portal.

**Tagline:** Every Moment Deserves to Be Remembered.

## Quick start

```bash
npm install
cp .env.example .env.local   # fill Supabase keys
npm run dev                   # http://localhost:3000
```

Without Supabase keys the site runs in **demo mode** with curated Unsplash content so every page still works.

## Supabase setup

1. Create project at supabase.com → copy URL + anon key + service-role key into `.env.local`.
2. SQL Editor → run in order:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_rls.sql`
   - `supabase/migrations/003_seed.sql`
3. Storage → create **public** buckets: `gallery`, `carousel`, `misc`.
4. Auth → Add User (your super-admin email/password) → SQL:
   ```sql
   insert into profiles (id, full_name, email, role)
   values ('<user-uuid-from-auth>', 'Owner', 'you@studio.com', 'super_admin');
   ```
5. Login at `/admin/login`.

See `DEPLOYMENT.md` for Vercel + roles + RLS notes.

## Routes

Public: `/ /events /kids /about /contact /book`
Admin: `/admin/login /admin/dashboard /admin/carousel /admin/gallery /admin/categories /admin/testimonials /admin/enquiries /admin/users /admin/settings /admin/audit-logs`

## Roles

- `super_admin` — everything incl. users, settings, logs
- `gallery_manager` — gallery + categories only
- `enquiry_manager` — enquiries only
- `content_editor` — carousel, testimonials, settings/about copy

Enforced in `lib/auth.ts` + every `/api/admin/*` route (never client-only).

## Tech

Next.js App Router · TypeScript · Tailwind · Framer Motion · Lucide · Supabase (Postgres/Auth/Storage). Images via `next/image` (AVIF/WebP), masonry + lightbox, rate-limited forms, audit logging.
