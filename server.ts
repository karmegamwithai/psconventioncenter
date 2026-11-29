import express from 'express';
import path from 'path';
import { app } from './src/server-app.ts';

const PORT = 3000;

async function startStandaloneServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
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
