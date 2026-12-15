import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ChevronRight } from '../Icons/index.jsx'
import { Article, CalendarCheck, Car, ChatsCircle, GraduationCap, SealCheck, ShieldCheck, UserFocus } from '../Icons/index.jsx'
import SpotlightCard from '../reactbits/SpotlightCard/SpotlightCard.jsx'
import GlareHover from '../reactbits/GlareHover/GlareHover.jsx'
import Button from '../Button/Button.jsx'
import IconBadge from '../ui/IconBadge.jsx'
import Flag, { VISA_FLAG } from '../Art/Flags.jsx'
import TransferRoute from '../Art/TransferRoute.jsx'
import { CONSULTA, publishedVisas } from '../../data/visas.js'
import { SEGURO } from '../../data/content.js'
import './ServicesBento.css'

const ease = [0.16, 1, 0.3, 1]

/** Mosaico de servicios del Inicio: visas, promo estudiantes, seguro y traslado. */
export default function ServicesBento() {
  const reduce = useReducedMotion()
  const visas = publishedVisas()
  const schengen = visas.find((v) => v.slug === 'schengen') || visas[0]
  const reveal = (i) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.6, delay: i * 0.08, ease },
  })

  return (
    <div className="sb">
      {/* Visas */}
      <motion.div className="sb__cell sb__cell--visas" {...reveal(0)}>
        <SpotlightCard theme="dark" spotlightColor="#ecba53" intensity={0.12} className="sb__tile sb__tile--visas on-blue" style={{ '--spotlight-card-surface': '#2e4869' }}>
          <div className="sb__top">
            <IconBadge icon={SealCheck} tone="onDark" size="xl" />
            <span className="sb__tag sb__tag--dark">Asesoría de visas</span>
          </div>
          <h3>Tu visa, paso a paso.</h3>
          <p className="sb__lead">Requisitos, formularios, cita y entrevista.</p>
          <ul className="sb__fees">
            {visas.map((v) => (
              <li key={v.slug}>
                <Link to={`/visas/${v.slug}`}>
                  <Flag code={VISA_FLAG[v.slug]} width={30} className="sb__flag" />
                  <span className="sb__fee-name">{v.code === 'USA' ? 'Visa americana' : v.name}</span>
                  <span className="sb__fee-price tabular">${v.general}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ol className="sb__steps" aria-label="Cómo te acompañamos">
            {[
              [UserFocus, 'Perfil'],
              [Article, 'Formularios'],
              [CalendarCheck, 'Cita'],
              [ChatsCircle, 'Entrevista'],
            ].map(([Icon, t]) => (
              <li key={t}>
                <span className="sb__step-ic">
                  <Icon size={22} weight="duotone" aria-hidden="true" />
                </span>
                {t}
              </li>
            ))}
          </ol>
          <div className="cta-row sb__cta">
            <Button to="/visas" variant="primary" size="sm">
              Gestiona tu visa
            </Button>
            <Link to="/visas#consulta" className="link-cta link-cta--light">
              Consulta personalizada ${CONSULTA.general} <ChevronRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </SpotlightCard>
      </motion.div>

      {/* Promo estudiantes */}
      <motion.div className="sb__cell sb__cell--promo" {...reveal(1)}>
        <GlareHover mode="loop" interval={5} glareColor="#ffffff" glareOpacity={0.45} glareSize={40} borderRadius="28px" background="transparent" className="sb__glare">
          <article className="sb__coupon">
            <div className="sb__coupon-top">
              <span className="sb__tag sb__tag--navy">
                <GraduationCap size={18} weight="fill" aria-hidden="true" /> Promo estudiantes
              </span>
            </div>
            <p className="sb__pct" aria-label="50 por ciento de descuento">
              <span className="tabular">50</span>
              <span className="sb__pct-sign">
                %<small>dscto.</small>
              </span>
            </p>
            <h3>Estudiar también tiene sus ventajas.</h3>
            <p className="sb__coupon-text">En toda asesoría de visas, con certificado de matrícula vigente.</p>
            <div className="sb__perf" aria-hidden="true" />
            <div className="sb__example">
              <span>{schengen.name}</span>
              <span className="sb__was tabular">${schengen.general}</span>
              <strong className="tabular">${schengen.student}</strong>
            </div>
            <Link to="/visas#estudiantes" className="sb__coupon-cta">
              Ver tarifas para estudiantes <ChevronRight size={18} aria-hidden="true" />
            </Link>
          </article>
        </GlareHover>
      </motion.div>

      {/* Seguro */}
      <motion.div className="sb__cell sb__cell--insurance" {...reveal(2)}>
        <SpotlightCard theme="light" spotlightColor="#5b7fa8" intensity={0.18} className="sb__tile sb__tile--insurance">
          <div className="sb__top">
            <IconBadge icon={ShieldCheck} size="xl" />
            <span className="sb__tag">Seguro Schengen</span>
          </div>
          <p className="sb__big tabular">
            ${SEGURO.dailyRate.toFixed(2)}
            <small>por día y persona</small>
          </p>
          <ul className="sb__mini">
            <li>
              <strong className="tabular">EUR 30.000</strong>
              <span>cobertura médica</span>
            </li>
            <li>
              <strong>Certificado</strong>
              <span>para tu visa</span>
            </li>
          </ul>
          <div className="sb__bars" aria-label="Ejemplos por persona">
            {[7, 15, 30].map((d) => (
              <div key={d} className="sb__bar">
                <span className="sb__bar-d">{d} días</span>
                <span className="sb__bar-track">
                  <motion.span
                    className="sb__bar-fill"
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: d / 60, ease }}
                    style={{ width: `${(d / 30) * 100}%` }}
                  />
                </span>
                <strong className="tabular">${(Math.round(d * SEGURO.dailyRate * 100) / 100).toFixed(2)}</strong>
              </div>
            ))}
          </div>
          <Link to="/seguros" className="link-cta sb__push">
            Calcula tu seguro <ChevronRight size={18} aria-hidden="true" />
          </Link>
        </SpotlightCard>
      </motion.div>

      {/* Traslado */}
      <motion.div className="sb__cell sb__cell--transfer" {...reveal(3)}>
        <SpotlightCard theme="light" spotlightColor="#ecba53" intensity={0.2} className="sb__tile sb__tile--transfer">
          <div className="sb__top">
            <IconBadge icon={Car} size="xl" />
            <span className="sb__tag">Incluido en tus paquetes</span>
          </div>
          <h3>De tu casa al aeropuerto, y de regreso.</h3>
          <TransferRoute />
          <p className="sb__note">Guayaquil, Durán y Samborondón.</p>
        </SpotlightCard>
      </motion.div>
    </div>
  )
}
