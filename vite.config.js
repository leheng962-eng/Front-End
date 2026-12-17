import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  // In development, requests to /api are forwarded to the Express server.
  server: { port: 5173, proxy: { '/api': 'http://localhost:4000' } },
  preview: { port: 5173, proxy: { '/api': 'http://localhost:4000' } },
})
