import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 8080,
    proxy: {
      '/api': {
        target: 'http://178.62.234.17',
        changeOrigin: true,
      },
      '/health': {
        target: 'http://178.62.234.17',
        changeOrigin: true,
      }
    }
  },
})
