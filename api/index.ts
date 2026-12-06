/// <reference types="node" />
import express from 'express';
import { registerAllApiMiddlewares } from '../server/api-middlewares';

export const config = {
  api: {
    bodyParser: false,
  },
};

const app = express();

app.use((req: any, _res: any, next: any) => {
  try {
    const urlObj = new URL(req.url || '/', 'http://localhost');
    const apiPath = urlObj.searchParams.get('__api_path');
    if (apiPath !== null) {
      urlObj.searchParams.delete('__api_path');
      const cleaned = apiPath.replace(/^\/+/, '');
      const qs = urlObj.searchParams.toString();
      req.url = `/api/${cleaned}${qs ? `?${qs}` : ''}`;
    } else if (urlObj.pathname === '/api/index') {
      req.url = '/api/health';
    }
  } catch {}
  next();
});

registerAllApiMiddlewares(app, { isServerless: true });

app.use((req: any, res: any) => {
  res.statusCode = 404;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({ error: 'Not found', path: req.url }));
});

export default function handler(req: any, res: any) {
  return app(req, res);
}
