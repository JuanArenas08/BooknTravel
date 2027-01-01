import { SEGURO } from '../data/content.js'

export const formatUSD = amount => `$${amount.toFixed(2)}`

// Operar en centavos evita errores de redondeo en los totales de la cotización.
export function estimateTotal(days, travelers) {
  return Math.round(days * travelers * Math.round(SEGURO.dailyRate * 100)) / 100
}
