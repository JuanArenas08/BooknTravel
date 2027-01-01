/*
 * Iconos propios de Book&Travel.
 * Dibujados a mano en una retícula de 24 px: trazo redondeado en el color del texto
 * (azul marino por defecto) y un acento amarillo de la marca en cada pieza.
 * Reemplazan a las librerías genéricas (Phosphor y Lucide); conservan sus nombres
 * para que el resto del código no cambie.
 *
 * Props: size (px), weight ('regular' | 'duotone' | 'fill' | 'bold'), strokeWidth,
 * color, className, style y cualquier atributo SVG. Sin aria-label quedan ocultos
 * para lectores de pantalla.
 */
import { forwardRef } from 'react'
import './icons.css'

const ACCENT = 'var(--ic-accent, #f6b63c)'

function make(name, draw) {
  const Icon = forwardRef(function Icon(
    { size = 24, weight = 'duotone', strokeWidth, color, className = '', style, ...rest },
    ref
  ) {
    const sw = strokeWidth ?? (weight === 'bold' ? 2.3 : weight === 'fill' ? 2 : 1.75)
    const solid = weight === 'fill'
    // Acento: relleno amarillo detrás de la forma principal
    const a = { fill: solid ? 'currentColor' : ACCENT, stroke: 'none', className: 'ic__a' }
    const labelled = rest['aria-label'] || rest['aria-labelledby']
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color || 'currentColor'}
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`bt-ic bt-ic--${name} ${solid ? 'bt-ic--solid' : ''} ${className}`}
        style={style}
        aria-hidden={labelled ? undefined : true}
        focusable="false"
        role={labelled ? 'img' : undefined}
        {...rest}
      >
        {draw(a, solid)}
      </svg>
    )
  })
  Icon.displayName = name
  return Icon
}

