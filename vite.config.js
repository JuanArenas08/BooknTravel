import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import seo from './scripts/seo-plugin.js'

// El navegador puede pintar el esqueleto antes de recibir las hojas de estilo.
// Los módulos se ejecutan después de cargar el CSS y de analizar el documento.
const firstPaint = {
  name: 'booktravel-first-paint',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html) {
      const styles = /<link rel="stylesheet"[^>]*>/g
      const links = html.match(styles) ?? []
      return html.replace(styles, '').replace('</body>', links.join('\n') + '\n  </body>')
    },
  },
}

// BASE_PATH: carpeta donde se publica la web. En GitHub Pages de proyecto es
// '/<nombre-del-repo>/' (lo pone el workflow .github/workflows/deploy.yml).
// En un dominio propio o en local se deja '/'.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), seo(), firstPaint],
  build: {
    // Librerías en archivos propios: se guardan en caché entre visitas y páginas
    rolldownOptions: {
      output: {
        advancedChunks: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/ },
            { name: 'motion', test: /node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/ },
            { name: 'mui', test: /node_modules[\\/](@mui|@emotion|@popperjs|react-transition-group)[\\/]/ },
          ],
        },
      },
    },
  },
})
