import { build } from 'esbuild';
import { readFileSync } from 'node:fs';

const license = readFileSync('node_modules/three/LICENSE', 'utf8');
await build({
  entryPoints: ['viewer.js'],
  outfile: '../../portfolio-source/assets/cad-viewer.js',
  format: 'esm',
  bundle: true,
  minify: true,
  banner: { js: '/* Three.js\n' + license + '\n*/' },
});
