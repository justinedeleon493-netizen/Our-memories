import { del } from '@vercel/blob';
import { passwordOk, blocked, fail } from './_auth.js';

// Removes something uploaded by mistake (password protected).
export default async function handler(request, response) {
  if (request.method !== 'POST') return response.status(405).json({ error: 'Method not allowed' });
  if (blocked(request)) return response.status(429).json({ error: 'Too many tries' });
  const { url, password } = request.body || {};
  if (!passwordOk(password)) { fail(request); return response.status(401).json({ error: 'Wrong password' }); }
  let u;
  try { u = new URL(url); } catch { return response.status(400).json({ error: 'Bad url' }); }
  if (u.protocol !== 'https:' || !u.hostname.endsWith('.public.blob.vercel-storage.com') || !u.pathname.startsWith('/uploads/')) {
    return response.status(400).json({ error: 'Bad url' });
  }
  try {
    await del(u.toString());
    return response.status(200).json({ ok: true });
  } catch (err) {
    console.error('delete error:', err);
    return response.status(500).json({ error: 'Could not delete' });
  }
}
