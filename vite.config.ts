import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'suppress-urls',
      configureServer(server) {
        return () => {
          server.printUrls = () => { }
        }
      },
    },
  ],
})
