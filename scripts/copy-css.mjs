import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
fs.mkdirSync(distDir, { recursive: true });
for (const file of ['tokens.css', 'compat.css', 'reset.css']) {
  fs.copyFileSync(path.resolve('src/styles', file), path.join(distDir, file));
}
