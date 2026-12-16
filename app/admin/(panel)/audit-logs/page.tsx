import { hasServerConfig, supabaseAdmin } from '@/lib/supabase-server';
export const metadata = { title: 'Audit Logs' };
export default async function Page() {
  let logs: any[] = [];
  if (hasServerConfig()) {
    const { data } = await supabaseAdmin().from('audit_logs').select('*').order('created_at', { ascending: false }).limit(100);
    logs = data || [];
  }
  return (
    <div><h1 className="font-serif text-3xl sm:text-4xl">Audit Logs</h1>
    <p className="text-sm text-charcoal/60 mt-1">Sensitive admin actions are recorded here.</p>
    <div className="mt-6 bg-white rounded-2xl shadow-soft divide-y text-sm">
      {logs.map(l => (
        <div key={l.id} className="px-5 py-3 flex justify-between gap-4">
          <span><b>{l.action}</b> · {l.entity_type} {l.entity_id?.slice(0, 8)}</span>
          <span className="text-charcoal/50">{new Date(l.created_at).toLocaleString()}</span>
        </div>
      ))}
      {!logs.length && <p className="p-6 text-charcoal/60">No logs yet (demo mode shows empty).</p>}
    </div></div>
  );
}
