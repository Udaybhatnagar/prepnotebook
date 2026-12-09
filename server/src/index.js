import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { router } from './routes.js';
import { authRouter, loadUser } from './auth.js';
import { adminRouter } from './admin.js';
import { track } from './track.js';
import { premiumRouter } from './premium.js';
import { oaRouter } from './oa.js';

const app = express();
app.disable('x-powered-by');
app.use('/api/admin/content', express.json({ limit: '1mb' }));
// Resume PDFs arrive as base64 JSON (max 2 MB file); only this route accepts a large body.
app.use('/api/premium/resume', express.json({ limit: '3mb' }));
app.use(express.json({ limit: '100kb' }));
app.set('trust proxy', 1);

// Only needed if the React app is served from a different origin than the API.
const allowedOrigin = process.env.CLIENT_ORIGIN;
if (allowedOrigin) {
  app.use((req, res, next) => {
    if (req.get('Origin') !== allowedOrigin) return next();
    res.vary('Origin');
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET,PUT,POST,PATCH,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
  });
}

app.use('/api', (req, res, next) => {
  if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(req.method)) {
    const origin = req.get('Origin');
    const siteOrigin = `${req.protocol}://${req.get('Host')}`;
    if (!origin || (origin !== siteOrigin && origin !== allowedOrigin)) {
      return res.status(403).json({ error: 'Request origin is not allowed.' });
    }
  }
  next();
});
app.use('/api', loadUser);
app.post('/api/track', track);
app.use('/api/auth', authRouter);
app.use('/api/admin', adminRouter);
app.use('/api/premium', premiumRouter);
app.use('/api/oa', oaRouter);
app.use('/api', router);
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

// In production, serve the built React app (client/dist) from the same server.
const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(here, '../../client/dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^(?!\/api).*/, (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (!err.expose) console.error(err);
  if (err.type === 'entity.too.large') return res.status(413).json({ error: 'That upload is too big. PDFs can be up to 2 MB.' });
  res.status(err.status || 500).json({ error: err.expose ? err.message : 'Something went wrong on the server', field: err.field, code: err.expose ? err.code : undefined });
});

const port = Number(process.env.PORT) || 5000;
app.listen(port, () => console.log(`PrepNotebook API running on http://localhost:${port}`));
