import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { IMAGES, fallbackFor, smaller } from './images.js'

test('every catalog image has a local photo or illustration fallback', () => {
  for (const [name, image] of Object.entries(IMAGES)) {
    const fallback = fallbackFor(image.src)
    assert.ok(fallback, `${name} has no fallback`)
    if (fallback.startsWith('/photos/')) {
      assert.ok(existsSync(`public${fallback}`), `${name} has no local file`)
    } else {
      assert.match(fallback, /^data:image\/svg\+xml/)
    }
    assert.equal(fallbackFor(smaller(image, 600).src), fallback)
  }
})
