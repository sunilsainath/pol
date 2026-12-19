'use client';
import { useEffect, useRef, useState } from 'react';
import { Upload, Trash2, Pencil, Image as ImageIcon, Star, X } from 'lucide-react';
import PhotoAdjustModal from '@/components/admin/PhotoAdjustModal';

type Collection = {
  id?: string; title: string; slug: string; description: string;
  cover_image: string; display_order: number; is_active: boolean;
};
type CImage = { id: string; collection_id: string; image_path: string; title: string | null; display_order: number };

const emptyForm: Collection = { title: '', slug: '', description: '', cover_image: '', display_order: 0, is_active: true };

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export default function Manager() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [images, setImages] = useState<CImage[]>([]);
  const [form, setForm] = useState<Collection>(emptyForm);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [msg, setMsg] = useState('');
  const [coverBusy, setCoverBusy] = useState(false);
  const [coverQueue, setCoverQueue] = useState<File[] | null>(null);
  const [photoQueue, setPhotoQueue] = useState<File[] | null>(null);
  const [photoMsg, setPhotoMsg] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const photoInput = useRef<HTMLInputElement>(null);
  const photosPanel = useRef<HTMLDivElement>(null);
  const photoSession = useRef<{ collectionId: string; baseOrder: number; hadCover: boolean; firstUrl: string; skipped: number } | null>(null);

  const loadCollections = async () => {
    const r = await fetch('/api/admin/collections');
    const j = await r.json();
    if (j.data) setCollections(j.data);
  };
  const loadImages = async () => {
    const r = await fetch('/api/admin/collection-images?limit=500');
    const j = await r.json();
    if (j.data) setImages(j.data);
  };
  useEffect(() => { loadCollections(); loadImages(); }, []);

  const uploadFile = async (file: File): Promise<string> => {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('bucket', 'gallery');
    const r = await fetch('/api/admin/upload', { method: 'POST', body: fd });
    const j = await r.json();
    if (!r.ok || !j.url) throw new Error(j.error || `Upload failed: ${file.name}`);
    return j.url as string;
  };

  /* ---------------- cover upload (with crop / position adjust) ---------------- */
  const onCoverPick = (file?: File | null) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) { setMsg('Please choose an image file (JPG, PNG, WebP or AVIF).'); return; }
    setMsg('');
    setCoverQueue([file]);
  };

  const uploadCoverAdjusted = async (f: File) => {
    setCoverBusy(true);
    try {
      const url = await uploadFile(f);
      setForm(prev => ({ ...prev, cover_image: url }));
    } finally { setCoverBusy(false); }
  };

  const closeCoverQueue = (uploaded: number, errors: string[]) => {
    setCoverQueue(null); setCoverBusy(false);
    if (errors.length) setMsg(errors.join(' · '));
  };

  /* ---------------- save collection ---------------- */
  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg('');
    if (!form.title.trim()) { setMsg('Title is required.'); return; }
    const payload = { ...form, slug: form.slug.trim() || slugify(form.title) };
    const r = await fetch('/api/admin/collections', {
      method: form.id ? 'PATCH' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const j = await r.json();
    if (!r.ok) { setMsg(j.error || 'Save failed'); return; }
    setForm(emptyForm);
    setMsg('Saved.');
    loadCollections();
  };

  const edit = (c: Collection) => {
    setForm({ id: c.id, title: c.title, slug: c.slug, description: c.description || '', cover_image: c.cover_image || '', display_order: c.display_order, is_active: c.is_active });
    setMsg('');
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleActive = async (c: Collection) => {
    await fetch('/api/admin/collections', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: c.id, is_active: !c.is_active }) });
    loadCollections();
  };

  const removeCollection = async (c: Collection) => {
    if (!confirm(`Delete “${c.title}” and all of its photos? This cannot be undone.`)) return;
    const r = await fetch('/api/admin/collections?id=' + c.id, { method: 'DELETE' });
    const j = await r.json();
    if (!r.ok) { setMsg(j.error || 'Delete failed'); return; }
    if (selectedId === c.id) setSelectedId(null);
    loadCollections(); loadImages();
  };

  /* ---------------- photos in a collection ---------------- */
  const selected = collections.find(c => c.id === selectedId) || null;
  const selectedImages = images.filter(i => i.collection_id === selectedId).sort((a, b) => a.display_order - b.display_order);

  const openPhotos = (c: Collection) => {
    setSelectedId(c.id || null);
    setPhotoMsg('');
    setTimeout(() => photosPanel.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };

  const MAX_PACK = 5;

  // Start the adjust (crop / pan / zoom) dialog for the chosen pack photos.
  const uploadPhotos = (files: File[]) => {
    if (!selectedId) return;
    const existingCount = images.filter(i => i.collection_id === selectedId).length;
    const remaining = MAX_PACK - existingCount;
    if (remaining <= 0) { setPhotoMsg('This pack already has 5 photos. Remove one before uploading another.'); return; }
    const allImages = files.filter(f => f.type.startsWith('image/'));
    if (!allImages.length) { setPhotoMsg('Please choose image files only.'); return; }
    const list = allImages.slice(0, remaining);
    const skipped = allImages.length - list.length;
    const baseOrder = Math.max(0, ...images.filter(i => i.collection_id === selectedId).map(i => i.display_order), 0) + 1;
    const sel = collections.find(c => c.id === selectedId);
    photoSession.current = { collectionId: selectedId, baseOrder, hadCover: Boolean(sel?.cover_image), firstUrl: '', skipped };
    setPhotoMsg('');
    setPhotoQueue(list);
  };

  // Called by PhotoAdjustModal for each adjusted photo.
  const uploadPhotoAdjusted = async (f: File, original: File, index: number) => {
    const s = photoSession.current;
    if (!s) throw new Error('Upload session expired. Please try again.');
    const url = await uploadFile(f);
    if (!s.firstUrl) s.firstUrl = url;
    const r = await fetch('/api/admin/collection-images', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ collection_id: s.collectionId, image_path: url, title: original.name.replace(/\.[^.]+$/, ''), display_order: s.baseOrder + index }),
    });
    const j = await r.json();
    if (!r.ok) throw new Error(j.error || 'Could not save photo');
  };

  const closePhotoQueue = async (uploaded: number, errors: string[]) => {
    const s = photoSession.current;
    photoSession.current = null;
    setPhotoQueue(null);
    if (photoInput.current) photoInput.current.value = '';
    if (s) {
      if (uploaded > 0) {
        await loadImages();
        // If the collection had no cover yet, use the first uploaded photo.
        if (!s.hadCover && s.firstUrl) {
          await fetch('/api/admin/collections', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: s.collectionId, cover_image: s.firstUrl }) });
          await loadCollections();
        }
      }
      const base = errors.length ? `Uploaded with errors: ${errors.join(' · ')}` : `${uploaded} photo${uploaded === 1 ? '' : 's'} uploaded to the pack.`;
      setPhotoMsg(s.skipped > 0 ? `${base} ${s.skipped} extra image${s.skipped === 1 ? ' was' : 's were'} skipped because a pack holds only 5 photos.` : base);
    } else if (errors.length) {
      setPhotoMsg(`Uploaded with errors: ${errors.join(' · ')}`);
    }
  };

  const patchImage = async (img: CImage, patch: Partial<CImage>) => {
    setImages(prev => prev.map(i => i.id === img.id ? { ...i, ...patch } : i));
    await fetch('/api/admin/collection-images', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: img.id, ...patch }) });
  };

  const deleteImage = async (img: CImage) => {
    if (!confirm('Remove this photo from the collection?')) return;
    await fetch('/api/admin/collection-images?id=' + img.id, { method: 'DELETE' });
    setImages(prev => prev.filter(i => i.id !== img.id));
  };

  const useAsCover = async (img: CImage) => {
    if (!selectedId) return;
    await fetch('/api/admin/collections', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: selectedId, cover_image: img.image_path }) });
    loadCollections();
    setPhotoMsg('Cover updated.');
  };

  const inputCls = 'w-full border border-beige rounded-xl px-3 py-2.5 text-sm outline-none focus:border-mocha bg-ivory/30';

  return (
    <div className="space-y-8">
      {/* Create / edit collection */}
      <form onSubmit={save} className="bg-white rounded-2xl p-4 sm:p-6 shadow-soft space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-serif text-xl sm:text-2xl">{form.id ? 'Edit category' : 'New category'}</h2>
          {form.id && <button type="button" onClick={() => setForm(emptyForm)} className="text-xs border rounded-full px-3 py-1.5 flex items-center gap-1"><X size={13}/> Cancel edit</button>}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-[11px] uppercase tracking-widest text-mocha">Category title *</label>
            <input className={inputCls + ' mt-1'} value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="e.g. Weddings Through Our Lens" />
          </div>
          <div>
            <label className="text-[11px] uppercase tracking-widest text-mocha">Slug (URL)</label>
            <input className={inputCls + ' mt-1'} value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} placeholder={slugify(form.title) || 'auto-generated'} />
          </div>
          <div className="md:col-span-2">
            <label className="text-[11px] uppercase tracking-widest text-mocha">Description</label>
            <textarea rows={2} className={inputCls + ' mt-1'} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Short intro shown on the category photo page" />
          </div>

          <div>
            <label className="text-[11px] uppercase tracking-widest text-mocha">Cover image (upload from device)</label>
            <div className="mt-1 flex items-center gap-3">
              <div className="relative w-20 aspect-[4/5] rounded-xl overflow-hidden bg-ivory border border-beige shrink-0 grid place-items-center">
                {form.cover_image ? <img src={form.cover_image} alt="Cover preview" className="w-full h-full object-cover" /> : <ImageIcon size={22} className="text-mocha/50" />}
              </div>
              <div className="text-xs space-y-2">
                <label className={`inline-flex items-center gap-2 border rounded-full px-4 py-2 cursor-pointer hover:bg-ivory ${coverBusy ? 'opacity-60' : ''}`}>
                  <Upload size={14} /> {coverBusy ? 'Uploading…' : form.cover_image ? 'Replace cover' : 'Upload cover'}
                  <input type="file" accept="image/*" className="hidden" disabled={coverBusy} onChange={e => { const f = e.target.files?.[0]; if (f) onCoverPick(f); e.currentTarget.value = ''; }} />
                </label>
                <p className="text-charcoal/50">Choose a photo, then crop &amp; position it before upload.</p>
                {form.cover_image && <button type="button" onClick={() => setForm({ ...form, cover_image: '' })} className="text-red-600 underline">Remove cover</button>}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 content-start">
            <div>
              <label className="text-[11px] uppercase tracking-widest text-mocha">Display order</label>
              <input type="number" className={inputCls + ' mt-1'} value={form.display_order} onChange={e => setForm({ ...form, display_order: Number(e.target.value) })} />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-widest text-mocha">Visibility</label>
              <label className="flex items-center gap-2 text-sm mt-3"><input type="checkbox" checked={form.is_active} onChange={e => setForm({ ...form, is_active: e.target.checked })} /> Active on homepage</label>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="bg-charcoal text-ivory rounded-full px-7 py-2.5 text-sm hover:bg-mocha transition">{form.id ? 'Update category' : 'Add category'}</button>
          {msg && <span className={`text-sm ${msg === 'Saved.' ? 'text-green-700' : 'text-red-600'}`}>{msg}</span>}
        </div>
      </form>

      {/* Collections list */}
      <div>
        <h2 className="font-serif text-xl sm:text-2xl mb-3">Categories <span className="text-sm font-sans text-charcoal/50">({collections.length})</span></h2>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {collections.map(c => (
            <div key={c.id} className={`bg-white rounded-2xl overflow-hidden shadow-soft border ${selectedId === c.id ? 'border-mocha ring-1 ring-mocha' : 'border-transparent'}`}>
              <div className="relative w-full aspect-[4/5] bg-ivory">
                {c.cover_image ? <img src={c.cover_image} alt={c.title} className="w-full h-full object-cover" loading="lazy" /> : <div className="w-full h-full grid place-items-center text-mocha/40"><ImageIcon size={28} /></div>}
                <span className={`absolute top-2 right-2 text-[10px] uppercase tracking-wider rounded-full px-2.5 py-1 ${c.is_active ? 'bg-white/90 text-charcoal' : 'bg-charcoal/80 text-white'}`}>{c.is_active ? 'Active' : 'Hidden'}</span>
              </div>
              <div className="p-4 text-sm">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium leading-snug">{c.title}</p>
                  <span className="text-[11px] text-charcoal/45 shrink-0">#{c.display_order}</span>
                </div>
                <p className="text-[11px] text-charcoal/45 truncate mt-0.5">/featured/{c.slug}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  <button onClick={() => openPhotos(c)} className="text-xs bg-charcoal text-ivory rounded-full px-3 py-1.5">Manage photos ({images.filter(i => i.collection_id === c.id).length})</button>
                  <button onClick={() => edit(c)} className="text-xs border rounded-full px-3 py-1.5 inline-flex items-center gap-1"><Pencil size={12}/> Edit</button>
                  <button onClick={() => toggleActive(c)} className="text-xs border rounded-full px-3 py-1.5">{c.is_active ? 'Hide' : 'Show'}</button>
                  <button onClick={() => removeCollection(c)} className="text-xs border border-red-300 text-red-600 rounded-full px-3 py-1.5 inline-flex items-center gap-1"><Trash2 size={12}/> Delete</button>
                </div>
              </div>
            </div>
          ))}
          {!collections.length && <p className="text-sm text-charcoal/60 bg-white rounded-2xl p-6">No featured categories yet. Add one above.</p>}
        </div>
      </div>

      {/* Photos manager for the selected collection */}
      {selected && (
        <div ref={photosPanel} className="bg-white rounded-2xl p-4 sm:p-6 shadow-soft scroll-mt-24 border border-mocha/20">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-mocha">Photos in category</p>
              <h2 className="font-serif text-2xl">{selected.title} <span className="font-sans text-sm text-charcoal/50">· {selectedImages.length}/{MAX_PACK} photos in pack</span></h2>
              <p className="text-xs text-charcoal/50 mt-1">A card pack holds up to <b>5 photos</b>. They are dealt in the homepage pop-up pack and listed on <code>/featured/{selected.slug}</code>.</p>
            </div>
            <button onClick={() => setSelectedId(null)} className="text-xs border rounded-full px-3 py-1.5 inline-flex items-center gap-1"><X size={13}/> Close</button>
          </div>

          {/* upload dropzone */}
          <div
            onDragOver={e => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={e => { e.preventDefault(); setDragOver(false); if (photoQueue || selectedImages.length >= MAX_PACK) return; uploadPhotos(Array.from(e.dataTransfer.files || [])); }}
            className={`mt-4 rounded-2xl border-2 border-dashed p-5 text-center transition ${dragOver ? 'border-mocha bg-beige/30' : 'border-beige bg-ivory/30'}`}
          >
            <Upload size={22} className="mx-auto text-mocha" />
            {selectedImages.length >= MAX_PACK ? (
              <p className="text-sm mt-2 text-charcoal/70">Pack is full ({MAX_PACK}/{MAX_PACK}). Remove a photo below to upload a replacement.</p>
            ) : (
              <>
                <p className="text-sm mt-2">Drag &amp; drop photos here, or</p>
                <label className="inline-flex items-center gap-2 mt-2 bg-charcoal text-ivory rounded-full px-5 py-2.5 text-sm cursor-pointer hover:bg-mocha transition">
                  <Upload size={14} /> Choose photos from device
                  <input ref={photoInput} type="file" accept="image/*" multiple className="hidden"
                    onChange={e => { const files = Array.from(e.target.files || []); if (files.length) uploadPhotos(files); e.currentTarget.value = ''; }} />
                </label>
                <p className="text-[11px] text-charcoal/50 mt-2">
                  {MAX_PACK - selectedImages.length} spot{MAX_PACK - selectedImages.length === 1 ? '' : 's'} left in this pack · you can crop, zoom &amp; reposition each photo before it is uploaded
                </p>
              </>
            )}
            {photoMsg && <p className={`text-sm mt-2 ${photoMsg.startsWith('Uploaded with errors') || photoMsg.startsWith('This pack') ? 'text-red-600' : 'text-green-700'}`}>{photoMsg}</p>}
          </div>

          {/* photo grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-5">
            {selectedImages.map(im => (
              <div key={im.id} className="rounded-2xl overflow-hidden border border-beige bg-ivory/30">
                <div className="relative aspect-[4/5] bg-beige/40">
                  <img src={im.image_path} alt={im.title || 'Collection photo'} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-2.5 space-y-2 text-xs">
                  <input
                    className="w-full border border-beige rounded-lg px-2 py-1.5 text-xs bg-white"
                    defaultValue={im.title || ''}
                    placeholder="Caption / title"
                    onBlur={e => { if (e.target.value !== (im.title || '')) patchImage(im, { title: e.target.value }); }}
                  />
                  <div className="flex items-center gap-2">
                    <label className="text-charcoal/50">Order</label>
                    <input
                      type="number"
                      className="w-16 border border-beige rounded-lg px-2 py-1 text-xs bg-white"
                      defaultValue={im.display_order}
                      onBlur={e => { const v = Number(e.target.value); if (!Number.isNaN(v) && v !== im.display_order) patchImage(im, { display_order: v }); }}
                    />
                    <button onClick={() => useAsCover(im)} title="Use as category cover" className="ml-auto inline-flex items-center gap-1 border rounded-full px-2 py-1 hover:bg-white"><Star size={11}/> Cover</button>
                  </div>
                  <button onClick={() => deleteImage(im)} className="w-full inline-flex items-center justify-center gap-1 border border-red-300 text-red-600 rounded-full px-2 py-1.5"><Trash2 size={12}/> Remove photo</button>
                </div>
              </div>
            ))}
          </div>
          {!selectedImages.length && <p className="text-sm text-charcoal/55 mt-5">No photos in this category yet. Upload the first ones above.</p>}
        </div>
      )}

      {coverQueue && (
        <PhotoAdjustModal
          queue={coverQueue}
          defaultAspect={4 / 5}
          lockAspect
          heading="Adjust category cover (4:5)"
          onUpload={uploadCoverAdjusted}
          onClose={closeCoverQueue}
        />
      )}

      {photoQueue && (
        <PhotoAdjustModal
          queue={photoQueue}
          defaultAspect={4 / 5}
          lockAspect
          heading="Adjust pack photo (4:5)"
          onUpload={uploadPhotoAdjusted}
          onClose={closePhotoQueue}
        />
      )}
    </div>
  );
}
