import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // The site is served from ralphwx.github.io/hfew/. Change to '/' for a custom domain.
  base: '/hfew/',
  plugins: [react()],
})
