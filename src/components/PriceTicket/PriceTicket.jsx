import Counter from '../reactbits/Counter/Counter.jsx'
import './PriceTicket.css'

/**
 * Pase con talón: a la izquierda qué se paga y a la derecha cuánto.
 * Los dígitos del precio giran cuando cambia la selección.
 */
export default function PriceTicket({ media, title, detail, priceLabel, price, decimals = 0 }) {
  return (
    <div className="price-ticket" aria-live="polite">
      <div className="price-ticket__info">
        {media && <span className="price-ticket__media">{media}</span>}
        <p className="price-ticket__text"><strong>{title}</strong><span>{detail}</span></p>
      </div>
      <p className="price-ticket__stub">
        <span>{priceLabel}</span>
        <Counter tabular={false} value={price} decimals={decimals} prefix="$" fontSize="var(--price-size)" fontWeight={750} className="price-ticket__price" />
      </p>
    </div>
  )
}
