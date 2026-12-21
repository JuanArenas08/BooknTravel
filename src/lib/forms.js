import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { CONFIG } from '../data/site.js'
import { openRequestInWhatsApp } from './whatsapp-request.js'

export const PRIVACY_VERSION = 'borrador-2026-12'

// --- Validadores reutilizables (§16.1) ---
export const isBlank = (v) => !String(v ?? '').trim()

// Teléfono de Ecuador: solo dígitos, empieza con 0; celular 10 dígitos (09…) o fijo 9 dígitos (02…, 04…).
export function validPhone(v) {
  return /^0\d{8,9}$/.test(String(v).trim())
}
export const phoneProblem = (v) =>
  isBlank(v)
    ? 'Escribe tu número de teléfono.'
    : !/^\d+$/.test(v)
      ? 'Usa solo números, sin espacios ni signos.'
      : !validPhone(v)
        ? 'Escribe un número de 10 dígitos, por ejemplo 0958831667.'
        : null
export const onlyDigits = (v, max = 10) => String(v).replace(/\D/g, '').slice(0, max)

export const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim())

export function isPositiveInt(v) {
  return /^\d+$/.test(String(v).trim()) && Number(v) > 0
}

const today = () => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d
}
export function dateProblem(v, { allowPast = false, maxYears = 2 } = {}) {
  if (isBlank(v)) return 'Elige una fecha.'
  if (String(v).startsWith('invalid:')) return 'Esa fecha no existe. Revisa el día y el mes.'
  // Solo fechas completas dd/mm/aaaa con año de 4 dígitos (evita años como 202612)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return 'Completa la fecha así: dd/mm/aaaa.'
  const [y, m, dd] = v.split('-').map(Number)
  const d = new Date(y, m - 1, dd)
  if (d.getFullYear() !== y || d.getMonth() !== m - 1 || d.getDate() !== dd) return 'La fecha no es válida.'
  if (!allowPast && d < today()) return 'La fecha ya pasó. Elige una fecha futura.'
  const max = today()
  max.setFullYear(max.getFullYear() + maxYears)
  if (d > max) return `Elige una fecha dentro de los próximos ${maxYears} años.`
  return null
}

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
// Fecha local (no UTC) para los atributos min y max de los campos de fecha.
export const isoToday = () => iso(today())
export const isoMax = (years = 2) => {
  const d = today()
  d.setFullYear(d.getFullYear() + years)
  return iso(d)
}
export const formatDate = (v) => (v ? v.split('-').reverse().join('/') : '')

/**
 * Estado y envío de un formulario de solicitud.
 * - Valida en cliente; el servidor debe validar de nuevo.
 * - Solo muestra éxito si el servidor responde OK.
 * - Sin CONFIG.formEndpoint se usa WhatsApp con mensaje precargado.
 * - Evita envíos duplicados mientras está enviando.
 */
// --- Protección contra abuso y conexiones inestables ---
const MIN_FILL_MS = 3000 // menos de 3 s llenando el formulario = probable bot
const LIMIT = { max: 3, windowMs: 10 * 60 * 1000 } // 3 envíos cada 10 minutos por navegador
const RATE_KEY = 'bt-form-sends'

function recentSends() {
  try {
    const list = JSON.parse(sessionStorage.getItem(RATE_KEY) || '[]')
    return list.filter((t) => Date.now() - t < LIMIT.windowMs)
  } catch {
    return []
  }
}
function rememberSend() {
  try {
    sessionStorage.setItem(RATE_KEY, JSON.stringify([...recentSends(), Date.now()]))
  } catch {
    /* almacenamiento no disponible: se omite el límite local */
  }
}

