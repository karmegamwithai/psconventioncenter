import express from 'express';
import fs from 'fs';
import path from 'path';
import { app } from './src/server-app.ts';

const PORT = Number(process.env.PORT) || 3000;

async function startStandaloneServer() {
  const distPath = path.join(process.cwd(), 'dist');
  const distIndexPath = path.join(distPath, 'index.html');
  const isProduction =
    process.env.NODE_ENV !== 'development' && fs.existsSync(distIndexPath);

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(distIndexPath);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Padmasena Convention Center server running on http://localhost:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startStandaloneServer();
}

export { app };
export default app;
