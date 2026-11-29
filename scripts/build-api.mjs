import { build } from 'esbuild';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

await build({
  entryPoints: [path.join(rootDir, 'src', 'vercel-entry.ts')],
  outfile: path.join(rootDir, 'api', 'index.js'),
  bundle: true,
  platform: 'node',
  target: 'node20',
  format: 'esm',
  packages: 'external',
  sourcemap: false,
  banner: {
    js: '// Auto-generated Vercel Serverless Function bundle from src/vercel-entry.ts',
  },
});

console.log('Successfully built Vercel serverless API bundle at api/index.js');