/* ---------- Viaje ---------- */
const plane = (a) => (
  <>
    <path {...a} d="M3.5 13.2l4.2 1.2 1.6 4.6 2-1-0.4-3.4z" opacity=".9" />
    <path d="M21 4.2c-.7-.7-2-.6-2.9.2l-3.6 3.3-8.3-2.4-1.7 1.7 6.6 3.9-3.1 3.4-2.6-.5-1.2 1.2 3.2 1.9 1.9 3.2 1.2-1.2-.5-2.6 3.4-3.1 3.9 6.6 1.7-1.7-2.4-8.3 3.3-3.6c.8-.9.9-2.2.2-2.9z" />
  </>
)
export const AirplaneTilt = make('airplane', plane)
export const Plane = make('plane', plane)
export const PlaneTakeoff = make('takeoff', (a) => (
  <>
    <rect {...a} x="3" y="19.2" width="18" height="2.4" rx="1.2" />
    <path d="M3.2 15.6l3 .4 2.8-1.6-4.6-4.5 1.8-1 6.6 2.6 4.6-2.7c1.2-.7 2.7-.4 3.2.5.4.8 0 1.8-1 2.4L6.9 18.4 2.5 16.9z" />
  </>
))
export const Suitcase = make('suitcase', (a) => (
  <>
    <rect {...a} x="4" y="12" width="16" height="7" rx="1.5" />
    <rect x="3.5" y="7.5" width="17" height="12" rx="2.5" />
    <path d="M8.5 7.5V5.6A1.6 1.6 0 0110.1 4h3.8a1.6 1.6 0 011.6 1.6v1.9M8 7.5v12M16 7.5v12" />
  </>
))
export const Luggage = make('luggage', (a) => (
  <>
    <rect {...a} x="7" y="12" width="10" height="6" rx="1" />
    <rect x="6" y="6.5" width="12" height="13" rx="2.4" />
    <path d="M10 6.5V3.8h4v2.7M10 10v6M14 10v6M8.5 19.5v1.5M15.5 19.5v1.5" />
  </>
))
export const Briefcase = make('briefcase', (a) => (
  <>
    <path {...a} d="M3.5 12.5h17v5a2 2 0 01-2 2h-13a2 2 0 01-2-2z" />
    <rect x="3.5" y="7.5" width="17" height="12" rx="2.2" />
    <path d="M9 7.5V5.8C9 5 9.6 4.5 10.3 4.5h3.4c.7 0 1.3.5 1.3 1.3v1.7M3.5 12.5h17M12 11.3v2.4" />
  </>
))
export const Island = make('island', (a) => (
  <>
    <path {...a} d="M2.5 19.5c3-2.6 6.5-3.3 9.5-3.3s6.5.7 9.5 3.3z" />
    <path d="M2.5 19.5c3-2.6 6.5-3.3 9.5-3.3s6.5.7 9.5 3.3M12.6 16.2c.3-3.3-.4-6.4-2-9" />
    <path d="M10.6 7.2C9 5.2 6.4 5 4.5 6.3c2.2-.1 3.8.6 4.6 1.8M10.6 7.2c.8-2.5 3.3-3.6 5.6-3-2 .6-3.2 1.7-3.6 3.2M10.6 7.2c2.3-.6 4.9.4 5.9 2.6-1.8-1-3.6-1.2-5-.6M10.6 7.2c-2.1.3-3.7 2.3-3.6 4.6.7-1.9 2-3.2 3.4-3.7" />
  </>
))
export const ForkKnife = make('fork-knife', (a) => (
  <>
    <path {...a} d="M17.5 3.5c-2.2 1-3.2 4-3.2 9h3.2z" />
    <path d="M4.5 3.5v4.2a3 3 0 006 0V3.5M7.5 3.5v17M17.5 20.5v-17c-2.2 1-3.2 4-3.2 9h3.2" />
  </>
))
export const Glass = make('glass', (a) => (
  <>
    <path {...a} d="M7 10.5h10l-1.1 9a1.5 1.5 0 01-1.5 1.3H9.6a1.5 1.5 0 01-1.5-1.3z" />
    <path d="M6 6.5h12l-1.6 12.9a1.6 1.6 0 01-1.6 1.4H9.2a1.6 1.6 0 01-1.6-1.4zM6.5 10.5h11M12.2 10.5l1.3-7.3h3" />
  </>
))
export const Pool = make('pool', (a) => (
  <>
    <path {...a} d="M3 15.5c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0 3-1.3 4.5 0 3 1.3 4.5 0v4.7H3z" />
    <path d="M3 15.5c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0 3-1.3 4.5 0 3 1.3 4.5 0M3 20c1.5-1.3 3-1.3 4.5 0s3 1.3 4.5 0 3-1.3 4.5 0 3 1.3 4.5 0M8 12.5V5.6a2 2 0 013.6-1.2M16 12.5V5.6a2 2 0 013.6-1.2M8 8.8h8" />
  </>
))
export const Snorkel = make('snorkel', (a) => (
  <>
    <path {...a} d="M4 8h11a1.8 1.8 0 011.8 1.8v2.4a3 3 0 01-3 3h-1.2L9.5 13l-3.1 2.2h-.6a3 3 0 01-3-3V9.2A1.2 1.2 0 014 8z" />
    <path d="M4.2 7.5h10.6a2 2 0 012 2v2.7a3 3 0 01-3 3h-1.3L9.5 13l-3 2.2h-.7a3 3 0 01-3-3V9a1.5 1.5 0 011.4-1.5zM20.5 3.5v12.8a4 4 0 01-4 4h-4" />
  </>
))
export const Umbrella = make('umbrella', (a) => (
  <>
    <path {...a} d="M12 3.5a8.5 8.5 0 018.5 8.5H3.5A8.5 8.5 0 0112 3.5z" opacity=".55" />
    <path d="M3.5 12a8.5 8.5 0 0117 0c-1.4-1.2-2.8-1.2-4.2 0-1.4-1.2-2.9-1.2-4.3 0-1.4-1.2-2.9-1.2-4.3 0-1.4-1.2-2.8-1.2-4.2 0zM12 12v6.3a1.8 1.8 0 01-3.6 0M12 3.5V2.5" />
  </>
))
export const Compass = make('compass', (a) => (
  <>
    <path {...a} d="M15.6 8.4l-2 5.2-5.2 2z" />
    <circle cx="12" cy="12" r="8.5" />
    <path d="M15.6 8.4l-2 5.2-5.2 2 2-5.2zM12 3.5v1.5M12 19v1.5M3.5 12H5M19 12h1.5" />
  </>
))
export const Navigation = make('navigation', (a) => (
  <>
    <path {...a} d="M12 4l0 13.5-6.5 2.8z" />
    <path d="M12 3.5l7 17-7-3.2-7 3.2z" />
  </>
))
export const Binoculars = make('binoculars', (a) => (
  <>
    <circle {...a} cx="6.5" cy="16" r="3.2" />
    <circle {...a} cx="17.5" cy="16" r="3.2" />
    <circle cx="6.5" cy="16" r="3.8" />
    <circle cx="17.5" cy="16" r="3.8" />
    <path d="M2.8 15.2L5 6.5a2 2 0 013.8.4v5.5M21.2 15.2L19 6.5a2 2 0 00-3.8.4v5.5M10.2 13.4h3.6" />
  </>
))
export const MapTrifold = make('map', (a) => (
  <>
    <path {...a} d="M9 5.5l6 2.5v11.5l-6-2.5z" />
    <path d="M3.5 7l5.5-1.5 6 2.5 5.5-1.5v11.5L15 19.5 9 17l-5.5 1.5zM9 5.5V17M15 8v11.5" />
  </>
))
export const MapPin = make('pin', (a) => (
  <>
    <ellipse {...a} cx="12" cy="20.2" rx="5" ry="1.4" />
    <path d="M12 20s-6.5-5.6-6.5-10.6a6.5 6.5 0 0113 0C18.5 14.4 12 20 12 20z" />
    <circle cx="12" cy="9.4" r="2.4" />
  </>
))
export const Car = make('car', (a) => (
  <>
    <path {...a} d="M6.4 7.8L5 11.5h14l-1.4-3.7a2 2 0 00-1.9-1.3H8.3a2 2 0 00-1.9 1.3z" />
    <path d="M3.5 16.5v-3.3c0-1 .6-1.7 1.5-1.7h14c.9 0 1.5.7 1.5 1.7v3.3zM5 11.5l1.4-3.7a2 2 0 011.9-1.3h7.4a2 2 0 011.9 1.3l1.4 3.7M5.5 16.5v2M18.5 16.5v2" />
    <circle cx="7.5" cy="14" r=".6" />
    <circle cx="16.5" cy="14" r=".6" />
  </>
))
export const Van = make('van', (a) => (
  <>
    <path {...a} d="M14.5 8h3.2l2.8 4v.5h-6z" />
    <path d="M2.5 16.5V7.5a1.5 1.5 0 011.5-1.5h10.5v10.5M14.5 8h3.2l2.8 4v4.5h-1.5M7.5 16.5h7M2.5 12h12" />
    <circle cx="5.5" cy="17" r="1.8" />
    <circle cx="17" cy="17" r="1.8" />
  </>
))
export const Bed = make('bed', (a) => (
  <>
    <rect {...a} x="9" y="10.5" width="11.5" height="4" rx="1" />
    <path d="M3 6v13M3 14.5h18v4.5M21 14.5v-2.2a1.8 1.8 0 00-1.8-1.8H9v4" />
    <circle cx="6" cy="11.8" r="1.8" />
  </>
))
export const Buildings = make('buildings', (a) => (
  <>
    <rect {...a} x="13.5" y="9.5" width="6" height="10.5" />
    <path d="M3.5 20.5h17M5 20.5V5.2a.8.8 0 01.8-.8h6.4a.8.8 0 01.8.8v15.3M13 9.5h5.7a.8.8 0 01.8.8v10.2M7.5 8h2.5M7.5 11h2.5M7.5 14h2.5M9 20.5v-2.6" />
  </>
))
export const Storefront = make('storefront', (a) => (
  <>
    <path {...a} d="M3.5 9h17l-1.3-4.5H4.8z" />
    <path d="M3.5 9l1.3-4.5h14.4L20.5 9M3.5 9a2.8 2.8 0 005.7 0 2.8 2.8 0 005.6 0 2.8 2.8 0 005.7 0M5 11.5v8.5h14v-8.5M10 20v-4.5h4V20" />
  </>
))
export const Bank = make('bank', (a) => (
  <>
    <path {...a} d="M12 3.5l8.5 4.5h-17z" />
    <path d="M12 3.5l8.5 4.5h-17zM5 10.5v6.5M9.6 10.5v6.5M14.4 10.5v6.5M19 10.5v6.5M3.5 19.5h17M4.5 17h15" />
  </>
))
export const FlagBanner = make('flag', (a) => (
  <>
    <path {...a} d="M5.5 4.5h13l-2.6 4 2.6 4h-13z" />
    <path d="M5.5 21V3.5M5.5 4.5h13l-2.6 4 2.6 4h-13" />
  </>
))

