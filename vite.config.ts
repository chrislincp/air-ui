import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { readFile } from 'node:fs/promises';
import { readApi } from './scripts/docs-api.mjs';

const apiId = 'virtual:air-api';
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'air-docs-examples',
      async load(id) {
        const [file, query] = id.split('?');
        if (query === 'air-title') {
          this.addWatchFile(file);
          const source = await readFile(file, 'utf8');
          const title = source.split(/\r?\n/, 1)[0].replace(/^\/\/ /, '');
          return 'export default ' + JSON.stringify(title);
        }
        // Load a live preview and its copyable source together in one dynamic import.
        if (query === 'air-example') {
          const relative = './' + path.basename(file);
          return `export { default } from ${JSON.stringify(relative)};
                  export { default as source } from ${JSON.stringify(relative + '?raw')};`;
        }
      },
    },
    {
      name: 'air-docs-api',
      resolveId(id) {
        if (id === apiId) return '\0' + id;
      },
      load(id) {
        if (id === '\0' + apiId) return 'export default ' + JSON.stringify(readApi());
      },
      handleHotUpdate({ file, server, modules }) {
        if (file.startsWith(path.resolve('src') + path.sep) && /\.tsx?$/.test(file)) {
          const api = server.moduleGraph.getModuleById('\0' + apiId);
          if (api) return [...modules, api];
        }
      },
    },
  ],
  resolve: { alias: { '@chrislincp/air-ui': path.resolve('src/index.ts') } },
  server: { port: 5176 },
  build: {
    outDir: 'dist-demo',
    rollupOptions: {
      output: {
        onlyExplicitManualChunks: true,
        manualChunks(id, { getModuleInfo }) {
          // Keep the React runtime cacheable across edits to examples and guides.
          if (/\/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react';
          // Group a page's examples, leaving previews also used by guides shared.
          const example = id.match(
            /\/demo\/examples\/([^/]+)\/[^/]+\.tsx(?:\?(?:raw|air-example))?$/,
          );
          if (
            example &&
            getModuleInfo(id)?.importers.every((from) => from.endsWith('?air-example'))
          ) {
            return 'examples-' + example[1];
          }
        },
      },
    },
  },
});
