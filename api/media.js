import { list } from '@vercel/blob';

// Returns every uploaded photo/video so the page can show them.
export default async function handler(request, response) {
  try {
    const items = [];
    let cursor;
    do {
      const page = await list({ prefix: 'uploads/', limit: 1000, cursor });
      for (const b of page.blobs) {
        // file names look like: uploads/1732360000000-960x627.jpg
        const m = b.pathname.match(/^uploads\/\d+-(\d+)x(\d+)/);
        items.push({
          url: b.url,
          type: (b.contentType || '').startsWith('video/') || /\.(mp4|mov|webm|m4v)$/i.test(b.pathname) ? 'video' : 'photo',
          w: m ? +m[1] : 0,
          h: m ? +m[2] : 0,
          at: new Date(b.uploadedAt).getTime()
        });
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);

    items.sort((a, b) => b.at - a.at);
    response.setHeader('Cache-Control', 'no-store');
    return response.status(200).json(items);
  } catch (err) {
    console.error('list error:', err);
    return response.status(500).json({ error: 'Could not load memories' });
  }
}