/* ---------- Documentos y trámites ---------- */
const fileBase = (
  <path d="M14 3.5H7.2a1.7 1.7 0 00-1.7 1.7v13.6a1.7 1.7 0 001.7 1.7h9.6a1.7 1.7 0 001.7-1.7V8z" />
)
export const FileText = make('file', (a) => (
  <>
    <path {...a} d="M14 3.5V8h4.5z" />
    {fileBase}
    <path d="M14 3.5V8h4.5M8.8 12h6.4M8.8 15h6.4M8.8 9h2.4" />
  </>
))
export const Article = FileText
export const FileCheck2 = make('file-check', (a) => (
  <>
    <circle {...a} cx="12" cy="14.2" r="3.6" />
    {fileBase}
    <path d="M14 3.5V8h4.5M10.2 14.2l1.3 1.3 2.4-2.6" />
  </>
))
export const ClipboardText = make('clipboard', (a) => (
  <>
    <rect {...a} x="8.5" y="2.8" width="7" height="3.6" rx="1.2" />
    <path d="M8.5 4.6H6.8a1.6 1.6 0 00-1.6 1.6v13.2a1.6 1.6 0 001.6 1.6h10.4a1.6 1.6 0 001.6-1.6V6.2a1.6 1.6 0 00-1.6-1.6h-1.7" />
    <rect x="8.5" y="2.8" width="7" height="3.6" rx="1.2" />
    <path d="M8.8 11h6.4M8.8 14.2h6.4M8.8 17.4h3.8" />
  </>
))
export const ListChecks = make('list-checks', (a) => (
  <>
    <rect {...a} x="3" y="4" width="5" height="5" rx="1.2" />
    <rect {...a} x="3" y="14.5" width="5" height="5" rx="1.2" opacity=".55" />
    <path d="M4 6.4l1.2 1.2 2-2.2M4 16.9l1.2 1.2 2-2.2M11 6.5h9.5M11 17h9.5M11 11.8h9.5" />
  </>
))
export const FolderOpen = make('folder', (a) => (
  <>
    <path {...a} d="M6 11h15l-2.3 8H3.6z" />
    <path d="M3.5 18.5V6a1.5 1.5 0 011.5-1.5h4.3l2 2.2h6.7A1.5 1.5 0 0119.5 8.2V11M3.6 19L6 11h15l-2.3 8z" />
  </>
))
export const IdentificationCard = make('id-card', (a) => (
  <>
    <circle {...a} cx="8.5" cy="11" r="2.3" />
    <rect x="2.8" y="5" width="18.4" height="14" rx="2.2" />
    <path d="M5.4 16c.5-1.6 1.7-2.5 3.1-2.5s2.6.9 3.1 2.5M14.2 10h4M14.2 13.5h3" />
  </>
))
export const Receipt = make('receipt', (a) => (
  <>
    <path {...a} d="M8.5 13.5h7v3h-7z" />
    <path d="M5.5 3.5h13v17l-2.2-1.4-2.1 1.4-2.2-1.4-2.2 1.4-2.1-1.4-2.2 1.4zM8.5 7.5h7M8.5 10.5h4.5" />
  </>
))
export const Stamp = make('stamp', (a) => (
  <>
    <rect {...a} x="4" y="15" width="16" height="3.2" rx="1" />
    <path d="M9.5 10.6c-.2-1.2-1.1-2.2-1.1-3.6a3.6 3.6 0 117.2 0c0 1.4-.9 2.4-1.1 3.6M8 10.6h8a1.5 1.5 0 011.5 1.5V15h-11v-2.9A1.5 1.5 0 018 10.6zM4 15h16v3.2H4zM6.5 21h11" />
  </>
))
export const SealCheck = make('seal', (a) => (
  <>
    <path {...a} d="M12 3l2.1 1.5 2.6-.1.8 2.5 2.1 1.5-.8 2.5.8 2.5-2.1 1.5-.8 2.5-2.6-.1L12 19l-2.1-1.5-2.6.1-.8-2.5-2.1-1.5.8-2.5-.8-2.5 2.1-1.5.8-2.5 2.6.1z" opacity=".45" />
    <path d="M12 3l2.1 1.5 2.6-.1.8 2.5 2.1 1.5-.8 2.5.8 2.5-2.1 1.5-.8 2.5-2.6-.1L12 19l-2.1-1.5-2.6.1-.8-2.5-2.1-1.5.8-2.5-.8-2.5 2.1-1.5.8-2.5 2.6.1zM9 11l2.1 2.1 4-4.2" />
    <path d="M9 18.6L8 21.5l2-.6 1 1.6.9-2.6M15 18.6l1 2.9-2-.6-1 1.6" />
  </>
))
export const ShieldCheck = make('shield', (a) => (
  <>
    <path {...a} d="M12 3.2L19.5 6v5.4c0 4.6-3.2 8.2-7.5 9.4z" />
    <path d="M12 3.2L4.5 6v5.4c0 4.6 3.2 8.2 7.5 9.4 4.3-1.2 7.5-4.8 7.5-9.4V6zM8.8 12l2.2 2.2 4.3-4.6" />
  </>
))
export const GraduationCap = make('grad', (a) => (
  <>
    <path {...a} d="M6.5 11v4.4c1.4 1.4 3.4 2.1 5.5 2.1s4.1-.7 5.5-2.1V11L12 13.6z" />
    <path d="M12 4.5L2.5 9 12 13.6 21.5 9zM6.5 11v4.4c1.4 1.4 3.4 2.1 5.5 2.1s4.1-.7 5.5-2.1V11M21.5 9v5.5" />
  </>
))

