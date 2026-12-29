import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-local-api',
      configureServer(server) {
        server.middlewares.use('/api', async (req, res, next) => {
          try {
            const { default: api } = await server.ssrLoadModule('/server/app.js')
            api(req, res, next)
          } catch (error) {
            next(error)
          }
        })
      },
    },
  ],
})
