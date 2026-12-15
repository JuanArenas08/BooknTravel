import './IconBadge.css'

/**
 * Sistema de íconos: set propio de Book&Travel (components/Icons), un solo juego en toda la web,
 * tamaño fijo y contenedor redondeado.
 * tone: soft (azul claro) | solid (azul) | onDark (sobre fondos azules) | yellow.
 * size: md (48px) | lg (56px) | xl (64px) | xxl (80px).
 */
export default function IconBadge({ icon: Icon, tone = 'soft', size = 'md', className = '' }) {
  const px = { md: 26, lg: 30, xl: 34, xxl: 42 }[size]
  return (
    <span className={`ib ib--${tone} ib--${size} ${className}`} aria-hidden="true">
      <Icon size={px} weight="duotone" />
    </span>
  )
}