/* ---------- Dinero ---------- */
export const Wallet = make('wallet', (a) => (
  <>
    <path {...a} d="M15 11h6v5h-6a2.5 2.5 0 010-5z" />
    <path d="M19.5 8V6.5A1.5 1.5 0 0018 5H5.5a2 2 0 00-2 2v10.5a2 2 0 002 2h14a1.5 1.5 0 001.5-1.5V16M3.6 7.2A2 2 0 005.5 8.5h14A1.5 1.5 0 0121 10v1M15 11h6v5h-6a2.5 2.5 0 010-5z" />
  </>
))
export const CreditCard = make('card', (a) => (
  <>
    <rect {...a} x="3" y="8.2" width="18" height="3" />
    <rect x="2.8" y="5" width="18.4" height="14" rx="2.2" />
    <path d="M2.8 9.5h18.4M6.5 15.5h4" />
  </>
))
export const HandCoins = make('hand-coins', (a) => (
  <>
    <circle {...a} cx="15.5" cy="6.5" r="3" />
    <circle cx="15.5" cy="6.5" r="3" />
    <path d="M2.5 13.5h3v6h-3zM5.5 18.5l6 1.5 8.5-3.2a1.5 1.5 0 00-1-2.8l-4.5 1.2M5.5 14h2.8c1 0 2 .3 2.7.9l1.2 1h2.3a1.3 1.3 0 010 2.6H10" />
  </>
))
export const Tag = make('tag', (a) => (
  <>
    <path {...a} d="M12.8 3.5h7.7v7.7l-1.3 1.3-7.7-7.7z" />
    <path d="M12.8 3.5h7.7v7.7l-8.7 8.7a1.5 1.5 0 01-2.1 0L4.1 14.3a1.5 1.5 0 010-2.1z" />
    <circle cx="16.3" cy="7.7" r="1.3" />
  </>
))
export const Calculator = make('calc', (a) => (
  <>
    <rect {...a} x="7.5" y="5.5" width="9" height="3.5" rx=".8" />
    <rect x="5" y="3" width="14" height="18" rx="2.2" />
    <path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.8h.01M12 16.8h.01M15.5 16.8h.01" strokeWidth="2.4" />
  </>
))

