import SplitTicket from '../Art/SplitTicket.jsx'
import { Bank, FileText, ShieldCheck, UserFocus } from '../Icons/index.jsx'
import './VisaExclusions.css'

function iconFor(label) {
  if (/seguro/i.test(label)) return ShieldCheck
  if (/foto/i.test(label)) return UserFocus
  if (/document|impresi/i.test(label)) return FileText
  return Bank
}

/** Pagos externos como talones sueltos, separados del pase de la asesoría. */
export default function VisaExclusions({ visa }) {
  return (
    <aside className="visa-exclusions" aria-labelledby="extras-title">
      <div className="visa-exclusions__head">
        <h3 id="extras-title">¿Qué se paga por separado?</h3>
        <SplitTicket />
      </div>
      <dl>
        {visa.excludes.map(([label, details]) => {
          const Icon = iconFor(label)
          return (
            <div key={label} className="extra-stub">
              <dt><span className="extra-stub__icon"><Icon size={34} /></span>{label}</dt>
              <dd>{details}{label === 'Seguro de viaje' && visa.insurance && <> <a href="#seguro">Calcular mi seguro</a></>}</dd>
            </div>
          )
        })}
      </dl>
      {visa.note && <p className="visa-exclusions__note">{visa.note}</p>}
    </aside>
  )
}
