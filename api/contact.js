import { processContactSubmission } from '../server/contactHandler.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  }

  try {
    const result = await processContactSubmission(req.body);
    return res.status(result.status).json(result.payload);
  } catch (err) {
    console.error('Vercel contact handler error:', err);
    return res.status(500).json({
      ok: false,
      error: 'Server error while sending message.',
    });
  }
}