/* ---------- Tiempo ---------- */
export const Sun = make('sun', (a) => (
  <>
    <circle {...a} cx="12" cy="12" r="4.5" />
    <circle cx="12" cy="12" r="4.5" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
  </>
))
export const Moon = make('moon', (a) => (
  <>
    <path {...a} d="M20 14.2A8.4 8.4 0 019.8 4a8.4 8.4 0 1010.2 10.2z" />
    <path d="M20 14.2A8.4 8.4 0 019.8 4a8.4 8.4 0 1010.2 10.2z" />
  </>
))
export const Clock = make('clock', (a) => (
  <>
    <path {...a} d="M12 3.5A8.5 8.5 0 0120.5 12H12z" opacity=".7" />
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7v5l3.2 2" />
  </>
))
export const Timer = make('timer', (a) => (
  <>
    <path {...a} d="M12 13.5V7a6.5 6.5 0 016.5 6.5z" opacity=".75" />
    <circle cx="12" cy="13.5" r="7" />
    <path d="M12 13.5L15 10.5M9.5 3h5M12 3v3.5M18.5 6.5l1.2-1.2" />
  </>
))
export const Hourglass = make('hourglass', (a) => (
  <>
    <path {...a} d="M8 19.5h8c0-2-1.4-3.4-4-4.6-2.6 1.2-4 2.6-4 4.6z" />
    <path d="M6 3.5h12M6 20.5h12M7.5 3.5c0 4 1.8 6 4.5 8.5 2.7-2.5 4.5-4.5 4.5-8.5M7.5 20.5c0-4 1.8-6 4.5-8.5 2.7 2.5 4.5 4.5 4.5 8.5" />
  </>
))
const calBase = (
  <>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.4" />
    <path d="M3.5 10h17M8 3.2v3.4M16 3.2v3.4" />
  </>
)
export const CalendarBlank = make('calendar', (a) => (
  <>
    <path {...a} d="M3.8 7.4A2.4 2.4 0 016 5h12a2.4 2.4 0 012.2 2.4V10H3.8z" />
    {calBase}
  </>
))
export const CalendarDays = make('calendar-days', (a) => (
  <>
    <rect {...a} x="13.5" y="12.8" width="4" height="4" rx="1" />
    {calBase}
    <path d="M7.5 13.6h.01M11 13.6h.01M7.5 17h.01M11 17h.01" strokeWidth="2.4" />
  </>
))
export const CalendarDots = CalendarDays
export const CalendarCheck = make('calendar-check', (a) => (
  <>
    <circle {...a} cx="12" cy="15" r="3.4" />
    {calBase}
    <path d="M10.4 15.1l1.2 1.2 2.1-2.3" />
  </>
))

