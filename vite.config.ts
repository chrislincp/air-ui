import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { readApi } from './scripts/docs-api.mjs';

const apiId = 'virtual:air-api';
export default defineConfig({
  plugins: [
    react(),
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
  build: { outDir: 'dist-demo' },
});
