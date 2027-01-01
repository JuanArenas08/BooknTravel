// Se intenta la foto original; cada enlace tiene un respaldo alojado con el sitio.
import { sceneFor } from './scenes.js'

const baseUrl = import.meta.env?.BASE_URL || '/'

const localPhotos = new Set([
  'actBahia',
  'actBuggies',
  'actCatalina',
  'actMonos',
  'actShow',
  'berlin',
  'cascoViejo',
  'galapagosPlaya',
  'galapagosTortuga',
  'guayaquil',
  'miami',
  'nuevaYork',
  'panama',
  'panamaPuerto',
  'paris',
  'peopleAeropuerto',
  'peopleAsesora',
  'peopleCabalgata',
  'peopleCelebrando',
  'peoplePasaporte',
  'puntaCana',
  'puntaCana2',
  'puntaCana3',
  'quito',
  'sanBlas',
])

const photoNames = new Map()
const photo = (name, originalId) => {
  photoNames.set(originalId, name)
  return `https://unsplash.com/photos/${originalId}/download?force=true&w=1400`
}

export function fallbackFor(src) {
  const id = String(src).match(/^https:\/\/unsplash\.com\/photos\/([^/]+)\/download\?/)?.[1]
  if (!id) return null
  const name = photoNames.get(id)
  if (!name) return null
  return localPhotos.has(name) ? `${baseUrl}photos/${name}.webp` : sceneFor(id)
}

export function useImageFallback(event) {
  const backup = fallbackFor(event.currentTarget.src)
  if (backup) {
    event.currentTarget.onerror = null
    event.currentTarget.src = backup
  }
}

// Fotos de Wikimedia Commons: se cargan desde allí y su licencia exige mostrar el crédito junto a la foto.
const commonsPhoto = (file, alt, author, license) => ({
  src: `https://thumb.wikimedia.org/wikipedia/commons/thumb/${file}/960px-${file.split('/').pop()}`,
  alt,
  credit: `Foto: ${author}, Wikimedia Commons`,
  commons: { author, license, page: `https://commons.wikimedia.org/wiki/File:${file.split('/').pop()}` },
})

const localPhoto = (name, alt) => ({ src: baseUrl + 'photos/' + name + '.webp', alt, credit: 'Pexels' })

