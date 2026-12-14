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
}

export const smaller = (img, w = 800) => ({
  ...img,
  src: img.src.startsWith('data:') ? img.src : img.src.replace(/w=\d+/, `w=${w}`),
})
