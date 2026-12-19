'use client';
import { useEffect, useState } from 'react';
import PhotoAdjustModal from '@/components/admin/PhotoAdjustModal';

interface Slide { id?: string; title: string; subtitle: string; image_path: string; cta_label: string; cta_url: string; display_order: number; is_active: boolean }

export default function Manager() {
  const [items, setItems] = useState<Slide[]>([]);
  const [form, setForm] = useState<Slide>({ title: '', subtitle: '', image_path: '', cta_label: 'Book a Session', cta_url: '/book', display_order: 0, is_active: true });
  const [uploading, setUploading] = useState(false);
  const [queue, setQueue] = useState<File[] | null>(null);
  const [msg, setMsg] = useState('');

  const load = async () => {
    const r = await fetch('/api/admin/carousel'); const j = await r.json();
    if (j.data) setItems(j.data);
  };
  useEffect(() => { load(); }, []);

  const uploadAdjusted = async (f: File) => {
    setUploading(true);
    try {
      const fd = new FormData(); fd.append('file', f); fd.append('bucket', 'carousel');
      const r = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const j = await r.json();
      if (!j.url) throw new Error(j.error || 'Upload failed');
      setForm(s => ({ ...s, image_path: j.url }));
    } finally { setUploading(false); }
  };

  const closeQueue = (uploaded: number, errors: string[]) => {
    setQueue(null);
    if (errors.length) setMsg(errors.join(' · '));
    else if (uploaded) setMsg('');
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg('');
    if (!form.image_path) { setMsg('Upload an image first.'); return; }
    const method = form.id ? 'PATCH' : 'POST';
    const r = await fetch('/api/admin/carousel', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    const j = await r.json();
    if (!r.ok) { setMsg(j.error); return; }
    setForm({ title: '', subtitle: '', image_path: '', cta_label: 'Book a Session', cta_url: '/book', display_order: 0, is_active: true });
    load();
  };

  const toggle = async (it: any) => {
    await fetch('/api/admin/carousel', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: it.id, is_active: !it.is_active }) });
    load();
  };
  const del = async (id: string) => {
    if (!confirm('Delete slide?')) return;
    await fetch('/api/admin/carousel?id=' + id, { method: 'DELETE' }); load();
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <form onSubmit={save} className="bg-white rounded-2xl p-6 shadow-soft space-y-3 h-fit">
        <h2 className="font-serif text-2xl">{form.id ? 'Edit slide' : 'New slide'}</h2>
        <input className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="Image URL or upload below" value={form.image_path} onChange={e => setForm({ ...form, image_path: e.target.value })} />
        <label className="block text-xs text-charcoal/60">Upload slide photo — fixed 4:5 portrait, crop &amp; position before uploading</label>
        <input type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) setQueue([f]); e.currentTarget.value = ''; }} className="text-sm" />
        {uploading && <p className="text-xs">Uploading…</p>}
        {form.image_path && <img src={form.image_path} alt="" className="rounded-xl w-32 aspect-[4/5] object-cover" />}
        <input className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
        <input className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="Subtitle" value={form.subtitle} onChange={e => setForm({ ...form, subtitle: e.target.value })} />
        <div className="grid grid-cols-2 gap-3">
          <input className="border rounded-xl px-3 py-2 text-sm" placeholder="CTA label" value={form.cta_label} onChange={e => setForm({ ...form, cta_label: e.target.value })} />
          <input className="border rounded-xl px-3 py-2 text-sm" placeholder="CTA url" value={form.cta_url} onChange={e => setForm({ ...form, cta_url: e.target.value })} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input type="number" className="border rounded-xl px-3 py-2 text-sm" placeholder="Order" value={form.display_order} onChange={e => setForm({ ...form, display_order: Number(e.target.value) })} />
          <label className="text-sm flex items-center gap-2"><input type="checkbox" checked={form.is_active} onChange={e => setForm({ ...form, is_active: e.target.checked })} /> Active</label>
        </div>
        <button className="w-full bg-charcoal text-ivory rounded-full py-2.5 text-sm">Save Slide</button>
        {msg && <p className="text-sm text-red-600">{msg}</p>}
      </form>
      <div className="lg:col-span-2 space-y-3">
        {items.map((s: any) => (
          <div key={s.id} className="bg-white rounded-2xl p-4 shadow-soft flex flex-col sm:flex-row gap-4 sm:items-center">
            <img src={s.image_path} alt="" className="w-28 aspect-[4/5] object-cover rounded-xl shrink-0" />
            <div className="flex-1 text-sm">
              <p className="font-medium">{s.title || '(untitled)'} <span className="text-charcoal/50">· order {s.display_order} · {s.is_active ? 'active' : 'hidden'}</span></p>
              <p className="text-charcoal/60">{s.subtitle}</p>
            </div>
            <div className="flex sm:flex-col gap-2 flex-wrap">
              <button onClick={() => setForm({ ...s })} className="text-xs border rounded-full px-4 py-1.5">Edit</button>
              <button onClick={() => toggle(s)} className="text-xs border rounded-full px-4 py-1.5">{s.is_active ? 'Hide' : 'Show'}</button>
              <button onClick={() => del(s.id)} className="text-xs border border-red-300 text-red-600 rounded-full px-4 py-1.5">Delete</button>
            </div>
          </div>
        ))}
        {!items.length && <p className="text-sm text-charcoal/60 bg-white rounded-2xl p-6">No slides yet (or demo mode — connect Supabase). Homepage shows curated defaults meanwhile.</p>}
      </div>

      {queue && (
        <PhotoAdjustModal
          queue={queue}
          defaultAspect={4 / 5}
          lockAspect
          heading="Adjust carousel slide (4:5)"
          onUpload={uploadAdjusted}
          onClose={closeQueue}
        />
      )}
    </div>
  );
}
