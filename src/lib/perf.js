// Detección de equipos modestos o conexiones lentas.
// Con LOW_POWER la web apaga los efectos costosos (chispas al clic,
// desenfoque de fondo y de los números al girar). Las ilustraciones animadas siguen: solo corren mientras se ven.
const nav = typeof navigator !== 'undefined' ? navigator : {}
const conn = nav.connection || {}
const mq = (q) => typeof window !== 'undefined' && window.matchMedia?.(q).matches

export const REDUCED_MOTION = Boolean(mq('(prefers-reduced-motion: reduce)'))
export const COARSE_POINTER = Boolean(mq('(pointer: coarse)'))

export const LOW_POWER = Boolean(
  REDUCED_MOTION ||
    conn.saveData ||
    /(^|-)2g|3g/.test(conn.effectiveType || '') ||
    (nav.deviceMemory && nav.deviceMemory <= 4) ||
    (nav.hardwareConcurrency && nav.hardwareConcurrency <= 4)
)

if (typeof document !== 'undefined' && LOW_POWER) {
  document.documentElement.dataset.lowpower = 'true'
}
