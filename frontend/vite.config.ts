import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
//
// `npm run dev` serves the normal Vite app (index.html -> src/main.tsx) for local preview.
// `npm run build` instead produces the committed static artifact this feature ships: a single
// IIFE script plus its CSS, built from src/entry.tsx and written straight into the Jekyll
// site's own assets/ directory (not frontend/dist) so Jekyll passes them through untouched.
export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/vitest.setup.ts'],
  },
  build:
    command === 'build'
      ? {
          outDir: path.resolve(import.meta.dirname, '../assets'),
          emptyOutDir: false,
          copyPublicDir: false,
          cssCodeSplit: false,
          lib: {
            entry: path.resolve(import.meta.dirname, 'src/entry.tsx'),
            name: 'GlassDownloadButton',
            formats: ['iife'],
            fileName: () => 'js/glass-download-button.js',
            cssFileName: 'css/glass-download-button',
          },
        }
      : undefined,
}))