/** fetch con tiempo límite y un reintento si la red falla (no si el servidor responde error). */
async function postWithRetry(url, body, { timeoutMs = 12000, retries = 1 } = {}) {
  for (let attempt = 0; ; attempt++) {
    const ctrl = new AbortController()
    const t = setTimeout(() => ctrl.abort(), timeoutMs)
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body,
        signal: ctrl.signal,
      })
      clearTimeout(t)
      return res
    } catch (err) {
      clearTimeout(t)
      if (attempt >= retries) throw err
      await new Promise((r) => setTimeout(r, 1500))
    }
  }
}

/** Solo se envía lo que tiene valor: sin campos vacíos ni datos de control. */
function minimize(values) {
  return Object.fromEntries(Object.entries(values).filter(([k, v]) => k !== 'website' && v !== '' && v !== null && v !== undefined && v !== false))
}

export function useRequestForm({ service, initial, validate }) {
  const { pathname } = useLocation()
  const [startedAt] = useState(() => Date.now())
  const [problem, setProblem] = useState(null) // offline | limit | server
  const [values, setValues] = useState({ ...initial, privacy: false, marketing: false, website: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
  }

  const field = (name) => ({
    name,
    value: values[name] ?? '',
    error: errors[name],
    onChange: (e) => set(name, e.target.type === 'checkbox' ? e.target.checked : e.target.value),
  })

  const collect = (v) => {
    const errs = { ...validate(v) }
    if (!v.privacy) errs.privacy = 'Debes aceptar la Política de Privacidad para enviar tu solicitud.'
    return Object.fromEntries(Object.entries(errs).filter(([, x]) => x))
  }

  /** Valida solo algunos campos (para formularios por pasos). Devuelve true si están bien. */
  function check(names, root) {
    const all = collect(values)
    const found = Object.fromEntries(Object.entries(all).filter(([k]) => names.includes(k)))
    setErrors((prev) => {
      const next = { ...prev }
      names.forEach((n) => delete next[n])
      return { ...next, ...found }
    })
    const first = Object.keys(found)[0]
    if (first && root) root.querySelector(`[name="${first}"]`)?.focus()
    return !first
  }

  function openWhatsApp(intro, root) {
    const clean = collect(values)
    setErrors(clean)
    if (Object.keys(clean).length) {
      root?.querySelector(`[name="${Object.keys(clean)[0]}"]`)?.focus()
      return false
    }
    openRequestInWhatsApp(intro, values)
    return true
  }

  async function send(root) {
    if (status === 'sending') return
    if (!CONFIG.formEndpoint) {
      setProblem('server')
      setStatus('error')
      return
    }
    const clean = collect(values)
    setErrors(clean)
    if (Object.keys(clean).length) {
      root?.querySelector(`[name="${Object.keys(clean)[0]}"]`)?.focus()
      return
    }
    // Honeypot y trampa de tiempo: los bots llenan el campo oculto o envían al instante
    if (values.website || Date.now() - startedAt < MIN_FILL_MS) {
      setStatus('success')
      return
    }
    if (recentSends().length >= LIMIT.max) {
      setProblem('limit')
      setStatus('error')
      return
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setProblem('offline')
      setStatus('error')
      return
    }
    setProblem(null)
    setStatus('sending')
    const payload = {
      ...minimize(values),
      service,
      origin: pathname,
      privacyVersion: PRIVACY_VERSION,
      sentAt: new Date().toISOString(),
    }
    try {
      const res = await postWithRetry(CONFIG.formEndpoint, JSON.stringify(payload))
      if (!res.ok) {
        setProblem(res.status === 429 ? 'limit' : 'server')
        setStatus('error')
        return
      }
      rememberSend()
      setStatus('success')
    } catch {
      setProblem(navigator.onLine === false ? 'offline' : 'server')
      setStatus('error')
    }
  }

  function submit(e) {
    e.preventDefault()
    send(e.currentTarget)
  }

  const reset = () => {
    setValues({ ...initial, privacy: false, marketing: false, website: '' })
    setErrors({})
    setProblem(null)
    setStatus('idle')
  }

  return { values, set, field, errors, status, problem, submit, send, check, openWhatsApp, reset }
}
