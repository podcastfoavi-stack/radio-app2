/// <reference types="node" />
import { registerAllApiMiddlewares } from './api-middlewares';

export const config = {
  api: {
    bodyParser: false,
  },
};

type MiddlewareFn = (req: any, res: any, next: (err?: any) => void) => any;

const stack: MiddlewareFn[] = [];
const middlewareHost = {
  use(fn: MiddlewareFn) {
    stack.push(fn);
  },
};

middlewareHost.use((req: any, _res: any, next: any) => {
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

middlewareHost.use((req: any, res: any, next: any) => {
  if (req.url && req.url.split('?')[0] === '/api/health') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.end(JSON.stringify({ ok: true, runtime: 'vercel-esm', now: Date.now() }));
    return;
  }
  next();
});

registerAllApiMiddlewares(middlewareHost, { isServerless: true });

middlewareHost.use((req: any, res: any) => {
  if (!res.writableEnded) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'Not found', path: req.url }));
  }
});

export default async function handler(req: any, res: any): Promise<void> {
  let idx = 0;
  const runNext = async (err?: any): Promise<void> => {
    if (err) {
      if (!res.writableEnded) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ error: 'Internal server error' }));
      }
      return;
    }
    if (res.writableEnded || idx >= stack.length) return;
    const fn = stack[idx++];
    let nextCalled = false;
    await new Promise<void>((resolve) => {
      const finish = () => resolve();
      if (!res.writableEnded && typeof res.once === 'function') {
        res.once('finish', finish);
        res.once('close', finish);
      }
      const next = (nextErr?: any) => {
        if (nextCalled) return;
        nextCalled = true;
        if (typeof res.off === 'function') {
          res.off('finish', finish);
          res.off('close', finish);
        }
        void runNext(nextErr).then(resolve, resolve);
      };
      try {
        const ret = fn(req, res, next);
        if (ret && typeof ret.then === 'function') {
          ret.then(() => {
            if (!nextCalled && res.writableEnded) resolve();
          }, (e: any) => {
            if (!nextCalled) next(e);
            else resolve();
          });
        } else if (!nextCalled && res.writableEnded) {
          resolve();
        }
      } catch (syncErr) {
        if (!nextCalled) next(syncErr);
        else resolve();
      }
    });
  };
  await runNext();
}
