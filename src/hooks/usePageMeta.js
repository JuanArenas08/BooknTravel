import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { CONFIG } from '../data/site.js'

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

// Título, descripción, URL canónica y vista previa al compartir, únicos por página (§16.4).
export default function usePageMeta({ title, description, noindex = false }) {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = title
    if (description) {
      setMeta('name', 'description', description)
      setMeta('property', 'og:description', description)
      setMeta('name', 'twitter:description', description)
    }
    setMeta('property', 'og:title', title)
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'robots', noindex ? 'noindex' : 'index, follow')
    if (CONFIG.siteUrl) {
      const url = CONFIG.siteUrl + (pathname === '/' ? '/' : pathname)
      setMeta('property', 'og:url', url)
      let link = document.head.querySelector('link[rel="canonical"]')
      if (!link) {
        link = document.createElement('link')
        link.rel = 'canonical'
        document.head.appendChild(link)
      }
      link.href = url
    }
  }, [title, description, noindex, pathname])
}
