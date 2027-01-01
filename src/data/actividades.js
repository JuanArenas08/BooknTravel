// Detalle de cada actividad: lo que muestra el pop-up de «Lo que vivirás» y «Actividades opcionales».
//
// Para un paquete nuevo:
//   1. Agrega aquí una entrada con su clave ('mi-actividad').
//   2. En paquetes.js, pon detail: 'mi-actividad' en el momento o la opcional.
// El título y la foto salen de la tarjeta. Sin `detail`, la tarjeta se ve igual pero no se abre.
// Dos tarjetas pueden compartir la misma clave.
//
//   optional  true si se cotiza aparte
//   about     qué es, en uno o dos párrafos
//   facts     [dato corto, explicación]. Solo datos comprobados: anota la fuente en el comentario
//   tips      qué conviene saber o llevar
//
// No publicar aquí precios ni horarios de operadores (documento maestro §6).

export const ACTIVIDADES = {
  // National Geographic (Galápagos tortoise); galapagos.org/travel/park-rules; USGS (lava tube)
  'tortugas-gigantes': {
    about: [
      'La parte alta de Santa Cruz es verde y húmeda, muy distinta de la costa. Ahí verás tortugas gigantes caminando y comiendo en su ambiente.',
      'En la misma zona conocerás los túneles de lava. Se formaron cuando la superficie de una colada se endureció y la lava de adentro siguió corriendo hasta vaciarlos.',
    ],
    facts: [
      ['Más de 100 años', 'Es lo que vive en promedio una tortuga gigante. La más longeva registrada llegó a 175.'],
      ['Hasta 260 kg', 'Es lo que puede pesar un adulto.'],
      ['Casi 16 horas', 'Es el tiempo que pasa descansando cada día.'],
      ['Un año', 'Puede resistir ese tiempo sin comer ni beber, gracias a su metabolismo lento y al agua que almacena.'],
      ['Galápago', 'Es una palabra española para tortuga. De ahí viene el nombre de las islas.'],
    ],
    tips: [
      'Mantén al menos 2 metros de distancia de los animales, sin tocarlos ni darles comida.',
      'Toma tus fotos sin flash. Es una regla del Parque Nacional Galápagos.',
      'Lleva zapatos cerrados: el terreno puede estar mojado.',
    ],
  },

  // happygringo.com/blog/tortuga-bay-galapagos; Wikipedia (Marine iguana); reglas del Parque
  'tortuga-bay': {
    about: [
      'Una playa larga de arena blanca a la que se llega caminando desde Puerto Ayora, por un sendero entre cactus y palo santo.',
      'Son dos playas vecinas. Playa Brava es abierta y tiene corrientes fuertes. Playa Mansa queda protegida por manglares y es la indicada para nadar.',
    ],
    facts: [
      ['2,5 km', 'El sendero es plano y pavimentado. Toma entre 30 y 45 minutos por tramo.'],
      ['Único en el mundo', 'La iguana marina es el único lagarto vivo que se alimenta en el mar.'],
      ['Estornudos de sal', 'La iguana expulsa por la nariz la sal que traga al comer algas.'],
      ['Nidos en las dunas', 'Las tortugas marinas ponen sus huevos en esta playa por temporadas.'],
    ],
    tips: [
      'Nada solo en Playa Mansa. En Playa Brava no se permite el baño.',
      'Lleva agua, gorra y protector solar: hay poca sombra y no hay tiendas.',
      'Deja 2 metros de distancia a las iguanas, aunque parezcan tranquilas.',
    ],
  },

  // voyagers.travel/blog/las-grietas-galapagos; galapatours.com/es/highlights/las-grietas
  'las-grietas': {
    about: [
      'Un cañón angosto de roca volcánica, lleno de agua transparente, donde puedes nadar entre paredes altas de lava.',
      'Para llegar se cruza la bahía de Puerto Ayora en taxi acuático y se sigue a pie. El camino pasa por la Playa de los Alemanes y por piscinas de sal.',
    ],
    facts: [
      ['Dulce y salada', 'Aquí se mezclan el agua dulce y la del mar, y eso crea un ecosistema particular.'],
      ['Suelo rosado', 'Así se ve el fondo de las pozas de sal junto al sendero. Esa sal se usa en la cocina.'],
      ['Peces loro', 'Nadan aquí junto a otros peces. El agua es tan clara que se distinguen bien.'],
    ],
    tips: [
      'Usa zapatos firmes. El sendero es de piedra y toma de 15 a 20 minutos a pie.',
      'El agua es fresca y profunda en algunas partes. Avisa al guía si no nadas con confianza.',
      'Si tienes máscara de snorkel, llévala: el equipo no está incluido en el paquete.',
    ],
  },

  // nomades.com (Tour Bahía de Santa Cruz); reglas del Parque
  'tour-bahia': {
    optional: true,
    about: [
      'Un paseo en lancha por los alrededores de Puerto Ayora que combina navegación, caminata corta y snorkel.',
      'El recorrido suele incluir un islote con lobos marinos, la Playa de los Perros y el Canal del Amor. El orden depende del clima y del operador.',
    ],
    facts: [
      ['Lobos marinos', 'Son curiosos y a veces nadan cerca de quienes hacen snorkel.'],
      ['Tintoreras', 'Así se llama aquí a los tiburones de punta blanca de arrecife. Se los busca desde los canales de agua calma.'],
      ['Iguanas marinas', 'Suelen verse en la Playa de los Perros, descansando al sol.'],
    ],
    tips: [
      'Lleva traje de baño, toalla, gorra y protector solar.',
      'Si te mareas en lancha, consulta antes con tu médico qué puedes tomar.',
      'Pregunta a tu asesor si el equipo de snorkel está incluido.',
    ],
  },

  // Wikipedia (Panamá Viejo); visitcanaldepanama.com (Calzada de Amador)
  'city-tour-panama': {
    about: [
      'Un recorrido panorámico para ubicarte en la ciudad: los rascacielos, la bahía y la costa del Pacífico.',
      'Es una buena forma de empezar el viaje y decidir a qué zonas quieres volver por tu cuenta. Tu asesor te confirma las paradas.',
    ],
    facts: [
      ['1519', 'Ese año se fundó Panamá, el primer asentamiento europeo permanente a orillas del Pacífico.'],
      ['Tres ciudades', 'Hoy conviven las ruinas de Panamá Viejo, el Casco Viejo y la ciudad moderna.'],
      ['Roca del Canal', 'La Calzada de Amador, que une la ciudad con cuatro islas, se hizo con roca excavada para el Canal.'],
    ],
    tips: [
      'Lleva ropa ligera, zapatos cómodos y agua.',
      'Ten a mano un paraguas pequeño: en Panamá llueve buena parte del año.',
    ],
  },

  // pancanal.com/preguntas-frecuentes
  'canal-de-panama': {
    about: [
      'El Canal une el Atlántico con el Pacífico y les ahorra a los barcos la vuelta por el sur del continente.',
      'En la visita puedes ver cómo funcionan las esclusas: cámaras que se llenan de agua para subir o bajar barcos enormes, como si fueran ascensores.',
    ],
    facts: [
      ['26 metros', 'Es la altura que suben los barcos desde el mar hasta el lago Gatún. Después vuelven a bajar.'],
      ['80 km', 'Es el largo de la ruta entre los dos océanos. Cruzarla toma de 8 a 10 horas.'],
      ['8 minutos', 'Es lo que tarda en llenarse una cámara de las esclusas originales. El agua baja por gravedad.'],
      ['1914', 'El vapor Ancón hizo el primer cruce oficial el 15 de agosto de ese año.'],
      ['2016', 'Se inauguraron las esclusas nuevas, para barcos mucho más grandes.'],
    ],
    tips: [
      'La visita está incluida en tu paquete. La entrada se paga aparte.',
      'El paso de barcos cambia cada día, así que no siempre hay uno en la esclusa.',
      'Lleva gorra y protector solar para los miradores al aire libre.',
    ],
  },

  // Wikipedia (Casco Viejo, Panama; Panamá Viejo); lonelyplanet.com (Iglesia de San José)
  'casco-viejo': {
    about: [
      'El barrio histórico de la capital, con calles angostas, balcones, iglesias y plazas frente al mar.',
      'Se recorre a pie. Entre sus lugares conocidos están la Catedral, la Plaza de Francia y el Palacio de las Garzas, sede de la Presidencia.',
    ],
    facts: [
      ['1673', 'La ciudad se volvió a fundar aquí, después del ataque del pirata Henry Morgan a Panamá Viejo en 1671.'],
      ['Patrimonio Mundial', 'La UNESCO lo inscribió en 1997 junto con las ruinas de Panamá Viejo.'],
      ['El altar escondido', 'Cuenta la leyenda que un sacerdote pintó de negro el altar de oro para que Morgan no se lo llevara. Hoy está en la iglesia de San José.'],
    ],
    tips: [
      'Usa zapatos cómodos: las calles son de adoquín.',
      'Lleva los hombros cubiertos si quieres entrar a las iglesias.',
    ],
  },

  // tourismpanama.com y geckoroutes.com (San Blas); ampatours.com/san-blas-faq y
  // gunayalapanamatravel.com (pasaporte); clickandsailing.com (prohibiciones)
  'san-blas': {
    optional: true,
    about: [
      'Un archipiélago del Caribe panameño con islas pequeñas de arena blanca, palmeras y agua muy clara. También se llama Guna Yala.',
      'Es territorio autónomo del pueblo guna, que administra las islas y recibe a los visitantes. No hay grandes hoteles.',
    ],
    facts: [
      ['Más de 300 islas', 'Muchas son pequeñas y están deshabitadas.'],
      ['Molas', 'Son las telas de colores que cosen las mujeres gunas, capa sobre capa, con diseños de su cultura.'],
      ['4x4 y lancha', 'Se viaja unas dos horas y media por carretera de montaña y luego en lancha hasta las islas.'],
    ],
    tips: [
      'Lleva tu pasaporte original. En el control de ingreso no aceptan copias.',
      'Ten efectivo en billetes pequeños: en las islas no hay cajeros.',
      'Pide permiso antes de fotografiar a las personas. No se permiten drones.',
      'Mira las estrellas de mar sin tocarlas ni sacarlas del agua.',
    ],
  },

  // laestrella.com.pa (Isla Monos); Wikipedia (Gatun Lake); civitatis.com
  'isla-de-los-monos': {
    optional: true,
    about: [
      'Un paseo en lancha por el lago Gatún, entre islas cubiertas de selva donde viven monos, aves y reptiles.',
      'El lago es parte de la ruta del Canal, así que es posible ver pasar de cerca algún barco de carga.',
    ],
    facts: [
      ['1913', 'Ese año se cerró la represa del río Chagres que formó el lago. Entonces era el lago artificial más grande del mundo.'],
      ['33 km', 'Es el tramo del Canal que los barcos navegan sobre este lago.'],
      ['Cariblancos', 'Son los monos que más se ven. En la zona también hay monos tití y aulladores.'],
      ['Más que monos', 'Se pueden ver tucanes, iguanas, tortugas y cocodrilos.'],
    ],
    tips: [
      'No alimentes ni toques a los monos, aunque se acerquen a la lancha.',
      'Lleva repelente, gorra, protector solar y agua.',
      'Son animales silvestres: verlos depende del día y del clima.',
    ],
  },

  // oceanservice.noaa.gov (arena y peces loro); palladiumhotelgroup.com (playas de Punta Cana)
  'playas-punta-cana': {
    about: [
      'Arena clara, palmeras y mar turquesa. La costa de Punta Cana reúne varias playas, cada una con su carácter.',
      'Cabeza de Toro y El Cortecito son de aguas tranquilas. Macao y Uvero Alto, más al norte, tienen olas y atraen a surfistas.',
    ],
    facts: [
      ['Arena de peces', 'El pez loro muerde coral y lo expulsa hecho arena blanca. Uno solo puede producir cientos de libras al año.'],
      ['Mar o laguna', 'Cabeza de Toro queda entre el mar y la laguna Bávaro.'],
    ],
    tips: [
      'Respeta las banderas de la playa: indican si es seguro entrar al mar.',
      'Renueva el protector solar después de cada baño.',
      'El sargazo, un alga que llega por temporadas, puede cambiar el aspecto del mar. Pregunta a tu asesor por tu fecha.',
    ],
  },

  // Solo datos del paquete (paquetes.js)
  'resort-todo-incluido': {
    about: [
      'Tres noches en un resort donde las comidas, los snacks y las bebidas ya están en el precio, con y sin alcohol.',
      'También puedes usar las piscinas y las instalaciones, y disfrutar del entretenimiento según el plan y la programación del hotel.',
    ],
    facts: [
      ['Cuatro estilos', 'Puedes elegir un resort solo para adultos, familiar, para parejas o premium.'],
      ['A tu medida', 'Comparamos resorts contigo y el hotel queda confirmado en tu cotización.'],
    ],
    tips: [
      'Cuéntanos las edades de los niños para recomendarte un resort familiar.',
      'Los servicios del hotel que no están en el plan se pagan aparte.',
      'Pregunta qué restaurantes o actividades del resort piden reserva.',
    ],
  },

  // Resumen de las opcionales del paquete; cada una tiene su propia entrada
  'excursiones-punta-cana': {
    optional: true,
    about: [
      'Además de la playa y el resort, puedes sumar excursiones a tu viaje. Las eliges tú y las cotizamos junto con tu paquete.',
    ],
    facts: [
      ['Mar', 'Isla Saona e Isla Catalina, para playa y snorkel.'],
      ['Aventura', 'Buggies y La Hacienda Park, con tirolesas y cabalgatas.'],
      ['Cultura y noche', 'La Zona Colonial de Santo Domingo y el show de Coco Bongo.'],
    ],
    tips: [
      'En tres noches suele alcanzar para una o dos excursiones sin dejar de disfrutar el resort.',
      'Más abajo, en «Actividades opcionales», puedes ver el detalle de cada una.',
    ],
  },

  // godominicanrepublic.com/que-hacer/isla-saona; Wikipedia (Saona); quetzalexcursions.com
  'isla-saona': {
    optional: true,
    about: [
      'Una isla protegida del Caribe, parte del Parque Nacional Cotubanamá, con playas largas y palmeras casi hasta el agua.',
      'La mayoría de las excursiones sale en lancha o catamarán desde Bayahíbe. Muchas paran en la piscina natural de Palmilla, un banco de arena de agua baja en medio del mar.',
    ],
    facts: [
      ['110 km²', 'Es el tamaño de la isla, que es un área protegida.'],
      ['Mano Juan', 'Es el único lugar habitado de la isla.'],
      ['Tortugas marinas', 'Es el lugar de anidación más importante de República Dominicana.'],
      ['1494', 'Colón llegó en su segundo viaje. Se cree que la llamó así por la ciudad italiana de Savona.'],
    ],
    tips: [
      'No toques ni saques del agua las estrellas de mar, ni siquiera para una foto.',
      'Lleva traje de baño puesto, toalla, gorra y protector solar.',
      'Es una salida larga, con tramos por carretera y por mar.',
    ],
  },

  // godominicanrepublic.com/que-hacer/isla-catalina; Wikipedia (Isla Catalina)
  'isla-catalina': {
    optional: true,
    about: [
      'Una isla pequeña frente a La Romana, con arena blanca, mar calmado y arrecifes de coral cerca de la orilla.',
      'Es una buena elección si lo que más te interesa es el snorkel o el buceo.',
    ],
    facts: [
      ['9,6 km²', 'Es el tamaño de la isla, que está a unos 2,4 km de la costa.'],
      ['The Wall', 'Es una pared de coral que baja más de 30 metros, muy conocida entre buzos.'],
      ['Un barco pirata', 'En 2007 se hallaron cerca de la orilla los restos del Quedagh Merchant, el barco que abandonó el capitán Kidd en 1699.'],
    ],
    tips: [
      'No pises ni toques el coral: es un ser vivo y se daña con facilidad.',
      'Lleva camiseta de baño para protegerte del sol mientras haces snorkel.',
      'Consulta con tu asesor qué equipo está incluido.',
    ],
  },

  // civitatis.com (Punta Cana Buggy Tour); aaa.com/tripcanvas (Buggies Experience)
  buggies: {
    optional: true,
    about: [
      'Un recorrido en vehículo todoterreno por caminos de tierra, campo y zonas cercanas a la playa.',
      'Muchas rutas paran en una cueva con agua donde puedes bañarte, en la playa Macao y en un rancho con productos locales. Las paradas dependen del operador.',
    ],
    facts: [
      ['Mamajuana', 'Es una bebida dominicana de ron, vino, miel, cortezas y hierbas. Suele ofrecerse para probar.'],
      ['Cacao y café', 'Se cultivan en el país y suelen mostrarse en la parada del rancho.'],
      ['Playa Macao', 'Es una playa abierta, sin grandes resorts y conocida por sus olas.'],
    ],
    tips: [
      'Usa ropa y zapatos que se puedan ensuciar. Vas a terminar con polvo o lodo.',
      'Lleva gafas y un pañuelo para cubrirte la cara, y una muda de ropa.',
      'No se recomienda en el embarazo ni con problemas de espalda o corazón.',
      'Si quieres conducir, pregunta a tu asesor la edad mínima y si piden licencia.',
    ],
  },

  // amstardmc.com/en/excursions/la-hacienda-park
  'la-hacienda-park': {
    optional: true,
    about: [
      'Un parque de aventura en las montañas de Anamuya que junta varias actividades en un solo día.',
      'Según el programa, puedes subir en telesilla, bajar en tirolesa, montar a caballo, conducir un buggy y conocer la vida del campo dominicano.',
    ],
    facts: [
      ['2,4 km', 'Es lo que suma el circuito de tirolesas. Se alcanzan hasta 70 km/h.'],
      ['20 metros', 'Es la caída libre del Quick Jump.'],
      ['800 metros', 'Es el trayecto en telesilla hasta la salida de la tirolesa.'],
    ],
    tips: [
      'La tirolesa y la cabalgata piden medir más de 1,20 m y pesar hasta 113 kg.',
      'Para conducir un buggy necesitas 18 años y licencia vigente.',
      'No es apto en el embarazo, con problemas de espalda o con una cirugía reciente.',
      'Lleva zapatos cerrados, traje de baño y repelente.',
    ],
  },

  // cocobongo.com/en/show/punta-cana y cocobongo.com/faq
  'coco-bongo': {
    optional: true,
    about: [
      'Una noche de show y discoteca en el centro Downtown Punta Cana.',
      'En el escenario se alternan acróbatas, tributos musicales en vivo y personajes de película. Después, la fiesta sigue hasta el cierre.',
    ],
    facts: [
      ['3 horas', 'Es la duración aproximada del show.'],
      ['Por el aire', 'Parte del espectáculo ocurre en las alturas, con acróbatas suspendidos.'],
      ['Tributos', 'Hay números inspirados en artistas como Michael Jackson y KISS.'],
    ],
    tips: [
      'El show nocturno es para mayores de 18 años. Lleva un documento oficial con foto.',
      'Ve cómodo y arreglado. Evita la ropa mojada y las sandalias de playa.',
      'Usa luces estroboscópicas, que pueden afectar a personas con epilepsia fotosensible.',
    ],
  },

  // whc.unesco.org/es/list/526; Wikipedia (Ciudad Colonial de Santo Domingo)
  'santo-domingo': {
    optional: true,
    about: [
      'Un día completo en la capital dominicana para caminar por la Zona Colonial, donde empezó la ciudad.',
      'Entre sus lugares más conocidos están la Catedral, la Fortaleza Ozama, la calle Las Damas y el Alcázar de Colón.',
    ],
    facts: [
      ['1498', 'Se fundó seis años después de la llegada de Colón a la isla.'],
      ['Las primeras', 'Aquí se levantaron la primera catedral, el primer hospital y la primera aduana de América.'],
      ['Un modelo', 'Su trazado en cuadrícula sirvió de ejemplo para casi todas las ciudades del Nuevo Mundo.'],
      ['Patrimonio Mundial', 'La UNESCO la inscribió en 1990.'],
    ],
    tips: [
      'Usa zapatos cómodos: se camina bastante sobre piedra.',
      'Lleva los hombros y las rodillas cubiertos para entrar a la Catedral.',
      'Es una salida de día completo por carretera. Lleva agua y gorra.',
    ],
  },
}

export const getActividad = (id) => (id && Object.hasOwn(ACTIVIDADES, id) ? ACTIVIDADES[id] : null)
