import { CaretLeft, CaretRight } from '../Icons/index.jsx'
import './SlideControls.css'

const number = n => String(n).padStart(2, '0')

export default function SlideControls({ index, count, change, label, item, duration }) {
  return (
    <div className="showcase__controls" role="group" aria-label={label}>
      <span aria-hidden="true">{number(index + 1)}</span>
      <div className="showcase__meter" aria-hidden="true">
        {duration ? (
          <span key={index} className="showcase__elapsed" style={{ animationDuration: duration + 'ms' }} />
        ) : (
          <span style={{ width: (index + 1) * 100 / count + '%' }} />
        )}
      </div>
      <span aria-hidden="true">{number(count)}</span>
      <button type="button" onClick={() => change(-1)} aria-label={item + ' anterior'}><CaretLeft size={22} /></button>
      <button type="button" onClick={() => change(1)} aria-label={item + ' siguiente'}><CaretRight size={22} /></button>
    </div>
  )
}
