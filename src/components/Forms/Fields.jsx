import { useId } from 'react'
import { AlertCircle } from '../Icons/index.jsx'

// Campos con etiqueta permanente, ayuda y error junto al campo (§2, §16.1).

function Message({ id, error, hint }) {
  if (error)
    return (
      <p className="field__error" id={id} role="alert">
        <AlertCircle size={16} aria-hidden="true" /> {error}
      </p>
    )
  if (hint)
    return (
      <p className="field__hint" id={id}>
        {hint}
      </p>
    )
  return null
}

export function TextField({ label, name, value, onChange, error, hint, optional, type = 'text', as, children, ...rest }) {
  const id = useId()
  const msgId = `${id}-msg`
  const Tag = as || 'input'
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id} className="field__label">
        {label} {optional && <span className="field__opt">(opcional)</span>}
      </label>
      <Tag
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        type={Tag === 'input' ? type : undefined}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error || hint ? msgId : undefined}
        className="field__control"
        {...rest}
      >
        {children}
      </Tag>
      <Message id={msgId} error={error} hint={hint} />
    </div>
  )
}

export function SelectField(props) {
  return <TextField as="select" {...props} />
}

export function ChoiceGroup({ legend, name, value, onChange, options, error, hint, optional }) {
  const id = useId()
  return (
    <fieldset className={`field choice ${error ? 'has-error' : ''}`} aria-describedby={error || hint ? `${id}-msg` : undefined}>
      <legend className="field__label">
        {legend} {optional && <span className="field__opt">(opcional)</span>}
      </legend>
      <div className="choice__row">
        {options.map((o) => {
          const opt = typeof o === 'string' ? { value: o, label: o } : o
          return (
            <label key={opt.value} className="choice__pill">
              <input type="radio" name={name} value={opt.value} checked={value === opt.value} onChange={onChange} />
              <span>{opt.label}</span>
            </label>
          )
        })}
      </div>
      <Message id={`${id}-msg`} error={error} hint={hint} />
    </fieldset>
  )
}

export function CheckGroup({ legend, values = [], onToggle, options, hint }) {
  const id = useId()
  return (
    <fieldset className="field choice" aria-describedby={hint ? `${id}-msg` : undefined}>
      <legend className="field__label">
        {legend} <span className="field__opt">(opcional)</span>
      </legend>
      <div className="choice__grid">
        {options.map((o) => (
          <label key={o} className="choice__check">
            <input type="checkbox" checked={values.includes(o)} onChange={() => onToggle(o)} />
            <span>{o}</span>
          </label>
        ))}
      </div>
      <Message id={`${id}-msg`} hint={hint} />
    </fieldset>
  )
}

export function Checkbox({ name, checked, onChange, error, children }) {
  const id = useId()
  return (
    <div className={`field consent ${error ? 'has-error' : ''}`}>
      <label className="consent__label" htmlFor={id}>
        <input
          id={id}
          type="checkbox"
          name={name}
          checked={checked}
          onChange={onChange}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${id}-msg` : undefined}
        />
        <span>{children}</span>
      </label>
      <Message id={`${id}-msg`} error={error} />
    </div>
  )
}
