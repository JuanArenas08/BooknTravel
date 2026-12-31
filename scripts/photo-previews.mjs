// Ejecutar con "node scripts/photo-previews.mjs" después de añadir fotos.
// Solo la regeneración de miniaturas requiere ImageMagick.
import { execFileSync } from 'node:child_process'
import { readdirSync, writeFileSync } from 'node:fs'

const previews = {}
for (const name of readdirSync('public/photos').sort()) {
  if (!name.endsWith('.webp')) continue
  const tiny = execFileSync('convert', [
    'public/photos/' + name, '-thumbnail', '24x24>', '-strip', '-quality', '34', 'webp:-',
  ])
  previews[name] = 'data:image/webp;base64,' + tiny.toString('base64')
}
writeFileSync('src/data/photo-previews.json', JSON.stringify(previews, null, 2) + '\n')
