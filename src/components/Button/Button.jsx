import { Link } from 'react-router-dom'
import ScrollAnchor from '../ui/ScrollAnchor.jsx'
import './Button.css'

/**
 * Botón/enlace con variantes de marca.
 * variant: primary (amarillo, texto azul) | secondary (contorno) | ghost-light (sobre azul) | whatsapp
 * Usa <Link> para rutas internas, <a> para externas y <button> sin href.
 */
export default function Button({ to, href, variant = 'primary', size, icon, iconEnd, children, className = '', ...rest }) {
  const cls = ['btn', `btn--${variant}`, size && `btn--${size}`, className].filter(Boolean).join(' ')
  const content = (
    <>
      {icon}
      <span>{children}</span>
      {iconEnd}
    </>
  )
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    )
  }
  if (href && href.startsWith('#')) {
    return (
      <ScrollAnchor href={href} className={cls} {...rest}>
        {content}
      </ScrollAnchor>
    )
  }
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button className={cls} type="button" {...rest}>
      {content}
    </button>
  )
}
