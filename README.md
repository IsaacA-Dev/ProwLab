# ProwLab

Landing experimental tipo catálogo interactivo de fauna SVG, componentes y micro-interacciones. El objetivo visual se construye **sin una sola imagen rasterizada**: ni JPG, ni PNG, ni WebP.

**Demo:** https://isaaca-dev.github.io/ProwLab/

> **Estado: Paso 03 — Fauna SVG.** El sitio actual es un **Fauna + Effects Sandbox** interactivo firmado por `prow_ag`: cinco reptiles propios, cuatro siluetas reales de PhyloPic y cinco micro-interacciones. Las siete secciones siguen siendo placeholders; el ensamblado final es el Paso 04, pendiente de confirmación.

## Stack

- **Vite 8** + **React 19**
- **TypeScript 7** (contratos de geometría SVG, animación y DTOs de PhyloPic)
- **Tailwind CSS 4** con paleta y tipografía en `src/styles/index.css`
- **anime.js 5** para line-drawing, spring, motion paths, morphing y timelines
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

## Fauna SVG

Todos los reptiles comparten `viewBox="0 0 640 480"` y usan `prefers-reduced-motion`.

| Componente | Técnica | Trigger del sandbox |
| --- | --- | --- |
| `SeaTurtleLowPoly` | 45 polígonos, ensamblado con spring | **Ensamblar** |
| `ChameleonLowPoly` | Low-Poly + ola de camuflaje | **Lanzar camuflaje** |
| `ViperLineArt` | Trazo continuo violeta | **Redibujar trazo** |
| `GeckoLineArt` | Line-Art + pulso por `createMotionPath` | **Dibujar / Pulso** |
| `TortoiseLineArt` | Line-Art + seis placas `data-segment` | **Iluminar placas** |

La tortuga, el gecko, la iguana y el cocodrilo tienen siluetas locales de PhyloPic registradas en `manifest.ts` con UUID, atribución, licencia y URL de origen. Ver `public/phylopic/README.md`.

## Efectos implementados

| Efecto | Interacción | Técnica |
| --- | --- | --- |
| `LiquidFill` | Hover / focus | Ola SVG + anime.js |
| `GlowBorder` | Pointer move | `--mouse-x` / `--mouse-y` + gradientes |
| `Shine` | Hover / auto-pulse | anime.js + gradiente CSS |
| `Ripple` | Click / Enter / Space | DOM imperativo + anime.js |
| `MorphToLoader` | Click | anime.js + spinner CSS + check SVG |

## Estructura

```text
ProwLab/
├── .github/workflows/deploy.yml       # Build y deploy a GitHub Pages
├── public/
│   ├── .nojekyll
│   ├── favicon.svg                    # Marca Low-Poly en Escama Cyber
│   └── phylopic/                      # 4 SVGs reales + reglas de licencia
├── scripts/
│   └── check-no-raster.mjs            # Falla si aparece una imagen raster
├── src/
│   ├── animations/
│   │   ├── lineDrawing.ts             # svg.createDrawable + stroke-dashoffset
│   │   ├── morph.ts                   # svg.morphTo
│   │   ├── polygonStagger.ts          # stagger de <polygon> + spring
│   │   ├── presets.ts                 # duraciones, easings y staggers
│   │   ├── reducedMotion.ts           # guard de accesibilidad
│   │   └── timeline.ts                # timeline con defaults del proyecto
│   ├── components/
│   │   ├── animals/
│   │   │   ├── lineart/               # Viper, Gecko y Tortoise
│   │   │   ├── lowpoly/               # SeaTurtle y Chameleon
│   │   │   ├── phylopic/              # client, manifest y wrapper
│   │   │   ├── palette.ts
│   │   │   ├── README.md
│   │   │   ├── index.ts
│   │   │   └── types.ts
│   │   └── effects/                   # 5 micro-interacciones
│   ├── lib/cn.ts                      # helper de clases sin dependencias
│   ├── sections/                      # 7 placeholders, aún sin renderizar
│   ├── styles/index.css               # tokens Escama Cyber + base global
│   ├── App.tsx                        # Fauna + Effects Sandbox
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

La geometría SVG, los presets de animación y la API de PhyloPic se documentan con tipos para detectar errores antes del build.

### anime.js 5

- `svg.createDrawable()` + `draw` para Line-Art y el check del loader.
- `stagger()` y `spring()` para el ensamblado Low-Poly.
- `svg.createMotionPath()` para el pulso del gecko.
- `svg.morphTo()` para Morph to Loader.
- `createTimeline()` para camuflaje y secuencias.

### PhyloPic local-first

`client.ts` consulta la API v2 y exige `vectorFile`. `manifest.ts` registra los SVGs locales con atribución y licencia. En producción se prioriza el asset local optimizado; la API queda para exploración. La tortuga verde usa **Edwin Price, CC BY 4.0**; las otras tres siluetas son **CC0 1.0** de Birgit Szabo, Amy Beauvois y Beth Reinke.

## GitHub Pages

Despliegue activo en `https://isaaca-dev.github.io/ProwLab/`.

- Repositorio: https://github.com/IsaacA-Dev/ProwLab
- Origen de Pages: **GitHub Actions**
- Cada push a `main` ejecuta `.github/workflows/deploy.yml`.

## Qué no se ha hecho (a propósito)

- Contenido y composición final de las 7 secciones.
- Copy definitivo, SEO avanzado y metadatos sociales rasterizados (no se usarán imágenes).
- La integración de las placas de la tortuga con las preguntas reales de FAQ.
- El ensamblado final de la landing.

Siguiente hito, tras confirmación: **Paso 04 — Ensamblado de las 7 secciones**.
