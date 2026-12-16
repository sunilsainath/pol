// Simple in-memory rate limiter (per-instance). For production multi-instance, use Redis/Upstash.
const hits = new Map<string, { count: number; reset: number }>();
export function rateLimit(key: string, limit = 8, windowMs = 60_000): boolean {
  const now = Date.now();
  const rec = hits.get(key);
  if (!rec || now > rec.reset) { hits.set(key, { count: 1, reset: now + windowMs }); return true; }
  rec.count += 1;
  return rec.count <= limit;
}
