# Mantenimiento de paquetes y visas

Los datos comerciales están en `src/data/paquetes.js` y `src/data/visas.js`. Antes de publicar, confirmar precios, condiciones, fotografías y textos con la agencia; no completar datos desconocidos con suposiciones.

## Agregar un paquete

1. Añadir un objeto a `PAQUETES` con `slug` único (minúsculas y guiones), `name`, `place`, código de aeropuerto `code`, código de bandera `flag`, `airport`, precio numérico `price`, `duration` y `tagline`. La duración `4 días / 3 noches` aparece junto a los iconos; también acepta singular. Si se usa otro texto, se muestra completo sin iconos y no se inventan cifras.
2. Registrar imágenes autorizadas en `src/data/images.js` y completar `hero`, `catalog` y `gallery` con objetos `{ src, alt }`; ambos conjuntos deben tener al menos una foto. Añadir `highlights`, `includes`, `excludes` y `faq`; los textos deben corresponder al paquete. Las fotos locales y las banderas de paquetes se sirven desde `public/photos` y `public/flags`.
3. Completar `excludesNote` con los gastos por separado confirmados. Sin este campo se pide al cliente consultar al asesor. Solo incluir `homeTransfer: true` y `transferPhoto` cuando el traslado domiciliario descrito en la página aplique al paquete. `paymentPhoto`, `moments`, `extras`, `resorts` e `itinerary` son opcionales; un itinerario necesita `itineraryPhoto`. Cada día del itinerario lleva `day` y `title`, y admite `text`, `meals` y `scene` (`tortuga`, `playa`, `grietas` o `vuelo`; las ilustraciones están en `src/components/Art/ItineraryScene.jsx`). Las postales específicas se configuran en `src/data/postcards.js`; si no existen se usa el encabezado de detalle normal.
4. Si existen datos fiables, añadir tiempos y fuentes para cada origen en `src/data/flightTimes.js`. Si faltan, se muestra «Por confirmar» sin afirmar que el vuelo es directo. Revisar las piezas editoriales destacadas de inicio: pueden requerir selección y textos específicos y no se agregan automáticamente.

El catálogo, el menú, el pie, el cotizador y la ruta de detalle utilizan `PAQUETES`. El sitemap y los archivos de rutas se generan con esos mismos datos al compilar.

## Agregar una visa

1. Añadir el servicio a `VISAS` con `published: false` mientras se prepara. Asignar `slug` único, `name`, `code`, `place`, `flag`, `image`, `short`, `intro`, honorarios numéricos `general` y `student`, y listas `facts`, `includes`, `excludes` y `faq`. El campo `serviceImage` es opcional y usa `image` como respaldo. `flagTitle` permite especificar el nombre accesible de la bandera.
2. Las banderas de visas se dibujan en `src/components/Art/Flags.jsx`; si el país todavía no existe, agregar allí su SVG y usar su código en `flag`. Revisar las imágenes y sus textos alternativos.
3. Revisar `askRenewal`, las condiciones y los textos del formulario. `insurance: true` muestra el calculador **Schengen**: solo activarlo si corresponde, y no usarlo para seguros de otro destino sin implementar primero una presentación apropiada. La sección `special` actual está diseñada específicamente para la visita familiar a Alemania y debe adaptarse antes de reutilizarla para otro servicio.
4. Revisar precios y el descuento de estudiantes: la interfaz actual comunica el 50 % y debe cambiarse si la nueva tarifa tiene otras condiciones. Solo después de verificar toda la información, cambiar `published` a `true`. Canadá permanece oculto hasta recibir autorización y completar los datos e imágenes necesarios.

Las visas publicadas aparecen en menú, catálogo, formulario, pie, detalle y sitemap. Algunas piezas editoriales del inicio y las presentaciones especiales se seleccionan manualmente; revisarlas al ampliar la oferta.

## Comprobaciones

Ejecutar `npm test`, `npm run lint` y `npm run build`. Las pruebas de catálogo revisan campos indispensables, identificadores únicos, duración y publicación de rutas; no verifican que los precios o requisitos sean correctos. Comprobar las páginas nuevas, el cotizador, sus enlaces de WhatsApp, las imágenes y el diseño en móvil y escritorio antes de publicar. Mantener esta guía y la documentación afectada actualizadas con cada cambio.

La lista de servicios Schengen presenta las seis etapas comerciales seleccionadas por la agencia y su orden se mantiene en `includes`. El cálculo de seguro compartido por Schengen y Alemania mantiene el importe junto a la duración también en móvil.

Los gastos separados se presentan en tarjetas compactas animadas; conserva las descripciones y condiciones específicas de cada servicio. La cotización de seguro mantiene el símbolo y las cifras juntos en móvil.

En la oferta de asesorías del inicio, la bandera de cada tarjeta se toma de `flag` en el catálogo. Los accesos animados del inicio usan ilustraciones propias en `src/components/Art/ServiceLoopIcon.jsx`; al añadir un acceso nuevo, agregar allí su dibujo y revisar su enlace.

La tarjeta de seguro del inicio calcula la estimación a partir de `SEGURO.dailyRate` y enlaza a las asesorías de visas; los colores de los iconos de accesos se configuran en `ServiceLoopIcon.jsx`.

Las tarjetas de destinos muestran días y noches con iconos alineados a partir de `duration`; la oferta de seguro anima el estimado al cambiar los días. Los iconos propios del cotizador y las coberturas se mantienen en `ServiceLoopIcon.jsx`.
