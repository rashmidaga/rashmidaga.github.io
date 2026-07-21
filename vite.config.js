import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves this site from the docs/ folder on main,
  // so the production build is written there instead of dist/.
  build: { outDir: 'docs', emptyOutDir: true },
})
