import { TextField } from './Fields.jsx'
import { onlyDigits } from '../../lib/forms.js'

// Número de teléfono de Ecuador: solo dígitos, máximo 10.
export default function PhoneField({ value, onChange, error, label = 'Número de teléfono' }) {
  return (
    <TextField
      label={label}
      name="phone"
      type="tel"
      inputMode="numeric"
      autoComplete="tel-national"
      maxLength={10}
      placeholder="0958831667"
      value={value}
      error={error}
      hint="10 dígitos, sin espacios."
      onChange={(e) => onChange(onlyDigits(e.target.value))}
    />
  )
}
