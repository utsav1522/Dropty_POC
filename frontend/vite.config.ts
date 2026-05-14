import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/v1': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        // Keep ArcGIS chunks manageable
        manualChunks(id) {
          if (id.includes('@arcgis/core')) {
            return 'arcgis-core';
          }
        },
      },
    },
  },
});
