import { useEffect, useRef, useState } from 'react'
import Skeleton from '@mui/material/Skeleton'
import { fallbackFor } from '../../data/images.js'
import previews from '../../data/photo-previews.json'
import './SmartImage.css'

export default function SmartImage(props) {
  // Cada dirección empieza con su propia miniatura y estado de carga.
  return <ProgressiveImage key={props.src} {...props} />
}

function ProgressiveImage({
  src, alt = '', fallback = fallbackFor(src), className = '', imgClassName = '',
  style, srcSet, loading, ...rest
}) {
  const ref = useRef(null)
  const [state, setState] = useState('loading')
  const [local, setLocal] = useState(false)
  const preview = previews[(fallback || src)?.split('/').pop()]
  const canRetry = fallback && !local && fallback !== src

  useEffect(() => {
    if (state !== 'loading' || !canRetry) return
    // No iniciar la descarga de respaldo de una foto lejana con loading="lazy".
    let timer
    const start = () => { timer = setTimeout(() => setLocal(true), 3500) }
    let observer
    if (loading === 'lazy' && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          observer.disconnect()
          start()
        }
      }, { rootMargin: '200px' })
      observer.observe(ref.current)
    } else start()
    return () => {
      observer?.disconnect()
      clearTimeout(timer)
    }
  }, [canRetry, state, loading])

  return (
    <span className={`smart-img smart-img--${state} ${className}`} style={style}>
      {preview && <span className="smart-img__preview" aria-hidden="true" style={{ backgroundImage: 'url(' + preview + ')' }} />}
      {state === 'loading' && (
        <Skeleton variant="rectangular" animation="wave" className="smart-img__skeleton" aria-hidden="true" />
      )}
      <img
        ref={ref}
        alt={alt}
        className={imgClassName}
        loading={loading}
        decoding="async"
        {...rest}
        srcSet={local ? undefined : srcSet}
        src={local ? fallback : src}
        onLoad={() => setState('loaded')}
        onError={() => canRetry ? setLocal(true) : setState('error')}
      />
    </span>
  )
}
