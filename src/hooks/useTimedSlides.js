import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

const interval = 10000

export default function useTimedSlides(count, paused = false) {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()
  const [hidden, setHidden] = useState(() => document.hidden)
  const rotating = count > 1 && !paused && !hidden && !reduce

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // Cada cambio manual o regreso a la pestaña da otros diez segundos completos.
  useEffect(() => {
    if (!rotating) return
    const timer = setTimeout(() => setIndex((index + 1) % count), interval)
    return () => clearTimeout(timer)
  }, [count, index, rotating])

  const change = step => setIndex(i => (i + step + count) % count)
  return { index, change, setIndex, rotating, reduce, duration: rotating ? interval : 0 }
}
