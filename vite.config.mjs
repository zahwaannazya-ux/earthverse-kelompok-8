import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: true,
    port: 5173,
    allowedHosts: ['sb-26ewn7fzc6f0.vercel.run']
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0
  }
});
