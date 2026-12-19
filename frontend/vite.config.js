import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// "@" points to /src so imports look like: import Button from '@/components/common/Button'
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, 'src') },
  },
  server: {
    port: 5173,
    proxy: {
      // FastAPI backend (see backend/): forwards /api/* during development
      '/api': { target: 'http://localhost:8000', changeOrigin: true },
    },
  },
});