import { createHash, timingSafeEqual } from 'node:crypto';

// Best-effort limiter for wrong passwords. It lives in one server instance's memory,
// so it slows guessing but is not a hard guarantee across instances.
const fails = new Map();
const WINDOW = 60_000, MAX = 8;
const who = req => String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
const recent = (ip, now) => (fails.get(ip) || []).filter(t => now - t < WINDOW);

export function blocked(req) { return recent(who(req), Date.now()).length >= MAX; }
export function fail(req) {
  const now = Date.now(), ip = who(req);
  fails.set(ip, [...recent(ip, now), now]);
  if (fails.size > 500) for (const k of fails.keys()) if (!recent(k, now).length) fails.delete(k);
}

const digest = v => createHash('sha256').update(String(v)).digest();
// Compares fixed-length hashes in constant time.
export function passwordOk(given) {
  const expected = process.env.UPLOAD_PASSWORD;
  return Boolean(expected) && typeof given === 'string' && timingSafeEqual(digest(given), digest(expected));
}
