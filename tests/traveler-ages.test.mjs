import { test } from 'node:test'
import assert from 'node:assert/strict'
import { childAgesProblem } from '../src/lib/travelerAges.js'

test('valida cantidad y edades de niños sin incluir infantes', () => {
  assert.equal(childAgesProblem('', 0), null)
  assert.equal(childAgesProblem('4 y 9 años', 2), null)
  assert.equal(childAgesProblem('2, 11', 2), null)
  assert.match(childAgesProblem('4', 2), /cada niño/)
  assert.match(childAgesProblem('1', 1), /Infantes/)
  assert.match(childAgesProblem('12', 1), /entre 2 y 11/)
  assert.match(childAgesProblem('cuatro', 1), /Escribe las edades/)
})
