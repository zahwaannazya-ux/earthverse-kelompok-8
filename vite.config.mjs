import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: true,
    port: 5173,
    allowedHosts: ['.vercel.run', '.v0.build']
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0
  }
});
