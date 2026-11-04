import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const railsUrl = 'http://localhost:3000'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': railsUrl,
      '/cable': { target: railsUrl, ws: true },
    },
  },
})
