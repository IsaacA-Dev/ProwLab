# Sistema de animales SVG

Tres técnicas, un mismo contrato de accesibilidad y cero píxeles rasterizados.

## Contratos

- Todo SVG inline usa `AnimalSvgProps` y declara `title` si es informativo; si es decorativo, se renderiza con `aria-hidden`.
- Los componentes no incrustan geometría definitiva en la lógica de animación: la geometría vive en registros/datos separados.
- Los colores heredan `currentColor` siempre que sea posible para integrarse con los tokens de Tailwind.
- Cada especie declara su `viewBox`; no se usan dimensiones rasterizadas.
- Las animaciones se ejecutan fuera del componente visual, desde `src/animations/`, y respetan `prefersReducedMotion()`.

## Técnicas

| Carpeta | Técnica | Animación principal |
| --- | --- | --- |
| `lowpoly/` | Polígonos facetados | `staggerPolygons()` |
| `lineart/` | Paths continuos | `drawLineArt()` (`stroke-dashoffset`) |
| `phylopic/` | Siluetas anatómicas | fade / máscara; sin prometer Line-Art |

## PhyloPic

- `client.ts`: integración con la API v2 (`vectorFile` es la única fuente permitida).
- `manifest.ts`: registro local-first con atribución y licencia.
- `PhyloPicSilhouette.tsx`: wrapper reservado para assets locales o UUID remotos.

El SVG remoto no se inyectará con `dangerouslySetInnerHTML` sin sanitización. Hasta implementarla, el fallback remoto será un `<img>` apuntando al SVG (sigue siendo vectorial).
