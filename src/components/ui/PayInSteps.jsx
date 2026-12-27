import { motion, useReducedMotion } from 'motion/react'
import Button from '../Button/Button.jsx'
import SmartImage from './SmartImage.jsx'
import { IMAGES } from '../../data/images.js'
import './PayInSteps.css'

export default function PayInSteps({ withTransfer = true, photo = IMAGES.peopleAeropuerto }) {
  const reduce = useReducedMotion()
  return (
    <section className="section payment-plan" aria-labelledby="pagos-title">
      <div className="wrap">
        <div className="payment-plan__intro">
          <div>
            <h2 id="pagos-title">Reserva tu viaje.<br />Organiza tus pagos.</h2>
            <p>Empieza con un abono y completa el valor del paquete antes de viajar. El asesor detalla los montos y las fechas en tu cotización.</p>
            <Button href={withTransfer ? '#catalogo' : '#cotizar'}>{withTransfer ? 'Elegir mi paquete' : 'Consultar mi plan de pagos'}</Button>
          </div>
          <SmartImage src={photo.src} alt={photo.alt} className="payment-plan__photo" loading="lazy" />
        </div>
        <ol className="payment-plan__steps">
          {[
            ['Reserva con un abono', 'El monto inicial depende del paquete y de la cotización que aceptes.'],
            ['Continúa con tus pagos', 'Puedes realizar abonos antes del vencimiento del saldo.'],
            ['Completa el saldo', 'Hasta 30 días antes del viaje, salvo condiciones particulares de tu reserva.'],
          ].map(([title,text],index) => (
            <motion.li key={title} initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: .35, delay: index * .08 }}>
              <span aria-hidden="true">{String(index+1).padStart(2,'0')}</span><h3>{title}</h3><p>{text}</p>
            </motion.li>
          ))}
        </ol>
        <div className="payment-plan__conditions">
          <div><h3>Tu reserva, por escrito</h3><p>Recibes factura y contrato por el paquete que contrates.</p></div>
          <div><h3>Personaliza tu viaje</h3><p>Las actividades opcionales se cotizan por separado y dependen de disponibilidad.</p></div>
          {withTransfer && <div><h3>Del domicilio al aeropuerto</h3><p>Traslado de ida y vuelta incluido en Guayaquil, Durán y Samborondón, para paquetes con salida y regreso por Guayaquil.</p></div>}
        </div>
      </div>
    </section>
  )
}
