import { Plus } from '../Icons/index.jsx'
import {
  Root as Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionContent,
} from '@animate-ui/react/primitives/radix-ui/accordion'
import SmartImage from '../ui/SmartImage.jsx'
import './ResortStyles.css'

/** Estilos de resort: foto y título; el texto se abre al presionar, uno a la vez. */
export default function ResortStyles({ resorts }) {
  return (
    <Accordion type="single" collapsible className="resorts">
      {resorts.map((r) => (
        <AccordionItem key={r.key} value={r.key} className="resort">
          <AccordionHeader className="resort__head">
            <AccordionTrigger className="resort__trigger">
              {r.img && <SmartImage src={r.img.src} alt="" className="resort__photo" loading="lazy" width="900" height="720" />}
              <span className="resort__name">
                {r.name}
                <Plus className="resort__icon" size={20} aria-hidden="true" />
              </span>
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionContent className="resort__content">
            <p>{r.text}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
