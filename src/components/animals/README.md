# Sistema de animales SVG

Tres técnicas, un mismo viewBox (`0 0 640 480`), un contrato de accesibilidad y cero píxeles rasterizados.

## Componentes

| Archivo | Técnica | Animación |
| --- | --- | --- |
| `lowpoly/SeaTurtleLowPoly.tsx` | Polígonos Low-Poly | `staggerPolygons()` + spring de anime.js |
| `lowpoly/ChameleonLowPoly.tsx` | Polígonos Low-Poly | Ola de camuflaje con timeline |
| `lineart/ViperLineArt.tsx` | Paths continuos | `drawLineArt()` / `stroke-dashoffset` |
| `lineart/GeckoLineArt.tsx` | Paths continuos | `drawLineArt()` + `svg.createMotionPath()` |
| `lineart/TortoiseLineArt.tsx` | Paths + placas | Line draw + fill por `data-segment` |
| `phylopic/PhyloPicSilhouette.tsx` | Silueta local/remota | Fade y soporte de atribución |

## Contratos

- Todo SVG inline usa `AnimalSvgProps` y declara `title` si es informativo; si es decorativo, se renderiza con `aria-hidden`.
- La geometría vive en datos declarativos junto al componente y las animaciones se orquestan desde `src/animations/`.
- Los colores de fauna se centralizan en `palette.ts`; derivan de Escama Cyber y añaden tonos profundos para las facetas.
- Las animaciones consultan `prefersReducedMotion()` y fijan el estado final sin reproducir movimiento.
- `data-assemble` identifica polígonos animables; `data-camo` las facetas del camaleón.
- Las placas de la tortuga usan `data-segment="0..5"` y pueden conectarse a un índice de FAQ.
- La ruta del gecko usa `data-pulse-route`; el pulso usa `data-pulse`.

## PhyloPic

- `client.ts`: integración con la API v2 (`vectorFile` es la única fuente permitida).
- `manifest.ts`: registro local-first con UUID, atribución y licencia.
- `PhyloPicSilhouette.tsx`: muestra assets locales optimizados o resuelve un UUID remoto. Usa `<img>` con SVG (nunca se inyecta HTML remoto sin sanitización).
- El wrapper puede invertirse con clases CSS para mostrarse sobre fondos oscuros.

Ver `public/phylopic/README.md` para las reglas de curaduría y el registro de licencias.
