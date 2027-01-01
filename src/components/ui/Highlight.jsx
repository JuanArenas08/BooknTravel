import { useRef } from 'react'
import { useInView } from 'motion/react'
import './Highlight.css'

/** Resalta un fragmento como con marcador; el trazo se dibuja al entrar en pantalla. */
export default function Highlight({ children }) {
  const ref = useRef(null)
  const drawn = useInView(ref, { once: true, amount: 1 })
  return <mark ref={ref} className={`highlight${drawn ? ' is-drawn' : ''}`}>{children}</mark>
}
