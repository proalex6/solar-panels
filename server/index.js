import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, message: 'Exulted Eagles API is running.' });
});

app.post('/api/quote', (req, res) => {
  const { name, phone, location, interest, message } = req.body || {};

  if (!name || !phone) {
    return res.status(400).json({ ok: false, message: 'Name and phone number are required.' });
  }

  return res.status(200).json({
    ok: true,
    message: 'Quote request received successfully.',
    data: {
      name,
      phone,
      location,
      interest,
      message,
    },
  });
});

const distDir = path.join(rootDir, 'dist');
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(port, () => {
  console.log(`Exulted Eagles API listening on http://localhost:${port}`);
});
