
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  base: '/Project-one/',

  plugins: [react()],

  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,

    rollupOptions: {
      input: {
        portfolio: resolve(__dirname, 'index.html'),
        kafeiSpot: resolve(__dirname, 'projects/kafei-spot/index.html'),
        somTechStore: resolve(__dirname, 'projects/somtechstore/index.html'),
        commerceOS: resolve(__dirname, 'projects/commerceos/index.html'),
      },
    },
  },
})
