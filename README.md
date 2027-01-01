# Book&Travel · sitio web

Sitio de la agencia Book&Travel (Guayaquil) hecho con React 19 + Vite, React Router y CSS propio por componente. Componentes externos (React Bits: Stepper, Counter, LineSidebar, AnimatedList, CircularCarousel, LogoLoop, SoftAurora, SpecularButton, StarBorder, ClickSpark, SquishSwitch, Accordion Gallery, SplitFlapText, ScrollReveal; MUI: Skeleton, Popper, Tooltip). Otros: Material UI (Skeleton), React Bits (Accordion Gallery, SplitFlapText, ScrollReveal; MIT + Commons Clause, copiados en `src/components/reactbits/`), Animate UI (acordeón de FAQ y números animados), motion y GSAP, Phosphor Icons (duotono), react-day-picker (calendario) y Archivo (títulos) + Poppins (texto). Sigue el documento maestro v1.0 y las 12 láminas de wireframes.

## Ejecutar

```bash
npm install
npm run dev            # desarrollo en http://localhost:5173
npm run build          # producción en dist/
npm run preview        # sirve dist/
npm run build:preview  # un solo HTML en dist-preview/ (vista previa sin fotos externas)
```

Para publicar `dist/` en un hosting, configura que todas las rutas respondan con `index.html` (rutas limpias como `/visas/americana`).

## Estructura

```
src/
  data/        ← todo el contenido editable (precios, textos, contacto, fotos)
    site.js        contacto, redes, horarios, CONFIG (formularios y marcadores)
    visas.js       tarifas y detalle de cada visa (published:false oculta Canadá)
    paquetes.js    paquetes, inclusiones, itinerario y opcionales
    actividades.js detalle de cada actividad (pop-up); se enlaza con `detail` en paquetes.js
    content.js     seguros, FAQ de inicio, nosotros, permisos, testimonios, legales
    images.js      fotos (Unsplash por ahora)
  components/  ← piezas reutilizables, cada una con su .jsx y .css
    BoardingPass   tarjeta "pase de abordar" de los paquetes
    Calculator     calculadora del seguro Schengen (días × viajeros × 5.75)
    Forms          campos, contenedor con estados y los 3 formularios
    Faq            acordeón animado (Animate UI)
    Header, Footer, WhatsAppFloat, Testimonials, ui/…
  pages/       ← una página por ruta
  lib/forms.js ← validaciones y envío de formularios
  styles/global.css ← colores, tipografía y reglas base
```

## Antes de publicar (documento maestro §18)

1. `src/data/site.js`: poner la URL que recibe las solicitudes en `CONFIG.formEndpoint` cuando exista un servicio verificado y `CONFIG.showPlaceholders = false`. Poner también `CONFIG.demoTestimonials = false`: los testimonios de ejemplo son ficticios. Sin ese servicio, los formularios preparan un mensaje de WhatsApp con los datos ingresados; el visitante confirma el envío allí. La página no envía una copia automática por correo.
2. Cargar testimonios reales autorizados y fotos en `content.js` (`TESTIMONIOS`, `GALERIA`) y los PDF depurados en `PERMISOS[].pdf`.
3. Reemplazar las fotos de `images.js` por fotos propias autorizadas cuando existan, y el logo PNG por el SVG oficial.
4. Verificar tasas consulares, tarifas de Galápagos, pin del mapa y enlaces sociales.
5. Revisión legal de privacidad y términos. Canadá sigue oculto hasta confirmar la autorización.

## Promoción con cuenta regresiva

En `src/data/site.js` cambia `PROMO = null` por un objeto con `title`, `text`, `endsAt` (fecha ISO con zona horaria) y `to` (ruta). Aparece sobre el cotizador del Inicio y se oculta sola al vencer.

## Antes de publicar (v7)

- `src/data/site.js`: `CONFIG.demoTestimonials = false`, `CONFIG.showPlaceholders = false`, `CONFIG.formEndpoint` con el servicio que recibe los formularios.
- Analítica: pegar el ID de Google Analytics 4 en `CONFIG.analyticsId` (`G-…`). Solo se carga si el visitante acepta en el aviso de cookies.
- `CONFIG.siteUrl`: dirección pública. Con dominio propio, cambiarla y actualizar `og:image` y `url` en `index.html`.
- GitHub Pages: Settings → Pages → marcar «Enforce HTTPS».
- Las políticas (privacidad, términos, reembolsos, cookies) son borradores: revisarlas con un abogado.
- `sitemap.xml` y `robots.txt` se generan al compilar. En GitHub Pages de proyecto, Google solo lee el robots.txt de la raíz del dominio: con dominio propio funciona completo.
- Iconos: `src/components/Icons/index.jsx` (set propio). No hay librerías de iconos genéricos.
- Rendimiento: `src/lib/perf.js` detecta equipos modestos o datos lentos y apaga WebGL, chispas y animaciones en bucle.

## Ampliar el catálogo

Consulta [Mantenimiento de paquetes y visas](docs/catalogos.md) para agregar servicios, verificar sus datos y comprobar su publicación. Actualiza esa guía y la documentación afectada cuando cambie el catálogo o su implementación.
