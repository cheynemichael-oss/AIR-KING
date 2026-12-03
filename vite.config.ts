import { defineConfig } from 'vite';

// Relative base so the build can be hosted from any sub-path (GitHub Pages,
// an artifact viewer, or a Capacitor/Cordova wrapper for app stores).
export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 2000,
    sourcemap: false,
  },
  server: { host: true },
});
