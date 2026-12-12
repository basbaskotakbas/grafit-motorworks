import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        // three.js and the R3F stack live in their own chunk: only the 3D routes load it
        manualChunks(id: string) {
          if (/node_modules[\\/](three|@react-three|three-stdlib|maath|camera-controls|troika|zustand|suspend-react|its-fine)/.test(id)) return 'three'
          if (/node_modules[\\/](react|react-dom|react-router|scheduler)/.test(id)) return 'react'
        },
      },
    },
  },
})
