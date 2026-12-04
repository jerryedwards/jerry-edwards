import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { resolveSiteUrl } from './src/seo.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const fileEnv = loadEnv(mode, process.cwd(), '')
  const siteUrl = resolveSiteUrl({ ...fileEnv, ...process.env })

  return {
    plugins: [react()],
    define: {
      'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl),
    },
    server: {
      host: '127.0.0.1',
      port: 5173,
      strictPort: true,
    },
    preview: {
      host: '127.0.0.1',
      port: 4173,
      strictPort: true,
    },
  }
})
