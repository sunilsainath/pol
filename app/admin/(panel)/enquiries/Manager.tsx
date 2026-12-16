'use client';
import { useEffect, useRef, useState } from 'react';

export default function Manager() {
  const [items, setItems] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [selected, setSelected] = useState<any>(null);
  const [note, setNote] = useState('');
  const [notes, setNotes] = useState<any[]>([]);
  const detailRef = useRef<HTMLDivElement>(null);

  const openEnquiry = (i: any) => {
    setSelected(i);
    loadNotes(i.id);
    // On phones/tablets the detail panel sits below the list — bring it into view.
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches) {
      setTimeout(() => detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
    }
  };

  const load = async () => {
    const q = new URLSearchParams(); if (search) q.set('search', search); if (status) q.set('status', status);
    const r = await fetch('/api/admin/enquiries?' + q.toString()); const j = await r.json();
    if (j.data) setItems(j.data);
  };
  useEffect(() => { const t = setTimeout(load, 300); return () => clearTimeout(t); });
  useEffect(() => { load(); }, []);

  const update = async (id: string, patch: any) => {
    await fetch('/api/admin/enquiries', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, ...patch }) });
    load(); setSelected((s: any) => s ? { ...s, ...patch } : s);
  };
  const loadNotes = async (id: string) => {
    const r = await fetch('/api/admin/notes'); const j = await r.json();
    setNotes((j.data || []).filter((n: any) => n.enquiry_id === id));
  };
  const addNote = async () => {
    if (!note.trim() || !selected) return;
    await fetch('/api/admin/notes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ enquiry_id: selected.id, note }) });
    setNote(''); loadNotes(selected.id);
  };
  const csv = () => {
    const rows = [['name', 'phone', 'email', 'status', 'date', 'message'], ...items.map(i => [i.full_name, i.phone, i.email, i.status, i.created_at, (i.message || '').replace(/\n/g, ' ')])];
    const blob = new Blob([rows.map(r => r.map(c => `"${String(c || '').replace(/"/g, '""')}"`).join(',')).join('\n')], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'enquiries.csv'; a.click();
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-2">
        <div className="flex gap-2 flex-wrap">
          <input placeholder="Search name/phone/email" value={search} onChange={e => setSearch(e.target.value)} className="border rounded-full px-4 py-2 text-sm flex-1 min-w-[200px]" />
          <select value={status} onChange={e => setStatus(e.target.value)} className="border rounded-full px-4 py-2 text-sm">
            <option value="">All statuses</option>{['new', 'contacted', 'follow-up', 'confirmed', 'closed'].map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <button onClick={csv} className="border rounded-full px-4 py-2 text-sm">Export CSV</button>
        </div>
        {items.map(i => (
          <button key={i.id} onClick={() => openEnquiry(i)} className={`w-full text-left bg-white rounded-2xl p-4 shadow-soft text-sm ${selected?.id === i.id ? 'ring-2 ring-mocha' : ''}`}>
            <div className="flex justify-between"><b>{i.full_name}</b><span className="text-xs bg-beige/60 rounded-full px-3 py-1">{i.status}</span></div>
            <p className="text-charcoal/60">{i.phone} · {i.email}</p>
          </button>
        ))}
        {!items.length && <p className="text-sm text-charcoal/60">No enquiries found (demo mode without Supabase shows empty).</p>}
      </div>
      <div ref={detailRef} className="bg-white rounded-2xl p-5 sm:p-6 shadow-soft h-fit text-sm space-y-3 scroll-mt-36 lg:sticky lg:top-6">
        {!selected ? <p className="text-charcoal/60">Select an enquiry to view details.</p> : (
          <>
            <h2 className="font-serif text-2xl">{selected.full_name}</h2>
            <p>{selected.phone} · {selected.email}</p>
            <p className="text-charcoal/70">{selected.location} · {selected.event_date} · {selected.estimated_budget}</p>
            <p className="bg-ivory rounded-xl p-3">{selected.message || '—'}</p>
            <label className="block text-xs">Status</label>
            <select value={selected.status} onChange={e => update(selected.id, { status: e.target.value })} className="w-full border rounded-xl px-3 py-2">
              {['new', 'contacted', 'follow-up', 'confirmed', 'closed'].map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <a target="_blank" href={`https://wa.me/${String(selected.phone).replace(/[^0-9]/g, '')}`} className="block text-center bg-[#25D366] text-white rounded-full py-2.5">Open WhatsApp</a>
            <div className="pt-2 border-t">
              <p className="font-medium mb-2">Internal notes</p>
              {notes.map(n => <p key={n.id} className="bg-ivory rounded-xl p-2.5 mb-2 text-xs">{n.note}</p>)}
              <div className="flex gap-2"><input value={note} onChange={e => setNote(e.target.value)} placeholder="Add note…" className="flex-1 border rounded-xl px-3 py-2 text-sm" />
              <button onClick={addNote} className="bg-charcoal text-ivory rounded-full px-4 text-sm">Add</button></div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
