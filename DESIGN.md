---
name: booktravel
description: Sistema visual de la web de Book&Travel, agencia de viajes de Guayaquil.
colors:
  blue: "#2E4869"
  blue-700: "#243A55"
  blue-50: "#F3F6FA"
  yellow: "#ECBA53"
  yellow-100: "#FBF1DA"
  ink: "#1F2F42"
  muted: "#566679"
  line: "#DCE3EC"
  white: "#FFFFFF"
  blue-900: "#1A2B40"
  yellow-600: "#DEA53A"
typography:
  family: Poppins (400, 500, 600, 700), autoalojada con @fontsource
  base: 17px / 1.6
  display: clamp(3rem → 5.4rem), 700, -0.035em
rounded: { sm: 10px, md: 16px, lg: 24px, pill: 999px }
---

# Book&Travel

## Mundo
Blanco dominante. Azul de marca en campos completos (hero, franja de visas, encabezados internos, calculadora, footer). Amarillo solo para acciones, precios destacados y el eslogan.

## Firma: el pase de abordar
Cada paquete se muestra como un pase: ruta GYE/UIO → código IATA, nombre, duración, y un talón perforado (línea punteada y muescas laterales) con el precio "desde" y la acción. Al pasar el cursor o enfocar, el talón se inclina 1.2°. La línea punteada reaparece en encabezados internos, traslados y separadores.

## Componentes
- Botón primario: amarillo con texto azul, píldora, 52px de alto (44px el pequeño).
- Botón secundario: contorno azul; sobre azul, contorno blanco.
- Tablero de servicios: filas con icono en cuadro azul, nombre, descripción y precio a la derecha.
- Formularios: etiqueta siempre visible, campos de 52px, error junto al campo, estados enviando / éxito / error.
- Sello circular para el 50% estudiantes.

## Movimiento
Mínimo: talón del pase, acordeón de FAQ (Animate UI), números de la calculadora (SlidingNumber). Todo se desactiva con prefers-reduced-motion. Sin carruseles automáticos.

## v2: vitrina (estilo Apple / aerolínea)
- Inicio en 7 bloques, cada uno con formato propio: hero con foto y cotizador con pestañas (Paquetes, Visas, Seguros) que arma el mensaje de WhatsApp; franja de confianza; destinos en Accordion Gallery (React Bits); declaración con ScrollReveal (React Bits); mosaico de servicios; FAQ con datos de registro; contacto en azul profundo.
- Tablero split-flap (React Bits SplitFlapText) con los próximos destinos en el hero.
- Imágenes con Skeleton de Material UI mientras cargan; cada página se descarga aparte con un esqueleto de página (MUI) y entra con un fundido corto (motion).
- Títulos de sección 34 a 56 px, -0.035em; entradas 18 a 23 px; acciones en pareja: botón amarillo + enlace azul con chevron.

## v4
- Títulos: Archivo variable ancho (112%), 700; texto, botones y formularios en Poppins.
- Íconos: Phosphor duotono dentro de recuadros de 48 a 80 px (componente IconBadge). Emblemas propios para cada visa.
- Destinos en tarjetas verticales con talón de pase; visas como selector de emblemas; galería "Lo que vivirás" en cada paquete.
- Formularios: teléfono de 10 dígitos, fecha escrita o con mini calendario (solo fechas reales, de hoy a 2 años), ciudad de salida con foto, viajeros con figuras animadas.
