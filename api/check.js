import { passwordOk, blocked, fail } from './_auth.js';

// Tells the page what is wrong before an upload starts.
export default async function handler(request, response) {
  if (request.method !== 'POST') return response.status(405).json({ error: 'Method not allowed' });
  if (!process.env.UPLOAD_PASSWORD || !process.env.BLOB_READ_WRITE_TOKEN) {
    console.error('Missing UPLOAD_PASSWORD or BLOB_READ_WRITE_TOKEN');
    return response.status(500).json({ error: 'Uploads are not set up yet. Check the Vercel environment variables, then redeploy.' });
  }
  if (blocked(request)) return response.status(429).json({ error: 'Too many tries. Wait a minute.' });
  if (!passwordOk((request.body || {}).password)) { fail(request); return response.status(401).json({ error: 'Wrong password' }); }
  return response.status(200).json({ ok: true });
}
