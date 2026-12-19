'use client';
import { useEffect, useState } from 'react';
import PhotoAdjustModal from '@/components/admin/PhotoAdjustModal';

export default function Manager() {
  const [items, setItems] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [section, setSection] = useState('all');
  const [form, setForm] = useState({ title: '', section: 'events', service_id: '', is_featured: false, is_published: true, display_order: 0 });
  const [files, setFiles] = useState<File[]>([]);
  const [details, setDetails] = useState<{ client_name: string; client_testimonial: string }[]>([]);
  const [queue, setQueue] = useState<File[] | null>(null);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const [g, s] = await Promise.all([fetch('/api/admin/gallery').then(r => r.json()), fetch('/api/admin/services').then(r => r.json())]);
    if (g.data) setItems(g.data);
    if (s.data) setServices(s.data);
  };
  useEffect(() => { load(); }, []);

  const uploadOne = async (f: File) => {
    const fd = new FormData(); fd.append('file', f); fd.append('bucket', 'gallery');
    const r = await fetch('/api/admin/upload', { method: 'POST', body: fd });
    return r.json();
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg('');
    if (!files.length) { setMsg('Choose at least one image.'); return; }
    setBusy(true);
    setQueue([...files]);
  };

  const updateDetail = (i: number, field: 'client_name' | 'client_testimonial', value: string) => {
    setDetails(prev => prev.map((d, idx) => idx === i ? { ...d, [field]: value } : d));
  };

  const uploadAdjusted = async (f: File, original: File, index: number) => {
    const u = await uploadOne(f);
    if (!u.url) throw new Error(u.error || 'Upload failed');
    const info = details[index] || { client_name: '', client_testimonial: '' };
    const r = await fetch('/api/admin/gallery', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: form.title || original.name.replace(/\.[^.]+$/, ''),
        image_path: u.url, section: form.section, service_id: form.service_id || null,
        is_featured: form.is_featured, is_published: form.is_published, display_order: form.display_order,
        client_name: info.client_name.trim() || null,
        client_testimonial: info.client_testimonial.trim() || null,
      }) });
    const j = await r.json();
    if (!r.ok) throw new Error(j.error || 'Could not save photo');
  };

  const closeQueue = (uploaded: number, errors: string[]) => {
    setQueue(null); setBusy(false); setFiles([]); setDetails([]);
    if (uploaded > 0) { load(); setForm(f => ({ ...f, title: '' })); }
    setMsg(errors.length ? `Uploaded ${uploaded} photo(s). Errors: ${errors.join(' · ')}` : uploaded > 0 ? `${uploaded} photo(s) uploaded and published.` : '');
  };

  const togglePub = async (it: any, field: string) => {
    await fetch('/api/admin/gallery', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: it.id, [field]: !it[field] }) });
    load();
  };
  const del = async (id: string) => { if (!confirm('Delete photo?')) return; await fetch('/api/admin/gallery?id=' + id, { method: 'DELETE' }); load(); };

  const filtered = items.filter(i =>
    (section === 'all' || i.section === section) &&
    (!search || (i.title || '').toLowerCase().includes(search.toLowerCase())));

  return (
    <div className="space-y-5">
      <form onSubmit={submit} className="bg-white rounded-2xl p-6 shadow-soft grid md:grid-cols-4 gap-3 items-end">
        <div className="md:col-span-2"><label className="text-xs">Images — choose photos, then crop &amp; position each one before upload</label>
          <input type="file" multiple accept="image/*" onChange={e => { const list = Array.from(e.target.files || []); setFiles(list); setDetails(list.map(() => ({ client_name: '', client_testimonial: '' }))); }} className="block mt-1 text-sm" />
          {files.length > 0 && <p className="text-[11px] text-charcoal/50 mt-1">{files.length} photo(s) ready — click “Adjust & Upload” to crop and align each photo.</p>}</div>

        {files.length > 0 && (
          <div className="md:col-span-4 space-y-2 rounded-2xl border border-beige bg-ivory/30 p-3 sm:p-4">
            <p className="text-xs text-charcoal/65 font-medium">Client details for each photo <span className="font-normal text-charcoal/45">— shown as a note beside the photo when a visitor clicks it in the gallery</span></p>
            {files.map((f, i) => (
              <div key={i} className="grid gap-2 sm:grid-cols-[170px_1fr_2fr] items-start rounded-xl bg-white border border-beige p-2.5">
                <p className="text-xs font-medium text-charcoal/70 pt-2 break-all sm:truncate" title={f.name}>Photo {i + 1} · {f.name}</p>
                <input
                  className="w-full border border-beige rounded-lg px-2.5 py-2 text-sm bg-white outline-none focus:border-mocha"
                  placeholder="Client name"
                  value={details[i]?.client_name || ''}
                  onChange={e => updateDetail(i, 'client_name', e.target.value)}
                />
                <textarea
                  rows={2}
                  className="w-full border border-beige rounded-lg px-2.5 py-2 text-sm bg-white outline-none focus:border-mocha"
                  placeholder="Client testimonial for this photo (e.g. “They captured our day exactly as it felt.”)"
                  value={details[i]?.client_testimonial || ''}
                  onChange={e => updateDetail(i, 'client_testimonial', e.target.value)}
                />
              </div>
            ))}
          </div>
        )}
        <div><label className="text-xs">Title</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="w-full border rounded-xl px-3 py-2 text-sm" placeholder="Shoot title" /></div>
        <div><label className="text-xs">Section</label>
          <select value={form.section} onChange={e => setForm({ ...form, section: e.target.value })} className="w-full border rounded-xl px-3 py-2 text-sm">
            <option value="events">Events</option><option value="kids">Kids</option></select></div>
        <div><label className="text-xs">Category</label>
          <select value={form.service_id} onChange={e => setForm({ ...form, service_id: e.target.value })} className="w-full border rounded-xl px-3 py-2 text-sm">
            <option value="">—</option>{services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
        <div><label className="text-xs">Order</label><input type="number" value={form.display_order} onChange={e => setForm({ ...form, display_order: Number(e.target.value) })} className="w-full border rounded-xl px-3 py-2 text-sm" /></div>
        <label className="text-sm flex gap-2 items-center"><input type="checkbox" checked={form.is_featured} onChange={e => setForm({ ...form, is_featured: e.target.checked })} /> Featured (homepage)</label>
        <button disabled={busy} className="bg-charcoal text-ivory rounded-full py-2.5 text-sm md:col-span-1">{busy ? 'Uploading…' : 'Adjust & Upload'}</button>
        {msg && <p className="text-sm md:col-span-4">{msg}</p>}
      </form>

      <div className="flex gap-2 flex-wrap">
        <input placeholder="Search…" value={search} onChange={e => setSearch(e.target.value)} className="border rounded-full px-4 py-2 text-sm" />
        {['all', 'events', 'kids'].map(s => <button key={s} onClick={() => setSection(s)} className={`px-4 py-2 rounded-full text-sm border ${section === s ? 'bg-charcoal text-ivory' : ''}`}>{s}</button>)}
        <span className="text-xs text-charcoal/50 self-center ml-auto">{filtered.length} photos</span>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(it => (
          <div key={it.id} className="bg-white rounded-2xl overflow-hidden shadow-soft">
            <img src={it.image_path} alt="" className="w-full aspect-[4/5] object-cover" loading="lazy" />
            <div className="p-4 text-sm">
              <p className="font-medium truncate">{it.title || '(untitled)'} <span className="text-charcoal/50">· {it.section}</span></p>
              {(it.client_name || it.client_testimonial) && (
                <p className="text-[11px] text-mocha mt-1 truncate" title={it.client_testimonial || ''}>
                  Client note{it.client_name ? `: ${it.client_name}` : ''}{it.client_testimonial ? ` — “${it.client_testimonial}”` : ''}
                </p>
              )}
              <div className="flex gap-2 mt-3 flex-wrap">
                <button onClick={() => togglePub(it, 'is_published')} className="text-xs border rounded-full px-3 py-1">{it.is_published ? 'Unpublish' : 'Publish'}</button>
                <button onClick={() => togglePub(it, 'is_featured')} className="text-xs border rounded-full px-3 py-1">{it.is_featured ? 'Unfeature' : 'Feature'}</button>
                <button onClick={() => del(it.id)} className="text-xs border border-red-300 text-red-600 rounded-full px-3 py-1">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {!filtered.length && <p className="text-sm text-charcoal/60">No photos found (demo mode shows notice — connect Supabase for live management).</p>}

      {queue && (
        <PhotoAdjustModal
          queue={queue}
          defaultAspect={4 / 5}
          heading="Adjust gallery photo"
          onUpload={uploadAdjusted}
          onClose={closeQueue}
        />
      )}
    </div>
  );
}
