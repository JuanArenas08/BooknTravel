import { useEffect } from 'react'
import { Calculator } from '../Icons/index.jsx'
import FormShell from './FormShell.jsx'
import { TextField, ChoiceGroup } from './Fields.jsx'
import PhoneField from './PhoneField.jsx'
import DateField from '../DateField/DateField.jsx'
import { useRequestForm, isBlank, phoneProblem, dateProblem, isPositiveInt, isoToday, isoMax } from '../../lib/forms.js'
import { formatUSD } from '../Calculator/InsuranceCalculator.jsx'

// Formulario de seguro (§7.1, lámina 10). Recibe la estimación de la calculadora
// para no pedir dos veces el número de viajeros.
// ¿Alguna de las edades escritas es menor de 18?
const hasMinor = (ages = '') => (String(ages).match(/\d+/g) || []).some((n) => Number(n) < 18)

export default function InsuranceForm({ estimate }) {
  const form = useRequestForm({
    service: 'seguro',
    initial: { name: '', phone: '', destination: '', start: '', end: '', travelers: '1', ages: '', type: '', notes: '' },
    validate: (v) => ({
      name: isBlank(v.name) && 'Escribe tu nombre.',
      phone: phoneProblem(v.phone),
      destination: isBlank(v.destination) && 'Escribe tu destino.',
      start: dateProblem(v.start),
      end: dateProblem(v.end) || (v.start && v.end < v.start && 'El retorno debe ser después de la salida.'),
      travelers: !isPositiveInt(v.travelers) && 'Escribe un número entero mayor que 0.',
      type: isBlank(v.type) && 'Elige el tipo de seguro.',
      guardian: hasMinor(v.ages) && !v.guardian && 'Si viajan menores, confirma que eres su madre, padre o representante legal.',
    }),
  })
  const { field, set } = form

  useEffect(() => {
    if (estimate?.valid) {
      set('travelers', String(estimate.travelers))
      set('type', 'Schengen')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [estimate?.travelers, estimate?.valid])

  return (
    <FormShell minors={hasMinor(form.values.ages)}
      form={form}
      title="Solicita tu cotización"
      intro="Un asesor confirma el plan, la cobertura y el precio final contigo."
      submitLabel="Solicitar cotización"
      whatsappText="¡Hola, Book&Travel! Quiero cotizar un seguro de viaje."
    >
      {estimate?.valid && (
        <p className="estimate-note span-2" aria-live="polite">
          <Calculator size={20} aria-hidden="true" />
          <span>
            Tu estimación: {estimate.days} días × {estimate.travelers} {estimate.travelers === 1 ? 'viajero' : 'viajeros'} ={' '}
            <strong className="tabular">{formatUSD(estimate.total)}</strong>
          </span>
        </p>
      )}
      <div className="span-2">
        <TextField label="Nombre" autoComplete="name" {...field('name')} />
      </div>
      <PhoneField value={form.values.phone} error={form.errors.phone} onChange={(v) => set('phone', v)} />
      <TextField label="Destino" placeholder="Ejemplo: España, Francia" {...field('destination')} />
      <DateField label="Fecha de salida" name="start" value={form.values.start} error={form.errors.start} min={isoToday()} max={isoMax()} onChange={(v) => set('start', v)} />
      <DateField
        label="Fecha de retorno"
        name="end"
        value={form.values.end}
        error={form.errors.end}
        min={/^\d{4}-\d{2}-\d{2}$/.test(form.values.start) ? form.values.start : isoToday()}
        max={isoMax()}
        onChange={(v) => set('end', v)}
      />
      <TextField label="Número de viajeros" type="number" inputMode="numeric" min="1" step="1" {...field('travelers')} />
      <TextField label="Edades de los viajeros" optional placeholder="Ejemplo: 35 y 32" hint="Solo para tu cotización privada." {...field('ages')} />
      <div className="span-2">
        <ChoiceGroup legend="Tipo de seguro" options={['Schengen', 'Internacional', 'Necesito asesoramiento']} {...field('type')} />
      </div>
    </FormShell>
  )
}
