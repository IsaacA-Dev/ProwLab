# ProwLab

Landing editorial y laboratorio interactivo de **fauna anatómica real** y micro-interacciones. Toda la ilustración viene de **PhyloPic**; las micro-interacciones se escriben a mano con **Anime.js 5** y la coreografía continua de scroll corre en **CSS nativo**. Sin una sola imagen rasterizada: ni JPG, ni PNG, ni WebP.

**Demo:** https://isaaca-dev.github.io/ProwLab/

> **Estado: Build 005.** Ocho siluetas SVG curadas de PhyloPic, cinco efectos pulidos, siete secciones y un sandbox de interacción. La dirección de arte Escama Cyber se aplica con máscaras, duotonos, aura y revelados por `clip-path`.

## Secciones

1. **Hero** — tortuga verde (*Chelonia mydas*) como espécimen editorial, CTA Liquid Fill y rail técnico.
2. **Social Proof** — cuatro métricas con Shine y galería de las ocho especies con nombre científico, autor y licencia.
3. **Problem** — víbora europea (*Vipera berus*) en duotono ultravioleta y tres tarjetas Glow Border.
4. **Benefits** — camaleón común (*Chamaeleo chamaeleon*) que responde con un pulso al hover/focus de un bento de seis bloques.
5. **How it Works** — tres pasos Ripple que lanzan un pulso sobre el gecko tokay (*Gekko gecko*).
6. **FAQ** — acordeón Ripple que hace reaccionar a la tortuga de Hermann (*Testudo hermanni*).
7. **Final CTA + Footer** — Morph to Loader centrado que resuelve en una píldora de éxito y revela los accesos en orden.

El laboratorio completo sigue disponible como overlay desde el botón **Sandbox** de la navbar.

## Stack

- **Vite 8** + **React 19**
- **TypeScript 7**
- **Tailwind CSS 4** con tokens Escama Cyber en `src/styles/index.css`
- **Anime.js 5** para reveals, pulsos, morphing y ripple; **CSS Scroll-Driven Animations** para profundidad, lectura y rail móvil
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

Verificación completa:

```bash
npm run verify
```

## Sistema de diseño · Escama Cyber

| Token | Valor | Uso |
| --- | --- | --- |
| `obsidian` | `#090B10` | Fondo global |
| `neon-mint` | `#00DC82` | Trazos activos, foco y éxito |
| `petrol-green` | `#0D3B2E` | Superficies de tarjetas |
| `ultraviolet` | `#A855F7` | Acento, hover y loaders |
| `pure-white` | `#FFFFFF` | Texto principal |

Tipografía: **Space Grotesk** (display), **Inter** (cuerpo) y **JetBrains Mono** (etiquetas/código), servidas desde Fontsource.

## Fauna · PhyloPic local-first

Las siluetas viven en `public/phylopic/`, se descargan desde `_links.vectorFile` de la API v2 y se optimizan con SVGO. El registro canónico está en `src/components/animals/phylopic/manifest.ts`.

| Especie | Nombre común | Autor | Licencia |
| --- | --- | --- | --- |
| *Chelonia mydas* | Tortuga verde | Edwin Price | **CC BY 4.0** |
| *Vipera berus* | Víbora europea | Beth Reinke | **CC0 1.0** |
| *Chamaeleo chamaeleon* | Camaleón común | Alex Slavenko | **CC0 1.0** |
| *Gekko gecko* | Gecko tokay | Birgit Szabo | **CC0 1.0** |
| *Testudo hermanni* | Tortuga de Hermann | Carola Mauel | **CC0 1.0** |
| *Iguana iguana* | Iguana verde | Amy Beauvois | **CC0 1.0** |
| *Crocodylus acutus* | Cocodrilo americano | Beth Reinke | **CC0 1.0** |
| *Varanus komodoensis* | Dragón de Komodo | Steven Traver | **CC0 1.0** |

Cada ficha enlaza autor, licencia y URL de origen. El SVG se usa como `mask-image` sobre capas de gradiente; nunca se inyecta markup remoto ni se recurre a un ráster de respaldo.

## Scroll-craft

La landing completa un recorrido vertical continuo sin secuestrar el scroll. La arquitectura es deliberadamente pequeña:

