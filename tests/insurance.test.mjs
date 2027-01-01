import { test } from 'node:test'
import assert from 'node:assert/strict'
import { estimateTotal, formatUSD } from '../src/lib/insurance.js'

test('calcula la tarifa por días y viajeros en centavos', () => {
  assert.equal(formatUSD(estimateTotal(7, 1)), '$40.25')
  assert.equal(formatUSD(estimateTotal(15, 1)), '$86.25')
  assert.equal(formatUSD(estimateTotal(30, 1)), '$172.50')
  assert.equal(formatUSD(estimateTotal(10, 2)), '$115.00')
})
