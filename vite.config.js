import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3002,
    host: '0.0.0.0',
    open: true,
    cors: true,
    proxy: {
                     '/api': {
                       target: 'http://localhost:9090',
                       changeOrigin: true,
                       secure: false,
                       rewrite: (path) => path.replace(/^\/api/, '')
                     }
                   }
  },
  preview: {
    port: 3001,
    host: '0.0.0.0'
  },
  // Ajoutez cette option pour React 19
  esbuild: {
    jsx: 'automatic'
  }
})