import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'build', // CRA's default build output
    // The lazy-loaded three.js chunk (MountainScene) is ~250 kB gzipped.
    chunkSizeWarningLimit: 1000,
  },
});