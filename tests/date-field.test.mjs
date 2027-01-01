import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mask, textToValue, isoToText, fromIso, toIso } from '../src/components/DateField/dateUtils.js'

test('da formato a la fecha sin perder una entrada incompleta', () => {
  assert.equal(mask('1203'), '12/03')
  assert.equal(mask('12a03202899'), '12/03/2028')
  assert.equal(textToValue('12/03'), '12/03')
})

test('convierte fechas locales y rechaza días inexistentes', () => {
  assert.equal(textToValue('29/02/2028'), '2028-02-29')
  assert.equal(textToValue('29/02/2027'), 'invalid:29/02/2027')
  assert.equal(textToValue('31/04/2028'), 'invalid:31/04/2028')
  assert.equal(fromIso('2028-04-31'), null)
  assert.equal(isoToText('2028-02-29'), '29/02/2028')
  assert.equal(toIso(new Date(2028, 1, 29)), '2028-02-29')
})
