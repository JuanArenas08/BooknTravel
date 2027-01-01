/** Valida la lista de edades sin pedir fechas de nacimiento. */
export function childAgesProblem(value, count) {
  if (count === 0) return null
  const text = String(value ?? '').trim().toLowerCase()
  if (!text) return 'Indícanos las edades de los niños.'
  if (!/^\d{1,2}(?:\s*(?:,|;|\by\b)\s*\d{1,2})*\s*(?:años?)?$/.test(text)) {
    return 'Escribe las edades en años, por ejemplo: 4 y 9.'
  }
  const ages = text.match(/\d+/g).map(Number)
  if (ages.length !== count) return `Escribe una edad por cada niño (${count}).`
  if (ages.some(age => age < 2 || age > 11)) return 'Las edades de niños deben estar entre 2 y 11 años. Para menores de 2 años, usa Infantes.'
  return null
}
