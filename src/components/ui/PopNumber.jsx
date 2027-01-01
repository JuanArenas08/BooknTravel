import useInView from '../../hooks/useInView.js'
import './PopNumber.css'

/** Cifra destacada: da un salto breve al entrar en pantalla y cada vez que cambia. */
export default function PopNumber({ children, className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.5 })
  return (
    <span ref={ref} className={className}>
      <span key={children} className={`pop-number${inView ? ' is-popping' : ''}`}>{children}</span>
    </span>
  )
}
