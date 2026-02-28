import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  root: __dirname,
  plugins: [react()],
  build: {
    outDir: '../../dist/apps/ui',
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      '@my-monorepo/shared-types': resolve(__dirname, '../../libs/shared/types/src/index.ts'),
    },
  },
  server: {
    port: 3000,
    proxy: {
      '/api/service1': {
        target: 'http://localhost:8081',
        changeOrigin: true,
      },
      '/api/service2': {
        target: 'http://localhost:8082',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/service2/, ''),
      },
    },
  },
});
