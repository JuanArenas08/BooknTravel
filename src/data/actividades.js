import { IMAGES } from './images.js'

// Detalle de cada actividad: lo que muestra el pop-up de «Lo que vivirás» y «Actividades opcionales».
//
// Para un paquete nuevo:
//   1. Agrega aquí una entrada con su clave ('mi-actividad').
//   2. En paquetes.js, pon detail: 'mi-actividad' en el momento o la opcional.
// El título y la primera foto salen de la tarjeta. Sin `detail`, la tarjeta se ve igual pero no se abre.
// Dos tarjetas pueden compartir la misma clave.
//
//   optional  true si se cotiza aparte
//   photos    dos o más fotos que se suman a la de la tarjeta (IMAGES en images.js).
//             Su `alt` es el pie de foto. Si no es el lugar exacto, la foto lleva stock: true en images.js
//   about     qué es, en una o dos frases cortas
//   facts     tres datos: [dato corto, explicación breve]. Solo comprobados: anota la fuente en el comentario
//   tip       lo más importante que hay que saber antes de ir
//
// El visitante lee poco: las pruebas avisan si un texto se alarga.
// No publicar aquí precios ni horarios de operadores (documento maestro §6).

export const ACTIVIDADES = {
  // National Geographic (Galápagos tortoise); galapagos.org/travel/park-rules; USGS (lava tube)
  'tortugas-gigantes': {
    photos: [IMAGES.actTortugasCampo, IMAGES.actTortugaRostro],
    about: 'Camina entre tortugas gigantes en su ambiente y entra a túneles que formó la lava.',
    facts: [
      ['+100 años', 'Lo que viven en promedio.'],
      ['260 kg', 'Lo que puede pesar un adulto.'],
      ['1 año', 'Lo que resisten sin comer ni beber.'],
    ],
    tip: 'Mantén 2 metros de distancia y toma fotos sin flash.',
  },

  // happygringo.com/blog/tortuga-bay-galapagos; Wikipedia (Marine iguana)
  'tortuga-bay': {
    photos: [IMAGES.actPlayaMangle, IMAGES.actIguanaArena],
    about: 'Arena blanca, mar turquesa e iguanas marinas tomando el sol a pocos pasos.',
    facts: [
      ['2,5 km', 'De sendero plano hasta la playa.'],
      ['Único', 'La iguana marina es el único lagarto que se alimenta en el mar.'],
      ['Dos playas', 'Brava para mirar, Mansa para nadar.'],
    ],
    tip: 'Lleva agua y gorra: hay poca sombra y no hay tiendas.',
  },

  // voyagers.travel/blog/las-grietas-galapagos; galapatours.com/es/highlights/las-grietas
  'las-grietas': {
    photos: [IMAGES.gpsGrietasCamino, IMAGES.actCostaLava],
    about: 'Nada en agua transparente entre dos paredes altas de roca volcánica.',
    facts: [
      ['Dulce y salada', 'Aquí se mezclan las dos aguas.'],
      ['Peces loro', 'Se ven a simple vista desde la superficie.'],
      ['15 a 20 min', 'De caminata, después del taxi acuático.'],
    ],
    tip: 'Usa zapatos firmes: el sendero es de piedra.',
  },

  // nomades.com (Tour Bahía de Santa Cruz)
  'tour-bahia': {
    optional: true,
    photos: [IMAGES.actLoboAgua, IMAGES.actIguanasLava, IMAGES.gpsPiquero],
    about: 'Un paseo en lancha con snorkel y fauna por los alrededores de Puerto Ayora.',
    facts: [
      ['Lobos marinos', 'A veces nadan cerca de ti.'],
      ['Tintoreras', 'Tiburones de arrecife que se buscan en los canales.'],
      ['Iguanas', 'Descansan en la Playa de los Perros.'],
    ],
    tip: 'Lleva traje de baño, toalla y protector solar.',
  },

  // Wikipedia (Panamá Viejo); visitcanaldepanama.com (Calzada de Amador)
  'city-tour-panama': {
    photos: [IMAGES.panamaCosta, IMAGES.ptyTorres, IMAGES.panamaNoche],
    about: 'Los rascacielos, la bahía y el Pacífico en un recorrido para ubicarte en la ciudad.',
    facts: [
      ['1519', 'Nació la primera ciudad europea en el Pacífico.'],
      ['3 ciudades', 'Panamá Viejo, el Casco Viejo y la moderna.'],
      ['4 islas', 'Unidas a la ciudad con roca excavada del Canal.'],
    ],
    tip: 'Lleva ropa ligera y un paraguas pequeño.',
  },

  // pancanal.com/preguntas-frecuentes
  'canal-de-panama': {
    photos: [IMAGES.actEsclusas, IMAGES.actMiraflores],
    about: 'Mira cómo las esclusas suben y bajan barcos enormes, como un ascensor de agua.',
    facts: [
      ['26 m', 'Lo que suben los barcos desde el mar.'],
      ['80 km', 'De un océano al otro, en 8 a 10 horas.'],
      ['1914', 'El año del primer cruce oficial.'],
    ],
    tip: 'La visita está incluida. La entrada se paga aparte.',
  },

  // Wikipedia (Casco Viejo, Panama; Panamá Viejo); lonelyplanet.com (Iglesia de San José)
  'casco-viejo': {
    photos: [IMAGES.ptyCasco, IMAGES.panamaHistorico, IMAGES.cascoViejo],
    about: 'El barrio histórico: calles angostas, balcones, iglesias y plazas frente al mar.',
    facts: [
      ['1673', 'Se fundó tras el ataque del pirata Morgan.'],
      ['UNESCO', 'Es Patrimonio Mundial desde 1997.'],
      ['Altar de oro', 'Según la leyenda, lo pintaron de negro para esconderlo de Morgan.'],
    ],
    tip: 'Usa zapatos cómodos: las calles son de adoquín.',
  },

  // tourismpanama.com y geckoroutes.com (San Blas); ampatours.com/san-blas-faq y
  // gunayalapanamatravel.com (pasaporte)
  'san-blas': {
    optional: true,
    photos: [IMAGES.actIslaGuna, IMAGES.actCabanasGuna],
    about: 'Islas pequeñas de palmeras y agua clara, en el territorio del pueblo guna.',
    facts: [
      ['+300 islas', 'Muchas están deshabitadas.'],
      ['Molas', 'Telas de colores cosidas a mano por las mujeres gunas.'],
      ['4x4 y lancha', 'Unas dos horas y media por tierra, y luego mar.'],
    ],
    tip: 'Lleva tu pasaporte original y efectivo: no hay cajeros.',
  },

  // laestrella.com.pa (Isla Monos); Wikipedia (Gatun Lake); civitatis.com
  'isla-de-los-monos': {
    optional: true,
    photos: [IMAGES.actTiti, IMAGES.actAullador, IMAGES.actTucan],
    about: 'Navega por el lago Gatún, entre islas de selva llenas de monos y aves.',
    facts: [
      ['3 monos', 'Cariblancos, tití y aulladores viven en la zona.'],
      ['33 km', 'Del Canal pasan por este lago.'],
      ['1913', 'Se creó al represar el río Chagres.'],
    ],
    tip: 'No alimentes ni toques a los monos.',
  },

  // oceanservice.noaa.gov (arena y peces loro); palladiumhotelgroup.com (playas de Punta Cana)
  'playas-punta-cana': {
    photos: [IMAGES.pujCosta, IMAGES.puntaPago, IMAGES.pujOcaso],
    about: 'Arena clara, palmeras y mar turquesa, con una playa para cada plan.',
    facts: [
      ['Calma', 'Cabeza de Toro y El Cortecito, ideales para nadar.'],
      ['Olas', 'Macao y Uvero Alto, las de los surfistas.'],
      ['Pez loro', 'Come coral y lo devuelve hecho arena blanca.'],
    ],
    tip: 'Mira las banderas de la playa antes de entrar al mar.',
  },

  // Solo datos del paquete (paquetes.js)
  'resort-todo-incluido': {
    photos: [IMAGES.actPiscinaPalmas, IMAGES.pujHotel, IMAGES.puntaPiscina],
    about: 'Comidas, snacks y bebidas ya están en el precio. Tú solo disfrutas.',
    facts: [
      ['3 noches', 'En el resort que elijas.'],
      ['4 estilos', 'Solo adultos, familiar, pareja o premium.'],
      ['Piscinas', 'E instalaciones incluidas, según el plan.'],
    ],
    tip: 'Cuéntanos con quién viajas y te recomendamos un resort.',
  },

  // Resumen de las opcionales del paquete; cada una tiene su propia entrada
  'excursiones-punta-cana': {
    optional: true,
    photos: [IMAGES.pujSaona, IMAGES.actBuggyPlaya, IMAGES.actCalleColonial],
    about: 'Suma a tu viaje las excursiones que más te gusten. Las cotizamos con tu paquete.',
    facts: [
      ['Mar', 'Isla Saona e Isla Catalina.'],
      ['Aventura', 'Buggies y La Hacienda Park.'],
      ['Cultura y noche', 'Santo Domingo y Coco Bongo.'],
    ],
    tip: 'Más abajo, en «Actividades opcionales», está cada una.',
  },

  // godominicanrepublic.com/que-hacer/isla-saona; Wikipedia (Saona); quetzalexcursions.com
  'isla-saona': {
    optional: true,
    photos: [IMAGES.actPalmasAltagracia, IMAGES.actBayahibe],
    about: 'Una isla protegida con palmeras casi hasta el agua y una piscina natural en medio del mar.',
    facts: [
      ['110 km²', 'De isla, dentro de un parque nacional.'],
      ['Tortugas', 'Es su mayor sitio de anidación en el país.'],
      ['1494', 'Colón llegó aquí en su segundo viaje.'],
    ],
    tip: 'Mira las estrellas de mar sin tocarlas ni sacarlas del agua.',
  },

  // godominicanrepublic.com/que-hacer/isla-catalina; Wikipedia (Isla Catalina)
  'isla-catalina': {
    optional: true,
    photos: [IMAGES.actSnorkel, IMAGES.pujCosta],
    about: 'La elegida para el snorkel: mar calmado y arrecifes cerca de la orilla.',
    facts: [
      ['The Wall', 'Una pared de coral de más de 30 metros.'],
      ['2,4 km', 'La separan de la costa.'],
      ['Barco pirata', 'Aquí se hallaron los restos de la nave del capitán Kidd.'],
    ],
    tip: 'No pises ni toques el coral: es un ser vivo.',
  },

  // civitatis.com (Punta Cana Buggy Tour); aaa.com/tripcanvas (Buggies Experience)
  buggies: {
    optional: true,
    photos: [IMAGES.actBuggyPlaya, IMAGES.actCenote],
    about: 'Caminos de tierra, campo y playa al volante de un todoterreno.',
    facts: [
      ['Cueva', 'Muchas rutas paran a nadar en una.'],
      ['Playa Macao', 'Abierta, con olas y sin grandes resorts.'],
      ['Mamajuana', 'La bebida dominicana de ron, miel y hierbas.'],
    ],
    tip: 'Ve con ropa que se pueda ensuciar y lleva gafas.',
  },

  // amstardmc.com/en/excursions/la-hacienda-park
  'la-hacienda-park': {
    optional: true,
    photos: [IMAGES.actTirolesa, IMAGES.actTirolesaSelva, IMAGES.actBuggyPlaya],
    about: 'Un día de aventura en la montaña, con varias actividades en un mismo parque.',
    facts: [
      ['70 km/h', 'Se alcanzan en la tirolesa.'],
      ['2,4 km', 'Suma el circuito de cables.'],
      ['20 m', 'De caída libre en el Quick Jump.'],
    ],
    tip: 'Hay requisitos de edad, estatura y peso. Tu asesor te los confirma.',
  },

  // cocobongo.com/en/show/punta-cana y cocobongo.com/faq
  'coco-bongo': {
    optional: true,
    photos: [IMAGES.actTelas, IMAGES.actTrapecio],
    about: 'Acróbatas, tributos en vivo y personajes de película. Después, discoteca.',
    facts: [
      ['3 horas', 'De show, aproximadamente.'],
      ['Tributos', 'A artistas como Michael Jackson y KISS.'],
      ['En el aire', 'Con acróbatas suspendidos.'],
    ],
    tip: 'El show nocturno es para mayores de 18. Lleva un documento con foto.',
  },

  // whc.unesco.org/es/list/526; Wikipedia (Ciudad Colonial de Santo Domingo)
  'santo-domingo': {
    optional: true,
    photos: [IMAGES.actCalleColonial, IMAGES.actOzama, IMAGES.actIglesiaColonial],
    about: 'Recorre la Zona Colonial, donde empezó la capital dominicana.',
    facts: [
      ['1498', 'El año de su fundación.'],
      ['La primera', 'Catedral de América está aquí.'],
      ['UNESCO', 'Es Patrimonio Mundial desde 1990.'],
    ],
    tip: 'Lleva zapatos cómodos y hombros cubiertos para la Catedral.',
  },
}

export const getActividad = (id) => (id && Object.hasOwn(ACTIVIDADES, id) ? ACTIVIDADES[id] : null)
