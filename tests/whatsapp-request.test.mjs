import { test } from 'node:test'
import assert from 'node:assert/strict'
import { requestMessage, requestSource, openRequestInWhatsApp } from '../src/lib/whatsapp-request.js'

test('prepara todos los datos relevantes del formulario por pasos', () => {
  const message = requestMessage('Consulta de viaje', {
    name: 'Ana Pérez', phone: '0951234567', city: 'UIO', date: '2027-03-12',
    adults: 2, kids: 0, extras: ['Canal', 'Isla'], notes: 'Sin gluten',
    privacy: true, website: '',
  })
  assert.match(message, /Nombre: Ana Pérez/)
  assert.match(message, /Teléfono: 0951234567/)
  assert.match(message, /Ciudad de salida: Quito/)
  assert.match(message, /Fecha tentativa: 12\/03\/2027/)
  assert.match(message, /Adultos: 2/)
  assert.match(message, /Opcionales: Canal, Isla/)
  assert.match(message, /Observaciones: Sin gluten/)
  assert.doesNotMatch(message, /Niños:|privacy|website/)
})

test('abre el número de la agencia con el mensaje codificado', () => {
  let opened
  globalThis.window = { open: (...args) => { opened = args } }
  openRequestInWhatsApp('Quiero información', { name: 'Ana & Luis' })
  const url = new URL(opened[0])
  assert.equal(url.origin + url.pathname, 'https://wa.me/593958831667')
  assert.match(url.searchParams.get('text'), /Nombre: Ana & Luis/)
  assert.equal(opened[1], '_blank')
  assert.equal(opened[2], 'noopener,noreferrer')
})

test('incluye infantes y omite edades de niños que ya no viajan', () => {
  const message = requestMessage('Viaje', { adults: 1, kids: 0, infants: 2, kidsAges: '6 y 8' })
  assert.match(message, /Adultos: 1/)
  assert.match(message, /Infantes \(0 a 1 año\): 2/)
  assert.doesNotMatch(message, /Edades de los niños|Niños \(2 a 11 años\)/)
})

test('añade la página pública y la sección sin parámetros personales', () => {
  const paths = [
    ['/paquetes/galapagos-elemental?fecha=2028-03-12', 'cotizar', '/paquetes/galapagos-elemental#cotizar'],
    ['/visas/esta#contenido', 'solicitud', '/visas/esta#solicitud'],
    ['/visas/esta/', 'solicitud', '/visas/esta#solicitud'],
    ['/seguros', 'cotizacion', '/seguros#cotizacion'],
    ['/visas', 'solicitud', '/visas#solicitud'],
  ]
  for (const [path, section, expected] of paths) {
    const url = requestSource(path, section)
    assert.equal(url, 'https://juanarenas08.github.io/BooknTravel' + expected)
    assert.ok(requestMessage('Hola', { name: 'Ana' }, url).endsWith(`Solicitud desde: ${url}`))
  }
  assert.equal(requestSource('/visas?nombre=Ana', 'no válido'), 'https://juanarenas08.github.io/BooknTravel/visas')
})
