import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

const interval = 10000

/** Pasa las diapositivas cada diez segundos mientras `ref` está en pantalla. */
export default function useTimedSlides(count, paused = false) {
  const ref = useRef(null)
  const visible = useInView(ref, { initial: true })
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()
  const [hidden, setHidden] = useState(() => document.hidden)
  const rotating = count > 1 && !paused && visible && !hidden && !reduce

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // Cada cambio manual o regreso a la vista da otros diez segundos completos.
  useEffect(() => {
    if (!rotating) return
    const timer = setTimeout(() => setIndex((index + 1) % count), interval)
    return () => clearTimeout(timer)
  }, [count, index, rotating])

  const change = step => setIndex(i => (i + step + count) % count)
  return { ref, index, change, setIndex, rotating, reduce, duration: rotating ? interval : 0 }
}
