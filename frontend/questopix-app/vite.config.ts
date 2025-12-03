import path from "path"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      src: fileURLToPath(new URL('./src', import.meta.url)), // now "src/..." works
      // or use '@': fileURLToPath(new URL('./src', import.meta.url))
      "@": path.resolve(__dirname, "./src")
    },
  },
  server: {
    proxy: {
      '/questopix/api': {
        target: 'http://localhost:8081',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
