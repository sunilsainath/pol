import { getAdmin } from '@/lib/auth';
import { hasServerConfig, supabaseAdmin } from '@/lib/supabase-server';

export const metadata = { title: 'Users' };

export default async function UsersPage() {
  const admin = await getAdmin();
  let users: any[] = [];
  if (hasServerConfig()) {
    const { data } = await supabaseAdmin().from('profiles').select('*').order('created_at', { ascending: false });
    users = data || [];
  }
  return (
    <div>
      <h1 className="font-serif text-3xl sm:text-4xl">Users & Roles</h1>
      <p className="text-sm text-charcoal/60 mt-1">Signed in as {admin?.email} ({admin?.role}). Only Super Admin can manage accounts.</p>
      <div className="bg-white rounded-2xl p-6 shadow-soft mt-6 text-sm space-y-2">
        <p className="text-charcoal/70">Create users in <b>Supabase Dashboard → Authentication → Add User</b>, then insert a matching row in <b>profiles</b>:</p>
        <pre className="bg-charcoal text-ivory rounded-xl p-4 text-xs overflow-x-auto">{"insert into profiles (id, full_name, email, role) values ('<auth-user-uuid>', 'Gallery Manager', 'manager@studio.com', 'gallery_manager');"}</pre>
        <p className="text-charcoal/70">Roles: <b>super_admin</b> (all) · <b>gallery_manager</b> (photos) · <b>enquiry_manager</b> (bookings) · <b>content_editor</b> (content). Backend enforces permissions on every /api/admin request.</p>
      </div>
      <div className="mt-4 space-y-2">
        {users.map(u => (
          <div key={u.id} className="bg-white rounded-2xl px-5 py-3 shadow-soft text-sm flex justify-between">
            <span><b>{u.full_name}</b> · {u.email}</span>
            <span className="text-charcoal/60">{u.role} · {u.is_active ? 'active' : 'disabled'}</span>
          </div>
        ))}
        {!users.length && <p className="text-sm text-charcoal/60">No profiles found (demo mode or none created yet).</p>}
      </div>
    </div>
  );
}
