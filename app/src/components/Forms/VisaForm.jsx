import FormShell from './FormShell.jsx'
import { TextField, SelectField, ChoiceGroup } from './Fields.jsx'
import PhoneField from './PhoneField.jsx'
import { useRequestForm, isBlank, phoneProblem, validEmail } from '../../lib/forms.js'
import { CONSULTA, publishedVisas } from '../../data/visas.js'

// Formulario de asesoría de visas (§5.8, lámina 08).
export default function VisaForm({ defaultService = '' }) {
  const services = [...publishedVisas().map((v) => ({ value: v.slug, label: v.name, renewal: v.askRenewal })), { value: CONSULTA.slug, label: CONSULTA.name }]

  const form = useRequestForm({
    service: 'visa',
    initial: { name: '', phone: '', email: '', visa: defaultService, renewal: '', student: '', mode: '', notes: '' },
    validate: (v) => ({
      name: isBlank(v.name) && 'Escribe tu nombre completo.',
      phone: phoneProblem(v.phone),
      email: !isBlank(v.email) && !validEmail(v.email) && 'Revisa el correo. Ejemplo: nombre@correo.com.',
      visa: isBlank(v.visa) && 'Elige el servicio que te interesa.',
      renewal: services.find((s) => s.value === v.visa)?.renewal && isBlank(v.renewal) && 'Indícanos si es primera vez o renovación.',
      student: isBlank(v.student) && 'Indícanos si eres estudiante.',
      mode: v.visa === 'consulta' && isBlank(v.mode) && 'Elige cómo prefieres la consulta.',
    }),
  })
  const { field, values } = form
  const selected = services.find((s) => s.value === values.visa)

  return (
    <FormShell
      form={form}
      title="Solicita tu asesoría"
      intro="Déjanos tus datos y un asesor te contactará. Responder no tiene costo."
      submitLabel="Enviar solicitud"
      whatsappText={`¡Hola, Book&Travel! Me interesa la asesoría de ${selected?.label ?? 'visas'}.`}
    >
      <div className="span-2">
        <TextField label="Nombre completo" autoComplete="name" {...field('name')} />
      </div>
      <PhoneField value={values.phone} error={form.errors.phone} onChange={(v) => form.set('phone', v)} />
      <TextField label="Correo" type="email" autoComplete="email" optional {...field('email')} />
      <div className="span-2">
        <SelectField label="Servicio" {...field('visa')}>
          <option value="">Elige un servicio</option>
          {services.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </SelectField>
      </div>
      {selected?.renewal && (
        <div className="span-2">
          <ChoiceGroup legend="¿Es tu primera vez o una renovación?" options={['Primera vez', 'Renovación']} {...field('renewal')} />
        </div>
      )}
      <div className="span-2">
        <ChoiceGroup
          legend="¿Eres estudiante?"
          hint="Con certificado de matrícula vigente tienes 50% de descuento en honorarios."
          options={['Sí', 'No']}
          {...field('student')}
        />
      </div>
      {values.visa === 'consulta' && (
        <div className="span-2">
          <ChoiceGroup legend="¿Cómo prefieres la consulta?" options={['Presencial', 'Virtual']} {...field('mode')} />
        </div>
      )}
      <div className="span-2">
        <TextField as="textarea" label="Observaciones" optional placeholder="Cuéntanos tu fecha estimada de viaje o tus dudas" {...field('notes')} />
      </div>
    </FormShell>
  )
}
