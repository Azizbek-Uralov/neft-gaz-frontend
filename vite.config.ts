import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const configuredApiUrl = env.VITE_API_URL?.trim()
  if (!configuredApiUrl) {
    throw new Error('Set VITE_API_URL to the backend origin before starting or building the frontend.')
  }
  if (mode === 'production') {
    if (/BACKEND_IP|localhost|127\.0\.0\.1|YOUR_/i.test(configuredApiUrl)) {
      throw new Error('Set VITE_API_URL to the production backend origin before building.')
    }
    let parsedApiUrl: URL
    try {
      parsedApiUrl = new URL(configuredApiUrl)
    } catch {
      throw new Error('VITE_API_URL must be a valid HTTPS origin.')
    }
    if (parsedApiUrl.protocol !== 'https:' || parsedApiUrl.pathname !== '/') {
      throw new Error('Production VITE_API_URL must be an HTTPS origin without a path.')
    }
  }
  const apiTarget = configuredApiUrl

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        '/api': {
          target: apiTarget,
          changeOrigin: true,
        },
      },
    },
  }
})
