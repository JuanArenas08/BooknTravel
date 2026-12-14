// Textos de Inicio, seguros, nosotros, permisos y páginas legales (documento maestro §4, §7–§14).

export const SEGURO = {
  dailyRate: 5.75,
  coverages: [
    'Asistencia médica por enfermedad o accidente',
    'Medicamentos',
    'Emergencias y traslado médico',
    'Pérdida o demora de equipaje',
    'Repatriación sanitaria o funeraria',
    'Asistencia 24/7',
  ],
  schengen: [
    'Cobertura médica mínima de EUR 30.000',
    'Válido en todo el espacio Schengen',
    'Durante toda tu estancia prevista',
    'Asistencia médica y repatriación',
    'Certificado para tu solicitud de visa',
  ],
  faq: [
    ['¿El seguro es obligatorio para la visa Schengen?', 'Sí. Se exige un seguro con cobertura médica mínima de EUR 30.000 válido en todo el espacio Schengen.'],
    ['¿Puedo contratar solo el seguro?', 'Sí. No necesitas comprar un paquete ni una asesoría de visa con nosotros.'],
    ['¿Cubre enfermedades preexistentes?', 'Depende del plan y del proveedor. Te explicamos los límites y exclusiones antes de contratar.'],
    ['¿Me dan el certificado para la embajada?', 'Sí, el seguro Schengen incluye el certificado para tu solicitud.'],
    ['¿Tienen seguros para otros destinos?', 'Sí, trabajamos con diferentes proveedores para viajes internacionales.'],
  ],
}

export const HOME_FAQ = [
  ['¿Cotizar tiene algún costo?', 'No. Las cotizaciones de paquetes y seguros son gratuitas, igual que la información general sobre visas.'],
  ['¿Cómo pago mi paquete?', 'Con un abono inicial que depende de tu cotización, y completas el saldo hasta 30 días antes de viajar, salvo condiciones particulares. Recibes factura y contrato.'],
  ['¿Garantizan que me aprueben la visa?', 'No. La decisión es exclusiva de la autoridad consular. Te acompañamos para que presentes tu solicitud de la mejor forma.'],
  ['¿Atienden en persona o en línea?', 'De las dos formas: en nuestra oficina del centro de Guayaquil o de forma virtual en todo Ecuador.'],
  ['¿Quién tiene traslado al aeropuerto?', 'Los viajeros de nuestros paquetes que salen y regresan por el aeropuerto de Guayaquil y viven en Guayaquil, Durán o Samborondón.'],
  ['¿Puedo comprar solo el seguro de viaje?', 'Sí. Te cotizamos el seguro aunque no contrates un paquete ni una asesoría.'],
]

export const NOSOTROS = {
  title: 'Más que una agencia, tu aliado para descubrir el mundo.',
  intro:
    'En Book&Travel creemos que cada viaje comienza con una ilusión y merece convertirse en una experiencia inolvidable. Somos una agencia de viajes ecuatoriana especializada en asesoría de visas, paquetes turísticos y seguros de viaje. Nuestro compromiso es brindarte una atención personalizada, transparente y profesional, acompañándote en cada etapa de tu viaje.',
  story: [
    'Mi trayectoria en el sector turístico comenzó en el año 2022, donde descubrí mi pasión por ayudar a las personas a conocer nuevos destinos y vivir experiencias inolvidables.',
    'En octubre de 2024 nació Book&Travel, un proyecto que surge de mi formación profesional, experiencia y deseo de ofrecer un servicio turístico cercano, transparente y personalizado.',
    'Desde entonces, trabajamos con el compromiso de brindar seguridad y confianza a nuestros viajeros, acompañándolos desde la planificación hasta el regreso a casa.',
  ],
  quote: 'Cada viajero tiene una historia diferente, y queremos ser parte de ella.',
  mission:
    'Facilitar experiencias de viaje mediante servicios turísticos personalizados, confiables y accesibles, brindando acompañamiento profesional en cada etapa del proceso.',
  vision:
    'Ser una agencia de viajes reconocida en Ecuador por la calidad de sus servicios, la confianza de sus clientes y su compromiso con experiencias de viaje memorables.',
  values: ['Confianza', 'Transparencia', 'Profesionalismo', 'Compromiso', 'Empatía', 'Pasión por viajar'],
}

// Permisos (§12). `status` se muestra tal cual. `pdf` vacío = documento pendiente de subir.
export const PERMISOS = [
  { title: 'Registro de Turismo', detail: 'N.º 0993394427001.002.4012007 · Certificado emitido el 18/09/2026', status: 'Pendiente de inspección', pending: true, pdf: '' },
  { title: 'RUC', detail: '0993394427001', status: 'Declarado por la agencia', pdf: '' },
  { title: 'Licencia Única Anual de Funcionamiento (LUAF)', detail: 'Guayaquil', status: 'Declarado por la agencia', pdf: '' },
  { title: 'Patente municipal', detail: 'Guayaquil', status: 'Declarado por la agencia', pdf: '' },
  { title: 'Permiso del Cuerpo de Bomberos', detail: 'Guayaquil', status: 'Declarado por la agencia', pdf: '' },
]

