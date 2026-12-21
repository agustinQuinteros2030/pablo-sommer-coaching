import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

import {
  defineConfig,
  loadEnv,
} from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(
    mode,
    process.cwd(),
    'VITE_',
  )

  const site =
    env.VITE_SITE_URL ||
    (
      process.env.NETLIFY === 'true' &&
      process.env.URL
    )

  process.env.VITE_SITE_URL = site
    ? new URL(site).origin
    : ''

  return {
    plugins: [
      react(),
      tailwindcss(),
    ],
  }
})