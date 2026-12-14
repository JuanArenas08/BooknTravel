// Banderas dibujadas en SVG (proporción 3:2). Simplificadas para tamaños pequeños.

const Star = ({ x, y, r, fill = '#fff' }) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2
    const rr = i % 2 ? r * 0.42 : r
    return `${(x + Math.cos(a) * rr).toFixed(2)},${(y + Math.sin(a) * rr).toFixed(2)}`
  }).join(' ')
  return <polygon points={pts} fill={fill} />
}

const FLAGS = {
  // Guayaquil: cinco franjas celeste y blanco, tres estrellas en la central
  GYE: () => (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} y={i * 4} width="30" height="4" fill={i % 2 ? '#fff' : '#4fa6dc'} />
      ))}
      <Star x={9} y={10} r={1.6} />
      <Star x={15} y={10} r={1.6} />
      <Star x={21} y={10} r={1.6} />
    </>
  ),
  // Quito: franjas verticales azul, rojo y azul con el castillo del escudo
  UIO: () => (
    <>
      <rect width="30" height="20" fill="#1f4e9e" />
      <rect x="7.5" width="15" height="20" fill="#d32f2f" />
      <g fill="#f2c230">
        <rect x="11" y="9" width="8" height="5" />
        <rect x="11" y="7.5" width="1.6" height="1.6" />
        <rect x="14.2" y="6.5" width="1.6" height="2.6" />
        <rect x="17.4" y="7.5" width="1.6" height="1.6" />
      </g>
      <rect x="14.2" y="11.5" width="1.6" height="2.5" fill="#d32f2f" />
    </>
  ),
  USA: () => (
    <>
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} y={(i * 20) / 6.5} width="30" height={20 / 13} fill="#b22234" />
      ))}
      <rect width="13" height={(20 / 13) * 7} fill="#3c3b6e" />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={1.6 + (i % 4) * 3.2} cy={1.8 + Math.floor(i / 4) * 3.2} r="0.55" fill="#fff" />
      ))}
    </>
  ),
  EU: () => (
    <>
      <rect width="30" height="20" fill="#003399" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (Math.PI / 6) * i
        return <Star key={i} x={15 + Math.cos(a) * 6} y={10 + Math.sin(a) * 6} r={1.05} fill="#ffcc00" />
      })}
    </>
  ),
  DE: () => (
    <>
      <rect width="30" height="6.67" fill="#000" />
      <rect y="6.67" width="30" height="6.67" fill="#dd0000" />
      <rect y="13.33" width="30" height="6.67" fill="#ffce00" />
    </>
  ),
  EC: () => (
    <>
      <rect width="30" height="10" fill="#ffd100" />
      <rect y="10" width="30" height="5" fill="#034ea2" />
      <rect y="15" width="30" height="5" fill="#ed1c24" />
    </>
  ),
}

/** Bandera rectangular. `wave` añade un leve ondeo animado. */
export default function Flag({ code, width = 30, className = '', wave = false, title }) {
  const Body = FLAGS[code]
  if (!Body) return null
  return (
    <svg
      viewBox="0 0 30 20"
      width={width}
      height={(width * 2) / 3}
      className={`flag ${wave ? 'flag--wave' : ''} ${className}`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="none"
    >
      <Body />
      <rect width="30" height="20" fill="none" stroke="rgba(0,0,0,.12)" strokeWidth=".4" />
    </svg>
  )
}

export const VISA_FLAG = { americana: 'USA', esta: 'USA', schengen: 'EU', alemania: 'DE' }
