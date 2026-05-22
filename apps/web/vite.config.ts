import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  cacheDir: '../../node_modules/.vite/apps-web',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 15178,
  },
});
