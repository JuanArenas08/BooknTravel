# Revisión de calidad de Book&Travel

## Dirección de diseño

Book&Travel ayuda a personas en Ecuador a comparar viajes y solicitar asesoría. La interfaz debe ser clara, cercana y concreta. Las fotografías de destinos y las rutas de vuelo aportan identidad. Se conservan el logotipo, los colores, los precios y las animaciones de la marca. La prioridad visual es que las tarifas, condiciones y acciones se puedan leer sin buscar entre adornos.

## Comprobaciones realizadas

- Se inspeccionaron el código de formularios, consentimiento, analítica, mapa, imágenes, configuración y publicación.
- Se revisaron Inicio, Visas, Paquetes y Contacto en Chromium con anchos de 390 y 1440 píxeles, con las solicitudes externas bloqueadas. Ninguna presentó desplazamiento horizontal en esa prueba. Esto no sustituye una auditoría completa de accesibilidad ni una prueba en dispositivos reales.
- La portada muestra destino, tarifa y cotizador en móvil, aunque el acceso al botón del cotizador requiere desplazamiento. Conviene medir su uso antes de reorganizarla.
- La revisión Unslop detectó varios estilos de botones, sombras y animaciones entre secciones. No se eliminaron interacciones solicitadas anteriormente sin comprobar su función.
- `npm audit` no reportó vulnerabilidades conocidas en las dependencias instaladas. La revisión es una instantánea y no equivale a una auditoría de seguridad completa.
- El análisis estático ya reportaba alrededor de 120 advertencias, principalmente en componentes gráficos y scripts. Deben corregirse por grupos y probarse sin retirar animaciones útiles.

## Cambios aplicados

- El consentimiento de analítica se aplica al aceptar, rechazar y cambiar la elección desde otra pestaña. La revocación deshabilita la medición y elimina cookies de Google Analytics accesibles para el dominio.
- Los eventos de página preparados por la aplicación excluyen parámetros y fragmentos de la URL. El aviso informa de las conexiones de imágenes y mapas a terceros.
- El código para un futuro servicio de formularios no muestra éxito cuando el filtro oculto se activa ni reintenta automáticamente un envío que pudo llegar al servidor. El flujo actual continúa mediante WhatsApp.
- Un flujo de GitHub comprueba análisis estático, prueba de consentimiento y compilación en cada PR a `desarrollo` o `main`.

## Pendientes y decisiones

1. **Analítica.** Está desactivada porque `CONFIG.analyticsId` está vacío. Para activarla hace falta el identificador de la propiedad, configurar su privacidad y revisar la medición mejorada en Google Analytics. Los ajustes y etiquetas de terceros también pueden recopilar datos fuera del control del código de esta página. Verificar en red antes de publicar.
2. **Cookies y terceros.** El mapa integrado contacta con Google y algunas fotos se intentan cargar desde Unsplash o Wikimedia antes del respaldo local. El aviso informa de ello, pero no bloquea esos servicios. Revisar con asesoría legal las obligaciones aplicables y decidir si se requiere consentimiento separado. Conservar el mapa directo fue una petición expresa del propietario.
3. **Textos legales.** El README identifica las políticas como borradores. Deben revisarse con asesoría legal y actualizarse según los servicios realmente contratados. No presentar esta revisión técnica como certificación legal.
4. **Seguridad de formularios.** La validación y el límite del navegador mejoran la experiencia, pero no protegen un servidor contra abuso. Si se conecta correo o CRM, el proveedor debe validar y limitar solicitudes en el servidor, usar HTTPS, proteger credenciales y definir retención de datos. No se ha conectado ningún servicio ni creado una copia automática por correo.
5. **Pruebas.** Añadir pruebas de los formularios por pasos, enlaces de WhatsApp y navegación con teclado en cada ruta. Probar lectores de pantalla y teléfonos reales. Evitar que cualquier revisión visual elimine la animación del traslado, los carruseles o los formularios.
6. **Mantenimiento.** Reducir las advertencias existentes por componentes, eliminar dependencias solo después de comprobar sus usos y automatizar las actualizaciones de seguridad. La carpeta de fotografías pesa aproximadamente 13 MB en la revisión local. Medir la descarga real por página antes de recortar o cambiar imágenes.
7. **Medición y ventas.** Definir eventos anónimos y útiles para comparar paquetes, abrir WhatsApp y completar formularios. No incluir nombres, teléfonos, correos, texto libre ni datos de visa en eventos o URL. La medición debe respetar la elección del visitante.
