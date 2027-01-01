import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

test('la analítica respeta la elección, la revocación y los cambios de pestaña', async () => {
  const events = {}
  const storage = new Map()
  const scripts = []
  globalThis.window = { addEventListener: (name, fn) => { events[name] = fn } }
  globalThis.localStorage = {
    getItem: key => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
  }
  globalThis.location = { origin: 'https://example.com', hostname: 'example.com', pathname: '/BooknTravel/visas' }
  globalThis.document = {
    cookie: '',
    createElement: () => ({}),
    head: { appendChild: script => scripts.push(script) },
  }
  const source = (await readFile(new URL('../src/lib/consent.js', import.meta.url), 'utf8'))
    .replace("import { CONFIG } from '../data/site.js'", "const CONFIG = { analyticsId: 'G-TEST123' }")
  const consent = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'))
  assert.equal(scripts.length, 0)
  assert.equal(window['ga-disable-G-TEST123'], true)
  consent.setConsent(false)
  consent.trackPage('/visas?email=privado@example.com')
  assert.equal(scripts.length, 0)
  consent.setConsent(true)
  assert.equal(scripts.length, 1)
  consent.trackPage('/visas?email=privado@example.com#solicitud')
  const event = Array.from(window.dataLayer.at(-1))
  assert.equal(event[2].page_location, 'https://example.com/visas')
  const count = window.dataLayer.length
  consent.setConsent(false)
  consent.trackPage('/paquetes')
  assert.equal(window['ga-disable-G-TEST123'], true)
  assert.equal(window.dataLayer.length, count)
  storage.set('bt-consent-v1', JSON.stringify({ analytics: true }))
  events.storage({ key: 'bt-consent-v1' })
  assert.equal(window['ga-disable-G-TEST123'], false)
  assert.equal(scripts.length, 1)
  storage.set('bt-consent-v1', JSON.stringify({ analytics: false }))
  events.storage({ key: 'bt-consent-v1' })
  assert.equal(window['ga-disable-G-TEST123'], true)
})
