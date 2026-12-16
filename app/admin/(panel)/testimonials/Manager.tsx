'use client';
import { useEffect, useState } from 'react';
export default function Manager() {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState<any>({ client_name: '', feedback: '', rating: 5, display_order: 0, is_published: true });
  const [msg, setMsg] = useState('');
  const load = async () => { const r = await fetch('/api/admin/testimonials'); const j = await r.json(); if (j.data) setItems(j.data); };
  useEffect(() => { load(); }, []);
  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const r = await fetch('/api/admin/testimonials', { method: form.id ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    const j = await r.json(); if (!r.ok) { setMsg(j.error); return; }
    setForm({ client_name: '', feedback: '', rating: 5, display_order: 0, is_published: true }); load();
  };
  const del = async (id: string) => { if (!confirm('Delete?')) return; await fetch('/api/admin/testimonials?id=' + id, { method: 'DELETE' }); load(); };
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <form onSubmit={save} className="bg-white rounded-2xl p-6 shadow-soft space-y-3 h-fit">
        <input className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="Client name" value={form.client_name} onChange={e => setForm({ ...form, client_name: e.target.value })} required />
        <textarea className="w-full border rounded-xl px-3 py-2 text-sm" rows={4} placeholder="Feedback" value={form.feedback} onChange={e => setForm({ ...form, feedback: e.target.value })} required />
        <div className="grid grid-cols-2 gap-3">
          <select className="border rounded-xl px-3 py-2 text-sm" value={form.rating} onChange={e => setForm({ ...form, rating: Number(e.target.value) })}>
            {[5, 4, 3, 2, 1].map(n => <option key={n} value={n}>{n} stars</option>)}
          </select>
          <input type="number" className="border rounded-xl px-3 py-2 text-sm" placeholder="Order" value={form.display_order} onChange={e => setForm({ ...form, display_order: Number(e.target.value) })} />
        </div>
        <label className="text-sm flex gap-2 items-center"><input type="checkbox" checked={form.is_published} onChange={e => setForm({ ...form, is_published: e.target.checked })} /> Published</label>
        <button className="w-full bg-charcoal text-ivory rounded-full py-2.5 text-sm">Save</button>
        {msg && <p className="text-sm text-red-600">{msg}</p>}
      </form>
      <div className="lg:col-span-2 space-y-2">
        {items.map((t: any) => (
          <div key={t.id} className="bg-white rounded-2xl p-4 shadow-soft text-sm flex gap-3 items-start">
            <div className="flex-1"><b>{t.client_name}</b> <span className="text-charcoal/50">· {'★'.repeat(t.rating || 5)} · {t.is_published ? 'published' : 'hidden'}</span>
              <p className="text-charcoal/70 mt-1">{t.feedback}</p></div>
            <button onClick={() => setForm({ ...t })} className="border rounded-full px-3 py-1 text-xs">Edit</button>
            <button onClick={() => del(t.id)} className="border border-red-300 text-red-600 rounded-full px-3 py-1 text-xs">Del</button>
          </div>
        ))}
      </div>
    </div>
  );
}
