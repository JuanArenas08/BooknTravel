import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// BASE_PATH: carpeta donde se publica la web. En GitHub Pages de proyecto es
// '/<nombre-del-repo>/' (lo pone el workflow .github/workflows/deploy.yml).
// En un dominio propio o en local se deja '/'.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
})
