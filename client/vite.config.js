import { defineConfig } from 'vite'
import { fileURLToPath, URL } from 'node:url';

import vue from '@vitejs/plugin-vue'
const isDocker = process.env.IS_DOCKER === 'true';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': {
        // target: 'http://localhost:3000',
        target: isDocker ? 'http://backend:3000' : 'http://localhost:3000',
        changeOrigin: true,
      },
      '/socket.io': {
        target: isDocker ? 'http://backend:3000' : 'http://localhost:3000',
        ws: true,
      },
    },
  },
})
