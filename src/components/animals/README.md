# Sistema de fauna · PhyloPic

Un único sistema: siluetas anatómicas reales de [PhyloPic](https://www.phylopic.org/), curadas localmente, optimizadas con SVGO y tratadas como piezas editoriales de la paleta Escama Cyber. No hay ilustraciones dibujadas a mano ni píxeles rasterizados.

## Componentes

| Archivo | Función |
| --- | --- |
| `phylopic/manifest.ts` | Registro canónico: slug, UUID, nombre común/científico, SVG local, autor, licencia y URL de origen. |
| `phylopic/PhyloPicSilhouette.tsx` | Máscara CSS sobre capas de gradiente, aura, sheen, reveal con `clip-path`, paralaje y pulso con Anime.js 5. |

## Tratamiento visual

- El SVG se usa como `mask-image`; nunca se inyecta markup remoto.
- Cada silueta admite tres tonos (`mint`, `ultraviolet`, `chrome`) y tres variantes (`duotone`, `ink`, `ghost`).
- El reveal se dispara desde `IntersectionObserver` en cada sección; el pulso reactivo se controla con `pulseKey`.
- `prefers-reduced-motion` fija el estado final y desactiva paralaje, sheen y pulsos.
- La atribución visible enlaza siempre autor, licencia y origen.

## Reglas de curaduría

1. Descargar únicamente `_links.vectorFile.href` (SVG). Nunca `rasterFiles`, `sourceFile` ni `thumbnailFiles`.
2. Verificar que el nodo taxonómico corresponda a la especie publicada.
3. Optimizar el SVG con SVGO conservando `viewBox`.
4. Registrar UUID, atribución, licencia exacta y URL de origen en `manifest.ts`.
5. No usar PNG como fallback, ni siquiera temporalmente.

Ver `public/phylopic/README.md` para la tabla de licencias y el procedimiento completo.
