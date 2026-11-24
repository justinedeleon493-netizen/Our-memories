import { del } from '@vercel/blob';

// Lets you remove something you uploaded by mistake (password protected).
export default async function handler(request, response) {
  if (request.method !== 'POST') return response.status(405).json({ error: 'Method not allowed' });
  const { url, password } = request.body || {};
  const expected = process.env.UPLOAD_PASSWORD;
  if (!expected || password !== expected) return response.status(401).json({ error: 'Wrong password' });
  if (typeof url !== 'string' || !url.includes('.public.blob.vercel-storage.com/uploads/')) {
    return response.status(400).json({ error: 'Bad url' });
  }
  try {
    await del(url);
    return response.status(200).json({ ok: true });
  } catch (err) {
    return response.status(500).json({ error: err.message });
  }
}
