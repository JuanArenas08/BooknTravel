import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { WhatsAppIcon } from '../ui/Icons.jsx'
import { whatsappLink } from '../../data/site.js'
import './WhatsAppFloat.css'

// Botón flotante (lámina 06). En Inicio aparece después del hero para no tapar el cotizador.
export default function WhatsAppFloat() {
  const { pathname } = useLocation()
  const [past, setPast] = useState(false)
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.85)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])
  const show = pathname !== '/' || past
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          className="wa-float"
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escríbenos por WhatsApp"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.25 }}
        >
          <WhatsAppIcon width="28" height="28" />
          <span className="wa-float__label">¿Te ayudamos?</span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
