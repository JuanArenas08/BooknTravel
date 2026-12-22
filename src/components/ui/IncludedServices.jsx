import { useId, useState } from 'react'
import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Chip from '@mui/material/Chip'

// Cada servicio conserva su texto original y aparece en una sola categoría.
function groupServices(services) {
  const groups = [
    { title: 'Vuelos y traslados', label: 'Transporte', items: [] },
    { title: 'Estancia y comidas', label: 'Estancia', items: [] },
    { title: 'Experiencias y asistencia', label: 'Experiencias', items: [] },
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
  const [selected, setSelected] = useState(0)
  const groups = groupServices(includes)
  const labels = ['Todos', ...groups.map(group => group.label)]
  const counts = [includes.length, ...groups.map(group => group.items.length)]
  return (
    <div className="services-explorer">
      <Tabs value={selected} onChange={(_, value) => setSelected(value)}
        variant="scrollable" scrollButtons="auto" allowScrollButtonsMobile
        aria-label="Explorar servicios incluidos" className="services-tabs">
        {labels.map((label, index) => (
          <Tab key={label} id={id + '-tab-' + index} aria-controls={id + '-panel'}
            label={<span className="services-tabs__label">{label}<Chip label={counts[index]} size="small" /></span>} />
        ))}
      </Tabs>
      <div role="tabpanel" id={id + '-panel'} aria-labelledby={id + '-tab-' + selected}
        tabIndex={0} className="service-groups">
        {groups.map(({ title, items }, index) => selected === 0 || selected === index + 1 ? (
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
        ) : null)}
      </div>
    </div>
  )
}
