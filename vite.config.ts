import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/** After each build, writes sw.js with the exact list of files to keep for offline use. */
function offline(): Plugin {
  let out = 'dist';
  return {
    name: 'wilddex-offline',
    apply: 'build',
    configResolved(c) { out = join(c.root, c.build.outDir); },
    closeBundle() {
      const files = readdirSync(out, { recursive: true, withFileTypes: true })
        .filter((f) => f.isFile() && f.name !== 'sw.js')
        .map((f) => relative(out, join(f.parentPath, f.name)).replaceAll('\\', '/')).sort();
      const hash = createHash('sha256');
      for (const f of files) hash.update(f).update(readFileSync(join(out, f)));
      const template = readFileSync(join(import.meta.dirname, 'scripts/sw.template.js'), 'utf8');
      writeFileSync(join(out, 'sw.js'), template
        .replace('__VERSION__', hash.digest('hex').slice(0, 12))
        .replace('__FILES__', JSON.stringify(['./', ...files])));
    },
  };
}

// A relative base makes the built site work at any web address, including GitHub Pages.
export default defineConfig({ base: './', plugins: [react(), offline()] });
