// Tells the page exactly what is wrong before an upload starts.
export default async function handler(request, response) {
  if (request.method !== 'POST') return response.status(405).json({ error: 'Method not allowed' });
  const { password } = request.body || {};
  if (!process.env.UPLOAD_PASSWORD) {
    return response.status(500).json({ error: 'UPLOAD_PASSWORD is not set on the server (add it in Vercel, then redeploy)' });
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return response.status(500).json({ error: 'BLOB_READ_WRITE_TOKEN is missing on the server (add it in Vercel, then redeploy)' });
  }
  if (password !== process.env.UPLOAD_PASSWORD) {
    return response.status(401).json({ error: 'Wrong password' });
  }
  return response.status(200).json({ ok: true });
}