- **CSS Scroll-Driven Animations** (`animation-timeline`) para todo el movimiento continuo: barra de lectura, profundidad del Hero, escenarios sticky, corriente de lectura de los pasos y convergencia final.
- **IntersectionObserver** para estados discretos: sección activa de la navbar y entradas escalonadas. No hay listeners de `scroll`.
- **Cero rAF en reposo**: ningún controlador mantiene un bucle abierto. Las animaciones de Anime.js terminan y el glow de `GlowBorder` solo interpola mientras el puntero se mueve.
- **Capas separadas**: el plano de scroll (`.sc-hero-*`, `.sc-problem-art`, `.phylopic-stage`) nunca es el nodo que recibe `pulseKey` o una animación de Anime.js (`.phylopic-motion`). Tampoco se mezclan utilidades `translate-*` / `scale-*` con el `transform` animado.
- `overflow-x: clip` en el shell, no `overflow-x: hidden`, para no crear un scroll container anidado que congelaría los `view()` timelines.
- **Fallback limpio**: sin `animation-timeline` la página queda en su estado final, estática y legible. La barra de progreso y los adornos del rail se ocultan; el contenido no.

| Sección | Dispositivo de scroll | Qué cambia |
| --- | --- | --- |
| Hero | Planos de profundidad | Titular/CTA −22px y 72% de opacidad; escenario +34px y 88%; atmósfera +18px |
| Social Proof | Entrada escalonada + rail | Métricas con 64ms de stagger; máscaras de borde y progreso horizontal del rail móvil |
| Problem | Escenario sticky | La víbora se ancla mientras los tres dolores avanzan; aura ultravioleta y deriva de 24px |
| Benefits | Sticky + pulso | El camaleón se desplaza 20px mientras el Bento entra; el pulso sigue viviendo en la capa interior |
| How It Works | Corriente de lectura | Una línea vertical se llena con el progreso; el paso activo solo cambia al hacer clic |
| FAQ | Quietud | Sin parallax ni fondos en movimiento; solo el reveal de entrada de la silueta |
| Final CTA | Convergencia | Un halo de luz se concentra; el botón `MorphToLoader` no se mueve ni cambia de tamaño |

## Efectos

| Efecto | Uso en la landing | Técnica |
| --- | --- | --- |
| `LiquidFill` | CTA del Hero | Dos crestas senoidales desfasadas + ascenso orgánico de 520 ms |
| `Shine` | Métricas y fichas de especies | Haz diagonal estrecho + sweep cancelable de Anime.js |
| `GlowBorder` | Problem y Benefits | Borde de 1px + aura con interpolación rAF de `--mouse-x` / `--mouse-y` |
| `Ripple` | Pasos y FAQ | Relleno radial + aro desde el punto exacto del clic |
| `MorphToLoader` | CTA final y Sandbox | Morph a spinner de 56px + píldora de éxito centrada sin CLS |

Todos respetan `prefers-reduced-motion`; los enlaces de navegación compensan la navbar fija y usan scroll suave sin movimiento cuando está desactivado.

## Accesibilidad

- Foco visible en todos los controles y skip link al inicio.
- Objetivos táctiles de al menos 44px en la navegación móvil.
- Siluetas decorativas con `aria-hidden`; las informativas exponen un nombre accesible.
- Atribuciones y licencias siempre enlazadas.
- Estados de carga y éxito anunciados con `aria-live`.
- Reduced motion: reveals instantáneos, sin parallax, sin ripple, sin barridos automáticos y sin ninguna animación ligada al scroll.

## Estructura

```text
ProwLab/
├── .github/workflows/deploy.yml
├── public/
│   ├── favicon.svg
│   └── phylopic/                      # 8 SVGs + registro de licencias
├── scripts/check-no-raster.mjs
├── src/
│   ├── animations/                    # presets, stroke drawing y reduced motion
│   ├── components/
│   │   ├── animals/                   # manifest + PhyloPicSilhouette
│   │   ├── effects/                   # 5 micro-interacciones
│   │   ├── sandbox/SandboxView.tsx    # laboratorio de efectos y fauna
│   │   ├── site/                      # navbar, backdrop, overlay
│   │   └── ui/                        # headings y escenarios de espécimen
│   ├── hooks/useInView.ts
│   ├── lib/                           # cn y scrollToSection
│   ├── sections/                      # las 7 secciones
│   ├── styles/index.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Regla cero rásters

```bash
npm run check:raster
```

Recorre el proyecto (excepto `node_modules`, `dist`, `.git` y el tooling local de diseño `.agents` / `.taste-skill` / `.impeccable`) y falla ante `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, `.avif`, `.bmp`, `.tif`, `.tiff`, `.heic` o `.ico`. El workflow de deploy la ejecuta antes de compilar.

## GitHub Pages

- Demo: https://isaaca-dev.github.io/ProwLab/
- Repositorio: https://github.com/IsaacA-Dev/ProwLab
- Pages: **GitHub Actions**
- Cada push a `main` ejecuta `.github/workflows/deploy.yml`.

Si el repositorio o el dominio cambian, hay que actualizar `base` en `vite.config.ts`.
