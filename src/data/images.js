// Fotografías de destino con licencia Unsplash (uso libre). Reemplazar por fotos
// propias autorizadas cuando la agencia las entregue (documento maestro §2).
// Formato: https://unsplash.com/photos/<id> → descarga directa con ancho.
import { sceneFor } from './scenes.js'

const unsplashUrl = (id, w = 1600) =>
  `https://unsplash.com/photos/${id}/download?force=true&w=${w}`

// La vista previa publicada no puede cargar imágenes externas: muestra una
// ilustración propia de cada destino. La web real usa las fotos de Unsplash.
const PREVIEW = Boolean(import.meta.env.VITE_PREVIEW || import.meta.env.VITE_SCENES)
const unsplash = (id, w) => (PREVIEW ? sceneFor(id) : unsplashUrl(id, w))

export const IMAGES = {
  galapagosTortuga: {
    src: unsplash('v2zzn6tyOOc'),
    alt: 'Tortuga gigante de Galápagos caminando sobre tierra volcánica',
    credit: 'Foto: Unsplash',
  },
  galapagosPlaya: {
    src: unsplash('m_jJUYBIiiM'),
    alt: 'Aves sobre la arena blanca de Tortuga Bay, Santa Cruz, Galápagos',
    credit: 'Foto: Vincent Croos, Unsplash',
  },
  panama: {
    src: unsplash('rhHIEtBPD5A'),
    alt: 'Edificios de Ciudad de Panamá junto al mar bajo cielo azul',
    credit: 'Foto: Jacqueline Brandwayn, Unsplash',
  },
  puntaCana: {
    src: unsplash('m4i5Wyn4E8o'),
    alt: 'Playa Juanillo en Punta Cana con palmeras y agua turquesa',
    credit: 'Foto: Meg von Haartman, Unsplash',
  },
  puntaCana2: {
    src: unsplash('hh8PbW3Sizg'),
    alt: 'Arena blanca y palmeras frente al mar Caribe en Punta Cana',
    credit: 'Foto: Éclat Caché, Unsplash',
  },
  nuevaYork: {
    src: unsplash('ViE8XOyiqaM'),
    alt: 'Rascacielos de Nueva York desde Top of the Rock',
    credit: 'Foto: Dan Freeman, Unsplash',
  },
  miami: {
    src: unsplash('txZsxZJNxnw'),
    alt: 'Casa de colores frente al mar en South Beach, Miami',
    credit: 'Foto: Guzmán Barquín, Unsplash',
  },
  paris: {
    src: unsplash('FhjNV9wZxz0'),
    alt: 'Torre Eiffel sobre la ciudad de París al atardecer',
    credit: 'Foto: Josh Withers, Unsplash',
  },
  berlin: {
    src: unsplash('IcmGaPQtlFI'),
    alt: 'Puerta de Brandeburgo en Berlín',
    credit: 'Foto: Christopher Sakel, Unsplash',
  },
  quito: {
    src: unsplash('IUwpdJVM4Fc'),
    alt: 'Vista del centro histórico de Quito desde El Panecillo',
    credit: 'Foto: Unsplash',
  },
  sanBlas: {
    src: unsplash('NbIVfb70JjI'),
    alt: 'Pequeña isla de San Blas rodeada de mar turquesa, Panamá',
    credit: 'Foto: Max Herrmann, Unsplash',
  },
  panamaPuerto: {
    src: unsplash('fQDV4mceYXw'),
    alt: 'Puerto de Balboa a la entrada del Canal de Panamá',
    credit: 'Foto: Unsplash',
  },
  cascoViejo: {
    src: unsplash('J6a-Q_uGv2A'),
    alt: 'Banderas en el Casco Viejo de Ciudad de Panamá',
    credit: 'Foto: Luis Gonzalez, Unsplash',
  },
  puntaCana3: {
    src: unsplash('a4008DUFff4'),
    alt: 'Playa de Punta Cana con palmeras y botes en un día soleado',
    credit: 'Foto: arquidis molina, Unsplash',
  },
  guayaquil: {
    src: unsplash('lZ79PV2ydUs'),
    alt: 'Vista aérea de Guayaquil',
    credit: 'Foto: Jose Garcia, Unsplash',
  },
  // Actividades opcionales de los paquetes
  actBahia: {
    src: unsplash('JG6SxlRXb7E'),
    alt: 'Lobo marino nadando bajo el agua en Galápagos',
    credit: 'Foto: Unsplash',
  },
  actMonos: {
    src: unsplash('3sgqcVjApzg'),
    alt: 'Mono capuchino de cara blanca sobre una rama',
    credit: 'Foto: Unsplash',
  },
  actSaona: {
    src: unsplash('0aDTe0v8zfE'),
    alt: 'Playa de arena blanca con palmeras y agua turquesa en el Caribe',
    credit: 'Foto: Unsplash',
  },
  actCatalina: {
    src: unsplash('7AmBaTymwJg'),
    alt: 'Arrecife de coral con peces de colores bajo el agua',
    credit: 'Foto: Unsplash',
  },
  actBuggies: {
    src: unsplash('5hgAAie4Pd8'),
    alt: 'Dos personas con casco conduciendo un buggy rojo',
    credit: 'Foto: Unsplash',
  },
  actHacienda: {
    src: unsplash('mHMAfhfwXFw'),
    alt: 'Persona con casco en una tirolesa sobre la selva',
    credit: 'Foto: Unsplash',
  },
  actShow: {
    src: unsplash('9oS1vdjLAZA'),
    alt: 'Artistas sobre un escenario con luces rojas y azules',
    credit: 'Foto: Unsplash',
  },
  actSantoDomingo: {
    src: unsplash('8v8-m2HmAKk'),
    alt: 'Personas caminando por una calle empedrada de una zona colonial',
    credit: 'Foto: Unsplash',
  },
  // Personas reales viajando (Unsplash, fotografías, no ilustraciones ni IA)
  peopleTraslado: {
    src: unsplash('V2LrRxmGdJQ'),
    alt: 'Pareja cargando sus maletas en el auto antes de salir de viaje',
    credit: 'Foto: Unsplash',
  },
  peoplePasaporte: {
    src: unsplash('X0Osf55s5yk'),
    alt: 'Persona sosteniendo su pasaporte rojo en la mano',
    credit: 'Foto: Unsplash',
  },
  peopleEstudiantes: {
    src: unsplash('MUiv880yORo'),
    alt: 'Estudiantes caminando bajo un arco del campus universitario',
    credit: 'Foto: Unsplash',
  },
  peopleAmigos: {
    src: unsplash('jCEpN62oWL4'),
    alt: 'Grupo de jóvenes riendo mientras caminan juntos',
    credit: 'Foto: Unsplash',
  },
  peoplePuntaCana: {
    src: unsplash('d5sQyDbSe-E'),
    alt: 'Mujer con sombrero blanco mirando el mar turquesa del Caribe',
    credit: 'Foto: Unsplash',
  },
  peoplePanama: {
    src: unsplash('jPzHXooEk8U'),
    alt: 'Mujer sonriente con bolsas de compras en un centro comercial',
    credit: 'Foto: Unsplash',
  },
  peopleGalapagos: {
    src: unsplash('dKkROrbWBwY'),
    alt: 'Dos personas nadando en el mar',
    credit: 'Foto: Unsplash',
  },
  peopleFamilia: {
    src: unsplash('bZg_EjTYMTM'),
    alt: 'Mujer y niño esperando su vuelo sentados en el aeropuerto',
    credit: 'Foto: Unsplash',
  },
  peopleCabalgata: {
    src: unsplash('8X9hIsmjnDU'),
    alt: 'Dos personas montando a caballo por la playa',
    credit: 'Foto: Unsplash',
  },
  peopleAeropuerto: {
    src: unsplash('rUXh5USKfUQ'),
    alt: 'Viajeros caminando por una terminal de aeropuerto iluminada por el sol',
    credit: 'Foto: Unsplash',
  },
  peopleAmigosPlaya: {
    src: unsplash('i60SDxshrzw'),
    alt: 'Grupo de amigos caminando por una playa tropical',
    credit: 'Foto: Unsplash',
  },
  peopleSelfie: {
    src: unsplash('6sLKzUzDY9Y'),
    alt: 'Amigos tomándose una selfie frente al mar',
    credit: 'Foto: Unsplash',
  },
  peopleCelebrando: {
    src: unsplash('GZ9BpYyoys4'),
    alt: 'Grupo de personas con los brazos en alto en la playa',
    credit: 'Foto: Unsplash',
  },
  peopleAsesora: {
    src: unsplash('iw7gOkFLNI0'),
    alt: 'Asesora sonriente hablando por teléfono en una oficina',
    credit: 'Foto: Unsplash',
  },
}

export const smaller = (img, w = 800) => ({
  ...img,
  src: img.src.startsWith('data:') ? img.src : img.src.replace(/w=\d+/, `w=${w}`),
})
