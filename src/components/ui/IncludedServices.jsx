import { useId } from 'react'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'

// Cada servicio conserva su texto original y aparece en una sola categoría.
function groupServices(services) {
  const groups = [
    { title: 'Vuelos y traslados', items: [] },
    { title: 'Estancia y comidas', items: [] },
    { title: 'Experiencias y asistencia', items: [] },
  ]
  for (const text of services) {
    const group = /vuelos|equipaje|artículo personal|traslados/i.test(text) ? 0
      : /noches|alojamiento|alimentación|desayunos|bebidas|piscinas/i.test(text) ? 1 : 2
    groups[group].items.push(text)
  }
  return groups.filter(group => group.items.length)
}

export default function IncludedServices({ includes }) {
  const id = useId()
  return (
    <div className="service-groups">
      {groupServices(includes).map(({ title, items }, index) => (
        <Accordion key={title} defaultExpanded disableGutters elevation={0}
          className="service-group" slotProps={{ heading: { component: 'h4' } }}>
          <AccordionSummary
            id={id + index + '-title'} aria-controls={id + index + '-content'}
            expandIcon={<span className="service-group__toggle" aria-hidden="true">+</span>}
          >
            <span className="service-group__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <span className="service-group__heading">
              <span>{title}</span>
              <span className="service-group__count">{items.length} {items.length === 1 ? 'servicio incluido' : 'servicios incluidos'}</span>
            </span>
          </AccordionSummary>
          <AccordionDetails id={id + index + '-content'}>
            <ul className="inc-exc__list service-group__items">
              {items.map(text => <li key={text}>{text}</li>)}
            </ul>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  )
}
