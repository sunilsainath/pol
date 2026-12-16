'use client';
import { useState } from 'react';

const keys = ['brand_name','tagline','phone','whatsapp','email','address','instagram','facebook','youtube','about_preview','about_difference','equipment_list','team','commitment','events_cover','kids_cover'];
const multiline = new Set(['about_preview', 'about_difference', 'equipment_list', 'team', 'commitment']);

export default function Manager({ initial }: { initial: Record<string,string> }) {
  const [form, setForm] = useState(initial);
  const [msg, setMsg] = useState('');
  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg('Saving…');
    for (const k of keys) {
      await fetch('/api/admin/settings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ setting_key: k, setting_value: form[k] || '' }) });
    }
    setMsg('Saved. (Upserts require a unique constraint on setting_key — see seed SQL. Demo mode will show an error.)');
  };
  return (
    <form onSubmit={save} className="bg-white rounded-2xl p-6 shadow-soft grid md:grid-cols-2 gap-4">
      {keys.map(k => (
        <div key={k} className={k === 'about_preview' ? 'md:col-span-2' : ''}>
          <label className="text-xs uppercase tracking-widest text-mocha">{k.replace(/_/g, ' ')}</label>
          {multiline.has(k)
            ? <textarea rows={k === 'team' ? 6 : 4} value={form[k] || ''} onChange={e => setForm({ ...form, [k]: e.target.value })} className="mt-1 w-full border rounded-xl px-3 py-2 text-sm font-mono" placeholder={k === 'team' ? '[{"name":"...","role":"...","bio":"...","photo":"https://..."}]' : 'One point per line'} />
            : <input value={form[k] || ''} onChange={e => setForm({ ...form, [k]: e.target.value })} className="mt-1 w-full border rounded-xl px-3 py-2 text-sm" />}
        </div>
      ))}
      <div className="md:col-span-2"><button className="bg-charcoal text-ivory rounded-full px-8 py-2.5 text-sm">Save Settings</button>
      {msg && <p className="text-sm mt-2">{msg}</p>}</div>
    </form>
  );
}