// Testimonios escritos reales y autorizados (§10). Vacío = el bloque se oculta.
// Formato: { text, name, service, photo? }
export const TESTIMONIOS = []

// Testimonios FICTICIOS solo para la presentación (CONFIG.demoTestimonials).
// No son clientes reales: nunca publicar con estos datos.
export const TESTIMONIOS_DEMO = [
  {
    text: 'Me explicaron cada requisito de la visa americana con calma y practicamos la entrevista. Llegué al consulado mucho más tranquila.',
    name: 'María Fernanda L.',
    city: 'Guayaquil',
    service: 'Visa americana',
  },
  {
    text: 'Viajamos en familia a Punta Cana. El traslado al aeropuerto, el vuelo y el hotel estuvieron coordinados desde el primer día.',
    name: 'Carlos y Andrea M.',
    city: 'Samborondón',
    service: 'Paquete Punta Cana',
  },
  {
    text: 'Usé el 50% de estudiante para mi visa Schengen. Me ayudaron a ordenar toda la carpeta y a entender cada documento.',
    name: 'Daniela R.',
    city: 'Durán',
    service: 'Visa Schengen · Estudiante',
  },
  {
    text: 'Galápagos fue increíble. Respondían rápido por WhatsApp y nos entregaron factura y contrato antes de viajar.',
    name: 'José Luis P.',
    city: 'Quito',
    service: 'Paquete Galápagos',
  },
]

// Galería de fotos reales de clientes (§10). Vacío = bloque oculto o marcador.
// Formato: { src, alt }
export const GALERIA = []

export const PRIVACIDAD = [
  ['Responsable', 'Book&Travel, RUC 0993394427001, con domicilio en Guayaquil, es responsable del tratamiento de los datos recopilados por este sitio web y sus canales de atención.'],
  ['Información que recopilamos', 'Nombres, apellidos, datos de contacto, correo electrónico, preferencias de viaje y demás información necesaria para los servicios que solicitas.'],
  ['Finalidades', 'Atender consultas y cotizaciones, gestionar reservas y servicios turísticos, brindar asesoría de visas y seguros, comunicarte información de tus servicios y cumplir obligaciones legales y administrativas.'],
  ['Confidencialidad', 'Protegemos tu información y adoptamos medidas adecuadas contra el acceso, uso o divulgación no autorizados.'],
  ['Terceros', 'Cuando sea necesario para prestar el servicio, compartimos datos con aerolíneas, hoteles, operadores, aseguradoras, autoridades consulares y otros proveedores relacionados.'],
  ['Marketing', 'Solo te enviamos promociones si nos das tu consentimiento, y puedes retirarlo en cualquier momento.'],
  ['Tus derechos', 'Puedes ejercer tus derechos de acceso, rectificación, actualización, eliminación, oposición y demás reconocidos por la normativa ecuatoriana, cuando corresponda.'],
  ['Contacto', 'Escríbenos a bookandtravel.ec@gmail.com, llámanos al 095 883 1667 o visítanos en Víctor Manuel Rendón y Escobedo, Edificio Bolívar, piso 2, oficina 203, Guayaquil.'],
]

export const TERMINOS = [
  ['Cotizaciones y tarifas', 'Están sujetas a disponibilidad y variaciones hasta su confirmación. Los precios «Desde» son referenciales y dependen de fechas y condiciones.'],
  ['Reservas y pagos', 'El abono inicial se indica en tu cotización y el saldo se completa hasta 30 días antes del viaje, salvo un plazo particular. Los paquetes incluyen factura y contrato.'],
  ['Cambios, cancelaciones y reprogramaciones', 'Se rigen por las políticas de los proveedores, penalidades y diferencias tarifarias según el contrato y la normativa aplicable.'],
  ['Documentación', 'El viajero debe contar con pasaporte, visas, permisos y demás documentos exigidos. La agencia brinda orientación.'],
  ['Visas', 'Brindamos orientación y acompañamiento; la decisión es exclusiva de las autoridades. Los honorarios no incluyen tasas ni gastos externos, salvo indicación expresa.'],
  ['Consulta personalizada', 'Se paga por adelantado y no es reembolsable una vez realizada, sin perjuicio de tus derechos legales. Si contratas la asesoría completa del mismo solicitante en el mismo mes calendario, descontamos el importe abonado.'],
  ['Estudiantes', '50% de descuento en honorarios de asesoría de visas presentando certificado de matrícula vigente. No incluye tasas ni servicios de terceros.'],
  ['Traslados', 'Traslado domicilio, aeropuerto de Guayaquil, domicilio para clientes de paquetes en Guayaquil, Durán y Samborondón, con coordinación previa.'],
  ['Seguros', 'Coberturas, límites, exclusiones y asistencia según el plan y el proveedor.'],
  ['Circunstancias externas', 'Los itinerarios pueden verse afectados por clima, disposiciones gubernamentales, restricciones migratorias o cambios operacionales. La agencia brinda asistencia para buscar alternativas conforme al contrato y la normativa.'],
  ['Condiciones particulares', 'Se informan antes de contratar y se detallan en el contrato correspondiente. Estos términos complementan, no sustituyen, el contrato.'],
  ['Contacto', 'Escríbenos a bookandtravel.ec@gmail.com o llámanos al 095 883 1667.'],
]