export const IMAGES = {
  resortAdultos: localPhoto('resortAdultos', 'Cuatro amigos con bebidas en una piscina'),
  resortFamiliar: localPhoto('resortFamiliar', 'Familia caminando de la mano por la playa'),
  resortPareja: localPhoto('resortPareja', 'Pareja caminando a la orilla del mar'),
  resortPremium: localPhoto('resortPremium', 'Suite con piscina privada frente al mar al anochecer'),
  seguroSchengen: localPhoto('seguroSchengen', 'Pareja de viajeros subiendo de la mano por una calle empedrada'),
  permisosAeropuerto: localPhoto('permisosAeropuerto', 'Terminal de aeropuerto con aviones en la pista'),
  quitoPuntaCana: localPhoto('quitoPuntaCana', 'Quito'),
  quitoPanama: localPhoto('quitoPanama', 'Quito'),
  guayaquilPuntaCana: localPhoto('guayaquilPuntaCana', 'Guayaquil'),
  guayaquilPanama: localPhoto('guayaquilPanama', 'Guayaquil'),
  gpsOrilla: localPhoto('gpsOrilla', 'Lobos marinos a orillas del Pacífico'),
  gpsSendero: localPhoto('gpsSendero', 'Tortuga gigante caminando junto a un muro de piedra'),
  gpsPiquero: localPhoto('gpsPiquero', 'Piquero de patas azules sobre las rocas'),
  ptyTorres: localPhoto('ptyTorres', 'Vista aérea de las torres de Ciudad de Panamá'),
  ptyCasco: localPhoto('ptyCasco', 'Tejados y catedral del Casco Viejo de Panamá'),
  ptyBahia: localPhoto('ptyBahia', 'Bahía de Panamá de noche'),
  pujCosta: localPhoto('pujCosta', 'Playa y palmeras en La Altagracia'),
  pujOcaso: localPhoto('pujOcaso', 'Atardecer en la playa de Bávaro'),
  pujHotel: localPhoto('pujHotel', 'Vista aérea de un resort entre palmeras'),
  gpsTortuga: localPhoto('gpsTortuga', 'Tortuga gigante con el cuello extendido'),
  gpsGrietas: commonsPhoto(
    '1/17/Las_Grietas%2C_isla_Santa_Cruz%2C_islas_Gal%C3%A1pagos%2C_Ecuador%2C_2015-07-26%2C_DD_81.JPG',
    'Las Grietas, en la isla Santa Cruz', 'Diego Delso, delso.photo', 'by-sa/4.0',
  ),
  gpsGrietasCamino: commonsPhoto(
    'f/f5/Camino_de_Las_Grietas%2C_isla_Santa_Cruz%2C_islas_Gal%C3%A1pagos%2C_Ecuador%2C_2015-07-26%2C_DD_59.JPG',
    'El camino hacia Las Grietas', 'Diego Delso, delso.photo', 'by-sa/4.0',
  ),
  gpsIguanas: localPhoto('gpsIguanas', 'Iguanas marinas en una playa de Galápagos'),
  gpsLobo: localPhoto('gpsLobo', 'Cría de lobo marino entre las rocas'),
  ptyPaseo: localPhoto('ptyPaseo', 'Rascacielos de Panamá vistos desde el paseo costero'),
  ptyCanal: localPhoto('ptyCanal', 'Barco de carga cruzando las esclusas del Canal de Panamá'),
  ptyPlaza: localPhoto('ptyPlaza', 'Fachada colonial en el Casco Viejo de Panamá'),
  ptySanBlas: localPhoto('ptySanBlas', 'Aguas cristalinas en Guna Yala'),
  pujPalmas: localPhoto('pujPalmas', 'Palmeras a orillas del Caribe'),
  pujReposeras: localPhoto('pujReposeras', 'Tumbonas de un resort frente al mar'),
  pujPlaya: localPhoto('pujPlaya', 'Última luz del día en Punta Cana'),
  pujCaballos: { ...localPhoto('pujCaballos', 'Cabalgata junto al mar'), stock: true },
  pujSaona: localPhoto('pujSaona', 'Costa tropical de La Altagracia'),
  pujCapital: localPhoto('pujCapital', 'Arquitectura histórica de Santo Domingo'),
  gpsTraslado: localPhoto('gpsTraslado', 'Avión visto desde un vehículo en el aeropuerto'),
  ptyTraslado: localPhoto('ptyTraslado', 'Avión en la puerta de embarque'),
  pujTraslado: localPhoto('pujTraslado', 'Ventanales de la terminal frente a la pista'),
  catalogoReserva: localPhoto('catalogoReserva', 'Aviones en la terminal al atardecer'),
  galapagosCosta: localPhoto('galapagosCosta', 'Pelícano en la orilla turquesa de Galápagos'),
  galapagosPiquero: localPhoto('galapagosPiquero', 'Piquero de patas azules en la costa rocosa'),
  galapagosGigante: localPhoto('galapagosGigante', 'Dos tortugas gigantes de Galápagos frente a frente'),
  galapagosRuta: localPhoto('galapagosRuta', 'Lobos marinos descansando en la playa'),
  galapagosPago: localPhoto('galapagosPago', 'Iguana terrestre de Galápagos'),
  panamaNoche: localPhoto('panamaNoche', 'La bahía de Panamá iluminada al anochecer'),
  panamaHistorico: localPhoto('panamaHistorico', 'Tejados del Casco Viejo y rascacielos de Panamá'),
  panamaCosta: localPhoto('panamaCosta', 'Cinta Costera de la Ciudad de Panamá'),
  panamaAerea: localPhoto('panamaAerea', 'Vista aérea de las luces de Ciudad de Panamá'),
  panamaPago: localPhoto('panamaPago', 'Panorámica al atardecer de Ciudad de Panamá'),
  gunaYala: localPhoto('gunaYala', 'Palmeras frente a la costa de Guna Yala, Panamá'),
  puntaResort: localPhoto('puntaResort', 'Vista aérea de la playa y los hoteles de Punta Cana'),
  puntaPiscina: localPhoto('puntaPiscina', 'Piscina de un resort entre palmeras'),
  puntaAtardecer: localPhoto('puntaAtardecer', 'Palmeras frente al mar al atardecer'),
  puntaPago: localPhoto('puntaPago', 'Aguas turquesas de Punta Cana desde el aire'),
  puenteBrooklyn: localPhoto('puenteBrooklyn', 'Puente de Brooklyn y Manhattan al atardecer'),
  florida: localPhoto('florida', 'Paseo marítimo de Hollywood Beach, Florida'),
  operaParis: localPhoto('operaParis', 'Ópera de París al anochecer'),
  munich: localPhoto('munich', 'Plaza de Marienplatz en Múnich'),
  berlinCentro: localPhoto('berlinCentro', 'Catedral de Berlín y torre de televisión iluminadas'),
  // Galerías de los pop-ups de actividades. stock: la foto ilustra la actividad, pero no es del lugar exacto.
  actTortugasCampo: localPhoto('actTortugasCampo', 'Tortugas gigantes en su ambiente'),
  actTortugaRostro: localPhoto('actTortugaRostro', 'Tortuga gigante de cerca'),
  actPlayaMangle: localPhoto('actPlayaMangle', 'Iguanas en una playa con manglar, en Galápagos'),
  actIguanaArena: localPhoto('actIguanaArena', 'Iguana marina sobre arena blanca, en Santa Cruz'),
  actLoboAgua: localPhoto('actLoboAgua', 'Lobo marino entre las rocas'),
  actIguanasLava: localPhoto('actIguanasLava', 'Iguanas marinas sobre la lava'),
  actCostaLava: { ...localPhoto('actCostaLava', 'Costa de lava y manglar en Galápagos'), stock: true },
  actMiraflores: localPhoto('actMiraflores', 'Esclusas de Miraflores'),
  actEsclusas: localPhoto('actEsclusas', 'Barcos dentro de las esclusas'),
  actCabanasGuna: localPhoto('actCabanasGuna', 'Cabañas frente al mar en Guna Yala'),
  actIslaGuna: localPhoto('actIslaGuna', 'Isla de palmeras en Guna Yala'),
  actTiti: localPhoto('actTiti', 'Mono tití en la selva de Panamá'),
  actAullador: localPhoto('actAullador', 'Mono aullador en la selva de Panamá'),
  actTucan: localPhoto('actTucan', 'Tucán en la selva de Panamá'),
  actPiscinaPalmas: localPhoto('actPiscinaPalmas', 'Piscina de un resort en Punta Cana'),
  actPalmasAltagracia: localPhoto('actPalmasAltagracia', 'Playa de La Altagracia, la provincia de Isla Saona'),
  actBayahibe: localPhoto('actBayahibe', 'Costa de Bayahíbe, desde donde salen las lanchas'),
  actSnorkel: { ...localPhoto('actSnorkel', 'Snorkel sobre un arrecife'), stock: true },
  actBuggyPlaya: { ...localPhoto('actBuggyPlaya', 'Buggies junto al mar'), stock: true },
  actCenote: { ...localPhoto('actCenote', 'Poza natural para nadar'), stock: true },
  actTirolesa: { ...localPhoto('actTirolesa', 'Tirolesa entre los árboles'), stock: true },
  actTirolesaSelva: { ...localPhoto('actTirolesaSelva', 'Tirolesa sobre la selva'), stock: true },
  actTelas: { ...localPhoto('actTelas', 'Acróbata en telas'), stock: true },
  actTrapecio: { ...localPhoto('actTrapecio', 'Acrobacia en las alturas'), stock: true },
  actCalleColonial: localPhoto('actCalleColonial', 'Calle de la Zona Colonial'),
  actOzama: localPhoto('actOzama', 'Fortaleza Ozama'),
  actIglesiaColonial: localPhoto('actIglesiaColonial', 'Iglesia colonial en Santo Domingo'),
  galapagosTortuga: {
    src: photo('galapagosTortuga', 'v2zzn6tyOOc'),
    alt: 'Tortuga gigante de Galápagos caminando sobre tierra volcánica',
    credit: 'Foto: Unsplash',
  },
  galapagosPlaya: {
    src: photo('galapagosPlaya', 'm_jJUYBIiiM'),
    alt: 'Aves sobre una playa de arena blanca en Galápagos',
    credit: 'Foto: Vincent Croos, Unsplash',
  },
  panama: {
    src: photo('panama', 'rhHIEtBPD5A'),
    alt: 'Edificios de Ciudad de Panamá junto al mar bajo cielo azul',
    credit: 'Foto: Jacqueline Brandwayn, Unsplash',
  },
  puntaCana: {
    src: photo('puntaCana', 'm4i5Wyn4E8o'),
    alt: 'Playa Juanillo en Punta Cana con palmeras y agua turquesa',
    credit: 'Foto: Meg von Haartman, Unsplash',
  },
  puntaCana2: {
    src: photo('puntaCana2', 'hh8PbW3Sizg'),
    alt: 'Arena blanca y palmeras frente al mar Caribe en Punta Cana',
    credit: 'Foto: Éclat Caché, Unsplash',
  },
  nuevaYork: {
    src: photo('nuevaYork', 'ViE8XOyiqaM'),
    alt: 'Rascacielos de Nueva York desde Top of the Rock',
    credit: 'Foto: Dan Freeman, Unsplash',
  },
  miami: {
    src: photo('miami', 'txZsxZJNxnw'),
    alt: 'Puesto de playa de colores frente al mar turquesa',
    credit: 'Foto: Guzmán Barquín, Unsplash',
  },
  paris: {
    src: photo('paris', 'FhjNV9wZxz0'),
    alt: 'Torre Eiffel sobre la ciudad de París al atardecer',
    credit: 'Foto: Josh Withers, Unsplash',
  },
  berlin: {
    src: photo('berlin', 'IcmGaPQtlFI'),
    alt: 'Puerta de Brandeburgo en Berlín',
    credit: 'Foto: Christopher Sakel, Unsplash',
  },
  quito: {
    src: photo('quito', 'IUwpdJVM4Fc'),
    alt: 'Vista del centro histórico de Quito desde El Panecillo',
    credit: 'Foto: Unsplash',
  },
  sanBlas: {
    src: photo('sanBlas', 'NbIVfb70JjI'),
    alt: 'Pequeña isla de San Blas rodeada de mar turquesa, Panamá',
    credit: 'Foto: Max Herrmann, Unsplash',
  },
  panamaPuerto: {
    src: photo('panamaPuerto', 'fQDV4mceYXw'),
    alt: 'Vista costera de Ciudad de Panamá',
    credit: 'Foto: Unsplash',
  },
  cascoViejo: {
    src: photo('cascoViejo', 'J6a-Q_uGv2A'),
    alt: 'Banderas en el Casco Viejo de Ciudad de Panamá',
    credit: 'Foto: Luis Gonzalez, Unsplash',
  },
  puntaCana3: {
    src: photo('puntaCana3', 'a4008DUFff4'),
    alt: 'Palmera junto al mar turquesa y cielo despejado',
    credit: 'Foto: arquidis molina, Unsplash',
  },
  guayaquil: {
    src: photo('guayaquil', 'lZ79PV2ydUs'),
    alt: 'Guayaquil iluminada de noche junto al río Guayas',
    credit: 'Foto: Jose Garcia, Unsplash',
  },
  // Actividades opcionales de los paquetes
  actBahia: {
    src: photo('actBahia', 'JG6SxlRXb7E'),
    alt: 'Lobo marino nadando bajo el agua en Galápagos',
    credit: 'Foto: Unsplash',
  },
  actMonos: {
    src: photo('actMonos', '3sgqcVjApzg'),
    alt: 'Mono capuchino de cara blanca sobre una rama',
    credit: 'Foto: Unsplash',
    stock: true,
  },
  actSaona: {
    src: photo('actSaona', '0aDTe0v8zfE'),
    alt: 'Ilustración del viaje y el destino',
    credit: 'Ilustración: Book&Travel',
  },
  actCatalina: {
    src: photo('actCatalina', '7AmBaTymwJg'),
    alt: 'Arrecife de coral con peces de colores bajo el agua',
    credit: 'Foto: Unsplash',
    stock: true,
  },
  actBuggies: {
    src: photo('actBuggies', '5hgAAie4Pd8'),
    alt: 'Dos personas con casco conduciendo un buggy rojo',
    credit: 'Foto: Unsplash',
    stock: true,
  },
  actHacienda: {
    src: photo('actHacienda', 'mHMAfhfwXFw'),
    alt: 'Ilustración del viaje y el destino',
    credit: 'Ilustración: Book&Travel',
  },
  actShow: {
    src: photo('actShow', '9oS1vdjLAZA'),
    alt: 'Artistas sobre un escenario con luces rojas y azules',
    credit: 'Foto: Unsplash',
    stock: true,
  },
  actSantoDomingo: {
    src: photo('actSantoDomingo', '8v8-m2HmAKk'),
    alt: 'Ilustración del viaje y el destino',
    credit: 'Ilustración: Book&Travel',
  },
  // Personas reales viajando (Unsplash, fotografías, no ilustraciones ni IA)
  peopleTraslado: {
    src: photo('peopleTraslado', 'V2LrRxmGdJQ'),
    alt: 'Ilustración del viaje y el destino',
    credit: 'Ilustración: Book&Travel',
  },
  peoplePasaporte: {
    src: photo('peoplePasaporte', 'X0Osf55s5yk'),
    alt: 'Persona sosteniendo su pasaporte rojo en la mano',
    credit: 'Foto: Unsplash',
  },
  peopleEstudiantes: {
    src: photo('peopleEstudiantes', 'MUiv880yORo'),
    alt: 'Ilustración del viaje y el destino',
    credit: 'Ilustración: Book&Travel',
  },
  peopleAmigos: {
    src: photo('peopleAmigos', 'jCEpN62oWL4'),
    alt: 'Ilustración del viaje y el destino',
    credit: 'Ilustración: Book&Travel',
  },
  peoplePuntaCana: {
    src: photo('peoplePuntaCana', 'd5sQyDbSe-E'),
    alt: 'Ilustración del viaje y el destino',
    credit: 'Ilustración: Book&Travel',
  },
  peoplePanama: {
    src: photo('peoplePanama', 'jPzHXooEk8U'),
    alt: 'Ilustración del viaje y el destino',
    credit: 'Ilustración: Book&Travel',
  },
  peopleGalapagos: {
    src: photo('peopleGalapagos', 'dKkROrbWBwY'),
    alt: 'Ilustración del viaje y el destino',
    credit: 'Ilustración: Book&Travel',
  },
  peopleFamilia: {
    src: photo('peopleFamilia', 'bZg_EjTYMTM'),
    alt: 'Ilustración del viaje y el destino',
    credit: 'Ilustración: Book&Travel',
  },
  peopleCabalgata: {
    src: photo('peopleCabalgata', '8X9hIsmjnDU'),
    alt: 'Playa tropical con palmeras junto al mar',
    credit: 'Foto: Unsplash',
  },
  peopleAeropuerto: {
    src: photo('peopleAeropuerto', 'rUXh5USKfUQ'),
    alt: 'Viajeros caminando por una terminal de aeropuerto iluminada por el sol',
    credit: 'Foto: Unsplash',
  },
  peopleAmigosPlaya: {
    src: photo('peopleAmigosPlaya', 'i60SDxshrzw'),
    alt: 'Ilustración del viaje y el destino',
    credit: 'Ilustración: Book&Travel',
  },
  peopleSelfie: {
    src: photo('peopleSelfie', '6sLKzUzDY9Y'),
    alt: 'Ilustración del viaje y el destino',
    credit: 'Ilustración: Book&Travel',
  },
  peopleCelebrando: {
    src: photo('peopleCelebrando', 'GZ9BpYyoys4'),
    alt: 'Grupo de personas con los brazos en alto en la playa',
    credit: 'Foto: Unsplash',
  },
  peopleAsesora: {
    src: photo('peopleAsesora', 'iw7gOkFLNI0'),
    alt: 'Asesora sonriente hablando por teléfono en una oficina',
    credit: 'Foto: Unsplash',
  },
}

export const smaller = (img, w = 800) => ({
  ...img,
  src: img.src.replace(/w=\d+/, `w=${w}`),
})