/* ---------- Personas y contacto ---------- */
export const UserCircle = make('user', (a) => (
  <>
    <path {...a} d="M6.3 18.2c1.3-2.3 3.4-3.5 5.7-3.5s4.4 1.2 5.7 3.5A8.4 8.4 0 0112 20.5a8.4 8.4 0 01-5.7-2.3z" />
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="10" r="3" />
    <path d="M6.3 18.2c1.3-2.3 3.4-3.5 5.7-3.5s4.4 1.2 5.7 3.5" />
  </>
))
export const UserFocus = make('user-focus', (a) => (
  <>
    <circle {...a} cx="12" cy="10.2" r="2.8" />
    <path d="M3.5 8V5.5a2 2 0 012-2H8M16 3.5h2.5a2 2 0 012 2V8M20.5 16v2.5a2 2 0 01-2 2H16M8 20.5H5.5a2 2 0 01-2-2V16" />
    <circle cx="12" cy="10.2" r="2.8" />
    <path d="M7.5 17.2c.9-1.6 2.6-2.6 4.5-2.6s3.6 1 4.5 2.6" />
  </>
))
const people = (a) => (
  <>
    <circle {...a} cx="12" cy="8.2" r="3" />
    <circle cx="12" cy="8.2" r="3" />
    <path d="M6.5 19.5c.6-3 2.8-5 5.5-5s4.9 2 5.5 5" />
    <circle cx="5.6" cy="9.6" r="2.1" />
    <circle cx="18.4" cy="9.6" r="2.1" />
    <path d="M2.5 17c.4-1.9 1.6-3.2 3.3-3.4M21.5 17c-.4-1.9-1.6-3.2-3.3-3.4" />
  </>
)
export const UsersThree = make('users', people)
export const Users = UsersThree
export const ChatsCircle = make('chats', (a) => (
  <>
    <path {...a} d="M9.5 3.5a6 6 0 00-5.2 9l-.8 3 3-.8A6 6 0 109.5 3.5z" />
    <path d="M9.5 3.5a6 6 0 00-5.2 9l-.8 3 3-.8A6 6 0 109.5 3.5z" />
    <path d="M15.4 8.6a6 6 0 014.3 9.4l.8 3-3-.8a6 6 0 01-7.8-2.4" />
  </>
))
export const Quotes = make('quotes', (a) => (
  <>
    <path {...a} d="M4 11.5h5v6H4zM14 11.5h5v6h-5z" opacity=".7" />
    <path d="M4 11.5h5v6H4v-6c0-3.2 1.6-5.4 4.5-6.5M14 11.5h5v6h-5v-6c0-3.2 1.6-5.4 4.5-6.5" />
  </>
))
export const Headset = make('headset', (a) => (
  <>
    <rect {...a} x="3.5" y="12" width="4" height="6" rx="1.6" />
    <rect {...a} x="16.5" y="12" width="4" height="6" rx="1.6" />
    <path d="M3.5 15v-3a8.5 8.5 0 0117 0v3M3.5 13.6A1.6 1.6 0 015.1 12h.8a1.6 1.6 0 011.6 1.6v2.8A1.6 1.6 0 015.9 18h-.8a1.6 1.6 0 01-1.6-1.6zM20.5 13.6a1.6 1.6 0 00-1.6-1.6h-.8a1.6 1.6 0 00-1.6 1.6v2.8a1.6 1.6 0 001.6 1.6h.8a1.6 1.6 0 001.6-1.6zM20.5 17v.5a3 3 0 01-3 3H13" />
  </>
))
export const Phone = make('phone', (a) => (
  <>
    <path {...a} d="M5 3.8l3.3-.3 1.7 4.2-2.2 1.5a11.8 11.8 0 006 6l1.5-2.2 4.2 1.7-.3 3.3a2 2 0 01-2.1 1.8C9.7 19.3 4.7 14.3 4.2 6A2 2 0 015 3.8z" opacity=".35" />
    <path d="M6 3.5h2.3l1.7 4.2-2.2 1.5a11.8 11.8 0 006 6l1.5-2.2 4.2 1.7V17a2 2 0 01-2.2 2C9.6 18.5 5.5 14.4 5 6.2A2 2 0 016 3.5z" />
  </>
))
export const Envelope = make('mail', (a) => (
  <>
    <path {...a} d="M3.5 6.5L12 12.5l8.5-6z" />
    <rect x="3" y="5" width="18" height="14" rx="2.2" />
    <path d="M3.5 6.5L12 12.5l8.5-6" />
  </>
))
export const Mail = Envelope
export const PaperPlaneTilt = make('send', (a) => (
  <>
    <path {...a} d="M10.5 13.5l2.8 7 7.2-17z" opacity=".6" />
    <path d="M20.5 3.5L3.5 10l7 3.5 3.5 7zM20.5 3.5l-10 10" />
  </>
))
export const Bell = make('bell', (a) => (
  <>
    <path {...a} d="M9.8 19a2.3 2.3 0 004.4 0z" />
    <path d="M6 16.5V11a6 6 0 0112 0v5.5l1.5 2H4.5zM9.8 19a2.3 2.3 0 004.4 0" />
  </>
))
export const VideoCamera = make('video', (a) => (
  <>
    <path {...a} d="M16 10.3l4.5-2.6v8.6L16 13.7z" />
    <rect x="3" y="6.5" width="13" height="11" rx="2.2" />
    <path d="M16 10.3l4.5-2.6v8.6L16 13.7" />
  </>
))
export const Desktop = make('desktop', (a) => (
  <>
    <rect {...a} x="4.5" y="5.5" width="15" height="9" rx="1" opacity=".55" />
    <rect x="3" y="4" width="18" height="12.5" rx="2" />
    <path d="M9 20.5h6M12 16.5v4" />
  </>
))
export const HandSwipeRight = make('swipe', (a) => (
  <>
    <path {...a} d="M15 3.5l3 3-3 3z" />
    <path d="M10 4.5h8.5M16 2l2.5 2.5L16 7M9.5 21l-3.3-4.4a1.5 1.5 0 012.3-1.9l1.5 1.6V9.5a1.5 1.5 0 013 0v4.3l4 .8a2 2 0 011.6 2.2l-.6 4.2" />
  </>
))

