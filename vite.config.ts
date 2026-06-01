import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Set base to '/repo-name/' only if deploying to GitHub Pages subpath
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['framer-motion'],
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
})
