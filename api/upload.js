import { handleUpload } from '@vercel/blob/client';
import { passwordOk, blocked, fail } from './_auth.js';

const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif', 'image/heic', 'image/heif',
  'video/mp4', 'video/quicktime', 'video/webm'];

// The browser uploads straight to Vercel Blob. This route only hands out short-lived
// upload tokens, and only to people who know the password.
export default async function handler(request, response) {
  if (request.method !== 'POST') return response.status(405).json({ error: 'Method not allowed' });
  try {
    const json = await handleUpload({
      body: request.body,
      request,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        if (blocked(request)) throw new Error('Too many tries');
        if (!passwordOk(clientPayload)) { fail(request); throw new Error('Wrong password'); }
        if (!/^uploads\/\d+-\d+x\d+\.[a-z0-9]{1,5}$/.test(pathname)) throw new Error('Bad path');
        return { allowedContentTypes: TYPES, maximumSizeInBytes: 500 * 1024 * 1024, addRandomSuffix: true };
      },
      onUploadCompleted: async () => {}
    });
    return response.status(200).json(json);
  } catch (err) {
    console.error('upload token error:', err);
    const known = ['Wrong password', 'Too many tries', 'Bad path'].includes(err.message);
    return response.status(known ? 400 : 500).json({ error: known ? err.message : 'Upload failed' });
  }
}
