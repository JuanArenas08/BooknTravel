import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { AirplaneTilt, Sparkle, UserCircle } from '../Icons/index.jsx'
import Stepper, { Step } from '../reactbits/Stepper/Stepper.jsx'
import { FormDone, Consents, SendError } from './FormShell.jsx'
import { TextField, ChoiceGroup, CheckGroup } from './Fields.jsx'
import PhoneField from './PhoneField.jsx'
import DateField from '../DateField/DateField.jsx'
import CityPicker from '../CityPicker/CityPicker.jsx'
import TravelerCounter from '../TravelerCounter/TravelerCounter.jsx'
import { WhatsAppIcon } from '../ui/Icons.jsx'
import { whatsappLink, CONFIG } from '../../data/site.js'
import { useRequestForm, isBlank, phoneProblem, dateProblem, isoToday, isoMax } from '../../lib/forms.js'
import { childAgesProblem } from '../../lib/travelerAges.js'
import './Forms.css'

// Cotización de paquete en 3 pasos con el Stepper de React Bits (§6.4, lámina 09).
// Cada paso se valida antes de avanzar; el último envía la solicitud.
export default function PackageForm({ paquete, preferredOrigin = '', onOriginChange, initialDate = '', initialTravelers = 2 }) {
  const hasResorts = Boolean(paquete.resorts)
  const root = useRef(null)
  const [step, setStep] = useState(1)
  const form = useRequestForm({
    service: `paquete:${paquete.slug}`,
    initial: { name: '', phone: '', city: preferredOrigin, date: initialDate, adults: initialTravelers, kids: 0, infants: 0, kidsAges: '', extras: [], resort: '', notes: '' },
    validate: (v) => ({
      name: isBlank(v.name) && 'Escribe tu nombre.',
      phone: phoneProblem(v.phone),
      city: isBlank(v.city) && 'Elige tu ciudad de salida.',
      date: dateProblem(v.date),
      adults: (v.adults + v.kids + v.infants < 1 ? 'Agrega al menos un viajero.' : v.infants > 0 && v.adults < 1 ? 'Agrega al menos un adulto para viajar con infantes.' : null),
      kidsAges: childAgesProblem(v.kidsAges, v.kids),
      guardian: (v.kids > 0 || v.infants > 0) && !v.guardian && 'Para incluir menores, confirma que eres su madre, padre o representante legal.',
      resort: hasResorts && isBlank(v.resort) && 'Elige un tipo de resort o «Necesito asesoramiento».',
    }),
  })
  const { field, values, set, errors, status } = form
  const toggleExtra = (x) => set('extras', values.extras.includes(x) ? values.extras.filter((e) => e !== x) : [...values.extras, x])
  const wa = `¡Hola, Book&Travel! Quiero cotizar el paquete ${paquete.name}.`
  const applyOrigin = useEffectEvent(value => set('city', value))
  useEffect(() => {
    if (preferredOrigin) applyOrigin(preferredOrigin)
  }, [preferredOrigin]) // La salida cambia sin borrar los demás datos del viajero.

  const STEP_FIELDS = { 1: ['date', 'city', 'adults', 'kidsAges'], 2: ['resort'], 3: ['name', 'phone', 'privacy', 'guardian'] }

  if (status === 'success') return <FormDone reset={() => (form.reset(), setStep(1))} whatsappText={wa} />

  return (
    <form className="form-card form-card--stepper" ref={root} noValidate onSubmit={(e) => e.preventDefault()}>
      <h3 className="form-card__title">Cotiza tu viaje</h3>
      <p className="form-card__intro">Gratis y sin compromiso. Un asesor verifica tarifa y disponibilidad.</p>
      <Stepper
        step={step}
        onStepChange={setStep}
        theme="light"
        accentColor="#003c6a"
        width="100%"
        frame={false}
        linear
        backButtonText="Atrás"
        nextButtonText="Continuar"
        completeButtonText={status === 'sending' ? 'Enviando…' : CONFIG.formEndpoint ? 'Solicitar cotización' : 'Continuar en WhatsApp'}
        nextButtonProps={{
          disabled: status === 'sending',
          onClick: (e) => {
            if (!form.check(STEP_FIELDS[step], root.current)) {
              e.preventDefault()
              return
            }
            if (step === 3) {
              e.preventDefault()
              if (CONFIG.formEndpoint) form.send(root.current)
              else form.openWhatsApp(wa, root.current)
            }
          },
        }}
        className="booking-stepper"
      >
        <Step title="Tu viaje" icon={<AirplaneTilt size={16} weight="bold" />}>
          <div className="form-grid">
            <div className="span-2">
              <DateField label="Fecha tentativa de salida" name="date" value={values.date} error={errors.date} min={isoToday()} max={isoMax()} onChange={(v) => set('date', v)} />
            </div>
            <div className="span-2">
              <CityPicker photos={paquete.cityPhotos} value={values.city} error={errors.city} onChange={v => { set('city', v); onOriginChange?.(v) }} />
              <p className="field__hint city__note" aria-live="polite">
                {paquete.homeTransfer && values.city === 'UIO' ? 'El traslado desde casa aplica solo para salidas y retornos por Guayaquil.' : ' '}
              </p>
            </div>
            <div className="span-2">
              <span className="field__label" style={{ display: 'block', marginBottom: '0.4rem' }}>
                Confirma cuántos adultos, niños e infantes viajan
              </span>
              <TravelerCounter adults={values.adults} kids={values.kids} infants={values.infants} onAdults={(n) => set('adults', n)} onKids={(n) => set('kids', n)} onInfants={(n) => set('infants', n)} error={errors.adults} />
            </div>
            {values.kids > 0 && (
              <div className="span-2">
                <TextField label="Edades de los niños" placeholder="Ejemplo: 4 y 9 años" {...field('kidsAges')} />
              </div>
            )}
          </div>
        </Step>
        <Step title="Extras" icon={<Sparkle size={16} weight="bold" />}>
          <div className="form-grid">
            {hasResorts && (
              <div className="span-2">
                <ChoiceGroup legend="Tipo de resort" options={[...paquete.resorts.map((r) => r.name), 'Necesito asesoramiento']} {...field('resort')} />
              </div>
            )}
            {paquete.extras?.length > 0 && (
              <div className="span-2">
                <CheckGroup legend="Actividades opcionales" options={paquete.extras.map((e) => e.name)} values={values.extras} onToggle={toggleExtra} hint="Sujetas a disponibilidad y con costo adicional." />
              </div>
            )}
            <div className="span-2">
              <TextField as="textarea" label="Observaciones" optional placeholder="Habitación, fechas flexibles, celebraciones…" {...field('notes')} />
            </div>
          </div>
        </Step>
        <Step title="Tus datos" icon={<UserCircle size={16} weight="bold" />}>
          <div className="form-grid">
            <div className="span-2">
              <TextField label="Nombre completo" autoComplete="name" {...field('name')} />
            </div>
            <div className="span-2">
              <PhoneField value={values.phone} error={errors.phone} onChange={(v) => set('phone', v)} />
            </div>
          </div>
          <Consents form={form} minors={values.kids > 0 || values.infants > 0} />
          {status === 'error' && <SendError problem={form.problem} />}
        </Step>
      </Stepper>
      {!CONFIG.formEndpoint && <p className="fine form-note">Se abrirá WhatsApp con los datos del viaje. Revisa el mensaje y pulsa Enviar allí.</p>}
      <p className="form-alt">
        ¿Prefieres hablar con alguien?{' '}
        <a href={whatsappLink(wa)} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon width="16" height="16" /> Escríbenos por WhatsApp
        </a>
      </p>
    </form>
  )
}
