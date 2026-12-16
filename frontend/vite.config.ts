import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { sentryVitePlugin } from '@sentry/bundler-plugins/vite'

const railsUrl = 'http://localhost:3000'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    sentryVitePlugin({
      org: 'richard-riggs',
      project: 'wewatch-frontend',
      authToken: process.env.SENTRY_AUTH_TOKEN,
      release: { name: process.env.SENTRY_RELEASE },
      telemetry: false,
    }),
  ],
  server: {
    host: true,
    proxy: {
      '/api': { target: railsUrl },
      '/cable': { target: railsUrl, ws: true },
    },
  },
  // See https://ui.shadcn.com/docs/installation/vite#update-viteconfigts
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
