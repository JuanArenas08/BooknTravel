import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PAQUETES, getPaquete } from '../src/data/paquetes.js'
import { ACTIVIDADES, getActividad } from '../src/data/actividades.js'
import { VISAS, publishedVisas, getVisa } from '../src/data/visas.js'
import { splitTripDuration } from '../src/lib/trip-duration.js'
import { routes } from '../scripts/seo-plugin.js'

test('presenta duración con singular y plural sin inventar valores', () => {
  assert.deepEqual(splitTripDuration('4 días / 3 noches'), { days: '4 días', nights: '3 noches' })
  assert.deepEqual(splitTripDuration('1 día / 1 noche'), { days: '1 día', nights: '1 noche' })
  assert.equal(splitTripDuration('Duración por confirmar'), null)
  assert.equal(splitTripDuration(null), null)
})

test('los paquetes tienen datos necesarios para sus páginas y rutas únicas', () => {
  assert.equal(new Set(PAQUETES.map(p => p.slug)).size, PAQUETES.length)
  for (const p of PAQUETES) {
    assert.equal(getPaquete(p.slug), p)
    for (const field of ['name', 'place', 'code', 'flag', 'airport', 'duration', 'tagline']) assert.ok(p[field], `${p.slug}: falta ${field}`)
    assert.ok(Number.isFinite(p.price) && p.price > 0, `${p.slug}: precio inválido`)
    for (const field of ['gallery', 'catalog', 'includes', 'excludes', 'faq']) assert.ok(Array.isArray(p[field]) && p[field].length, `${p.slug}: falta ${field}`)
    for (const image of [p.hero, ...p.gallery, ...p.catalog]) assert.ok(image?.src && image?.alt, `${p.slug}: falta imagen o texto alternativo`)
    if (p.homeTransfer) assert.ok(p.transferPhoto?.src, `${p.slug}: falta foto de traslado`)
    if (p.itinerary) assert.ok(p.itineraryPhoto?.src, `${p.slug}: falta foto de itinerario`)
    for (const stop of p.itinerary ?? []) assert.ok(stop.day && stop.title, `${p.slug}: parada de itinerario incompleta`)
    assert.ok(routes().includes(`/paquetes/${p.slug}`))
  }
})

test('solo las visas publicadas aparecen en sus rutas y tienen datos de presentación', () => {
  assert.equal(new Set(VISAS.map(v => v.slug)).size, VISAS.length)
  for (const v of VISAS) {
    assert.equal(Boolean(getVisa(v.slug)), Boolean(v.published))
    assert.equal(routes().includes(`/visas/${v.slug}`), Boolean(v.published))
    if (!v.published) continue
    for (const field of ['name', 'place', 'flag', 'short', 'intro']) assert.ok(v[field], `${v.slug}: falta ${field}`)
    assert.ok(v.image?.src && v.image?.alt, `${v.slug}: falta imagen o texto alternativo`)
    for (const field of ['facts', 'includes', 'excludes', 'faq']) assert.ok(Array.isArray(v[field]), `${v.slug}: falta ${field}`)
    assert.ok(Number.isFinite(v.general) && Number.isFinite(v.student) && v.general > 0, `${v.slug}: honorarios inválidos`)
    assert.equal(v.student * 2, v.general, `${v.slug}: la interfaz anuncia 50% de descuento`)
  }
  assert.deepEqual(publishedVisas(), VISAS.filter(v => v.published))
})

test('cada actividad enlazada desde un paquete tiene su detalle completo', () => {
  const used = new Set()
  for (const p of PAQUETES) {
    for (const item of [...(p.moments ?? []), ...(p.extras ?? [])]) {
      if (!item.detail) continue
      used.add(item.detail)
      assert.ok(getActividad(item.detail), `${p.slug}: no existe la actividad ${item.detail}`)
    }
  }
  for (const [id, a] of Object.entries(ACTIVIDADES)) {
    assert.ok(used.has(id), `${id}: ningún paquete la usa`)
    for (const field of ['about', 'tip']) assert.ok(a[field], `${id}: falta ${field}`)
    assert.ok(a.about.length <= 110, `${id}: la descripción es muy larga`)
    assert.ok(a.tip.length <= 80, `${id}: el consejo es muy largo`)
    assert.equal(a.facts.length, 3, `${id}: deben ser tres datos`)
    for (const [label, text] of a.facts) assert.ok(label && text && text.length <= 70, `${id}: dato incompleto o muy largo`)
    assert.ok(a.photos.length >= 2, `${id}: faltan fotos`)
    for (const photo of a.photos) assert.ok(photo?.src && photo.alt, `${id}: falta una foto o su pie`)
  }
  assert.equal(getActividad(undefined), null)
})
