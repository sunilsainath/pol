export function isEmail(v: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
export function isPhone(v: string) { return /^[+\d][\d\s-]{6,16}$/.test(v.trim()); }
export function sanitize(s: string) { return s.replace(/<[^>]*>/g, '').trim().slice(0, 5000); }
