# ProwLab

Landing experimental tipo catálogo interactivo de fauna SVG, componentes y micro-interacciones. Todo el aparato visual se construye **sin una sola imagen rasterizada**: ni JPG, ni PNG, ni WebP.

**Demo:** https://isaaca-dev.github.io/ProwLab/

> **Estado: Paso 04 — landing completa.** Las siete secciones están ensambladas con navegación fija, scroll reveals por `IntersectionObserver`, el sistema Escama Cyber, cinco reptiles propios, cuatro siluetas reales de PhyloPic y los cinco efectos. El laboratorio anterior sigue disponible como overlay desde el botón **Sandbox** de la navbar.

## Secciones

1. **Hero** — tortuga Low-Poly reensamblable, CTA Liquid Fill y enlace al repositorio.
2. **Social Proof** — métricas con Shine y tira de siluetas PhyloPic con licencias.
3. **Problem** — víbora que se dibuja al entrar en viewport y tarjetas Glow Border ultravioleta.
4. **Benefits** — camaleón cuyo camuflaje se dispara al enfocar/hover los bloques del bento.
5. **How it Works** — pasos Ripple que lanzan el pulso de luz del gecko por su motion path.
6. **FAQ** — acordeón Ripple que ilumina placas del caparazón; las placas también son clicables.
7. **Final CTA + Footer** — Morph to Loader que revela los enlaces de repositorio y portafolio al completar.

## Stack

- **Vite 8** + **React 19**
- **TypeScript 7**
- **Tailwind CSS 4** con tokens Escama Cyber en `src/styles/index.css`
- **anime.js 5** para line-drawing, spring, camuflaje, motion paths, ripple y morphing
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

## Efectos

| Efecto | Uso en la landing | Técnica |
| --- | --- | --- |
| `LiquidFill` | CTA del Hero | Ola SVG + anime.js |
| `Shine` | Métricas de Social Proof | gradient sweep + anime.js |
| `GlowBorder` | Problem y Benefits | `--mouse-x` / `--mouse-y` + gradientes |
| `Ripple` | Pasos y FAQ | DOM imperativo + anime.js |
| `MorphToLoader` | CTA final | anime.js + spinner CSS + check SVG |

Todos respetan `prefers-reduced-motion`; los enlaces de navegación compensan la navbar fija y usan scroll suave sin movimiento cuando está desactivado.

## Fauna SVG

| Componente | Técnica | Reveal |
| --- | --- | --- |
| `SeaTurtleLowPoly` | 248 polígonos + spring | al cargar, reensamblable con click |
| `ChameleonLowPoly` | Low-Poly + camuflaje | IntersectionObserver + hover/focus |
| `ViperLineArt` | trazo continuo violeta | IntersectionObserver |
| `GeckoLineArt` | line-art + motion path | IntersectionObserver; pulso por paso |
| `TortoiseLineArt` | 6 placas `data-segment` | IntersectionObserver; placas interactivas |

Siluetas locales de PhyloPic con UUID, atribución y licencia real:

- *Chelonia mydas* — Edwin Price, **CC BY 4.0**
- *Gekko gecko* — Birgit Szabo, **CC0 1.0**
- *Iguana iguana* — Amy Beauvois, **CC0 1.0**
- *Crocodylus acutus* — Beth Reinke, **CC0 1.0**

## Estructura

```text
ProwLab/
├── .github/workflows/deploy.yml
├── public/
│   ├── favicon.svg
│   └── phylopic/                      # 4 SVGs + registro de licencias
├── scripts/check-no-raster.mjs
├── src/
│   ├── animations/                    # helpers y presets anime.js
│   ├── components/
│   │   ├── animals/                   # 5 reptiles + wrapper PhyloPic
│   │   ├── effects/                   # 5 micro-interacciones
│   │   ├── sandbox/SandboxView.tsx    # laboratorio de Pasos 02–03
│   │   ├── site/                      # navbar, backdrop, overlay
│   │   └── ui/                        # headings y escenarios de espécimen
│   ├── hooks/useInView.ts
│   ├── lib/                           # cn y scrollToSection
│   ├── sections/                      # las 7 secciones
│   ├── styles/index.css
│   ├── App.tsx                        # landing + overlay sandbox
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Regla cero rásters

```bash
npm run check:raster
```

Recorre el proyecto (excepto `node_modules`, `dist` y `.git`) y falla ante `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, `.avif`, `.bmp`, `.tif`, `.tiff`, `.heic` o `.ico`. El workflow de deploy la ejecuta antes de compilar.

## GitHub Pages

- Demo: https://isaaca-dev.github.io/ProwLab/
- Repositorio: https://github.com/IsaacA-Dev/ProwLab
- Pages: **GitHub Actions**
- Cada push a `main` ejecuta `.github/workflows/deploy.yml`.

Si el repositorio o el dominio cambian, hay que actualizar `base` en `vite.config.ts`.
