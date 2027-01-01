// Datos de contacto y configuración general (documento maestro §11, §12 y §16).
// Todo lo editable del negocio vive en /src/data para no tocar componentes.

export const SITE = {
  name: 'Book&Travel',
  slogan: 'Reserva, viaja, vive.',
  pitch:
    'Somos tu aliado para descubrir el mundo. Especialistas en asesoría de visas, paquetes turísticos, boletos aéreos y seguros de viaje, para que viajes con tranquilidad y confianza.',
  classification: 'Agencia de Viajes Dual',
  ruc: '0993394427001',
  tourismRegistry: '0993394427001.002.4012007',
  address: 'Víctor Manuel Rendón y Escobedo, Edificio Bolívar, piso 2, oficina 203',
  city: 'Centro de Guayaquil, Ecuador',
  reference: 'Al lado del local esquinero Singer',
  phoneDisplay: '095 883 1667',
  phoneIntl: '+593958831667',
  email: 'bookandtravel.ec@gmail.com',
  hours: [
    { days: 'Lunes a viernes', time: '09:00 a 17:30' },
    { days: 'Sábado', time: '09:00 a 13:00' },
    { days: 'Domingo', time: 'Cerrado' },
  ],
  maps: 'https://maps.app.goo.gl/4ozU4UsxhgZfDWDYA',
  social: {
    instagram: 'https://www.instagram.com/bookandtravel.ec/',
    facebook: 'https://www.facebook.com/share/19WTjj7Yqo/',
    tiktok: 'https://www.tiktok.com/@bookandtravel.ec',
  },
}

export const WHATSAPP_DEFAULT =
  '¡Hola, Book&Travel! Visité su página web y me gustaría recibir más información sobre sus servicios.'

export function whatsappLink(text = WHATSAPP_DEFAULT) {
  return `https://wa.me/593958831667?text=${encodeURIComponent(text)}`
}

export const telLink = `tel:${SITE.phoneIntl}`
export const mailLink = `mailto:${SITE.email}`

// Configuración técnica.
// formEndpoint: URL que recibe las solicitudes (correo/CRM por definir, §16.1).
// Mientras esté vacío, los formularios preparan un mensaje de WhatsApp con
// los datos ingresados. El visitante confirma el envío dentro de WhatsApp.
export const CONFIG = {
  formEndpoint: '',
  // Muestra recuadros "pendiente" donde faltan fotos reales, testimonios o PDFs.
  // Poner en false antes de publicar.
  showPlaceholders: false,
  // Muestra testimonios FICTICIOS de ejemplo (content.js → TESTIMONIOS_DEMO)
  // mientras TESTIMONIOS esté vacío. Solo para presentar la web: poner en
  // false antes de publicar.
  demoTestimonials: false,
  // Analítica (Google Analytics 4). Se carga SOLO si el visitante acepta en el
  // aviso de cookies. Pegar aquí el ID de medición (G-XXXXXXX); vacío = sin analítica.
  // Es un identificador público, no una clave secreta.
  analyticsId: '',
  // Dirección pública de la web (sin barra final), para el sitemap y las vistas previas al compartir.
  siteUrl: 'https://juanarenas08.github.io/BooknTravel',
}

// Promoción con cuenta regresiva en el Inicio (oculta mientras sea null).
// Ejemplo para activarla:
// export const PROMO = {
//   title: 'Punta Cana en temporada baja',
//   text: 'Cotiza antes del cierre y te reservamos la tarifa.',
//   endsAt: '2027-01-31T23:59:00-05:00',
//   to: '/paquetes/punta-cana',
// }
export const PROMO = null
