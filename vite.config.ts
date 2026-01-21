import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import cloudflarePages from '@hono/vite-cloudflare-pages'

export default defineConfig(({ mode }) => {
  if (mode === 'client') {
    return {
      plugins: [react()],
      build: {
        outDir: 'dist',
        emptyOutDir: false,
        rollupOptions: {
          input: './index.html'
        }
      }
    }
  }
  
  return {
    plugins: [
      cloudflarePages({
        entry: 'src/server/index.ts'
      }),
      react()
    ],
    build: {
      outDir: 'dist',
      emptyOutDir: true
    }
  }
})
