import express from 'express';
import path from 'path';
import fs from 'fs';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProd = process.env.NODE_ENV === 'production';
const port = process.env.PORT || 3001;

const app = express();
app.use(express.json());
app.use(cors());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

if (!isProd) {
  // Development: use Vite's middleware for HMR
  (async () => {
    const vite = await createViteServer({
      server: { middlewareMode: 'ssr' },
      appType: 'custom'
    });

    app.use(vite.middlewares);

    app.use('*', async (req, res) => {
      try {
        const url = req.originalUrl;
        let template = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e);
        console.error(e);
        res.status(500).end(e.message);
      }
    });

    app.listen(port, () => {
      console.log(`Dev server running at http://localhost:${port}`);
    });
  })();
} else {
  // Production: serve the built files from /dist
  app.use(express.static(path.resolve(__dirname, '../dist')));
  app.use('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../dist/index.html'));
  });

  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}
