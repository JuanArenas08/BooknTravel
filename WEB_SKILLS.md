# Skills web para BooknTravel y otros proyectos

La selección vive en `.agents/skills/` y `skills-lock.json`. Codex puede leer las skills del proyecto cuando se abre una sesión nueva desde este repositorio. No son dependencias de la web ni cambian el sitio publicado.

## Usarlas en BooknTravel

Desde el repositorio:

```bash
npx --yes skills list -a codex
```

En una sesión nueva de Codex, pide una tarea concreta. Por ejemplo:

- «Revisa la página de inicio con `ui-ux-pro-max` y `web-design-guidelines`».
- «Audita rendimiento y SEO con `web-quality-audit` y corrige los problemas comprobados».
- «Prueba la navegación y los formularios en móvil con `playwright-cli`».
- «Revisa los formularios con `intopia-web-accessibility`».
- «Revisa el texto con `humanizer`». Esta skill está redactada para inglés; valida manualmente cualquier sugerencia para los textos en español.

`cloudflare` y `turnstile-spin` son guías de configuración. Turnstile requiere un servicio que valide el token en el servidor. Los formularios de BooknTravel siguen en modo demostración mientras `CONFIG.formEndpoint` no esté configurado; instalar una skill no activa protección.

`playwright-cli` aporta instrucciones de uso; para ejecutar sus comandos hay que disponer también de la herramienta y de un navegador compatible en el entorno donde se hagan las pruebas.

## Reutilizarlas

En tu propio Ubuntu, clona este repositorio y ejecuta:

```bash
./scripts/install-web-skills.sh --global
```

Esto instala la selección para tu usuario local de Codex. Para incluir copias en otro repositorio y compartirlas con ese equipo:

```bash
./scripts/install-web-skills.sh --project /ruta/al/otro/repositorio
```

Ejecuta el script desde BooknTravel; `--project` acepta una ruta a otro repositorio Git. Comprueba las skills con `npx --yes skills list -a codex` dentro del proyecto, o con `npx --yes skills list -g -a codex` para la instalación global. Abre una sesión nueva de Codex después de instalarlas.

En BooknTravel, `npx --yes skills install --frozen-lockfile` restaura exactamente las versiones registradas en `skills-lock.json`. Revisa los cambios antes de actualizar con `npx --yes skills update -p`: son instrucciones externas que el agente puede seguir con los permisos de la sesión.

Council requiere otros agentes de terminal y VengeanceUI, Magic UI y Motion Primitives son bibliotecas de componentes. No forman parte de esta instalación de skills. BooknTravel ya usa Animate UI, Motion y GSAP; añade componentes visuales solo cuando tengas un diseño concreto.
