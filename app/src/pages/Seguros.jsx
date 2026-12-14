import { useState } from 'react'
import { Check } from 'lucide-react'
import { Ambulance, AirplaneTilt, Headset, Heartbeat, Pill, Suitcase } from '@phosphor-icons/react'
import IconBadge from '../components/ui/IconBadge.jsx'
import Faq from '../components/Faq/Faq.jsx'
import InsuranceCalculator from '../components/Calculator/InsuranceCalculator.jsx'
import InsuranceForm from '../components/Forms/InsuranceForm.jsx'
import { PageHero } from '../components/ui/Blocks.jsx'
import { SEGURO } from '../data/content.js'
import usePageMeta from '../hooks/usePageMeta.js'
import './pages.css'

const ICONS = [Heartbeat, Pill, Ambulance, Suitcase, AirplaneTilt, Headset]

export default function Seguros() {
  usePageMeta({
    title: 'Seguros de viaje y seguro Schengen desde $5.75 por día | Book&Travel',
    description: 'Seguro de viaje Schengen con cobertura mínima de EUR 30.000 y certificado para tu visa. Calcula tu estimación y cotiza gratis.',
  })
  const [estimate, setEstimate] = useState(null)

  const quote = (est) => {
    setEstimate(est)
    const el = document.getElementById('cotizacion')
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    el?.querySelector('input[name="name"]')?.focus({ preventScroll: true })
  }

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Seguros de viaje' }]}
        title="¡Tu tranquilidad también viaja contigo!"
        lead="Disfruta de tu próximo destino con un seguro de viaje adaptado a tus necesidades. Te ayudamos a elegir la cobertura adecuada para que viajes con mayor tranquilidad y protección."
        aside={<InsuranceCalculator onQuote={quote} />}
      />

      <section className="section" aria-labelledby="cob-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="cob-title">Coberturas posibles según el plan</h2>
            <p>Trabajamos con diferentes proveedores. Los límites y exclusiones dependen del plan que elijas, y puedes contratar el seguro aunque no compres un paquete ni una asesoría.</p>
          </div>
          <ul className="coverage">
            {SEGURO.coverages.map((c, i) => {
              const Icon = ICONS[i]
              return (
                <li key={c}>
                  <IconBadge icon={Icon} />
                  <span>{c}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="sch-title">
        <div className="wrap split">
          <div>
            <h2 id="sch-title">Seguro de viaje Schengen</h2>
            <p className="split__text">El seguro que te piden para la visa Schengen. Verificamos la póliza específica antes de emitirla.</p>
            <p className="price-inline">
              desde <span className="tabular">$5.75</span> por día y persona
            </p>
            <p className="fine">Tarifa referencial sujeta a disponibilidad y condiciones del plan contratado.</p>
          </div>
          <ul className="checks checks--boxed">
            {SEGURO.schengen.map((s) => (
              <li key={s}>
                <Check size={18} aria-hidden="true" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="cotizacion" aria-label="Solicitar cotización de seguro">
        <div className="wrap form-layout">
          <div>
            <h2>Cotiza tu seguro</h2>
            <p className="split__text">Usa la calculadora para una estimación y envíanos tus datos. Un asesor confirma el plan y el precio contigo. No emitimos pólizas ni cobramos en línea.</p>
            <div style={{ marginTop: '2rem' }}>
              <h3>Preguntas frecuentes</h3>
              <div style={{ marginTop: '1rem' }}>
                <Faq items={SEGURO.faq} />
              </div>
            </div>
          </div>
          <InsuranceForm estimate={estimate} />
        </div>
      </section>
    </>
  )
}
