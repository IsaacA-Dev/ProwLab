# ProwLab

Landing experimental tipo catálogo interactivo de fauna SVG, componentes y micro-interacciones. El objetivo visual se construye **sin una sola imagen rasterizada**: ni JPG, ni PNG, ni WebP.

**Demo:** https://isaaca-dev.github.io/ProwLab/

> **Estado: Paso 02 — sistema de diseño Escama Cyber + 5 efectos.** El sitio actual es un **Effects Sandbox** interactivo firmado por `prow_ag`. Las siete secciones siguen siendo placeholders y todavía no hay animales SVG. El Paso 03 (Fauna SVG) está pendiente de confirmación.

## Stack

- **Vite 8** + **React 19**
- **TypeScript 7** (contratos de geometría SVG, animación y DTOs de PhyloPic)
- **Tailwind CSS 4** con paleta y tipografía en `src/styles/index.css`
- **anime.js 5** para el morphing, line-drawing y animaciones imperativas
- **Fontsource** con Space Grotesk, Inter y JetBrains Mono autoalojadas
- **GitHub Actions + GitHub Pages**

## Empezar

```bash
npm install
npm run dev
```

Con `base: '/ProwLab/'`, el servidor local vive en:

```text
http://localhost:5173/ProwLab/
```

Verificación completa (raster + lint + build):

```bash
npm run verify
```

## Sistema de diseño · Escama Cyber

Tokens oficiales en `@theme`:

| Token | Valor | Uso |
| --- | --- | --- |
| `obsidian` | `#090B10` | Fondo global |
| `neon-mint` | `#00DC82` | Trazos activos, foco y éxito |
| `petrol-green` | `#0D3B2E` | Superficies de tarjetas |
| `ultraviolet` | `#A855F7` | Acento, hover y loaders |
| `pure-white` | `#FFFFFF` | Texto principal |

Tipografía: **Space Grotesk** (display), **Inter** (cuerpo) y **JetBrains Mono** (etiquetas/código), servidas localmente desde Fontsource.

## Efectos implementados

| Efecto | Interacción | Técnica |
| --- | --- | --- |
| `LiquidFill` | Hover / focus | Ola SVG + anime.js |
| `GlowBorder` | Pointer move | `--mouse-x` / `--mouse-y` + gradientes |
| `Shine` | Hover / auto-pulse | anime.js + gradiente CSS |
| `Ripple` | Click / Enter / Space | DOM imperativo + anime.js |
| `MorphToLoader` | Click | anime.js + spinner CSS + check SVG |

Todos consultan `prefersReducedMotion()` antes de crear animaciones o usan `motion-safe`. El sandbox permite cambiar el color del glow, alternar el pulso de Shine, cambiar el color del ripple y resetear el morph.

## Estructura

```text
ProwLab/
├── .github/workflows/deploy.yml       # Build y deploy a GitHub Pages
├── public/
│   ├── .nojekyll
│   ├── favicon.svg                    # Marca Low-Poly en Escama Cyber
│   └── phylopic/                      # SVGs curados de PhyloPic + reglas
├── scripts/
│   └── check-no-raster.mjs            # Falla si aparece una imagen raster
├── src/
│   ├── animations/
│   │   ├── lineDrawing.ts             # svg.createDrawable + stroke-dashoffset
│   │   ├── morph.ts                   # svg.morphTo
│   │   ├── polygonStagger.ts          # stagger de <polygon>
│   │   ├── presets.ts                 # duraciones, easings y staggers
│   │   ├── reducedMotion.ts           # guard de accesibilidad
│   │   └── timeline.ts                # timeline con defaults del proyecto
│   ├── components/
│   │   ├── animals/                   # arquitectura preparada, sin fauna aún
│   │   │   ├── lineart/
│   │   │   ├── lowpoly/
│   │   │   ├── phylopic/              # cliente API, manifest y wrapper
│   │   │   └── types.ts
│   │   └── effects/
│   │       ├── LiquidFill.tsx
│   │       ├── GlowBorder.tsx
│   │       ├── Shine.tsx
│   │       ├── Ripple.tsx
│   │       ├── MorphToLoader.tsx
│   │       └── index.ts
│   ├── lib/cn.ts                      # helper de clases sin dependencias
│   ├── sections/                      # 7 placeholders, aún sin renderizar
│   ├── styles/index.css               # tokens Escama Cyber + base global
│   ├── App.tsx                        # Effects Sandbox
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig*.json
└── vite.config.ts
```

## Regla cero rásters

Está automatizada, no solo documentada:

```bash
npm run check:raster
```

El script recorre el proyecto (excepto `node_modules`, `dist` y `.git`) y falla ante `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, `.avif`, `.bmp`, `.tif`, `.tiff`, `.heic` o `.ico`. El workflow de deploy la ejecuta antes de compilar.

Para PhyloPic, la única fuente válida es `_links.vectorFile` (SVG). Ver `public/phylopic/README.md`.

## Decisiones de arquitectura

### TypeScript

La geometría SVG, los presets de animación y la API de PhyloPic se documentan con tipos para detectar errores antes del build. Se eligió TypeScript por esa razón, no por preferencia estética.

### anime.js 5

- `svg.createDrawable()` + `draw` para Line-Art y el check del loader.
- `stagger()` para Low-Poly y secuencias.
- `svg.morphTo()` para morphing de paths.
- `createTimeline()` para orquestar secuencias.
- `MOTION` centraliza duraciones, easings y offsets.

Los efectos que no necesitan orquestación compleja usan CSS, y los que sí usan anime.js. La regla de reduced-motion se aplica en ambos casos.

### PhyloPic local-first

`src/components/animals/phylopic/client.ts` consulta la API v2 y exige `vectorFile`. `manifest.ts` registrará los SVGs locales con atribución y licencia. En producción se prioriza el asset local optimizado; la API queda para exploración.

## GitHub Pages

Despliegue activo en `https://isaaca-dev.github.io/ProwLab/`.

- Repositorio: https://github.com/IsaacA-Dev/ProwLab
- Origen de Pages: **GitHub Actions**
- Cada push a `main` ejecuta `.github/workflows/deploy.yml`.

Si el repositorio o el dominio cambian, hay que actualizar `base` en `vite.config.ts`. El favicon se resuelve a través de `BASE_URL`.

## Qué no se ha hecho (a propósito)

- Contenido y diseño de las 7 secciones.
- Geometrías de animales (tortuga, serpiente, camaleón, gecko).
- Assets de PhyloPic y copy final.
- La composición final de la landing.

Siguiente hito, tras confirmación: **Paso 03 — Fauna SVG**.
