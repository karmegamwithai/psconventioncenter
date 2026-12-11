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

// Strip unused UMD/CJS/Cordova/ReactNative bundles and source maps from node_modules to keep build size minimal
const unusedPaths = [
  'node_modules/lucide-react/dist/umd',
  'node_modules/lucide-react/dist/cjs',
  'node_modules/lucide-react/dist/lucide-react.suffixed.d.ts',
  'node_modules/lucide-react/dist/lucide-react.prefixed.d.ts',
  'node_modules/lucide-react/dynamicIconImports.d.ts',
  'node_modules/lucide-react/dynamic.d.ts',
  'node_modules/three/src',
  'node_modules/@dimforge',
  'node_modules/@firebase/auth/dist/cordova',
  'node_modules/@firebase/auth/dist/rn',
  'node_modules/@firebase/auth/dist/web-extension-cjs',
  'node_modules/@firebase/auth/dist/web-extension-esm',
  'node_modules/@firebase/auth/dist/browser-cjs',
  'node_modules/@firebase/auth/dist/node',
  'node_modules/@firebase/auth/dist/node-esm',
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
