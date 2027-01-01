import { CONFIG, whatsappLink } from '../data/site.js'

const LABELS = {
  name: 'Nombre', phone: 'Teléfono', email: 'Correo', visa: 'Servicio',
  renewal: 'Trámite', student: 'Estudiante', mode: 'Consulta',
  destination: 'Destino', start: 'Salida', end: 'Retorno',
  travelers: 'Viajeros', ages: 'Edades', type: 'Tipo de seguro',
  city: 'Ciudad de salida', date: 'Fecha tentativa', adults: 'Adultos',
  kids: 'Niños (2 a 11 años)', infants: 'Infantes (0 a 1 año)', kidsAges: 'Edades de los niños', extras: 'Opcionales',
  resort: 'Tipo de resort', notes: 'Observaciones',
}

export function requestMessage(intro, values, sourceUrl) {
  const lines = Object.entries(LABELS).flatMap(([key, label]) => {
    const value = values[key]
    if (value === '' || value == null || value === false) return []
    if ((key === 'kids' || key === 'infants') && Number(value) === 0) return []
    if (key === 'kidsAges' && Number(values.kids) === 0) return []
    if (Array.isArray(value) && !value.length) return []
    const readable = Array.isArray(value) ? value.join(', ') :
      /^\d{4}-\d{2}-\d{2}$/.test(String(value)) ? String(value).split('-').reverse().join('/') :
      key === 'city' ? ({ GYE: 'Guayaquil', UIO: 'Quito' }[value] || value) : value
    return [`${label}: ${readable}`]
  })
  return [intro, ...lines, ...(sourceUrl ? ['', `Solicitud desde: ${sourceUrl}`] : [])].join('\n')
}

export function requestSource(pathname, sectionId) {
  // Solo la ruta pública y el ancla del formulario. Nunca parámetros ni datos del visitante.
  const path = '/' + String(pathname || '').split(/[?#]/, 1)[0].replace(/^\/+|\/+$/g, '')
  const section = sectionId && /^[a-z0-9-]+$/i.test(sectionId) ? `#${sectionId}` : ''
  return CONFIG.siteUrl.replace(/\/+$/, '') + path + section
}

export function openRequestInWhatsApp(intro, values, sourceUrl) {
  window.open(whatsappLink(requestMessage(intro, values, sourceUrl)), '_blank', 'noopener,noreferrer')
}
