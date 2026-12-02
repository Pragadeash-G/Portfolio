import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { processContactSubmission } from './contactHandler.js';

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
  const hasFormspree = Boolean(
    process.env.FORMSPREE_ENDPOINT || process.env.VITE_FORMSPREE_ENDPOINT
  );
  const hasSmtp = Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);

  res.json({
    ok: true,
    configured: hasFormspree || hasSmtp,
    provider: hasFormspree ? 'formspree' : hasSmtp ? 'smtp' : 'none',
  });
});

app.post('/api/contact', async (req, res) => {
  try {
    const result = await processContactSubmission(req.body);
    res.status(result.status).json(result.payload);
  } catch (err) {
    console.error('Contact API error:', err);
    res.status(500).json({
      ok: false,
      error: 'Server error while sending message. Please verify your email credentials.',
    });
  }
});

app.listen(PORT, () => {
  console.log(`Portfolio Contact Backend running on http://localhost:${PORT}`);
});
