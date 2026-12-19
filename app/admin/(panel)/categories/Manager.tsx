'use client';
import { useEffect, useState } from 'react';
import PhotoAdjustModal from '@/components/admin/PhotoAdjustModal';
export default function Manager() {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState<any>({ name: '', slug: '', description: '', parent_section: 'events', display_order: 0, is_active: true, cover_image: '' });
  const [msg, setMsg] = useState('');
  const [queue, setQueue] = useState<File[] | null>(null);

  const uploadAdjusted = async (f: File) => {
    const fd = new FormData(); fd.append('file', f); fd.append('bucket', 'gallery');
    const r = await fetch('/api/admin/upload', { method: 'POST', body: fd });
    const j = await r.json();
    if (!r.ok || !j.url) throw new Error(j.error || 'Upload failed');
    setForm((prev: any) => ({ ...prev, cover_image: j.url }));
  };

  const closeQueue = (uploaded: number, errors: string[]) => {
    setQueue(null);
    if (errors.length) setMsg(errors.join(' · '));
  };
  const load = async () => { const r = await fetch('/api/admin/services'); const j = await r.json(); if (j.data) setItems(j.data); };
  useEffect(() => { load(); }, []);
  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg('');
    const payload = { ...form, slug: form.slug || form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') };
    const r = await fetch('/api/admin/services', { method: form.id ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const j = await r.json();
    if (!r.ok) { setMsg(j.error); return; }
    setForm({ name: '', slug: '', description: '', parent_section: 'events', display_order: 0, is_active: true, cover_image: '' }); load();
  };
  const del = async (id: string) => { if (!confirm('Delete category? Blocked if photos exist.')) return; const r = await fetch('/api/admin/services?id=' + id, { method: 'DELETE' }); const j = await r.json(); if (!r.ok) setMsg(j.error); load(); };
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <form onSubmit={save} className="bg-white rounded-2xl p-6 shadow-soft space-y-3 h-fit">
        <h2 className="font-serif text-2xl">{form.id ? 'Edit' : 'New'} category</h2>
        <input className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="Name (e.g. Weddings)" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="slug (auto)" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} />
        <textarea className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <input className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="Cover image URL" value={form.cover_image} onChange={e => setForm({ ...form, cover_image: e.target.value })} />
        <label className="block text-xs text-charcoal/55">…or upload a cover photo from your device (crop &amp; adjust before upload)</label>
        <input type="file" accept="image/*" className="block text-xs" onChange={e => { const f = e.target.files?.[0]; if (f) setQueue([f]); e.currentTarget.value = ''; }} />
        {form.cover_image && <img src={form.cover_image} alt="Cover preview" className="w-28 aspect-[4/5] object-cover rounded-xl" />}
        <div className="grid grid-cols-2 gap-3">
          <select className="border rounded-xl px-3 py-2 text-sm" value={form.parent_section} onChange={e => setForm({ ...form, parent_section: e.target.value })}>
            <option value="events">Events</option><option value="kids">Kids</option><option value="general">General</option>
          </select>
          <input type="number" className="border rounded-xl px-3 py-2 text-sm" value={form.display_order} onChange={e => setForm({ ...form, display_order: Number(e.target.value) })} />
        </div>
        <label className="text-sm flex gap-2 items-center"><input type="checkbox" checked={form.is_active} onChange={e => setForm({ ...form, is_active: e.target.checked })} /> Active</label>
        <button className="w-full bg-charcoal text-ivory rounded-full py-2.5 text-sm">Save</button>
        {msg && <p className="text-sm text-red-600">{msg}</p>}
      </form>
      <div className="lg:col-span-2 space-y-2">
        {items.map((s: any) => (
          <div key={s.id} className="bg-white rounded-2xl px-5 py-3 shadow-soft flex items-center gap-3 text-sm">
            <div className="flex-1"><b>{s.name}</b> <span className="text-charcoal/50">· {s.parent_section} · #{s.display_order} · {s.is_active ? 'active' : 'hidden'}</span></div>
            <button onClick={() => setForm({ ...s })} className="border rounded-full px-4 py-1 text-xs">Edit</button>
            <button onClick={() => del(s.id)} className="border border-red-300 text-red-600 rounded-full px-4 py-1 text-xs">Delete</button>
          </div>
        ))}
        {!items.length && <p className="text-sm text-charcoal/60">No categories (demo mode). Connect Supabase to manage.</p>}
      </div>

      {queue && (
        <PhotoAdjustModal
          queue={queue}
          defaultAspect={16 / 9}
          heading="Adjust category cover"
          onUpload={uploadAdjusted}
          onClose={closeQueue}
        />
      )}
    </div>
  );
}
