import { IMAGES } from './images.js'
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
  title: 'Desde Guayaquil, contigo en cada viaje.',
  intro:
    'Génesis Espinoza fundó Book&Travel en octubre de 2024. Desde nuestra oficina en el centro de Guayaquil y en línea para todo Ecuador, te ayudamos a preparar tu visa, elegir un paquete y contratar tu seguro.',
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
  { title: 'Registro de Turismo', detail: 'N.º 0993394427001.002.4012007 · Certificado emitido el 18/09/2026', status: 'Trámite ratificado', pdf: 'documentos/registro-turismo.pdf' },
  { title: 'RUC', detail: '0993394427001', status: 'Certificado disponible', pdf: 'documentos/ruc.pdf' },
  { title: 'Licencia anual para el funcionamiento de establecimientos (LAFE)', detail: 'Guayaquil · 2026', status: 'Licencia de 2026', pdf: 'documentos/licencia-funcionamiento-2026.pdf' },
  { title: 'Pago de tasa turística', detail: 'Comprobante municipal · 2026', status: 'Comprobante de 2026', pdf: 'documentos/pago-tasa-turistica-2026.pdf' },
  { title: 'Patente municipal', detail: 'Guayaquil', status: 'Declarado por la agencia', pdf: '' },
  { title: 'Permiso del Cuerpo de Bomberos', detail: 'Guayaquil · 2026', status: 'Permiso de 2026', pdf: 'documentos/permiso-bomberos-2026.pdf' },
]

// Testimonios escritos reales y autorizados (§10). Vacío = el bloque se oculta.
// Formato: { text, name, service, photo? }
export const TESTIMONIOS = []

// Testimonios FICTICIOS solo para la presentación (CONFIG.demoTestimonials).
// No son clientes reales: nunca publicar con estos datos.
// Cada testimonio admite dos fotos opcionales:
//   photo:  foto del viaje o del trámite { src, alt } (se ve grande arriba)
//   avatar: foto de la persona (url). Sin ella se muestran sus iniciales.
// En los de ejemplo, `photo` usa una foto del destino y se marca "Foto de ejemplo".
export const TESTIMONIOS_DEMO = [
  {
    text: 'Me explicaron cada requisito de la visa americana con calma y practicamos la entrevista. Llegué al consulado mucho más tranquila.',
    name: 'María Fernanda L.',
    photo: IMAGES.nuevaYork,
    city: 'Guayaquil',
    service: 'Visa americana',
  },
  {
    text: 'Viajamos en familia a Punta Cana. El traslado al aeropuerto, el vuelo y el hotel estuvieron coordinados desde el primer día.',
    name: 'Carlos y Andrea M.',
    photo: IMAGES.puntaCana2,
    city: 'Samborondón',
    service: 'Paquete Punta Cana',
  },
  {
    text: 'Usé el 50% de estudiante para mi visa Schengen. Me ayudaron a ordenar toda la carpeta y a entender cada documento.',
    name: 'Daniela R.',
    photo: IMAGES.paris,
    city: 'Durán',
    service: 'Visa Schengen · Estudiante',
  },
  {
    text: 'Galápagos fue increíble. Respondían rápido por WhatsApp y nos entregaron factura y contrato antes de viajar.',
    name: 'José Luis P.',
    photo: IMAGES.galapagosPlaya,
    city: 'Quito',
    service: 'Paquete Galápagos',
  },
]

// Galería de fotos reales de clientes (§10). Vacío = bloque oculto o marcador.
// Formato: { src, alt }
export const GALERIA = []

// Borrador ampliado según los puntos que el documento maestro (§13) pide completar
// conforme a la LOPDP de Ecuador. Requiere revisión jurídica antes de publicar.
export const PRIVACIDAD = [
  ['Responsable', 'Book&Travel, Agencia de Viajes Dual, RUC 0993394427001, con oficina en Víctor Manuel Rendón y Escobedo, Edificio Bolívar, piso 2, oficina 203, Guayaquil, es responsable del tratamiento de los datos recopilados por este sitio web y sus canales de atención.'],
  ['Qué datos pedimos', 'Solo lo necesario para atender tu solicitud: nombre, teléfono, correo opcional, ciudad de salida, fechas tentativas, número de viajeros, edades cuando hacen falta para cotizar y tus comentarios. Por esta web no pedimos pasaporte, cédula, estados bancarios, tarjetas ni otros documentos.'],
  ['Para qué los usamos', 'Responder consultas y cotizaciones, gestionar reservas y servicios turísticos, brindar asesoría de visas y seguros, comunicarte información de tus servicios y cumplir obligaciones legales y administrativas.'],
  ['Base legal', 'Tu consentimiento al enviar un formulario o escribirnos; la ejecución del servicio que contratas; y el cumplimiento de obligaciones legales, como la facturación.'],
  ['Menores de edad', 'Los datos de niñas, niños y adolescentes (por ejemplo, sus edades para una cotización) solo los recibimos de su madre, padre o representante legal, que lo confirma en el formulario.'],
  ['Con quién los compartimos', 'Cuando es necesario para prestar el servicio: aerolíneas, hoteles, operadores, aseguradoras y autoridades consulares. También usamos proveedores que nos ayudan a operar (correo electrónico, WhatsApp, alojamiento de esta web y el servicio que recibe los formularios). No vendemos tus datos.'],
  ['Transferencias internacionales', 'Algunos de esos proveedores están fuera de Ecuador (por ejemplo, hoteles y operadores en tu destino). Solo enviamos lo necesario para tu servicio.'],
  ['Cuánto tiempo los guardamos', 'El tiempo necesario para atender tu solicitud y prestar el servicio, y después el que exijan las obligaciones legales, contables o tributarias. Luego los eliminamos.'],
  ['Seguridad', 'Protegemos tu información con medidas razonables contra el acceso, uso o divulgación no autorizados. La web funciona siempre con conexión cifrada (HTTPS).'],
  ['Promociones y baja', 'Solo te enviamos promociones si marcas la casilla correspondiente. Puedes darte de baja cuando quieras desde el enlace de esta página o respondiendo a cualquiera de nuestros mensajes con la palabra BAJA.'],
  ['Cookies', 'Esta web no usa cookies publicitarias. Consulta la Política de cookies para conocer qué se guarda en tu navegador y cómo cambiar tu elección.'],
  ['Tus derechos', 'Puedes pedir acceso, rectificación, actualización, eliminación, oposición y portabilidad de tus datos, y retirar tu consentimiento. Respondemos en un plazo máximo de 15 días. Si no estás conforme con la respuesta, puedes acudir a la Superintendencia de Protección de Datos Personales.'],
  ['Contacto', 'Escríbenos a bookandtravel.ec@gmail.com, llámanos al 095 883 1667 o visítanos en nuestra oficina en Guayaquil.'],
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
  ['Reembolsos', 'Las devoluciones se rigen por la Política de reembolsos y por el contrato de tu servicio.'],
  ['Contacto', 'Escríbenos a bookandtravel.ec@gmail.com o llámanos al 095 883 1667.'],
]

