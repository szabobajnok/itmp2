import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/users': {
        target: 'https://itmp.sulla.hu',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
