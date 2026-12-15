import { Plus } from '../Icons/index.jsx'
import {
  Root as Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionContent,
} from '@animate-ui/react/primitives/radix-ui/accordion'
import './Faq.css'

/**
 * Preguntas frecuentes con el acordeón animado de Animate UI (Radix + motion).
 * items: [[pregunta, respuesta], ...]
 */
export default function Faq({ items }) {
  return (
    <Accordion type="multiple" className="faq">
      {items.map(([q, a], i) => (
        <AccordionItem key={q} value={`q${i}`} className="faq__item">
          <AccordionHeader className="faq__head">
            <AccordionTrigger className="faq__trigger">
              <span>{q}</span>
              <Plus className="faq__icon" size={22} aria-hidden="true" />
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionContent className="faq__content">
            <p>{a}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
