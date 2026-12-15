// Consentimiento de cookies y analítica.
// La elección se guarda en el navegador (localStorage). La analítica solo se carga
// si el visitante la acepta y si CONFIG.analyticsId tiene un ID de medición.
import { CONFIG } from '../data/site.js'

const KEY = 'bt-consent-v1'
const listeners = new Set()

export function getConsent() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || 'null')
  } catch {
    return null
  }
}

export function setConsent(analytics) {
  const value = { analytics: Boolean(analytics), at: new Date().toISOString() }
  try {
    localStorage.setItem(KEY, JSON.stringify(value))
  } catch {
    /* navegador sin almacenamiento: la elección vale solo para esta visita */
  }
  listeners.forEach((fn) => fn(value))
  if (value.analytics) loadAnalytics()
  else removeAnalyticsCookies()
}

export function onConsentChange(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

/** Pide al aviso que vuelva a abrirse (enlace «Configurar cookies»). */
export function openConsent() {
  window.dispatchEvent(new CustomEvent('bt-open-consent'))
}

let loaded = false
export function loadAnalytics() {
  const id = CONFIG.analyticsId
  if (loaded || !id || !/^G-[A-Z0-9]+$/.test(id)) return
  loaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', id, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(s)
}

/** Página vista en las navegaciones internas (la web es de una sola página). */
export function trackPage(path) {
  if (loaded && window.gtag) window.gtag('event', 'page_view', { page_path: path, page_location: location.href })
}

function removeAnalyticsCookies() {
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim()
    if (/^_ga/.test(name)) {
      document.cookie = `${name}=; Max-Age=0; path=/`
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${location.hostname}`
    }
  })
}

// Al cargar la web: si ya aceptó antes, carga la analítica.
if (typeof window !== 'undefined' && getConsent()?.analytics) loadAnalytics()
