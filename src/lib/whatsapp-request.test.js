import { test } from 'node:test'
import assert from 'node:assert/strict'
import { requestMessage } from './whatsapp-request.js'

test('includes the completed travel request and omits consent metadata', () => {
  const message = requestMessage('Cotizar Galápagos', {
    name: 'Ana', phone: '0958831667', city: 'GYE', date: '2027-02-12',
    adults: 2, kids: 0, extras: ['Tour de Bahía'], notes: 'Prefiero salir temprano',
    privacy: true, marketing: false, website: 'hidden',
  })
  assert.match(message, /Nombre: Ana/)
  assert.match(message, /Ciudad de salida: Guayaquil/)
  assert.match(message, /Fecha tentativa: 12\/02\/2027/)
  assert.match(message, /Opcionales: Tour de Bahía/)
  assert.doesNotMatch(message, /privacy|marketing|hidden|Niños:/)
})
