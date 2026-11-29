import type { IncomingMessage, ServerResponse } from 'http';
import { app } from './server-app.ts';

export default function handler(
  req: IncomingMessage & { url?: string; originalUrl?: string },
  res: ServerResponse
) {
  try {
    if (req.url && !req.url.startsWith('/api')) {
      req.url = `/api${req.url.startsWith('/') ? '' : '/'}${req.url}`;
    }
    return app(req as any, res as any);
  } catch (error) {
    console.error('[vercel-handler] Unhandled invocation error:', error);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(
      JSON.stringify({
        error: error instanceof Error ? error.message : 'Internal server error',
      })
    );
  }
}
