# Deployment — Vercel + Supabase

## 1. Supabase
- Run the 3 SQL migrations (001 → 002 → 003).
- Create public storage buckets `gallery`, `carousel`, `misc`.
- If storage RLS errors, uncomment the storage policies at the bottom of `002_rls.sql`.
- Auth → create super-admin user → insert into `profiles` with role `super_admin`.
- Additional staff: Auth user + `profiles` row with their role.

## 2. Vercel
- Import repo → Framework: Next.js.
- Env vars: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`.
- Deploy. No custom build command needed (`next build`).

## 3. Post-deploy checks
- `/` hero loads from `carousel_slides`; `/events`, `/kids` from `gallery_images`.
- Upload in `/admin/gallery` appears publicly after publish.
- `/book` writes to `enquiries`; manage in `/admin/enquiries`.
- Test mobile layout + WhatsApp float.
- ` /sitemap.xml`, `/robots.txt` auto-generated.

## 4. Security notes
- Service-role key is server-only (`supabase-server.ts`), never shipped to browser.
- RLS: public can only SELECT published content + INSERT enquiries/contact.
- Uploads validated (type + 8MB) in `/api/admin/upload`.
- Public forms rate-limited; enquiries sanitized + duplicate-guarded.