/* ---------- Salud y seguro ---------- */
export const Heartbeat = make('heartbeat', (a) => (
  <>
    <path {...a} d="M12 20s-8-4.7-8-10.5A4.5 4.5 0 0112 6.6a4.5 4.5 0 018 2.9C20 15.3 12 20 12 20z" opacity=".55" />
    <path d="M12 20s-8-4.7-8-10.5A4.5 4.5 0 0112 6.6a4.5 4.5 0 018 2.9C20 15.3 12 20 12 20z" />
    <path d="M4.5 12.5h4l1.5-2.5 2.5 4.5 1.5-2h5.5" />
  </>
))
export const Ambulance = make('ambulance', (a) => (
  <>
    <path {...a} d="M14 8.5h3.4l3.1 4v.3H14z" />
    <path d="M2.5 16.5v-9a1.5 1.5 0 011.5-1.5H14v10.5M14 8.5h3.4l3.1 4v4h-1.5M7.5 16.5h7M8.2 8.5v4M6.2 10.5h4" />
    <circle cx="5.5" cy="17" r="1.8" />
    <circle cx="17" cy="17" r="1.8" />
  </>
))
export const Pill = make('pill', (a) => (
  <g transform="rotate(-45 12 12)">
    <path {...a} d="M8.5 8.5h3.5v7H8.5a3.5 3.5 0 010-7z" />
    <rect x="5" y="8.5" width="14" height="7" rx="3.5" />
    <path d="M12 8.5v7" />
  </g>
))

