'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Crop, RotateCcw, ZoomIn, ZoomOut, Check, SkipForward, X, Loader2 } from 'lucide-react';

export type CropAspect = { label: string; ratio: number; width: number; height: number };

export const CROP_ASPECTS: CropAspect[] = [
  { label: '4:5 Portrait', ratio: 4 / 5, width: 1080, height: 1350 },
  { label: '1:1 Square', ratio: 1, width: 1200, height: 1200 },
  { label: '4:3 Classic', ratio: 4 / 3, width: 1440, height: 1080 },
  { label: '16:9 Wide', ratio: 16 / 9, width: 1600, height: 900 },
];

type Props = {
  /** Files to adjust one by one. The dialog stays open until the queue is finished or cancelled. */
  queue: File[];
  /** Default crop ratio (must match one of CROP_ASPECTS ratios), e.g. 4/5 or 16/9. */
  defaultAspect?: number;
  /** Heading shown at the top of the dialog. */
  heading?: string;
  /** When true, the crop shape is fixed to the defaultAspect ratio (no other shapes offered). */
  lockAspect?: boolean;
  /** Called for each confirmed crop. Throw an Error to show a message and keep the photo open. */
  onUpload: (adjusted: File, original: File, index: number) => Promise<void>;
  /** Called when all photos are done or the dialog is cancelled. */
  onClose: (uploaded: number, errors: string[]) => void;
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export default function PhotoAdjustModal({ queue, defaultAspect, heading = 'Adjust photo before upload', lockAspect = false, onUpload, onClose }: Props) {
  const [index, setIndex] = useState(0);
  const current = queue[index];

  const initialAspect = () => CROP_ASPECTS.find(a => Math.abs(a.ratio - (defaultAspect ?? 4 / 5)) < 0.01) || CROP_ASPECTS[0];
  const [aspect, setAspect] = useState<CropAspect>(initialAspect);
  const [src, setSrc] = useState('');
  const [nat, setNat] = useState({ w: 0, h: 0 });
  const [stage, setStage] = useState({ w: 360, h: 450 });
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [loaded, setLoaded] = useState(false);

  const imgRef = useRef<HTMLImageElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ px: number; py: number; ox: number; oy: number } | null>(null);
  const successRef = useRef(0);
  const errorsRef = useRef<string[]>([]);

  /* load the current image into an object URL */
  useEffect(() => {
    if (!current) return;
    const url = URL.createObjectURL(current);
    setSrc(url);
    setNat({ w: 0, h: 0 });
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setError('');
    setLoaded(false);
    setAspect(CROP_ASPECTS.find(a => Math.abs(a.ratio - (defaultAspect ?? 4 / 5)) < 0.01) || CROP_ASPECTS[0]);
    return () => URL.revokeObjectURL(url);
  }, [current, defaultAspect]);

  /* fit the crop stage inside the dialog column, respecting the chosen aspect ratio */
  const measure = useCallback(() => {
    const colW = boxRef.current?.clientWidth || 420;
    const availW = Math.max(180, Math.min(colW, 460));
    let w = availW;
    let h = w / aspect.ratio;
    const maxH = Math.min(window.innerHeight * 0.5, 520);
    if (h > maxH) { h = maxH; w = h * aspect.ratio; }
    setStage({ w: Math.round(w), h: Math.round(h) });
  }, [aspect.ratio]);

  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const baseScale = nat.w > 0 && nat.h > 0 ? Math.max(stage.w / nat.w, stage.h / nat.h) : 1;
  const displayW = nat.w * baseScale * zoom;
  const displayH = nat.h * baseScale * zoom;

  const clampPan = useCallback((p: { x: number; y: number }, z = zoom) => {
    if (!nat.w) return p;
    const bs = Math.max(stage.w / nat.w, stage.h / nat.h);
    const mx = Math.max(0, (nat.w * bs * z - stage.w) / 2);
    const my = Math.max(0, (nat.h * bs * z - stage.h) / 2);
    return { x: clamp(p.x, -mx, mx), y: clamp(p.y, -my, my) };
  }, [nat.w, nat.h, stage.w, stage.h, zoom]);

  const changeZoom = (z: number) => {
    const next = clamp(z, 1, 3);
    setZoom(next);
    setPan(p => clampPan(p, next));
  };

  const changeAspect = (a: CropAspect) => {
    setAspect(a);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const reset = () => { setZoom(1); setPan({ x: 0, y: 0 }); };

  /* pointer drag to reposition */
  const onPointerDown = (e: React.PointerEvent) => {
    if (busy) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = { px: e.clientX, py: e.clientY, ox: pan.x, oy: pan.y };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    setPan(clampPan({ x: d.ox + (e.clientX - d.px), y: d.oy + (e.clientY - d.py) }));
  };
  const onPointerUp = () => { dragRef.current = null; };

  const finish = () => onClose(successRef.current, errorsRef.current);

  const advance = () => {
    if (index + 1 >= queue.length) finish();
    else setIndex(i => i + 1);
  };

  const skip = () => {
    if (busy) return;
    advance();
  };

  const apply = async () => {
    const img = imgRef.current;
    if (!img || !img.complete || !nat.w || busy) return;
    setBusy(true); setError('');
    try {
      const s = baseScale * zoom;
      const sw = stage.w / s;
      const sh = stage.h / s;
      // visible crop rect in natural image pixels
      let sx = nat.w / 2 - (stage.w / 2 + pan.x) / s;
      let sy = nat.h / 2 - (stage.h / 2 + pan.y) / s;
      sx = clamp(sx, 0, Math.max(0, nat.w - sw));
      sy = clamp(sy, 0, Math.max(0, nat.h - sh));

      const canvas = document.createElement('canvas');
      canvas.width = aspect.width;
      canvas.height = aspect.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Your browser could not prepare the image.');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);

      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.9));
      if (!blob) throw new Error('Could not crop this image. Please try another photo.');
      const name = current.name.replace(/\.[^.]+$/, '') + '.jpg';
      const outFile = new File([blob], name, { type: 'image/jpeg' });

      await onUpload(outFile, current, index);
      successRef.current += 1;
      setBusy(false);
      advance();
    } catch (e: any) {
      errorsRef.current.push(`${current.name}: ${e?.message || 'Upload failed'}`);
      setError(e?.message || 'Upload failed. Please try again.');
      setBusy(false);
    }
  };

  if (!current) return null;

  return (
    <div className="fixed inset-0 z-[140] bg-charcoal/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5" role="dialog" aria-modal="true" aria-label={heading}>
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[95svh] flex flex-col">
        {/* header */}
        <div className="flex items-start justify-between gap-3 px-4 sm:px-6 py-4 border-b border-beige">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-mocha">
              <Crop size={15} />
              <span className="text-[10px] uppercase tracking-[0.25em]">{heading}</span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl leading-tight mt-0.5 truncate">{current.name}</h3>
            <p className="text-[11px] text-charcoal/50 mt-0.5">Photo {index + 1} of {queue.length}</p>
          </div>
          <button type="button" onClick={finish} disabled={busy} aria-label="Cancel upload" className="shrink-0 w-9 h-9 rounded-full bg-ivory hover:bg-beige grid place-items-center disabled:opacity-50">
            <X size={17} />
          </button>
        </div>

        {/* body */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 grid md:grid-cols-[minmax(0,1fr)_250px] gap-5 items-start">
          {/* crop stage */}
          <div ref={boxRef} className="w-full flex justify-center">
            <div
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              className="relative overflow-hidden rounded-xl bg-charcoal touch-none cursor-grab active:cursor-grabbing select-none shadow-soft"
              style={{ width: stage.w, height: stage.h }}
            >
              {src && (
                /* eslint-disable-next-line @next/next/no-img-element -- local object URL preview */
                <img
                  ref={imgRef}
                  src={src}
                  alt="Crop preview"
                  draggable={false}
                  onLoad={e => {
                    const im = e.currentTarget;
                    setNat({ w: im.naturalWidth, h: im.naturalHeight });
                    setLoaded(true);
                  }}
                  className="absolute left-1/2 top-1/2 max-w-none pointer-events-none"
                  style={{
                    width: loaded ? displayW : undefined,
                    height: loaded ? displayH : undefined,
                    transform: `translate(-50%, -50%) translate(${pan.x}px, ${pan.y}px)`,
                    opacity: loaded ? 1 : 0,
                  }}
                />
              )}
              {/* rule-of-thirds crop guide */}
              <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
                <div className="absolute inset-0 ring-1 ring-inset ring-white/60 rounded-xl" />
                <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/35" />
                <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/35" />
                <div className="absolute top-1/3 left-0 right-0 h-px bg-white/35" />
                <div className="absolute top-2/3 left-0 right-0 h-px bg-white/35" />
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/45 px-3 py-1 text-[10px] text-white/85 whitespace-nowrap">
                  {loaded ? 'Drag photo to reposition' : 'Loading photo…'}
                </span>
              </div>
            </div>
          </div>

          {/* controls */}
          <div className="space-y-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-mocha mb-2">Crop shape</p>
              {lockAspect ? (
                <div className="rounded-xl bg-charcoal text-ivory px-3 py-2.5 text-xs flex items-center justify-between">
                  <span>{aspect.label}</span>
                  <span className="text-ivory/60 text-[10px] uppercase tracking-wider">Fixed</span>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  {CROP_ASPECTS.map(a => (
                    <button key={a.label} type="button" disabled={busy}
                      onClick={() => changeAspect(a)}
                      className={`rounded-xl border px-2 py-2.5 text-xs transition ${a.ratio === aspect.ratio ? 'bg-charcoal text-ivory border-charcoal' : 'border-beige hover:border-mocha'}`}>
                      {a.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] uppercase tracking-[0.2em] text-mocha">Zoom</p>
                <span className="text-[11px] text-charcoal/50">{Math.round(zoom * 100)}%</span>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => changeZoom(zoom - 0.1)} aria-label="Zoom out" disabled={busy || zoom <= 1}
                  className="w-9 h-9 shrink-0 rounded-full border border-beige grid place-items-center hover:bg-ivory disabled:opacity-40"><ZoomOut size={15} /></button>
                <input
                  type="range" min={1} max={3} step={0.01} value={zoom}
                  onChange={e => changeZoom(Number(e.target.value))}
                  disabled={busy}
                  className="flex-1 accent-[#292522]"
                  aria-label="Zoom"
                />
                <button type="button" onClick={() => changeZoom(zoom + 0.1)} aria-label="Zoom in" disabled={busy || zoom >= 3}
                  className="w-9 h-9 shrink-0 rounded-full border border-beige grid place-items-center hover:bg-ivory disabled:opacity-40"><ZoomIn size={15} /></button>
              </div>
              <button type="button" onClick={reset} disabled={busy}
                className="mt-2 inline-flex items-center gap-1.5 text-xs text-charcoal/60 hover:text-charcoal disabled:opacity-40">
                <RotateCcw size={12} /> Reset position &amp; zoom
              </button>
            </div>

            <div className="rounded-xl bg-ivory/70 p-3 text-[11px] leading-relaxed text-charcoal/65">
              Drag the photo to move it inside the frame and zoom in to crop tighter. Output: <b>{aspect.width} × {aspect.height}px JPEG</b>.
            </div>

            {error && <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">{error}</p>}

            <div className="flex flex-col gap-2">
              <button type="button" onClick={apply} disabled={!loaded || busy}
                className="w-full inline-flex items-center justify-center gap-2 bg-charcoal text-ivory rounded-full px-5 py-3 text-sm hover:bg-mocha transition disabled:opacity-60">
                {busy ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
                {busy ? 'Uploading…' : index + 1 < queue.length ? 'Use Photo & Next' : 'Use Photo & Upload'}
              </button>
              {index + 1 < queue.length && (
                <button type="button" onClick={skip} disabled={busy}
                  className="w-full inline-flex items-center justify-center gap-2 border border-beige rounded-full px-5 py-2.5 text-xs hover:bg-ivory disabled:opacity-50">
                  <SkipForward size={13} /> Skip this photo
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
