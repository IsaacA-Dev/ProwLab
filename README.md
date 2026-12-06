# ProwLab

Landing experimental tipo catálogo interactivo de componentes, animales SVG y micro-interacciones avanzadas. El objetivo visual se construye **sin una sola imagen rasterizada**: ni JPG, ni PNG, ni WebP.

> **Estado: paso 01 — arquitectura y setup.** Las siete secciones son placeholders. No hay contenido final, animales dibujados ni efectos implementados todavía. El siguiente paso espera confirmación.

## Stack

- **Vite 8** + **React 19**
- **TypeScript 7** (tipado de geometría SVG, props de animación y DTOs de PhyloPic)
- **Tailwind CSS 4** con tokens de diseño en `src/styles/index.css`
- **anime.js 5** con helpers para line-drawing, stagger de polígonos, timelines y morphing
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

Comprobaciones completas (raster + lint + build):

```bash
npm run verify
```

## Estructura

```text
ProwLab/
├── .github/workflows/deploy.yml       # Build y deploy a GitHub Pages
├── public/
│   ├── .nojekyll
│   ├── favicon.svg                    # Marca Low-Poly (SVG puro)
│   └── phylopic/                      # SVGs curados de PhyloPic + reglas
├── scripts/
│   └── check-no-raster.mjs            # Falla si aparece una imagen raster
├── src/
│   ├── animations/
│   │   ├── index.ts
│   │   ├── lineDrawing.ts             # svg.createDrawable + stroke-dashoffset
│   │   ├── morph.ts                   # svg.morphTo
│   │   ├── polygonStagger.ts          # stagger de <polygon>
│   │   ├── presets.ts                 # duraciones, easings y staggers
│   │   ├── reducedMotion.ts           # guard de accesibilidad
│   │   └── timeline.ts                # timeline con defaults del proyecto
│   ├── components/
│   │   ├── animals/
│   │   │   ├── lineart/               # Line-Art continuo
│   │   │   ├── lowpoly/               # Geometría de polígonos
│   │   │   ├── phylopic/              # Cliente API, manifest y wrapper
│   │   │   ├── README.md
│   │   │   ├── index.ts
│   │   │   └── types.ts
│   │   └── effects/                   # 5 micro-interacciones reservadas
│   │       ├── LiquidFill.tsx
│   │       ├── GlowBorder.tsx
│   │       ├── Shine.tsx
│   │       ├── Ripple.tsx
│   │       ├── MorphToLoader.tsx
│   │       └── index.ts
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── SocialProofSection.tsx
│   │   ├── ProblemSection.tsx
│   │   ├── BenefitsSection.tsx
│   │   ├── HowItWorksSection.tsx
│   │   ├── FaqSection.tsx
│   │   ├── FinalCtaSection.tsx
│   │   ├── SectionPlaceholder.tsx
│   │   └── index.ts                   # Registro/orden de las 7 secciones
│   ├── styles/index.css               # Tailwind 4 + tema + retícula blueprint
│   ├── App.tsx                        # Página de checkpoint, no la landing final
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

El script recorre el proyecto (excepto `node_modules`, `dist` y `.git`) y falla ante `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, `.avif`, `.bmp`, `.tif`, `.tiff`, `.heic` o `.ico`. El workflow de deploy ejecuta esta comprobación antes de compilar.

Para PhyloPic, la única fuente válida es `_links.vectorFile` (SVG). Ver `public/phylopic/README.md`.

## Decisiones de arquitectura

### TypeScript

El catálogo implica geometrías, viewBoxes, paletas, props de animación y respuestas de una API externa. TypeScript documenta esos contratos y detecta errores de integración antes del build. Se eligió sobre JavaScript por esa razón, no por preferencia estética.

### anime.js 5

Los helpers usan la API actual:

- `svg.createDrawable()` + `draw` para Line-Art.
- `stagger()` para Low-Poly y secuencias.
- `svg.morphTo()` para Morph to Loader.
- `createTimeline()` para orquestar secciones.
- `MOTION` centraliza duraciones, easings y offsets.

Cada componente que anime deberá consultar `prefersReducedMotion()` y establecer el estado final sin reproducir la timeline.

### PhyloPic local-first

`src/components/animals/phylopic/client.ts` consulta la API v2 y exige `vectorFile`. `manifest.ts` registra los SVGs locales con atribución y licencia. En producción se prioriza el asset local optimizado; la API queda para exploración. Ver el README de esa carpeta para las reglas de curaduría.

### Tailwind 4

No hay `tailwind.config.js`: el tema vive en `@theme` dentro de `src/styles/index.css`. Allí están los colores, tipografías, radios y la retícula de fondo del scaffold.

## GitHub Pages

El workflow `.github/workflows/deploy.yml` se dispara en cada push a `main` o manualmente desde Actions.

Pasos previstos:

1. Crear/renombrar el repositorio como **ProwLab** (el `base` distingue mayúsculas y debe coincidir).
2. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Hacer push a `main`.
4. La URL quedará en `https://<tu-usuario>.github.io/ProwLab/`.

Si el repositorio o el dominio cambian, hay que actualizar `base` en `vite.config.ts` (y el favicon se resolverá solo a través de `BASE_URL`).

## Qué no se ha hecho (a propósito)

- Contenido y diseño de las 7 secciones.
- Geometrías de animales.
- Lógica de los 5 efectos.
- Assets de PhyloPic, tipografías definitivas y copy final.
- Cualquier animación de la landing.

Siguiente hito, tras confirmación: construir el sistema de animales SVG y los cinco efectos experimentales.
