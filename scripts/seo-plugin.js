// Plugin de Vite: genera sitemap.xml y robots.txt al compilar.
// La dirección pública sale de SITE_URL (o de CONFIG.siteUrl en src/data/site.js).
import { mkdirSync, copyFileSync } from 'node:fs'
import { join } from 'node:path'
import { PAQUETES } from '../src/data/paquetes.js'
import { publishedVisas } from '../src/data/visas.js'
import { CONFIG } from '../src/data/site.js'

function readSiteUrl() {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '')
  return CONFIG.siteUrl.replace(/\/$/, '')
}

export function routes() {
  const paquetes = PAQUETES.map((p) => `/paquetes/${p.slug}`)
  const visas = publishedVisas().map((v) => `/visas/${v.slug}`)
  return ['/', '/visas', ...visas, '/paquetes', ...paquetes, '/seguros', '/nosotros', '/contacto', '/registros-permisos', '/privacidad', '/terminos', '/reembolsos', '/cookies', '/licencias']
}

export default function seo() {
  let outputDir
  return {
    name: 'booktravel-seo',
    apply: 'build',
    configResolved(config) {
      outputDir = config.build.outDir
    },
    generateBundle() {
      const base = readSiteUrl()
      const today = new Date().toISOString().slice(0, 10)
      const urls = routes()
        .map((r) => `  <url><loc>${base}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`)
        .join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`,
      })
    },
    closeBundle() {
      const index = join(outputDir, 'index.html')
      for (const route of routes().filter((route) => route !== '/')) {
        const folder = join(outputDir, route.slice(1))
        mkdirSync(folder, { recursive: true })
        copyFileSync(index, join(folder, 'index.html'))
      }
    },
  }
}
