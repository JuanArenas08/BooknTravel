// Servicios de asesoría de visas (documento maestro §5).
// Tarifas en USD por solicitante: honorarios de asesoría, nunca tasas externas.
// `published: false` oculta el servicio del menú, footer, índice y su ruta.
import { IMAGES } from './images.js'

export const CONSULTA = {
  slug: 'consulta',
  name: 'Consulta personalizada',
  general: 20,
  student: 10,
  summary:
    'Evaluamos tu perfil laboral, económico, familiar y migratorio, y te damos un análisis orientativo de viabilidad, requisitos, costos y recomendaciones.',
  points: [
    'Presencial en nuestra oficina o virtual.',
    'Pago previo con factura. Sin duración fija: resolvemos tus dudas.',
    'Si contratas la asesoría completa para el mismo solicitante dentro del mismo mes calendario, te descontamos lo que pagaste por la consulta.',
    'No reembolsable una vez realizada, sin perjuicio de tus derechos legales.',
    'La información general sobre visas no tiene costo.',
  ],
}

export const VISAS = [
  {
    slug: 'americana',
    image: IMAGES.nuevaYork,
    serviceImage: IMAGES.puenteBrooklyn,
    code: 'USA',
    name: 'Visa americana B1/B2',
    short: 'Turismo y negocios de corta estancia, primera vez o renovación.',
    general: 80,
    student: 40,
    published: true,
    intro:
      'Asesoría para la visa de turismo y negocios de corta estancia de Estados Unidos, ya sea tu primera solicitud o una renovación.',
    facts: [
      { label: 'Vigencia', value: 'Hasta 10 años, según decisión consular' },
      { label: 'Entradas', value: 'Múltiples, según decisión consular' },
      { label: 'Plazos', value: 'Sujetos a disponibilidad de citas' },
    ],
    includes: [
      'Evaluación de tu perfil',
      'Orientación de requisitos',
      'Llenado del formulario DS-160',
      'Asistencia para el pago de la tasa',
      'Agendamiento de cita',
      'Revisión documental',
      'Preparación y simulación de entrevista',
      'Seguimiento',
    ],
    excludes: [
      ['Tasa consular', 'Te confirmamos el valor vigente antes del pago.'],
      ['Fotografía', 'El costo de la foto para la solicitud corre por tu cuenta.'],
    ],
    askRenewal: true,
    insurance: false,
    faq: [
      ['¿Atienden primera vez y renovación?', 'Sí. Te orientamos en ambos casos y revisamos qué aplica según tu situación.'],
      ['¿Ustedes consiguen la cita?', 'Te ayudamos a agendarla. La fecha depende de la disponibilidad del consulado.'],
      ['¿Cómo me preparan para la entrevista?', 'Hacemos una simulación con preguntas frecuentes y revisamos tus documentos de respaldo.'],
      ['¿Garantizan la aprobación?', 'No. La decisión es exclusiva del consulado. Nuestra asesoría te ayuda a presentar tu solicitud de la mejor forma.'],
      ['¿La tasa consular está incluida?', 'No. La tasa se paga aparte al gobierno de Estados Unidos.'],
    ],
  },
  {
    slug: 'esta',
    image: IMAGES.miami,
    serviceImage: IMAGES.florida,
    code: 'ESTA',
    name: 'ESTA',
    short: 'Autorización electrónica para viajar a EE. UU. sin visa, si tu pasaporte es elegible.',
    general: 50,
    student: 25,
    published: true,
    intro:
      'La ESTA es una autorización electrónica de viaje del Programa de Exención de Visa. No es una visa. El pasaporte ecuatoriano por sí solo no es elegible: evaluamos si tienes otra nacionalidad o pasaporte que sí lo sea.',
    facts: [
      { label: 'Vigencia', value: 'Generalmente hasta 2 años o hasta que venza el pasaporte' },
      { label: 'Estancia', value: 'Hasta 90 días por viaje, según la autoridad' },
      { label: 'Plazos', value: 'Solicítala con antelación (referencia: 72 horas)' },
    ],
    includes: [
      'Revisión de elegibilidad',
      'Llenado del formulario',
      'Asistencia para el pago',
      'Seguimiento',
      'Entrega del resultado',
    ],
    excludes: [
      ['Tasa del Gobierno de EE. UU.', 'Se paga al presentar la solicitud ESTA. Te confirmamos el importe vigente.'],
    ],
    askRenewal: false,
    insurance: false,
    faq: [
      ['¿Puedo pedir ESTA con pasaporte ecuatoriano?', 'Solo con el pasaporte ecuatoriano no. Necesitas otra nacionalidad o pasaporte elegible. Lo revisamos contigo.'],
      ['¿Cuál es la diferencia con la visa?', 'La ESTA es una autorización electrónica para países del Programa de Exención de Visa; la visa B1/B2 es un trámite consular con entrevista.'],
      ['¿Cuánto dura?', 'Generalmente hasta dos años o hasta que venza tu pasaporte, lo que ocurra primero.'],
      ['¿Tener ESTA garantiza la entrada?', 'No. La autoridad migratoria decide en el punto de entrada.'],
    ],
  },
  {
    slug: 'schengen',
    image: IMAGES.paris,
    serviceImage: IMAGES.operaParis,
    code: 'EU',
    name: 'Visa Schengen',
    short: 'Corta estancia en países del espacio Schengen.',
    general: 120,
    student: 60,
    published: true,
    intro:
      'Asesoría completa para la visa de corta estancia del espacio Schengen: hasta 90 días en cualquier período de 180 días.',
    facts: [
      { label: 'Estancia', value: 'Hasta 90 días en cualquier período de 180 días' },
      { label: 'Entradas', value: 'Única, doble o múltiple, según la autoridad' },
      { label: 'Plazos', value: 'Referencia de 15 a 45 días, sin garantía' },
    ],
    includes: [
      'Evaluación de perfil',
      'Orientación de requisitos',
      'Formularios',
      'Agendamiento de cita',
      'Revisión documental',
      'Reservas aéreas y hoteleras, itinerario o circuito',
      'Organización completa de la carpeta (sin impresión)',
      'Preparación y seguimiento',
      'Orientación sobre el seguro de viaje',
    ],
    excludes: [
      ['Tasas y citas', 'Tasas consulares y cargos de BLS por agendamiento o servicio, si corresponden.'],
      ['Documentación', 'Fotografías, impresión, traducciones y legalizaciones que requiera tu expediente.'],
      ['Seguro de viaje', 'La póliza Schengen se cotiza según los días de tu estancia.'],
    ],
    note: 'Las reservas para el expediente no suponen la compra de vuelos ni alojamiento. Solo se compran si los contratas.',
    askRenewal: false,
    insurance: true,
    faq: [
      ['¿En qué país debo aplicar?', 'En el país de tu destino principal o, si no lo hay, el de primera entrada. Lo definimos contigo según tu itinerario.'],
      ['¿Qué documentos necesito?', 'Depende de tu perfil. En la asesoría te damos la lista exacta y revisamos cada documento.'],
      ['¿Las reservas son reales?', 'Sí, son auténticas y adecuadas a los requisitos. No implican compra de servicios salvo contratación expresa.'],
      ['¿Necesito seguro?', 'Sí, con cobertura médica mínima de EUR 30.000. Podemos cotizarlo contigo.'],
      ['¿Cuánto demora?', 'Como referencia, de 15 a 45 días. Los plazos los fija la autoridad y pueden variar.'],
      ['¿Garantizan la aprobación?', 'No. La decisión es exclusiva del consulado.'],
    ],
  },
  {
    slug: 'alemania',
    image: IMAGES.berlin,
    serviceImage: IMAGES.munich,
    code: 'DE',
    name: 'Visa Alemania',
    short: 'Servicio Schengen específico para viajar a Alemania, incluidas visitas familiares.',
    general: 150,
    student: 75,
    published: true,
    intro:
      'Asesoría específica para la visa Schengen de corta estancia con destino principal Alemania. Incluye orientación para quienes visitan a familiares o amigos.',
    facts: [
      { label: 'Estancia', value: 'Corta estancia Schengen' },
      { label: 'Entradas', value: 'Según decisión de la autoridad' },
      { label: 'Visita familiar', value: 'Carta de invitación y Verpflichtungserklärung, cuando corresponda' },
    ],
    includes: [
      'Evaluación de perfil',
      'Orientación de requisitos',
      'Formularios',
      'Cita',
      'Revisión documental',
      'Reservas aéreas y hoteleras cuando procedan',
      'Itinerario',
      'Organización de la carpeta (sin impresión)',
      'Preparación, seguimiento y orientación de seguro',
    ],
    excludes: [
      ['Tasas consulares', 'El consulado fija el importe que debes pagar por tu solicitud.'],
      ['Documentación', 'Fotografías, impresión, traducciones y legalizaciones que requiera tu expediente.'],
      ['Seguro de viaje', 'La póliza Schengen se cotiza según los días de tu estancia.'],
    ],
    special: {
      title: '¿Visitas a familiares o amigos?',
      text: 'Te orientamos con la carta de invitación y con la declaración formal de compromiso (Verpflichtungserklärung) que tu anfitrión puede gestionar en Alemania, cuando corresponda.',
    },
    askRenewal: false,
    insurance: true,
    faq: [
      ['¿Qué es la carta de invitación?', 'Un documento de tu anfitrión en Alemania que explica la visita. Te ayudamos a revisar que esté completa.'],
      ['¿Qué es la Verpflichtungserklärung?', 'Una declaración formal de compromiso con la que tu anfitrión puede asumir gastos de tu estancia. Te orientamos cuando aplica.'],
      ['¿Y si visito varios países?', 'Se aplica en el país de destino principal. Si es Alemania, este servicio es el indicado.'],
      ['¿Necesito seguro?', 'Sí, con cobertura médica mínima de EUR 30.000.'],
      ['¿Garantizan la aprobación?', 'No. La decisión es exclusiva de la autoridad consular.'],
    ],
  },
  {
    slug: 'canada',
    code: 'CA',
    name: 'Visa Canadá',
    short: 'Visa de visitante, trámite en línea con biometría.',
    general: 150,
    student: 75,
    // Bloqueo de publicación (§5.7): mantener en false hasta confirmar autorización.
    published: false,
    intro: 'Visa de visitante de Canadá, trámite en línea con biometría.',
    facts: [
      { label: 'Vigencia', value: 'Hasta 10 años, según pasaporte y decisión oficial' },
      { label: 'Entradas', value: 'Únicas o múltiples, según la autoridad' },
      { label: 'Plazos', value: 'Variables' },
    ],
    includes: ['Evaluación', 'Formularios', 'Documentación', 'Reservas e itinerario', 'Carpeta digital', 'Asistencia de tasas', 'Cita biométrica', 'Orientación de envío de pasaporte', 'Seguimiento'],
    excludes: [
      ['Tasas y citas', 'Tasas de visa y biometría, y cargos VFS.'],
      ['Documentación', 'Traducciones e impresión.'],
      ['Seguro de viaje', 'La póliza se cotiza por separado.'],
    ],
    askRenewal: false,
    insurance: true,
    faq: [],
  },
]

export const publishedVisas = () => VISAS.filter((v) => v.published)
export const getVisa = (slug) => VISAS.find((v) => v.slug === slug && v.published)