/* ---------- Estados ---------- */
export const CheckCircle = make('check-circle', (a, solid) => (
  <>
    <circle {...a} cx="12" cy="12" r="8.5" opacity={solid ? 1 : 0.55} />
    <circle cx="12" cy="12" r="8.5" />
    <path d="M8.3 12.2l2.5 2.5 5-5.3" stroke={solid ? '#fff' : undefined} />
  </>
))
export const CheckCircle2 = CheckCircle
export const Check = make('check', () => <path d="M5 12.5l4.5 4.5L19 7.5" />)
export const XCircle = make('x-circle', (a, solid) => (
  <>
    <circle {...a} cx="12" cy="12" r="8.5" opacity={solid ? 1 : 0.4} />
    <circle cx="12" cy="12" r="8.5" />
    <path d="M9.2 9.2l5.6 5.6M14.8 9.2l-5.6 5.6" stroke={solid ? '#fff' : undefined} />
  </>
))
export const WarningCircle = make('warning', (a, solid) => (
  <>
    <circle {...a} cx="12" cy="12" r="8.5" opacity={solid ? 1 : 0.5} />
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5v5.2M12 16.3h.01" strokeWidth="2.3" stroke={solid ? '#fff' : undefined} />
  </>
))
export const AlertCircle = WarningCircle
export const Info = make('info', (a) => (
  <>
    <circle {...a} cx="12" cy="12" r="8.5" opacity=".5" />
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 11v5.3M12 7.8h.01" strokeWidth="2.3" />
  </>
))
export const Prohibit = make('prohibit', (a) => (
  <>
    <circle {...a} cx="12" cy="12" r="8.5" opacity=".35" />
    <circle cx="12" cy="12" r="8.5" />
    <path d="M6 18L18 6" />
  </>
))
export const Sparkle = make('sparkle', (a) => (
  <>
    <path {...a} d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
    <path d="M10 3.5l1.6 4.9 4.9 1.6-4.9 1.6L10 16.5l-1.6-4.9L3.5 10l4.9-1.6z" />
  </>
))
export const Star = make('star', (a) => (
  <>
    <path {...a} d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" opacity=".7" />
    <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" />
  </>
))
export const MagnifyingGlass = make('search', (a) => (
  <>
    <circle {...a} cx="10.5" cy="10.5" r="5" opacity=".5" />
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.3 15.3l5 5" />
  </>
))
export const Loader2 = make('loader', () => <path d="M20.5 12A8.5 8.5 0 1112 3.5" className="bt-ic__spin" />)

/* ---------- Controles ---------- */
export const ArrowRight = make('arrow-right', () => <path d="M4.5 12h15M13.5 6l6 6-6 6" />)
export const ArrowsLeftRight = make('arrows-lr', () => <path d="M4 8.5h15M15.5 5l3.5 3.5-3.5 3.5M20 15.5H5M8.5 12L5 15.5 8.5 19" />)
export const ArrowsClockwise = make('rotate', () => (
  <path d="M19.5 9.5A8 8 0 006 6.5L4 8.5M4 4v4.5h4.5M4.5 14.5A8 8 0 0018 17.5l2-2M20 20v-4.5h-4.5" />
))
export const RotateCcw = ArrowsClockwise
export const ChevronRight = make('chevron-right', () => <path d="M9.5 5.5l6.5 6.5-6.5 6.5" />)
export const CaretRight = ChevronRight
export const CaretLeft = make('chevron-left', () => <path d="M14.5 5.5L8 12l6.5 6.5" />)
export const ChevronDown = make('chevron-down', () => <path d="M5.5 9.5l6.5 6.5 6.5-6.5" />)
export const Plus = make('plus', () => <path d="M12 5v14M5 12h14" />)
export const Minus = make('minus', () => <path d="M5 12h14" />)
export const X = make('x', () => <path d="M6 6l12 12M18 6L6 18" />)
export const Menu = make('menu', (a) => (
  <>
    <rect {...a} x="4" y="16.2" width="10" height="1.6" rx=".8" />
    <path d="M4 7h16M4 12h16M4 17h10" />
  </>
))
