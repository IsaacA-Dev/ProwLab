# Siluetas PhyloPic locales

Este directorio almacena las siluetas SVG curadas que se publican con ProwLab.

## Assets incluidos

| Archivo | Especie | UUID | Atribución | Licencia |
| --- | --- | --- | --- | --- |
| `chelonia-mydas.svg` | *Chelonia mydas* | `50e1a03c-3ea4-4a22-9a9e-5949a099769d` | Edwin Price | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `gekko-gecko.svg` | *Gekko gecko* | `264fa655-afd7-451c-8f27-e0a9557376e6` | Birgit Szabo | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `iguana-iguana.svg` | *Iguana iguana* | `99e98767-3788-41a8-80ac-2394a7e51315` | Amy Beauvois | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `crocodylus-acutus.svg` | *Crocodylus acutus* | `8d283cfb-e10e-4263-883c-06a9e289df2f` | Beth Reinke | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |

Todos se descargaron de `_links.vectorFile` y se optimizaron con SVGO. La tabla canónica consumida por la UI está en `src/components/animals/phylopic/manifest.ts`.

## Reglas

1. Descargar siempre `_links.vectorFile.href` (SVG). Nunca `rasterFiles`, `sourceFile` PNG ni `thumbnailFiles`.
2. Nombrar el archivo con el slug de la especie: `canis-lupus.svg`.
3. Optimizar el SVG antes de incorporarlo (eliminar metadatos, comentarios y precisión innecesaria; conservar `viewBox`).
4. Registrar el asset en `src/components/animals/phylopic/manifest.ts` con:
   - `uuid` de PhyloPic
   - atribución del autor o contribuidor
   - licencia exacta (nombre + URL)
   - URL de origen
5. No usar un PNG como fallback, ni siquiera temporalmente.

## Licencias

PhyloPic aloja imágenes con licencias distintas. La licencia se consulta en `_links.license.href` de la imagen y debe quedar registrada junto al asset. La atribución visible es obligatoria cuando la licencia lo exija; ProwLab enlaza siempre atribución, licencia y origen.

## Curaduría

El `primaryImage` de un nodo puede representar una especie relacionada, no necesariamente la buscada. Verificar el nodo específico antes de publicar la silueta.
