import { useId } from 'react'
import SmartImage from '../ui/SmartImage.jsx'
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

export default function TripPostcard({ photo, place, code, duration }) {
  const thumbnail = width =>
    `https://thumb.wikimedia.org/wikipedia/commons/thumb/${photo.file}/${width}px-${photo.file.split('/').pop()}`
  return (
    <>
      <div className="wrap postcard">
        <SmartImage
          className="postcard__image smart-img--dark" alt="" loading="lazy"
          src={thumbnail(1920)} srcSet={`${thumbnail(960)} 960w, ${thumbnail(1920)} 1920w`}
          fallback={import.meta.env.BASE_URL + 'photos/' + photo.backup}
          sizes="(max-width: 1244px) 100vw, 1180px"
          style={{ '--position': photo.position }}
        />
        <Postmark code={code} destination={photo.stamp} />
        <div className="postcard__caption">
          <p>{place}</p>
          <h2 id="inc-title">Tu viaje en detalle</h2>
          <p>{duration}</p>
        </div>
      </div>
      <p className="wrap postcard-credit">
        Foto de <a href={`https://commons.wikimedia.org/wiki/File:${photo.file.split('/').pop()}`} target="_blank" rel="noreferrer">{photo.author}</a>
        {' · '}<a href={`https://creativecommons.org/licenses/${photo.license}/`} target="_blank" rel="noreferrer">
          CC {photo.license.replace('/', ' ').toUpperCase()}
        </a>
        {' · '}Adaptada para la web
      </p>
    </>
  )
}
