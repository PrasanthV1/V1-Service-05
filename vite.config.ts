import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

const root = import.meta.dirname

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(root, './src'),
      '@app': path.resolve(root, './src/app'),
      '@config': path.resolve(root, './src/config'),
      '@types': path.resolve(root, './src/types'),
      '@lib': path.resolve(root, './src/lib'),
      '@services': path.resolve(root, './src/services'),
      '@store': path.resolve(root, './src/store'),
      '@hooks': path.resolve(root, './src/hooks'),
      '@components': path.resolve(root, './src/components'),
      '@features': path.resolve(root, './src/features'),
      '@assets': path.resolve(root, './src/assets'),
    },
  },
  server: {
    port: 5173,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('firebase')) return 'firebase'
          if (id.includes('recharts')) return 'charts'
          if (id.includes('node_modules/react') || id.includes('react-router-dom')) return 'vendor'
        },
      },
    },
  },
})
