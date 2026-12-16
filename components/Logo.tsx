'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Camera } from 'lucide-react';

// Shows /public/logo.png exactly as uploaded; falls back to monogram if missing.
export default function Logo({ brand, size = 40 }: { brand: string; size?: number }) {
  const [missing, setMissing] = useState(false);
  if (missing) {
    return (
      <span className="flex items-center gap-2">
        <span className="rounded-full bg-charcoal text-ivory grid place-items-center" style={{ width: size, height: size }}>
          <Camera size={size * 0.45} />
        </span>
        <span className="font-serif text-xl tracking-wide">{brand}</span>
      </span>
    );
  }
  return (
    <span className="flex items-center gap-2">
      <Image src="/logo.png" alt={brand} width={size} height={size} className="rounded-full object-cover" style={{ width: size, height: size }} onError={() => setMissing(true)} />
      <span className="font-serif text-xl tracking-wide">{brand}</span>
    </span>
  );
}
