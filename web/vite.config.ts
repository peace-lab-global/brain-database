/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

// GitHub project Pages serves from /brain-database/, so all built assets
// must be prefixed with that path. index.html script/link tags are rewritten
// automatically; manifest.json + og:url use hard-coded paths (see those files).
export default defineConfig({
  base: '/brain-database/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    globals: true,
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
