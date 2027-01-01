import { CONFIG } from '../data/site.js'

const KEY = 'bt-consent-v1'
const listeners = new Set()
const id = CONFIG.analyticsId
const validId = /^G-[A-Z0-9]+$/.test(id)
let inMemory = null
let loaded = false

function readStored() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || 'null')
    return value && typeof value.analytics === 'boolean' ? value : null
  } catch {
    return null
  }
}

export function getConsent() {
  return inMemory ?? readStored()
}

export function onConsentChange(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function openConsent() {
  window.dispatchEvent(new CustomEvent('bt-open-consent'))
}

function removeAnalyticsCookies() {
  const host = location.hostname.split('.')
  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.split('=')[0].trim()
    if (!/^_ga(?:_|$)/.test(name)) return
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`
    for (let i = 0; i < host.length - 1; i++) {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${host.slice(i).join('.')}; SameSite=Lax`
    }
  })
}

function applyConsent(value) {
  if (validId) window[`ga-disable-${id}`] = !value?.analytics
  if (value?.analytics) {
    loadAnalytics()
    trackPage(location.pathname)
  } else {
    removeAnalyticsCookies()
  }
  listeners.forEach(fn => fn(value))
}

export function setConsent(analytics) {
  const value = { analytics: Boolean(analytics), at: new Date().toISOString() }
  inMemory = value
  try { localStorage.setItem(KEY, JSON.stringify(value)) } catch { /* válida en esta pestaña */ }
  applyConsent(value)
}

export function loadAnalytics() {
  if (loaded || !validId || !getConsent()?.analytics) return
  loaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', id, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
  })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  script.onerror = () => { loaded = false; script.remove() }
  document.head.appendChild(script)
}

export function trackPage(path) {
  if (!loaded || !getConsent()?.analytics || !window.gtag) return
  // No enviar formularios, consultas ni fragmentos de la URL a analítica.
  const pathname = String(path).split(/[?#]/, 1)[0]
  window.gtag('event', 'page_view', { page_path: pathname, page_location: location.origin + pathname })
}

if (typeof window !== 'undefined') {
  const initial = getConsent()
  if (validId) window[`ga-disable-${id}`] = !initial?.analytics
  if (initial?.analytics) loadAnalytics()
  window.addEventListener('storage', event => {
    if (event.key !== KEY && event.key !== null) return
    inMemory = null
    applyConsent(readStored())
  })
}
