import { useEffect, useRef, useState } from 'react'
import Skeleton from '@mui/material/Skeleton'
import { fallbackFor } from '../../data/images.js'
import './SmartImage.css'

/**
 * Imagen con Skeleton de Material UI mientras carga.
 * Si la imagen falla, queda un fondo de marca en lugar del ícono roto.
 */
export default function SmartImage({ src, alt = '', className = '', imgClassName = '', style, ...rest }) {
  const ref = useRef(null)
  const [state, setState] = useState('loading')
  const [source, setSource] = useState(src)

  useEffect(() => {
    setSource(src)
    setState('loading')
    const img = ref.current
    if (img?.complete && img.naturalWidth > 0) setState('loaded')
  }, [src])

  return (
    <span className={`smart-img smart-img--${state} ${className}`} style={style}>
      {state !== 'loaded' && (
        <Skeleton
          variant="rectangular"
          animation={state === 'error' ? false : 'wave'}
          className="smart-img__skeleton"
          aria-hidden="true"
        />
      )}
      <img
        ref={ref}
        src={source}
        alt={alt}
        className={imgClassName}
        onLoad={() => setState('loaded')}
        onError={() => {
          const backup = fallbackFor(source)
          if (backup) {
            setSource(backup)
            setState('loading')
          } else setState('error')
        }}
        {...rest}
      />
    </span>
  )
}
