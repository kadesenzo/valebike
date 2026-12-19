import express from 'express';
import { createApiRouter } from './_router.js';

const app = express();

app.use((req, _res, next) => {
  const rawPath = req.query?.__path;
  if (typeof rawPath === 'string' && rawPath.length > 0) {
    const targetPath = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(req.query)) {
      if (key === '__path') continue;
      if (Array.isArray(value)) {
        for (const item of value) params.append(key, String(item));
      } else if (value !== undefined) {
        params.append(key, String(value));
      }
    }
    const qs = params.toString();
    req.url = qs ? `${targetPath}?${qs}` : targetPath;
  }
  next();
});

const apiRouter = createApiRouter();
app.use('/api', apiRouter);
app.use('/', apiRouter);

export default function handler(req, res) {
  return app(req, res);
}