// Política de reembolsos: solo recoge reglas que ya están en el documento maestro
// y remite al contrato para el resto. Requiere revisión jurídica.
export const REEMBOLSOS = [
  ['Sin cobros ocultos', 'Antes de pagar te indicamos por escrito qué incluye el precio y qué pagas aparte (tasas consulares, cargos de terceros, entradas, pagos locales). La web no cobra nada: los pagos se acuerdan con un asesor.'],
  ['Consulta personalizada', 'Se paga por adelantado y no es reembolsable una vez realizada, sin perjuicio de tus derechos legales. Si contratas la asesoría completa del mismo solicitante en el mismo mes calendario, descontamos el valor de la consulta.'],
  ['Asesoría de visas', 'Los honorarios corresponden al acompañamiento de la agencia; la decisión sobre la visa es solo de la autoridad consular. Lo que corresponde si cancelas o si la visa es negada se indica por escrito en tu contrato antes de pagar.'],
  ['Tasas de terceros', 'Las tasas consulares, cargos de agendamiento y pagos a otras entidades se rigen por las reglas de quien los cobra. La agencia no puede devolver dinero que ya pagaste a un tercero.'],
  ['Paquetes, vuelos y hoteles', 'Los cambios, cancelaciones y devoluciones dependen de las políticas de cada aerolínea, hotel u operador y de las penalidades indicadas en tu contrato. Te ayudamos a gestionarlos y a buscar alternativas.'],
  ['Seguros de viaje', 'La anulación y la devolución se rigen por las condiciones del plan y de la aseguradora.'],
  ['Cómo pedir una devolución', 'Escríbenos a bookandtravel.ec@gmail.com con tu nombre, el servicio y el motivo. Te respondemos por escrito con el valor que corresponde y el plazo.'],
]

// Política de cookies: describe lo que hace hoy el sitio (src/lib/consent.js).
export const COOKIES = [
  ['Qué guardamos sin pedirte permiso', 'Solo lo necesario para que la web funcione: tu elección sobre cookies (en el almacenamiento de tu navegador) y un contador temporal que evita envíos repetidos de formularios. También guardamos en esta pestaña si ya viste la animación de bienvenida. No sirve para identificarte.'],
  ['Analítica (opcional)', 'Si la agencia activa la medición de visitas, solo se carga después de que pulses «Aceptar analítica». Sirve para saber qué páginas se visitan y mejorar la web. Si eliges «Solo necesarias», no se carga.'],
  ['Publicidad', 'La agencia no activa publicidad en esta web. Los servicios externos, como Google Maps, tienen sus propias políticas y pueden tratar datos de conexión.'],
  ['Contenido de terceros', 'Las fotos pueden cargarse desde Unsplash o Wikimedia, con copias locales de respaldo. El mapa integrado se carga desde Google Maps cuando aparece en pantalla. Estos proveedores reciben datos de conexión y tienen sus propias políticas. Los enlaces de WhatsApp y redes sociales abren servicios externos.'],
  ['Cambiar tu elección', 'Puedes cambiarla en cualquier momento con el enlace «Configurar cookies» del pie de página.'],
]

// Licencias de fuentes, imágenes y código de terceros.
export const LICENCIAS = [
  ['Fuentes', 'Inter y Manrope, con licencia SIL Open Font License 1.1, servidas desde la propia web mediante Fontsource.'],
  ['Fotografías', 'Fotos de destinos y actividades de Unsplash y Pexels según sus respectivas licencias. Se reemplazarán por fotos propias de la agencia cuando estén disponibles.'],
  ['Ilustraciones e iconos', 'Los dibujos de Book&Travel se complementan con banderas de flag-icons (MIT, Lipis y colaboradores). Los logotipos de WhatsApp, Instagram, Facebook y TikTok pertenecen a sus dueños y solo enlazan a sus servicios.'],
  ['Componentes', 'React, React Router, Motion, MUI, React Bits y React DayPicker, con licencia MIT. Animate UI, con licencia MIT con Commons Clause (uso dentro de sitios web).'],
]
