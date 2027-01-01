// Mantiene el texto comercial como fuente de verdad; no inventa duraciones.
export function splitTripDuration(duration) {
  if (typeof duration !== 'string') return null
  const match = duration.match(/^\s*(\d+\s*días?)\s*\/\s*(\d+\s*noches?)\s*$/i)
  return match ? { days: match[1], nights: match[2] } : null
}
