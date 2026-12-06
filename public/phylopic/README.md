# Siluetas PhyloPic locales

Este directorio almacena únicamente las siluetas SVG curadas que se publican con ProwLab.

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

PhyloPic aloja imágenes con licencias distintas (dominio público, CC BY, CC BY-SA, etc.). La licencia se consulta en `_links.license.href` de la imagen y debe quedar registrada junto al asset. La atribución visible es obligatoria cuando la licencia lo exija.

## Curaduría

El `primaryImage` de un nodo puede representar una especie relacionada, no necesariamente la buscada. Verificar el nodo específico antes de publicar la silueta.
