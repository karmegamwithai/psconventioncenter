import { build } from 'esbuild';
import fs from 'fs';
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

// Remove only non-entrypoint source maps to keep deployment size compact without breaking package resolution
const unusedPaths = [
  'node_modules/@dimforge',
];

for (const rel of unusedPaths) {
  const fullPath = path.join(rootDir, rel);
  try {
    fs.rmSync(fullPath, { recursive: true, force: true });
  } catch {
    // Ignore if already removed
  }
}

function removeSourceMaps(dir) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      removeSourceMaps(full);
    } else if (entry.isFile() && entry.name.endsWith('.map')) {
      try {
        fs.unlinkSync(full);
      } catch {
        // Ignore
      }
    }
  }
}

removeSourceMaps(path.join(rootDir, 'node_modules'));

console.log('Successfully built Vercel serverless API bundle at api/index.js and optimized node_modules');
