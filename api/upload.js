import { handleUpload } from '@vercel/blob/client';

// Browser uploads files straight to Vercel Blob. This route only hands out
// short-lived upload tokens, and only to people who know the password.
export default async function handler(request, response) {
  if (request.method !== 'POST') return response.status(405).json({ error: 'Method not allowed' });

  try {
    const json = await handleUpload({
      body: request.body,
      request,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        const expected = process.env.UPLOAD_PASSWORD;
        if (!expected || clientPayload !== expected) throw new Error('Wrong password');
        if (!pathname.startsWith('uploads/')) throw new Error('Bad path');
        return {
          allowedContentTypes: ['image/*', 'video/*'],
          maximumSizeInBytes: 500 * 1024 * 1024,
          addRandomSuffix: true
        };
      },
      onUploadCompleted: async () => {}
    });
    return response.status(200).json(json);
  } catch (err) {
    console.error('upload token error:', err);
    return response.status(400).json({ error: err.message });
  }
}
