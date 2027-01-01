import { useRef } from 'react'
import { useInView } from 'motion/react'
import './AnimatedScene.css'

/** Lienzo para ilustraciones decorativas: sus animaciones solo corren mientras se ven. */
export default function AnimatedScene({ className = '', children, ...rest }) {
  const ref = useRef(null)
  const visible = useInView(ref, { amount: 0.5 })
  return (
    <svg ref={ref} aria-hidden="true" className={`animated-scene${visible ? ' is-playing' : ''} ${className}`} {...rest}>
      {children}
    </svg>
  )
}
