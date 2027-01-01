// Utilidades de fecha (hora local, sin UTC)
const pad = (n) => String(n).padStart(2, '0')
export const toIso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const fromIso = (v) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v || '')) return null
  const [y, m, d] = v.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d ? date : null
}
export const isoToText = (v) => (fromIso(v) ? v.split('-').reverse().join('/') : '')

/** Convierte lo escrito (dd/mm/aaaa) a ISO si es una fecha real; si no, devuelve el texto. */
export function textToValue(text) {
  const m = text.match(/^(\d{2})\/(\d{2})\/(\d{4})$/)
  if (!m) return text
  const iso = `${m[3]}-${m[2]}-${m[1]}`
  return fromIso(iso) ? iso : `invalid:${text}`
}

/** Máscara: solo dígitos, barras automáticas, máximo 8 dígitos (dd/mm/aaaa). */
export function mask(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 8)
  if (digits.length <= 2) return digits
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`
}
