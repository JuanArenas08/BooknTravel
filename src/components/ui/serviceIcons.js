import {
  AirplaneTilt, Bed, Binoculars, Buildings, ClipboardText, Compass, Glass, ForkKnife, IdentificationCard,
  Island, Luggage, MapTrifold, Pool, ShieldCheck, Snorkel, Star, Storefront, Tag, Van, Wallet,
} from '../Icons/index.jsx'

// Gana la primera coincidencia: «Alimentación…, con bebidas» es comida, no bebida.
const ICONS = [
  [/no especificados/i, ClipboardText],
  [/snorkel/i, Snorkel],
  [/vuelos/i, AirplaneTilt],
  [/equipaje|artículo personal/i, Luggage],
  [/traslados|transporte/i, Van],
  [/alimentación|desayunos|almuerzos|cenas/i, ForkKnife],
  [/bebidas/i, Glass],
  [/piscinas/i, Pool],
  [/noches|alojamiento|hotel/i, Bed],
  [/check-in|tarjeta de control/i, IdentificationCard],
  [/galápagos/i, Island],
  [/guía|opcionales/i, Compass],
  [/excursiones/i, Binoculars],
  [/panorámico/i, Buildings],
  [/seguro/i, ShieldCheck],
  [/gastos personales/i, Wallet],
  [/canal/i, MapTrifold],
  [/mall/i, Storefront],
  [/compras/i, Tag],
]

export const serviceIcon = (text) => ICONS.find(([pattern]) => pattern.test(text))?.[1] ?? Star
