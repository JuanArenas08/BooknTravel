// Iconos de marca que lucide no trae (WhatsApp y redes). Mismo trazo/tamaño que lucide.
export function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.6.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.6-.5-.5-.6-.5h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4c-1-1.6-1.5-3.4-1.5-5.2C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2C18.1 1.3 15.2.1 12 .1 5.5.1.1 5.5.1 12c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.6c1.7.9 3.7 1.4 5.7 1.4 6.5 0 11.9-5.4 11.9-11.9 0-3.2-1.2-6.2-3.5-8.3z" />
    </svg>
  )
}

// Logotipos oficiales de las redes, en sus colores de marca.
export function InstagramIcon({ width = 24, height = 24, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={width} height={height} aria-hidden="true" {...props}>
      <defs>
        <radialGradient id="ig-g" cx="0.28" cy="1.05" r="1.25">
          <stop offset="0" stopColor="#FFDD55" />
          <stop offset="0.12" stopColor="#FFDD55" />
          <stop offset="0.5" stopColor="#FF543E" />
          <stop offset="1" stopColor="#C837AB" />
        </radialGradient>
        <radialGradient id="ig-b" cx="-0.1" cy="0.05" r="0.6">
          <stop offset="0" stopColor="#3771C8" />
          <stop offset="1" stopColor="#3771C8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6.5" fill="url(#ig-g)" />
      <rect width="24" height="24" rx="6.5" fill="url(#ig-b)" />
      <rect x="5" y="5" width="14" height="14" rx="4.2" fill="none" stroke="#fff" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="3.4" fill="none" stroke="#fff" strokeWidth="1.7" />
      <circle cx="16.1" cy="7.9" r="1" fill="#fff" />
    </svg>
  )
}

export function FacebookIcon({ width = 24, height = 24, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={width} height={height} aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="12" fill="#0866FF" />
      <path
        fill="#fff"
        d="M16.2 15.5l.5-3.5h-3.3V9.8c0-1 .5-1.9 2-1.9h1.5V5s-1.4-.3-2.7-.3c-2.8 0-4.5 1.7-4.5 4.7V12H6.6v3.5h3.1V24h3.7v-8.5z"
      />
    </svg>
  )
}

const TT =
  'M12.5 3h2.6c.1 1 .5 2 1.2 2.7.7.7 1.7 1 2.7 1.1v2.6c-.9 0-1.9-.2-2.7-.6-.4-.2-.7-.4-1-.6v5.6c0 .9-.3 1.8-.9 2.5-.8 1.2-2.3 2-3.8 2.1-.9 0-1.8-.2-2.6-.7a4.6 4.6 0 01-2.3-3.7v-1c.1-1.2.7-2.4 1.7-3.2 1.1-.9 2.5-1.4 3.9-1.1v2.8a2 2 0 00-2.6 1.4c-.1.3-.1.7 0 1 .2 1 1.2 1.9 2.3 1.8.7 0 1.4-.4 1.8-1 .1-.2.3-.4.3-.7V3z'

export function TikTokIcon({ width = 24, height = 24, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={width} height={height} aria-hidden="true" {...props}>
      <rect width="24" height="24" rx="6.5" fill="#000" />
      <path d={TT} fill="#25F4EE" transform="translate(-0.7 -0.6)" />
      <path d={TT} fill="#FE2C55" transform="translate(0.7 0.6)" />
      <path d={TT} fill="#fff" />
    </svg>
  )
}
