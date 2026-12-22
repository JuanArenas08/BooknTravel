import { useId, useState } from 'react'
import Skeleton from '@mui/material/Skeleton'
import { Dialog } from 'radix-ui'
import './TripPostcard.css'

function Postmark({ code, destination }) {
  const id = useId()
  return (
    <svg className="postcard__stamp" viewBox="0 0 196 128" aria-hidden="true" fill="none" stroke="currentColor">
      <circle cx="64" cy="64" r="60" strokeWidth="2" />
      <circle cx="64" cy="64" r="55" strokeDasharray="1 3" strokeWidth="3" />
      <path id={id} d="M19 64a45 45 0 0 1 90 0" />
      <path id={id + '-bottom'} d="M13 64a51 51 0 0 0 102 0" stroke="none" />
      <g textAnchor="middle" fill="currentColor" stroke="none" fontWeight="600" fontSize="11" letterSpacing="2">
        <text dy="12"><textPath href={'#' + id} startOffset="50%">{destination}</textPath></text>
        <text x="64" y="75" fontSize="30" letterSpacing="0">{code}</text>
        <text dy="-5"><textPath href={'#' + id + '-bottom'} startOffset="50%">BOOK &amp; TRAVEL</textPath></text>
      </g>
      {[51, 61, 71, 81].map(y => <path key={y} d={`M108 ${y} c32 -18 49 18 92 -3`} strokeWidth="1.7" />)}
    </svg>
  )
}

function PhotoViewer({ photo, place, src, onError, ready }) {
  const file = photo.file.split('/').pop()
  return (
    <Dialog.Root>
      <Dialog.Trigger className="postcard__open" disabled={!ready}>Ampliar foto</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="postcard-viewer">
          <Dialog.Content className="postcard-viewer__content">
            <header>
              <Dialog.Title>{place}</Dialog.Title>
              <Dialog.Close>Cerrar</Dialog.Close>
            </header>
            <img src={src} alt={photo.alt} onError={onError} />
            <Dialog.Description>
              Foto de <a href={`https://commons.wikimedia.org/wiki/File:${file}`} target="_blank" rel="noreferrer">{photo.author}</a>
              {' · '}<a href={`https://creativecommons.org/licenses/${photo.license}/`} target="_blank" rel="noreferrer">
                CC {photo.license.replace('/', ' ').toUpperCase()}
              </a>
              {' · '}Versión adaptada para la web
            </Dialog.Description>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export default function TripPostcard({ photo, place, code, duration }) {
  const [local, setLocal] = useState(false)
  const [status, setStatus] = useState('loading')
  const thumbnail = width =>
    `https://thumb.wikimedia.org/wikipedia/commons/thumb/${photo.file}/${width}px-${photo.file.split('/').pop()}`
  const src = local ? `${import.meta.env.BASE_URL}photos/${photo.backup}` : thumbnail(1920)
  const handleError = () => local ? setStatus('error') : setLocal(true)

  return (
    <div className="wrap postcard" data-status={status}>
      {status !== 'error' && (
        <img
          className="postcard__image" alt="" loading="lazy" decoding="async"
          src={src} srcSet={local ? undefined : `${thumbnail(960)} 960w, ${src} 1920w`}
          sizes="(max-width: 1244px) 100vw, 1180px"
          style={{ objectPosition: photo.position }}
          onLoad={() => setStatus('ready')} onError={handleError}
        />
      )}
      {status !== 'error' && (
        <div className="postcard__shutter" aria-hidden="true">
          {[0, 1, 2, 3].map(index => (
            <Skeleton key={index} variant="rectangular" animation={false} height="100%" />
          ))}
        </div>
      )}
      <Postmark code={code} destination={photo.stamp} />
      <div className="postcard__caption">
        <p>{place}</p>
        <h2 id="inc-title">Tu viaje en detalle</h2>
        <p>{duration}</p>
      </div>
      <PhotoViewer photo={photo} place={place} src={src} onError={handleError} ready={status === 'ready'} />
    </div>
  )
}
