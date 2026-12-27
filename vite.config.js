import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { sermaApiVitePlugin } from './server/apiRouter.js';

export default defineConfig({
  plugins: [react(), sermaApiVitePlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
  server: {
    port: 3005,
    host: '0.0.0.0',
    open: false,
  },
});
