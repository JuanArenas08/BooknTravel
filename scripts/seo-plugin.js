// Plugin de Vite: genera sitemap.xml y robots.txt al compilar.
// La dirección pública sale de SITE_URL (o de CONFIG.siteUrl en src/data/site.js).
import { readFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { join } from 'node:path'

function readSiteUrl() {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '')
  const m = readFileSync('src/data/site.js', 'utf8').match(/siteUrl:\s*'([^']+)'/)
  return (m?.[1] || '').replace(/\/$/, '')
}

function routes() {
  const paquetes = [...readFileSync('src/data/paquetes.js', 'utf8').matchAll(/slug:\s*'([^']+)'/g)].map((m) => `/paquetes/${m[1]}`)
  // Visas publicadas: bloque con slug y published: true
  const visasSrc = readFileSync('src/data/visas.js', 'utf8')
  const visas = [...visasSrc.matchAll(/slug:\s*'([^']+)'(?:(?!slug:)[\s\S])*?published:\s*(true|false)/g)]
    .filter((m) => m[2] === 'true')
    .map((m) => `/visas/${m[1]}`)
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
