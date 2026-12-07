# DESIGN_SPEC.md

**ProwLab · Catálogo editorial de historia natural**
Versión 1.0 · Fase 0 · Documento de referencia para las oleadas 02–09.
Autor: `01-art-director`. Estado: congelado hasta la auditoría de `10-slop-critic`.

> **Regla de oro:** cuando dos soluciones parezcan válidas, elige la que tenga menos ornamento, menos color y más espacio. Si una superficie necesita brillo para ser interesante, el problema es la composición.

| Campo | Valor |
| --- | --- |
| Producto | ProwLab, laboratorio editorial de siluetas PhyloPic y micro-interacciones |
| Alcance visual | Navbar + 7 secciones + sandbox |
| Stack intocable | Vite 8, React 19, TypeScript, Tailwind CSS 4, Anime.js 5, Fontsource |
| Viewports de referencia | `1440 × 900` y `390 × 844`; además `1024`, `768`, reduced motion y táctil |
| Contratos intocables | Las 8 especies, sus autores, licencias, UUID y URLs de origen; las props públicas de los 5 efectos y de `PhyloPicSilhouette`; la accesibilidad del sandbox |
| Fuera de alcance | Nuevas secciones, nuevas rutas, nuevos efectos, nuevas dependencias, contenido inventado |
| Autoridad | Este documento manda sobre los briefs en conflictos de dirección. Los contratos técnicos y las licencias no se negocian |

---

## 1. Tesis creativa y voz

### 1.1 Frase de dirección

**ProwLab es una lámina de museo que se hojea:** la fauna real de PhyloPic sobre una retícula de revista impresa, con el movimiento tratado como una respuesta medida de instrumento científico, nunca como un espectáculo.

La página deja de ser una landing «cyber» de tarjetas redondeadas, halos neón y microcopy de 8 px. Pasa a ser un **catálogo editorial**: papel oscuro, tinta hueso, petróleo profundo, reglas de 1 px, escala tipográfica extrema y silencios largos. La fauna y los 5 efectos siguen siendo los protagonistas; el lujo se expresa con espacio, no con brillo.

### 1.2 Los tres principios

| Principio | Qué significa | Qué implica | Qué prohíbe |
| --- | --- | --- | --- |
| **1. El espacio es el ornamento** | La composición se sostiene con márgenes, escala y reglas, no con decoración | Secciones con respiración vertical generosa; una sola idea por bloque; asimetría deliberada | Halos ambientales, blobs desenfocados, sombras decorativas, fondos con gradientes radiales |
| **2. La fauna manda** | La silueta es anatomía real, no una mascota ni un gráfico de videojuego | Láminas abiertas, duotonos sobrios, rim de 1 px, atribución visible | HUD, radar, esquinas cortadas, marcos futuristas, resplandores que compitan con el animal |
| **3. El movimiento confirma** | La animación responde a una intención y luego se detiene | 0 rAF en reposo; entradas de 420–560 ms; salidas más cortas; reduced motion total | Bucles infinitos decorativos, rebotes elásticos, `animate-pulse`, `transition-all` |

### 1.3 Voz y copy

**Registro:** español de España, preciso, editorial, en presente. Frases cortas y declarativas. Datos antes que adjetivos. La primera persona del plural se reserva para el proceso («elegimos», «medimos»); la segunda persona singular, para acciones y preguntas. Nada de mayúsculas gritadas fuera de las etiquetas mono.

| Sí | No |
| --- | --- |
| «Ocho siluetas. Cinco efectos. Cero rásters.» | «¡Descubre la magia del motion!» |
| «Anatomía real sobre una retícula editorial.» | «Lleva tu interfaz al siguiente nivel.» |
| «El movimiento responde. Nada más.» | «Revoluciona tu experiencia digital.» |
| «PhyloPic / SVG local / CC0 y CC BY.» | «Powered by AI · Experiencia única.» |
| «Explorar el catálogo» | «Sumérgete en un viaje inmersivo» |
| «La web se siente igual en todas partes.» | «¿Cansado de lo mismo de siempre?» |

**Prohibiciones de copy:**

- Emojis, signos de admiración, hashtags y flechas decorativas fuera de los enlaces externos.
- «Revoluciona», «lleva al siguiente nivel», «desbloquea», «potencia», «sin límites», «experiencia única», «sumérgete», «adéntrate», «transforma», «eleva», «domina», «vanguardia», «magia», «increíble».
- «Cyber», «neón», «futurista», «experimental», «beta», «live» en texto visible. Son nombres internos del sistema, no copy de producto.
- Promesas que no se puedan verificar con un dato del propio sitio.
- Párrafos centrados. La única excepción es la descripción del cierre final (§4.7).

**Reglas de formato:**

- Titulares como frases completas: el H1 y los H2 pueden cerrar con punto; las etiquetas y los botones no.
- Preguntas con `¿?`; nunca con `¡!`.
- Cifras de catálogo con cero a la izquierda: `08`, `05`, `00`. Duraciones con unidad: `520 ms`, `1.2 s`.
- Nombres científicos en cursiva, con género capitalizado: *Chelonia mydas*. Nombres comunes en redonda: tortuga verde.
- Licencias exactas: `CC0 1.0`, `CC BY 4.0`. Autores con su grafía original.
- Botones: verbo + objeto, 2–4 palabras. Enlaces externos: `↗` como icono `aria-hidden`, nunca como texto leído.
- Microcopy: máximo 12 palabras; sin jerga de implementación («hover», «focus») salvo en el sandbox.

**Titulares de referencia** (se conserva la estructura de mensajes; se corrige solo lo que viola la voz):

| Sección | Titular | Nota |
| --- | --- | --- |
| Hero | **Código con sangre fría.** / Diseño con instinto. | H1 + subtítulo; sin badge encima |
| SocialProof | **Fauna real. Ocho fuentes verificables.** | Sustituye «métricas verificables» por el dato real |
| Problem | **La web se siente igual en todas partes.** | Sin «moderna» |
| Benefits | **Siluetas que se adaptan como un camaleón.** | Se conserva |
| HowItWorks | **Del vector al despliegue en tres pasos.** | Se conserva |
| FAQ | **Lo que hay bajo la piel.** | Se conserva |
| Final | **El laboratorio está abierto.** | Sustituye la pregunta con hype |

### 1.4 Nomenclatura

- El sistema visual se llama internamente **Escama Cyber**; ese nombre no aparece en la interfaz.
- La edición visible es **Edición 005 / 2026**. En el sandbox se puede mostrar `build 005` como ficha técnica.
- Las siluetas se numeran `01–08` en el orden canónico de `manifest.ts`; no se reordena por estética.

---

## 2. Tokens de superficie

### 2.1 Regla 85/12/3

La proporción se mide **por viewport**, no por número de tokens. Un color no se justifica porque exista: se justifica por el área que ocupa y por la función que cumple.

| Capa | Tokens | Uso | Límite |
| --- | --- | --- | --- |
| **85% · materia mate** | `#090B10` obsidiana, `#0E1218` superficie, `#131820` hover, `#F4F6F8` tinta, `#9AA4B2` secundaria, `#647082` metadato decorativo, hairlines blancos al 9% y 22% | Fondo global, texto, reglas, filas, tablas, navbar, footer, placas | Debe dominar cualquier captura |
| **12% · petróleo** | `#0D3B2E` petróleo, `#0B1F1D` superficie de espécimen | Campos de espécimen, fluido de LiquidFill, washes de hover en filas | Máximo 12% del viewport; nunca fondo de página completo |
| **3% · acento** | `#00DC82` mint, `#A855F7` violeta | Foco, interacción activa, éxito, un dato puntual, rim de 1 px, trazo de 1 px, spinner | Nunca resplandor permanente, fondo de tarjeta ni tinte general |

**Reglas de acento:**

- Mint es el acento primario de interacción, foco y éxito. Violeta se reserva para el fluido de `LiquidFill`, el estado de carga de `MorphToLoader`, el acento de `GlowBorder` en Problem y el sandbox.
- Un espécimen nunca lleva mint y violeta encendidos a la vez. Un solo acento por gesto.
- El acento en reposo solo puede ser un trazo de 1 px o una etiqueta pequeña; el resto del color vive en el momento de interacción.

### 2.2 Tokens CSS

Los nombres existentes se conservan como alias para no romper utilidades de Tailwind; los nombres nuevos son la fuente de verdad.

```css
:root {
  /* Materia */
  --color-obsidian: #090B10;
  --color-surface: #0E1218;
  --color-surface-hover: #131820;
  --color-ink: #F4F6F8;
  --color-ink-secondary: #9AA4B2;
  --color-ink-meta: #647082;
  --color-ink-meta-text: #8A94A3;

  /* Petróleo */
  --color-petrol: #0D3B2E;
  --color-petrol-surface: #0B1F1D;
  --color-petrol-deep: #07130F;

  /* Acento */
  --color-mint: #00DC82;
  --color-violet: #A855F7;

  /* Reglas */
  --hairline: rgba(244, 246, 248, 0.09);
  --hairline-strong: rgba(244, 246, 248, 0.22);
  --hairline-accent: color-mix(in srgb, var(--color-mint) 55%, transparent);

  /* Radios */
  --radius-0: 0px;
  --radius-1: 2px;
  --radius-2: 4px;
  --radius-circle: 9999px;

  /* Sombra */
  --shadow: none;

  /* Contenedor */
  --container-max: 1312px;
  --gutter: 64px;

  /* Alias heredados (mismo valor, no var() si Tailwind no lo resuelve) */
  --color-pure-white: #F4F6F8;
  --color-neon-mint: #00DC82;
  --color-petrol-green: #0D3B2E;
  --color-ultraviolet: #A855F7;
}
```

> `--color-pure-white` deja de ser `#FFFFFF` y pasa a `#F4F6F8`. Es un cambio deliberado: el blanco puro vibra sobre obsidiana y rompe la lectura de lámina.

### 2.3 Hairlines y bordes

| Token | Valor | Uso |
| --- | --- | --- |
| `--hairline` | `rgba(244, 246, 248, 0.09)` | Separación de filas, bordes en reposo, retícula de catálogo |
| `--hairline-strong` | `rgba(244, 246, 248, 0.22)` | Regla superior de sección, borde activo sobrio, cabecera de espécimen |
| `--hairline-accent` | `color-mix(in srgb, var(--color-mint) 55%, transparent)` | Un solo trazo activo de 1 px; nunca un marco completo |

- Todas las reglas estructurales son de **1 px**. No hay bordes de 2 px, 3 px ni `ring-2` decorativos.
- Las reglas de sección ocupan el ancho del contenedor, no el viewport. La única excepción es la textura fija de fondo y el rail móvil.
- Los bordes de tarjeta desaparecen: las superficies se separan con reglas y cambios de superficie, no con cajas.

### 2.4 Radios

| Token | Valor | Uso permitido | Prohibido |
| --- | --- | --- | --- |
| `--radius-0` | `0px` | Secciones, láminas, filas, tablas, footer, superficies narrativas | — |
| `--radius-1` | `2px` | Botones, controles, segmented control, cierre del sandbox, `LiquidFill`, `MorphToLoader` en reposo | Tarjetas, fichas, badges |
| `--radius-2` | `4px` | Solo superficies de demostración dentro del sandbox | Cualquier tarjeta de la landing |
| `--radius-circle` | `9999px` | Excepciones documentadas abajo | Etiquetas, chips, badges de texto, CTAs, FAQ, navbar |

**Excepciones circulares reales:**

1. El morph de `MorphToLoader` a carga: 56 px de alto y `border-radius: 28px`; la píldora de éxito usa `border-radius: 9999px` calculado por JS.
2. El interruptor (`switch`) del sandbox: pista y pomo son un control circular real.
3. Las dos capas generadas por `Ripple`: relleno y aro son círculos geométricos del efecto.
4. Cualquier punto de estado decorativo de 4–6 px, si existe; no puede ser una etiqueta.

**Umbral de auditoría:** `rounded-full` no aparece en etiquetas, chips, badges, CTAs, tarjetas, filas de FAQ ni navbar. El total en `src/` no supera 4 ocurrencias, todas dentro de la lista anterior.

### 2.5 Sombras y elevación

- **Cero sombras decorativas.** No se usa `box-shadow`, `text-shadow` ni `drop-shadow` en la landing.
- La elevación se expresa con `--color-surface` (`#0E1218`) y `--color-surface-hover` (`#131820`), no con profundidad falsa.
- El foco se dibuja con `outline`, no con sombra.
- El overlay del sandbox es una superficie fija a pantalla completa; no necesita sombra.
- `--shadow: none` es el valor por defecto del sistema. Si un agente necesita una sombra, la respuesta correcta es una regla de 1 px.

### 2.6 Grano y textura

- La única textura permitida es un **SVG matemático** de escamas, fijo, a una sola tinta.
- Patrón: celdas de `96 × 48 px`, arcos de 1 px, `stroke: rgba(244, 246, 248, 0.028)`. Sin mint, sin violeta.
- La capa se recorta con `mask-image: linear-gradient(to bottom, black 0%, black 62%, transparent 100%)`.
- Opacidad efectiva siempre `< 0.04`. No se permiten PNG de grano, `feTurbulence` ni texturas raster.
- Se eliminan los blobs radiales de 150–170 px de desenfoque y cualquier gradiente radial de página. El fondo es obsidiana mate con la retícula de escamas.
- **Gradientes permitidos:** solo dentro de las máscaras de espécimen (§5.2), en el fluido de `LiquidFill` (§6.2), en el haz de `Shine`, en el relleno/aro de `Ripple`, en el aura fina de `GlowBorder` (§6.4) y en el campo petróleo de una lámina (`#0B1F1D → #090B10`). Prohibidos como fondo de sección, texto, botón, tarjeta o navbar.

### 2.7 Base de controles

| Elemento | Regla |
| --- | --- |
| Foco | `outline: 2px solid var(--color-mint); outline-offset: 3px`. Sobre relleno mint, el outline pasa a obsidiana |
| Selección | Fondo mint, texto obsidiana |
| Scrollbar | 8 px; track obsidiana; thumb `#1A2620`; hover `#22332B`; sin radio, sin neón |
| Tap highlight | `-webkit-tap-highlight-color: transparent` |
| Touch | `touch-action: manipulation` en botones y enlaces |
| Texto seleccionable | Controles no seleccionables; contenido sí |

---

## 3. Tipografía y retícula

### 3.1 Familias y roles

| Rol | Familia | Pesos | Uso |
| --- | --- | --- | --- |
| Display | **Space Grotesk Variable** | 500, 600 | H1, H2, H3, numerales, nombres comunes de espécimen |
| Cuerpo | **Inter Variable** | 400, 500 | Párrafos, descripciones, respuestas, controles |
| Técnica | **JetBrains Mono Variable** | 400, 500 | Etiquetas, índices, metadatos, nombres científicos, licencias, tablas |

Sin fuentes nuevas. Sin Google Fonts remoto. Fontsource autoalojado, `font-display: swap`, precarga de los tres archivos variables y métricas de fallback ajustadas para evitar CLS.

### 3.2 Escala fluida

Los valores en píxeles son el resultado calculado en los viewports de referencia.

| Token | `clamp()` | 390 px | 1440 px | `line-height` | `letter-spacing` | Uso |
| --- | --- | --- | --- | --- | --- | --- |
| `--text-display-1` | `clamp(3rem, 7.2vw, 6.5rem)` | 48 px | 104 px | `0.92` | `-0.04em` | H1 del Hero |
| `--text-display-2` | `clamp(2.25rem, 5vw, 4.5rem)` | 36 px | 72 px | `0.96` | `-0.038em` | H2 de sección |
| `--text-display-3` | `clamp(1.75rem, 3.4vw, 3rem)` | 28 px | 48 px | `1.02` | `-0.03em` | H3, titulares de fichas grandes |
| `--text-title-1` | `clamp(1.375rem, 2.2vw, 1.75rem)` | 22 px | 28 px | `1.1` | `-0.02em` | Títulos de celda, FAQ |
| `--text-title-2` | `clamp(1.125rem, 1.6vw, 1.375rem)` | 18 px | 22 px | `1.2` | `-0.01em` | Subtítulos, filas |
| `--text-lead` | `clamp(1.0625rem, 1.4vw, 1.1875rem)` | 17 px | 19 px | `1.55` | `0` | Entradilla del Hero |
| `--text-body` | `clamp(1rem, 1.1vw, 1.0625rem)` | 16 px | 17 px | `1.55` | `0` | Párrafos |
| `--text-small` | `0.875rem` | 14 px | 14 px | `1.5` | `0` | Detalles, notas |
| `--text-label` | `clamp(0.6875rem, 0.85vw, 0.75rem)` | 11 px | 12 px | `1.2` | `0.12em` | Etiquetas mono en mayúsculas |
| `--text-meta` | `0.75rem` | 12 px | 12 px | `1.45` | `0.06em` | Autor, licencia, origen |
| `--text-metric` | `clamp(2rem, 4.5vw, 4rem)` | 32 px | 64 px | `0.9` | `-0.04em` | Métricas |
| `--text-numeral` | `clamp(3.5rem, 6.5vw, 5.5rem)` | 56 px | 88 px | `0.8` | `-0.05em` | Pasos y numerales de catálogo |
| `--text-ghost` | `clamp(6rem, 18vw, 18rem)` | 96 px | 288 px | `0.8` | `-0.06em` | Numeral decorativo de fondo |

### 3.3 Reglas tipográficas

1. **Titulares:** `text-wrap: balance`; `line-height` entre `0.92` y `1.02`; tracking óptico negativo; peso 600 en display 1–2 y 500 en display 3.
2. **Cuerpo:** `text-wrap: pretty`; `line-height: 1.55`; `max-width: 60ch`; alineación izquierda; sin justificar.
3. **Entradillas:** `max-width: 52ch`; `line-height: 1.55`.
4. **Descripciones de sección:** `max-width: 48ch`.
5. **Respuestas FAQ:** `max-width: 58ch`.
6. **Números:** `font-variant-numeric: tabular-nums` en métricas, índices, pasos, años, duraciones y tablas.
7. **Nombres científicos:** JetBrains Mono, itálica, 12 px/11 px móvil, tracking `0.02em`, color secundario.
8. **Etiquetas:** mayúsculas solo en mono; tracking `0.12em` en etiquetas de sección y navegación; `0.14em–0.18em` solo en micro-etiquetas de espécimen y figuras; 11 px mínimo en móvil, 12 px en desktop.
9. **Párrafos centrados:** prohibidos. Solo el cierre final puede centrar su descripción, con `max-width: 52ch`.
10. **Prohibido:** `background-clip: text`, `text-transparent`, gradientes en texto, `text-shadow` neón, texto menor a 11 px en móvil, más de 60ch de medida, mayúsculas en párrafos.

### 3.4 Retícula

**Sistema:** 12 columnas, contenedor máximo `1312px`, gutter fluido, hairlines de 1 px alineadas al contenedor.

| Viewport | Contenedor | Gutter | Columnas | Gap |
| --- | --- | --- | --- | --- |
| 1440 | 1312 px | 64 px | 12 | 24 px |
| 1280 | 1184 px | 48 px | 12 | 24 px |
| 1024 | 928 px | 48 px | 12 | 24 px |
| 768 | 704 px | 32 px | 12 | 16 px |
| 390 | 350 px | 20 px | 12 | 12 px |

- `--container-max: 1312px`; `padding-inline: clamp(1.25rem, 4.4vw, 4rem)`.
- El gutter de 390 px es 20 px exactos; el de 1440 px es 64 px exactos.
- En móvil se mantienen las 12 columnas para alinear hairlines y offsets, aunque la mayoría de bloques ocupan 12/12.
- Ningún bloque narrativo usa `6/6`. La simetría se reserva para la franja de métricas, la tabla de catálogo y el cierre centrado.

### 3.5 Recetas de split asimétrico

| Receta | Desktop | Uso |
| --- | --- | --- |
| `7/5` | cols 1–7 + 8–12 | Hero (texto/espécimen), HowItWorks (pasos/lámina), cabeceras con nota |
| `5/7` | cols 1–5 + 6–12 | Problem (lámina sticky/lista) |
| `4/8` | cols 1–4 + 5–12 | Benefits (lámina/lead) y arranques de bento |
| `3/9` | cols 1–3 + 4–12 | FAQ (rail/accordion) |
| `8/4` | cols 1–8 + 9–12 | Cabecera con nota lateral |
| `12` | cols 1–12 | Franja de métricas, ledger de especies, cierre |

Por debajo de `1024px`, todos los splits colapsan a `12/12` en el orden narrativo definido en §4. El orden móvil no siempre es el orden DOM: se permite `order` visual solo cuando el foco y la lectura siguen el orden correcto.

### 3.6 Ritmo vertical

| Token | 1440 | 1024 | 390 |
| --- | --- | --- | --- |
| Padding de sección | 128 px | 96 px | 64 px |
| Cabecera → contenido | 64 px | 48 px | 32 px |
| Gap entre bloques | 24 px | 24 px | 16 px |
| Padding de fila | 32 px | 28 px | 20 px |
| Hero superior | 176 px | 160 px | 144 px |
| Cierre | 160 / 96 px | 128 / 80 px | 80 / 64 px |
| Footer superior | 48 px | 40 px | 32 px |

La escala de espacio es `4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160, 192`. No se inventan valores intermedios.

### 3.7 Reglas de composición

- Toda sección tiene una **idea dominante** y un **único punto de entrada visual**. Si hay dos titulares compitiendo, uno sobra.
- Las hairlines separan contenido; no decoran. Una línea sin función se elimina.
- Las reglas horizontales cruzan el contenedor completo; las verticales separan columnas de datos, no cajas.
- Los bloques de texto nunca se centran salvo el cierre final.
- Los márgenes laterales no se negocian para «aprovechar» el ancho: el espacio vacío es parte de la composición.

---

## 4. Mapa sección por sección

### 4.0 Shell, navbar y ritmo global

**Objetivo narrativo de la navbar:** orientar sin competir con la portada. Es una barra de instrumento: marca, índice de secciones, acceso al sandbox y una línea de progreso. No es un menú de producto ni una colección de píldoras.

**Shell:** fondo `#090B10`; `overflow-x: clip` en el contenedor raíz (nunca `overflow-x: hidden` en `body`); skip link visible al foco; `main` con `id="main"` o el ancla existente; `scroll-margin-top` de `96px` en desktop y `112px` en móvil.

**Skip link:** texto 12 px mono, fondo mint, texto obsidiana, radio 2 px, foco visible; aparece en la esquina superior izquierda, por encima de la navbar.

**Navbar desktop (1440):**

- Altura fija `64px`; la capa de superficie pasa de transparente a `#090B10` opaco en los primeros 64 px, sin `backdrop-blur`; hairline inferior de 1 px al 9%.
- Contenedor de 1312 px; marca a la izquierda: favicon SVG de 24 px sin sombra ni radio, wordmark Space Grotesk 18 px/600; descriptor `fauna / código / movimiento` en mono 11 px, visible solo a partir de 1280 px.
- Enlaces `Problema · Beneficios · Proceso · FAQ` en mono 12 px mayúsculas, tracking `0.12em`, gap 28 px; activo en mint con subrayado de 1 px a 6 px del texto. Sin puntos, sin píldoras, sin halos.
- Acceso `Sandbox` como control rectangular de 40 px de alto, radio 2 px, borde 1 px `--hairline`, texto 11 px mono; hover con borde 22% y texto tinta. Sin relleno violeta.
- Barra de progreso de lectura de 1 px en el borde inferior: `transform: scaleX()`, mint sólido; nunca `scale-x-0` de Tailwind.
- Sin sombra, sin desenfoque, sin borde neón.

**Navbar móvil (390):**

- Altura total `100px`: fila superior de 56 px (marca + Sandbox 44 px) y fila de navegación de 44 px.
- Los 4 enlaces ocupan 4 columnas iguales, mono 11 px, activo mint con subrayado de 1 px; sin puntos.
- Fondo opaco; hairline entre filas; sin blur.
- Objetivo táctil mínimo 44 × 44 px en marca, enlaces y Sandbox.

**Se elimina:** `backdrop-blur-xl`, sombra de navbar, logo con `rounded-lg` y `shadow`, píldoras de Sandbox, puntos activos con glow, microcopy de 8–9 px, barra de progreso con gradiente mint→violeta.

**Se conserva:** navbar fija, enlaces con hash y compensación de altura, `aria-current="location"`, botón de Sandbox, barra de progreso con `transform: scaleX()`, soporte de teclado y reduced motion.

**Jerarquía:** marca > enlaces de sección > Sandbox > progreso. El progreso es un dato de 1 px; no compite con la marca.

---

### 4.1 Hero

**Objetivo narrativo:** abrir el catálogo como una portada de revista: una frase monumental, un espécimen que respira en el espacio negativo y una sola acción principal. El visitante debe entender en 5 segundos qué es ProwLab y qué puede hacer.

**Desktop 1440:**

- Sección con `padding-top: 176px`, `padding-bottom: 112px`, hairline inferior al 9%.
- **Rail superior (12 cols):** `ProwLab / Laboratorio editorial` a la izquierda y `Edición 005 / 2026` a la derecha, mono 12 px, color secundario; hairline inferior a 16 px. No es un badge: es una regla de publicación.
- **Split 7/5:**
  - **Copy (cols 1–7):** H1 `--text-display-1` en dos líneas, `Código con` / `sangre fría.`; subtítulo `Diseño con instinto.` en `--text-display-3`, color tinta, no mint. Entradilla `--text-lead`, `max-width: 52ch`, color secundario.
  - **Acción:** un único `LiquidFill` de 56 px de alto, ancho automático (mín. 240 px), etiqueta `Explorar el catálogo`. Al lado, un enlace de texto `Ver el código ↗` en mono 12 px con subrayado de 1 px y área táctil de 44 px. No hay segundo botón.
  - **Métricas desnudas:** fila de 3 columnas con reglas verticales de 1 px al 9%; valor en `--text-metric` tabular, etiqueta mono 11 px. `08 Siluetas · 05 Efectos · 00 Rásters`. Sin cajas, sin fondo, sin iconos.
  - **Espécimen (cols 8–12):** lámina **abierta**, sin campo, sin borde, sin tarjeta. La tortuga *Chelonia mydas* se integra al espacio negativo: ocupa el 82% del ancho de la columna, sangra 64 px hacia el gutter derecho (con `overflow-x: clip` en el shell), y se apoya sobre una línea base de 1 px. Detrás, un numeral `01` en `--text-ghost` a 3% de tinta. La etiqueta `Espécimen 01 / Chelonia mydas` va en mono 12 px sobre la lámina; debajo, `Chelonia mydas / Testudines` y `Edwin Price / CC BY 4.0` en 11–12 px, con enlaces de autor y licencia. Un control de texto `Reanimar ↻` de 44 px, sin píldora.
  - **Cierre del Hero (12 cols):** hairline superior; izquierda `08 siluetas · 05 efectos · 00 rásters`; derecha `PhyloPic / local-first` y `Desplázate para leer el catálogo`. Mono 11–12 px. Sin punto «live» ni glow.
- **Prohibido:** badge/chip encima del H1; dos botones idénticos; tortuga dentro de una tarjeta con borde luminoso; halos de 150–170 px; stage con retícula, cruces o esquinas; `animate-pulse`; metadata de 8 px.

**Móvil 390:**

- `padding-top: 144px`; rail superior en dos líneas; H1 48 px en tres líneas; subtítulo 28 px; entradilla 16 px; CTA a ancho completo; enlace de texto debajo.
- Métricas en 3 columnas con reglas verticales; valores 32 px; etiquetas 11 px.
- Lámina abierta a 350 px de ancho, `aspect-ratio: 4/3`, sin sangrado lateral (o máximo 8 px con `clip`), numeral fantasma a 96 px, caption y `Reanimar` siempre visibles.
- Cierre del Hero apilado; sin ocultar datos.

**Jerarquía:** H1 > espécimen > entradilla > CTA > métricas > metadatos. El ojo debe ir del titular a la tortuga, y de ahí al botón.

**Se elimina:** `SpecimenStage` con `rounded-[1.75rem]`, gradiente, sombra, retícula de radar, cruces `+`, coordenadas inventadas, botón `Reanimar` en píldora, segundo botón «Ver el código» con borde, puntos live con glow, halos radiales, microcopy de 8 px.

**Se conserva:** el H1 y su idea, `LiquidFill`, el enlace al repositorio, la tortuga, los 3 datos (08/05/00), la atribución de Edwin Price y CC BY 4.0, el reveal de la silueta, el parallax contenido y el comportamiento de reduced motion.

---

### 4.2 SocialProof

**Objetivo narrativo:** demostrar procedencia y rigor. No es una pared de logos: es una franja de datos verificables y un índice de catálogo de las 8 especies.

**Desktop 1440:**

- `padding: 128px 0`; cabecera en split `7/5`: a la izquierda eyebrow `00 / Procedencia`, H2 `Fauna real. Ocho fuentes verificables.` y descripción de 2 líneas; a la derecha una nota mono `PhyloPic API v2 / vectorFile / SVGO` alineada al baseline. Hairline inferior a 48 px.
- **Franja de métricas (12 cols):** 4 celdas de 3 columnas cada una, sin cajas. Reglas verticales de 1 px al 9% entre celdas; regla superior al 22% y regla inferior al 9%. Cada celda: valor `0 KB`, `08`, `05`, `100%` en `--text-metric`; etiqueta mono 12 px; detalle 14 px secundario, `max-width: 24ch`. Sin Shine, sin fondo, sin iconos.
- **Índice de catálogo:** cabecera con `Índice de especies` en `--text-display-3` a la izquierda y una nota de trazabilidad a la derecha. Después, un ledger de 8 filas, no una galería de tarjetas.
  - Cada fila ocupa 12 columnas: `01` (1 col), silueta de 40 × 32 px (1 col), nombre científico + común (4 cols), autor (2 cols), licencia (2 cols), origen (2 cols). Altura de fila 72 px; regla superior de 1 px al 9%; primera fila con regla al 22%; última con regla inferior al 9%.
  - El nombre científico va en mono itálica 12 px; el común en Space Grotesk 18 px/500. Autor, licencia y origen en mono 11–12 px. El origen es un enlace `PhyloPic ↗` con área táctil de 44 px.
  - La fila completa usa `Shine` al 18% en hover/focus-within, sin bucle automático y sin fondo redondeado. La silueta usa el tratamiento `chrome` (hueso/petróleo) en las 8 fichas, sin ciclar tonos; al hover, rim de 1 px mint.
- **Pie:** nota de licencias `CC0 1.0 y CC BY 4.0 · atribución y origen en cada ficha` con enlace a `phylopic.org`, 11–12 px, hairline superior.

**Móvil 390:**

- Cabecera apilada; H2 36 px; descripción 16 px.
- Métricas en 2 × 2 con reglas verticales y horizontales de 1 px; sin cajas. Valores 32 px, etiquetas 11 px, detalle 14 px.
- El ledger se convierte en **rail horizontal con snap**: `scroll-snap-type: x mandatory`, `padding-inline: 20px`, gap 12 px, cada ficha `min-width: 78%` (273 px), `scroll-snap-align: start`.
- Cada ficha: regla superior de 1 px al 22%, índice 11 px, silueta `5/3` a ancho completo (sin fondo de tarjeta), nombre científico 12 px itálica, común 20 px, autor 11 px, licencia 11 px, origen 11 px con 44 px de alto. No hay borde completo, ni radio, ni sombra.
- Barra de progreso del rail de 1 px; pista `Desliza · 08 fichas` en 11 px, visible. Sin ocultar fichas.

**Jerarquía:** H2 > métricas > índice > nota de licencias. La lectura horizontal del ledger debe ser posible sin abrir nada.

**Se elimina:** 4 tarjetas `Shine` con `rounded-2xl` y fondo petróleo; 8 tarjetas en grid con borde redondeado; badges `live` con punto mint; microcopy de 8 px; cualquier grid de tarjetas iguales.

**Se conserva:** los 4 valores y sus detalles, las 8 especies en orden canónico, nombre científico, autor, licencia, URL de origen, el rail con snap, `role="region"`, `tabIndex`, la atribución enlazada y el reveal escalonado.

---

### 4.3 Problem

**Objetivo narrativo:** nombrar el problema sin dramatismo: assets pesados, interfaces planas y falta de espacio para experimentar. La víbora es el espécimen que observa la lista.

**Desktop 1440:**

- `padding: 128px 0`; cabecera en split `5/7`: H2 a la izquierda, nota de sección a la derecha; hairline inferior.
- **Split 5/7:**
  - **Lámina (cols 1–5, sticky a `top: 112px`):** `SpecimenStage` en variante `field` (campo petróleo `#0B1F1D` a obsidiana, sin borde envolvente). Etiqueta `Espécimen 02 / Vipera berus`, figura `FIG. 02`; *Vipera berus* en duotono tinta/grafito con rim de 1 px; caption `Beth Reinke / CC0 1.0`; control `Reanimar` de texto. Sin aura violeta en reposo.
  - **Lista (cols 6–12):** 3 filas, no tarjetas. Cada fila: regla superior de 1 px al 9%, `padding: 32px 0`, número `01–03` en mono 12 px, título `--text-display-3`, descripción `--text-body` con `max-width: 52ch`, meta al pie en mono 11 px. La última fila lleva regla inferior.
  - **GlowBorder solo como acento fino:** el componente envuelve cada fila, pero en reposo no dibuja aura: solo la regla de 1 px. Al hover/focus, la regla superior pasa a violeta al 55% y un halo radial de 240 px al 6% sigue al cursor. Sin elevación, sin sombra, sin borde completo, sin fondo de tarjeta.
- La lámina se ancla mientras la lista avanza; el movimiento de la silueta es de −6 a +10 px como máximo.
- Nota inferior: `La silueta conserva la anatomía real. La dirección de arte la vuelve ProwLab.`, 11–12 px, sin flechas decorativas.

**Móvil 390:**

- Lámina estática (sin sticky) después de la cabecera, 350 px, `4/3`.
- Lista apilada; filas con `padding: 24px 0`; título 28 px; descripción 16 px; números 11 px.
- GlowBorder sin hover en táctil: solo foco visible y borde 22% al enfocar. Sin aura.

**Jerarquía:** H2 > títulos de problema > descripciones > lámina. En desktop, la lámina acompaña; no compite.

**Se elimina:** grid de 3 tarjetas redondeadas con aura violeta; fondo violeta translúcido; `hover:-translate-y`; sombra; coordenadas `61°N`; microcopy de 8 px; iconos de radar.

**Se conserva:** los 3 problemas y sus copias, *Vipera berus*, la columna sticky en desktop, `GlowBorder`, el reveal, la atribución de Beth Reinke y CC0 1.0.

---

### 4.4 Benefits

**Objetivo narrativo:** explicar la solución como una arquitectura, no como una lista de features. El camaleón vive dentro del bento y responde a la interacción.

**Desktop 1440:**

- `padding: 128px 0`; cabecera a 12 cols: H2 en cols 1–7, descripción en cols 9–12, alineada a la derecha; hairline inferior.
- **Bento arquitectónico de 12 columnas, gap 0, separadores de 1 px:**
  - Fila 1–2: **lámina del camaleón** en cols 1–4, `row-span: 2`, altura 480 px. No es una tarjeta: campo petróleo con regla superior al 22%, etiqueta `Espécimen 03 / Chamaeleo chamaeleon`, arte `4/3`, caption, y una nota `Pulso reactivo`. El arte queda dentro de la retícula, no al lado.
  - Fila 1: **beneficio 01** en cols 5–12, altura 240 px. Título `--text-display-3`, descripción `--text-lead`, número 11 px, meta 11 px. Es la celda dominante.
  - Fila 2: **beneficios 02 y 03** en cols 5–8 y 9–12, altura 240 px. Títulos `--text-title-1`.
  - Fila 3: **beneficios 04, 05 y 06** en cols 1–5, 6–9 y 10–12, altura 200 px. Títulos `--text-title-2`.
  - Todas las celdas comparten reglas de 1 px (`border-right`, `border-bottom`), sin radios, sin fondo de tarjeta. Hover/focus: fondo `#0E1218`, regla superior mint de 1 px, sin sombra.
  - Cada celda tiene un control de texto `Activar pulso` de 44 px al pie; el hover/focus-within de la celda y el clic del control incrementan `pulseKey`. El camaleón responde con una escala 1 → 1.03 → 1 de 420 ms.
- La jerarquía es deliberadamente desigual: una celda grande, dos medianas y tres pequeñas. No hay 6 cajas iguales.

**Móvil 390:**

- Cabecera apilada.
- Lámina del camaleón primero, 350 px, `4/3`, con caption y control de pulso.
- Después, las 6 celdas en orden 01–06, apiladas, con regla superior de 1 px, `padding: 24px 0`, sin fondo de tarjeta. Títulos 22–28 px; descripciones 15–16 px; controles de 44 px.
- El pulso se dispara al tocar el control; el hover no existe en táctil.

**Jerarquía:** H2 > beneficio 01 > lámina > beneficios 02–06. La celda 01 es el ancla; las demás son variaciones de escala, no clones.

**Se elimina:** 6 tarjetas iguales con `GlowBorder`/`Shine` alternados; aura mint; `rounded-2xl`; microcopy `hover / focus` de 8 px; iconos de flecha decorativos; `active:scale` en toda la tarjeta.

**Se conserva:** los 6 mensajes, la interacción hover/focus/click que dispara el pulso sobre *Chamaeleo chamaeleon*, el reveal escalonado, la atribución de Alex Slavenko y CC0 1.0.

---

### 4.5 HowItWorks

**Objetivo narrativo:** presentar el proceso como un índice técnico de tres pasos, con la precisión de un manual y la presencia del gecko como respuesta al clic.

**Desktop 1440:**

- `padding: 128px 0`; cabecera en split `7/5`; hairline inferior.
- **Split 7/5:**
  - **Pasos (cols 1–7):** lista vertical con un raíl de 1 px a la izquierda, del 9% en reposo; el relleno mint de 1 px avanza con el scroll (`scaleY`). Cada paso: numeral `01–03` en `--text-numeral` tabular, título `--text-display-3`, descripción `--text-body` con `max-width: 44ch`, meta 11 px. Filas con regla superior de 1 px, `padding: 32px 0 32px 40px`; sin tarjetas, sin badges circulares.
  - El paso activo se marca con numeral y título en tinta, raíl mint y fondo `#0E1218` muy contenido. Solo cambia al hacer clic; el scroll no roba el estado.
  - **Ripple** envuelve cada fila sin estilo de tarjeta: la onda nace del punto exacto del clic, tiñe el fondo al 18% máximo y desaparece. `aria-pressed` se conserva.
  - **Lámina (cols 8–12, sticky a `top: 112px`):** *Gekko gecko* en campo petróleo, `4/3`, caption `Birgit Szabo / CC0 1.0`, `Pulso por paso`. Cada clic en un paso dispara la escala del gecko.
- El estado por defecto es el paso 01; no hay autoplay ni rotación automática.

**Móvil 390:**

- Cabecera, lámina estática del gecko (350 px, `4/3`), y después los 3 pasos.
- Numerales 56 px, títulos 24–28 px, descripciones 15–16 px, `padding-left: 32px`; raíl de 1 px visible; filas de mínimo 88 px para el toque.
- El pulso se dispara al tocar la fila; el raíl de progreso sigue funcionando con scroll-driven o queda estático si el navegador no lo soporta.

**Jerarquía:** H2 > numerales > títulos > gecko. El índice debe leerse como una tabla de contenidos, no como tres tarjetas.

**Se elimina:** tarjetas `rounded-2xl` con borde mint; badges circulares de 36 px; iconos de flecha/círculo; punto live; microcopy de 8–9 px; fondo verde translúcido permanente.

**Se conserva:** los 3 pasos y sus textos, `Ripple`, `aria-pressed`, el estado `activeStep`, la línea de progreso, el pulso de *Gekko gecko* y la atribución de Birgit Szabo / CC0 1.0.

---

### 4.6 FAQ

**Objetivo narrativo:** resolver dudas con la calma de un colofón. El acordeón es una lista editorial de líneas horizontales; la tortuga de Hermann observa desde el rail izquierdo.

**Desktop 1440:**

- `padding: 128px 0`; **split 3/9**.
- **Rail izquierdo (cols 1–3, sticky a `top: 112px`):** eyebrow `04 / Preguntas`, H2 en `--text-display-3` (no display-2: el rail es estrecho), descripción breve, lámina de *Testudo hermanni* en campo petróleo (310 px, `4/3`), caption `Carola Mauel / CC0 1.0`, contador `Abierta 01 / 05`. Sin tarjeta.
- **Acordeón (cols 4–12):** 5 ítems. Cada ítem:
  - Regla superior de 1 px al 9%; la última con regla inferior. Sin borde lateral, sin radio, sin fondo de tarjeta.
  - Botón de fila con `min-height: 80px`, `padding: 24px 0`; grid interno: número `01–05` en mono 11 px, pregunta en `--text-title-1` (20–28 px), icono `+`/`−` geométrico de 20 px dibujado con líneas de 1 px. Sin círculo.
  - Abierto: número e icono en mint, regla superior al 22%, pregunta en tinta. Sin fondo mint, sin borde neón.
  - Respuesta: `padding-left: 48px`, `padding-bottom: 24px`, `--text-body`, `max-width: 58ch`. La apertura usa un cambio de altura instantáneo y un fade de opacidad/`clip-path` de 160 ms; no se anima `grid-template-rows`.
  - `Ripple` desde el punto exacto del clic, mint al 18% máximo, contenido por la fila. `aria-expanded` y `aria-controls` se conservan; el panel abierto se anuncia correctamente; el primero abre por defecto.
- El acordeón es de una sola respuesta a la vez, como ahora.

**Móvil 390:**

- El rail se convierte en cabecera: H2 36 px, descripción 16 px, lámina 350 px, contador.
- Acordeón a ancho completo; pregunta 18 px; fila mínima 64 px; respuesta 16 px con `padding-left: 24px`; icono 20 px; sin sticky.
- Ripple funciona al tocar; sin hover pegajoso.

**Jerarquía:** H2 > preguntas > respuestas > lámina. La lectura vertical debe ser continua, sin cajas que interrumpan.

**Se elimina:** ítems `rounded-2xl` con borde mint; fondos de tarjeta; números de 9 px; `grid-rows` animado; microcopy `Una respuesta a la vez` con 8 px; iconos en círculo.

**Se conserva:** las 5 preguntas y respuestas, `Ripple`, `aria-expanded`, `aria-controls`, el panel con `aria-hidden`, el estado de una sola abierta, el pulso de *Testudo hermanni* y la atribución de Carola Mauel / CC0 1.0.

---

### 4.7 Cierre final + footer

**Objetivo narrativo:** cerrar el catálogo con una sola acción y las atribuciones completas. Es el único lugar centrado de la página.

**Desktop 1440:**

- Sección `padding: 160px 0 96px`, hairline superior al 9%. **Sin tarjeta, sin radio, sin sombra, sin gradiente radial, sin marca de agua.**
- Composición centrada de 12 columnas, contenido máximo 640 px:
  - Eyebrow `05 / Cierre` en mono 11 px con una regla de 24 px.
  - H2 `El laboratorio está abierto.` en `--text-display-2`, `text-wrap: balance`, máximo 16ch.
  - Descripción `Explora el código, clona el proyecto o abre el portafolio. Sin formularios ni promesas.` en `--text-lead`, máximo 52ch, centrada.
  - `MorphToLoader` centrado: wrapper de 56 px (`min-height: 56px`, ancho completo, `justify-content: center`); botón de 56 px de alto; etiqueta `Abrir el laboratorio`. Sin sombra, sin halo.
  - Panel de accesos con **reserva fija de 144 px** (`min-height: 144px`): al completar el morph aparecen dos enlaces de texto, `Ver repositorio ↗` y `Abrir portafolio ↗`, en mono 12 px, separados por una regla vertical de 1 px, con área táctil de 44 px. No son píldoras. El panel no cambia la altura del wrapper ni empuja el footer.
  - Antes del éxito, el panel muestra una línea de ayuda de 11 px: `Completar el morph para desbloquear los accesos`. Sin microcopy de 8 px.
- **Footer (12 cols):** hairline superior al 22%, `padding-top: 48px`.
  - Cols 1–4: wordmark `ProwLab`, edición `005 / 2026`, nota de licencias.
  - Cols 5–9: **atribuciones completas de las 8 especies**, en dos columnas de 4 filas, 11 px: nombre científico enlazado a su URL de origen, autor y licencia. No se oculta ninguna.
  - Cols 10–12: enlaces `Repositorio ↗`, `Portafolio ↗`, `PhyloPic ↗`, `Volver arriba`, cada uno con 44 px de alto.
  - Barra inferior: `ProwLab · Edición 005 · 2026` y `React · Tailwind · Anime.js · 0 rásters`, 11 px, hairline superior al 9%.

**Móvil 390:**

- `padding: 80px 0 64px`; H2 36 px; descripción 16 px; CTA centrado; reserva de 144 px intacta.
- Accesos apilados, cada enlace con 44 px; sin píldoras.
- Footer apilado, alineación izquierda; las 8 atribuciones visibles; enlaces con 44 px; safe-area inferior.

**Jerarquía:** H2 > CTA > accesos > footer. El CTA es el único elemento con peso visual fuerte; el resto es colofón.

**Se elimina:** `rounded-[2.5rem]`, fondo petróleo, sombra `0_40px_120px`, gradiente radial, tortuga de marca de agua al 5.5%, numeral gigante `05`, píldoras de acceso, microcopy de 8 px, `shadow` de cualquier tipo.

**Se conserva:** `MorphToLoader` centrado, wrapper de 56 px, reserva de 144 px, estados idle/loading/success, `✓ Listo para explorar`, panel de accesos, enlaces de repositorio y portafolio, atribuciones y licencias, `aria-live`, reduced motion.

---

### 4.8 Sandbox

**Objetivo narrativo:** conservar el laboratorio como un **banco de pruebas técnico**, no como una feria de efectos. Es una superficie de instrumento: fichas, medidas, estados y demos.

**Desktop 1440:**

- Overlay a pantalla completa, fondo obsidiana, sin blur; header de 72 px con marca, `Sandbox / banco de pruebas`, botón de cierre rectangular de 44 px (radio 2 px) y `Esc`. Sin sombra.
- Contenedor de 1312 px. Hero en split `7/5`: título `Banco de pruebas` en `--text-display-2`, descripción, y a la derecha una ficha técnica de 5 columnas con filas `theme`, `runtime`, `fauna`, `policy`, `motion`, reglas de 1 px, sin caja redondeada ni semáforos de ventana.
- **Tokens:** tabla de 5 colores con muestra de 24 px, hex y uso; tabla de 3 roles tipográficos con muestra. Sin tarjetas redondeadas.
- **Effect rack:** 5 filas o 2 columnas con separadores de 1 px; cada demo vive en una superficie `#0E1218` sin radio. Los controles (segmented, switch) son reales; el switch puede ser circular, el segmented es rectangular de 2 px.
- **Fauna:** índice de 8 filas con silueta pequeña, nombre científico, autor, licencia y origen; sin tarjetas.
- Footer técnico `ProwLab / Sandbox / 0 rásters`.

**Móvil 390:**

- Header de 56 px; título 36–40 px; ficha técnica apilada; tokens en lista; effects apilados; fauna en lista; sin overflow horizontal.
- Botón de cierre de 44 px fijo abajo a la derecha, por encima de la safe area.
- Se conservan el foco atrapado, `Esc`, el scroll lock y la devolución de foco.

**Se elimina:** `rounded-3xl`, `backdrop-blur-xl`, sombras, píldoras `Build 005`, `prow_ag` en badge, puntos de semáforo, microcopy de 8 px, halos.

**Se conserva:** los 5 efectos con sus demos y estados, la tabla de tokens, las 8 siluetas con licencias, el overlay accesible y el cierre con `Esc`.

**Jerarquía:** título del banco > ficha técnica > tokens > effects > fauna. El sandbox se lee como una hoja de especificaciones, no como una galería de demos.

---

### 4.9 Matriz de diferenciación

| Sección | Familia de layout | Split | Dispositivo firma | Prohibido |
| --- | --- | --- | --- | --- |
| Navbar | Barra + índice | 12 cols | Hairline y subrayado activo | Píldoras, blur, puntos glow |
| Hero | Portada asimétrica | 7/5 con sangrado | Tortuga en espacio negativo | Badge sobre H1, dos botones |
| SocialProof | Franja + ledger | 4 × 3 + 12 filas | Reglas verticales y catálogo | 4 tarjetas, 8 cards |
| Problem | Escenario sticky + lista | 5/7 | Filas numeradas y GlowBorder fino | 3 tarjetas simétricas |
| Benefits | Bento arquitectónico | 4/8 + 5/4/3 | Lámina dentro del bento | 6 cajas iguales |
| HowItWorks | Índice técnico | 7/5 | Numerales grandes y raíl | Tarjetas con badges |
| FAQ | Ledger 3/9 | 3/9 | Acordeón de líneas horizontales | Cajas redondeadas |
| Final CTA | Cierre centrado | 12 | Un CTA y colofón | Tarjeta redondeada, watermark |
| Sandbox | Banco de pruebas | 7/5 + tablas | Ficha técnica y effect rack | Feria de tarjetas |

**Regla:** si dos secciones comparten familia de layout, una de las dos se rediseña. La variedad es un requisito, no un efecto.

---

## 5. Sistema de especímenes

### 5.1 Anatomía de la lámina

Toda silueta se presenta como una lámina museográfica, no como una tarjeta:

```
──────────────────────────────────────────────  regla 1px al 22%
ESPÉCIMEN 02 / VIPERA BERUS              FIG. 02
┌ campo petróleo opcional, sin borde lateral ┐
│           silueta enmascarada              │
└────────────────────────────────────────────┘
──────────────────────────────────────────────  línea base 1px
Vipera berus                    Viperidae
Beth Reinke / CC0 1.0           Reanimar ↻
──────────────────────────────────────────────  regla 1px al 9%
```

- **Variante `open`:** sin campo, silueta directamente sobre obsidiana. Se usa en el Hero.
- **Variante `field`:** campo `linear-gradient(180deg, #0B1F1D 0%, #090B10 100%)`, sin bordes laterales, sin radio, sin sombra. Se usa en Problem, Benefits, HowItWorks, FAQ y sandbox.
- **Etiqueta:** mono 12 px/11 px, `Espécimen 0X / Nombre científico`; figura a la derecha `FIG. 0X` en mono, sin borde ni píldora.
- **Caption:** nombre científico, familia real, autor, licencia y enlace de origen. Siempre visible, también en móvil. Es un requisito de licencia y del brief: prevalece sobre cualquier regla de estilo externa que pida eliminar captions.
- **Control:** `Reanimar ↻` como texto de 44 px, subrayado de 1 px en hover/focus. No es un botón circular.

### 5.2 Duotonos permitidos

Las siluetas no se pintan con neón. Se tratan como impresiones en tinta, hueso y petróleo. Los nombres de los props se conservan; su semántica visual cambia.

| Prop `tone` | Gradiente base (dentro de la máscara) | Acento activo | Uso |
| --- | --- | --- | --- |
| `mint` | `#F4F6F8 0% → #C9D2CC 22% → #6E8A80 46% → #17342C 78% → #0B1F1D 100%` | Rim mint de 1 px al 60% | Tortuga, camaleón, gecko |
| `ultraviolet` | `#E7E3EC 0% → #B4AEBD 24% → #6B6475 50% → #2A2630 78% → #141218 100%` | Rim violeta de 1 px al 60% | Víbora |
| `chrome` | `#C9D2CC 0% → #7C948A 24% → #2E5A4A 52% → #0D3B2E 78% → #07130F 100%` | Rim hueso de 1 px al 40%; mint al foco | Tortuga de Hermann y catálogo |

- El acento no rellena la silueta: solo dibuja un borde de 1 px en el momento de interacción.
- `variant="ink"` usa tinta hueso sobre el campo; `variant="ghost"` usa una copia offset al 12% en petróleo, nunca violeta.
- No se mezclan dos acentos en la misma lámina.

### 5.3 Rim, sheen y ghost

- **Rim de 1 px:** se implementa con una copia de la misma máscara a `scale(1.003)` y color de acento. No se usa `drop-shadow` ni `filter: blur()` para el borde. A tamaño de lámina produce ~1 px; a tamaño de miniatura puede quedar por debajo de 1 px, lo cual es correcto.
- **Sheen:** haz diagonal de 18% de ancho, blanco al 18%, `blur(10px)` máximo, opacidad 0 en reposo y 0.6 en hover/focus; barrido de 380 ms. Sin residuo.
- **Ghost:** copia de la máscara desplazada `2%` en x/y, `scale(1.02)`, opacidad 0.12–0.14, color petróleo. `aria-hidden="true"`.
- **Grano:** no se aplica grano a la silueta. La única textura del sitio es la retícula de escamas de §2.6.

### 5.4 Contrato de capas

La separación es obligatoria para que el scroll y el pulso nunca peleen por el `transform`:

```
.phylopic-stage            ← plano de scroll (CSS view timeline / parallax)
  .phylopic-glow           ← opcional, sin blur; en reposo opacidad 0
  .phylopic-motion         ← Anime.js reveal + pulso (transform, opacity, clip-path)
    .phylopic-rim          ← copia de máscara a scale(1.003)
    .phylopic-fill         ← relleno duotono
    .phylopic-sheen        ← haz de 18%
```

- `--phylopic-drift` máximo `14px` en desktop; `0` en móvil y reduced motion.
- `pulseKey` anima `scale` de 1 → 1.03 → 1 en 420 ms, desde la escala computada actual. Nunca reinicia a 1 en seco.
- `reveal` usa `clip-path: inset(100% 0 0 0) → inset(0)` y `scale(0.985) → 1` en 560 ms. En reduced motion, estado final inmediato.
- **Prohibido:** `translate-*` o `scale-*` de Tailwind sobre `.phylopic-motion`, `.phylopic-fill` o cualquier nodo con animación Anime.js. El parallax vive solo en `.phylopic-stage`; el pulso, solo en `.phylopic-motion`.

### 5.5 Prohibiciones del sistema de especímenes

- HUD, radar, círculos concéntricos, cruces, esquinas cortadas, líneas de escáner, coordenadas inventadas o telemetría falsa.
- `drop-shadow` mayor de 12 px, `filter: blur()` en la silueta, resplandor difuso permanente.
- Marcos con borde neón, fondos de tarjeta con gradiente radial, esquinas redondeadas.
- Inyectar markup SVG remoto o usar `<img>` raster. La silueta siempre es una máscara CSS sobre un SVG local.
- Ocultar autor o licencia en móvil.
- `SpecimenPlaceholder` no se usa en la landing; si se conserva para el sandbox, se reestiliza sin retícula de radar, sin cruces y sin `animate-pulse`.

### 5.6 Contrato de especies y licencias

La fuente de verdad es `src/components/animals/phylopic/manifest.ts`. Ningún agente cambia slugs, UUID, autores, licencias ni URLs.

| # | Especie | Común | Autor | Licencia | UUID |
| --- | --- | --- | --- | --- | --- |
| 01 | *Chelonia mydas* | Tortuga verde | Edwin Price | CC BY 4.0 | `50e1a03c-3ea4-4a22-9a9e-5949a099769d` |
| 02 | *Vipera berus* | Víbora europea | Beth Reinke | CC0 1.0 | `a1cd1814-e0b4-409c-af18-8cb2f841569c` |
| 03 | *Chamaeleo chamaeleon* | Camaleón común | Alex Slavenko | CC0 1.0 | `5346cae2-1543-4aeb-9ef0-7d67005749c3` |
| 04 | *Gekko gecko* | Gecko tokay | Birgit Szabo | CC0 1.0 | `264fa655-afd7-451c-8f27-e0a9557376e6` |
| 05 | *Testudo hermanni* | Tortuga de Hermann | Carola Mauel | CC0 1.0 | `5170633b-b867-4c98-acc0-fbb823fc0aaa` |
| 06 | *Iguana iguana* | Iguana verde | Amy Beauvois | CC0 1.0 | `99e98767-3788-41a8-80ac-2394a7e51315` |
| 07 | *Crocodylus acutus* | Cocodrilo americano | Beth Reinke | CC0 1.0 | `8d283cfb-e10e-4263-883c-06a9e289df2f` |
| 08 | *Varanus komodoensis* | Dragón de Komodo | Steven Traver | CC0 1.0 | `ce6a78bc-3ef1-4d60-ab40-113eb84c7802` |

- Licencias: `CC0 1.0` → `https://creativecommons.org/publicdomain/zero/1.0/`; `CC BY 4.0` → `https://creativecommons.org/licenses/by/4.0/`.
- Origen: `https://www.phylopic.org/images/{uuid}`.
- La atribución de autor, licencia y origen aparece en el índice de SocialProof y en el footer. En las láminas, en el caption.

---

## 6. Efectos

### 6.1 Contrato común

- Los 5 efectos son el único lugar donde los acentos pueden «encenderse», y solo durante la interacción.
- En reposo, todo control es mate, con borde de 1 px, sin sombra, sin halo, sin `animate-pulse`.
- Todos respetan `prefers-reduced-motion`: estado final inmediato, sin animación.
- Todos cancelan sus animaciones al desmontar y no dejan nodos, timers ni rAF.
- Ningún efecto cambia el layout fuera de su wrapper reservado. `MorphToLoader` es la única excepción de animación de `width`, y está contenida.

### 6.2 LiquidFill

| Aspecto | Contrato |
| --- | --- |
| **Se conserva** | Doble cresta senoidal desfasada, dos olas, subida orgánica, interrumpibilidad desde la altura exacta, `:focus-visible`, gating táctil, reduced motion |
| **Reposo** | Tanque rectangular de 56 px de alto, radio 2 px, borde 1 px `--hairline-strong`, fondo obsidiana, texto tinta 14 px/600. Sin glow, sin sombra, sin píldora |
| **Activo** | Borde 1 px violeta al 70%; fluido petróleo `#0D3B2E → #07130F`; cresta de 1 px violeta al 70%; olas de 2800 ms y 3500 ms; subida 520 ms, salida 380 ms. El texto sigue en tinta. Sin resplandor |
| **Interrupción** | `cancel()` conserva el `translateY` computado; el nuevo tween arranca desde ahí. Las olas se pausan al salir y se reanudan sin saltar |
| **Prohibido** | `rounded-full`, `box-shadow`, `text-shadow`, gradiente en el texto, segundo CTA idéntico, `translate-*` de Tailwind sobre el nodo animado |

### 6.3 MorphToLoader

| Aspecto | Contrato |
| --- | --- |
| **Se conserva** | Wrapper de 56 px, morph a círculo de 56 px, píldora de éxito centrada, `✓ Listo para explorar`, `aria-busy`, `aria-live`, reduced motion |
| **Reposo** | Botón de 56 px de alto, radio 2 px, borde 1 px `--hairline-strong`, fondo transparente, texto tinta 14 px. Sin sombra |
| **Loading** | Ancho 56 px, radio 28 px, padding 0, borde 1 px violeta, spinner de 24 px (`animate-spin` es la única animación de bucle permitida, solo aquí). Sin glow |
| **Success** | Ancho `max(56, contenido + 44)`, radio 9999 px calculado por JS, borde 1 px mint, check dibujado, texto mint. Sin glow |
| **Reserva** | Wrapper `min-height: 56px`, `width: 100%`, `justify-content: center`; panel de accesos `min-height: 144px`. El botón no se mueve ni cambia la altura del wrapper |
| **Prohibido** | Mover el botón verticalmente, cambiar la altura del wrapper, sombras, `rounded-full` como clase de reposo, reemplazar el texto de éxito |

### 6.4 GlowBorder

| Aspecto | Contrato |
| --- | --- |
| **Se conserva** | 0 rAF en reposo, rAF solo mientras el puntero se mueve, variables `--mouse-x`/`--mouse-y` en las capas que las consumen, fallback táctil, borde de 1 px |
| **Reposo** | Superficie transparente o `#0E1218`, borde 1 px al 9%, aura opacidad 0. Sin elevación, sin sombra, sin radio 3xl |
| **Activo** | Borde 1 px al 22%; regla superior violeta al 55%; halo radial de 240 px al 6% siguiendo el cursor. Sin `translate-y`, sin `box-shadow` |
| **Táctil / reduced** | Sin aura; borde 22% al foco; coordenadas centradas. No se crea rAF |
| **Prohibido** | Aura permanente, resplandor neón, `hover:-translate-y`, `rounded-3xl`, sombra, rAF cuando el puntero está quieto |

### 6.5 Shine

| Aspecto | Contrato |
| --- | --- |
| **Se conserva** | Haz diagonal de 18%, barrido de 620 ms, hover/focus, cancelación, `autoPulse` opcional, sin residuo |
| **Reposo** | Invisible: opacidad 0, haz fuera del área |
| **Activo** | Un solo barrido por hover/focus, blanco al 18%, `blur(10px)`, sin tinte violeta, sin bucle. El `autoPulse` solo existe en el sandbox |
| **Prohibido** | Bucles automáticos en la landing, haz de más de 20%, resplandor de tarjeta, fondo redondeado, residuo al terminar |

### 6.6 Ripple

| Aspecto | Contrato |
| --- | --- |
| **Se conserva** | Origen exacto del clic/toque, origen central en teclado, limpieza del DOM, contenido por `overflow: hidden`, reduced motion sin onda |
| **Reposo** | Sin nodos de onda; el control es transparente o una fila con regla de 1 px |
| **Activo** | Relleno radial mint al 18% máximo y aro de 1 px mint al 55%; expansión 520 ms y 380 ms; el nodo se elimina al terminar. Violeta solo en la demo del sandbox |
| **Prohibido** | Ondas que desborden la fila, nodos persistentes, fondos de tarjeta, ondas de más de 18%, `overflow: visible` |

### 6.7 Mapa de colocación

| Efecto | Landing | Sandbox |
| --- | --- | --- |
| `LiquidFill` | CTA del Hero | Demo 01 |
| `GlowBorder` | Filas de Problem | Demo 02 |
| `Shine` | Filas del catálogo de SocialProof | Demo 03 |
| `Ripple` | Pasos de HowItWorks y filas de FAQ | Demo 04 |
| `MorphToLoader` | Cierre final | Demo 05 |

Ningún efecto se usa como decoración de fondo. Ningún efecto envuelve una tarjeta narrativa completa.

---

## 7. Motion y scroll-craft

### 7.1 Arquitectura

1. **CSS Scroll-Driven Animations** para todo el movimiento continuo: barra de lectura, profundidad del Hero, escenario sticky, raíl de pasos, convergencia final.
2. **IntersectionObserver** para estados discretos: sección activa de la navbar y reveals de entrada. Sin listeners de `scroll`.
3. **Anime.js 5** (y el rAF acotado de `GlowBorder`) solo para micro-interacciones puntuales: liquid, morph, borde, shine, ripple y pulso de espécimen. Cada animación termina o se cancela.
4. **Fallback:** sin `animation-timeline`, la página queda en su estado final, estática y legible. La barra de progreso y los adornos del raíl se ocultan; el contenido no.
5. **Capas separadas:** el plano de scroll nunca es el nodo que recibe `pulseKey` o una animación de Anime.js. El scroll vive en `.phylopic-stage` / `.sc-*`; la interacción, en `.phylopic-motion`.
6. **Solo `transform`, `opacity` y `clip-path`** en las capas animadas. Excepciones documentadas: el ancho/radio/padding de `MorphToLoader` y el cambio de altura instantáneo del FAQ.

### 7.2 Tokens de movimiento

| Token | Valor | Uso |
| --- | --- | --- |
| `--dur-instant` | `140ms` | Cambios de color, press |
| `--dur-quick` | `180ms` | Hover de controles |
| `--dur-control` | `200ms` | Cambios de estado |
| `--dur-enter` | `420ms` | Entradas editoriales |
| `--dur-reveal` | `520ms` | Reveal de espécimen |
| `--dur-liquid` | `520ms` | Subida de LiquidFill |
| `--dur-liquid-exit` | `380ms` | Salida de LiquidFill |
| `--dur-morph` | `480ms` | Morph de entrada |
| `--dur-morph-exit` | `300ms` | Morph de salida |
| `--dur-ripple` | `520ms` | Ripple |
| `--ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | Entradas y controles |
| `--ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | Morph y cambios de estado |
| `--ease-linear` | `linear` | Progreso de scroll |

Sin rebotes, sin `spring`, sin `elastic`. El press de un botón es `scale(0.985)` en 150 ms; no hay `hover:-translate-y`.

### 7.3 Coreografía por sección

| Sección | Elemento | Disparador | Propiedad | Desde → hasta | Rango / duración |
| --- | --- | --- | --- | --- | --- |
| Navbar | Superficie | Scroll root | `opacity` | 0 → 1 | `0 → 64px` |
| Navbar | Progreso | Scroll root | `transform: scaleX` | 0 → 1 | `0 → 100%` |
| Hero | Copy | Scroll root | `translateY`, `opacity` | 0 → −16px; 1 → 0.84 | `0 → 55vh` |
| Hero | Lámina | Scroll root | `translateY`, `scale`, `opacity` | 0 → +20px; 1 → 0.992; 1 → 0.92 | `0 → 55vh` |
| SocialProof | Métricas | IO 0.15 | `translateY`, `opacity` | +10px → 0; 0 → 1 | 480 ms, stagger 48 ms |
| SocialProof | Filas | IO 0.08 | `translateY`, `opacity` | +8px → 0; 0 → 1 | 420 ms, stagger 32 ms |
| Problem | Lámina | Scene timeline | `translateY`, `scale` | −6 → +10px; 1.002 → 1.006 | `cover 12% → 86%` |
| Problem | Filas | IO 0.12 | `translateY`, `opacity` | +12px → 0; 0 → 1 | 460 ms, stagger 60 ms |
| Benefits | Lámina | Scene timeline | `translateY`, `scale` | −4 → +8px; 1.002 → 1.005 | `cover 12% → 88%` |
| Benefits | Celdas | IO 0.1 | `translateY`, `opacity` | +10px → 0; 0 → 1 | 440 ms, stagger 36 ms |
| HowItWorks | Raíl | Scene timeline | `transform: scaleY` | 0 → 1 | `cover 18% → 88%` |
| HowItWorks | Lámina | Scene timeline | `translateY` | −4 → +8px | `cover 12% → 88%` |
| FAQ | Ítems | IO 0.1 | `translateY`, `opacity` | +8px → 0; 0 → 1 | 400 ms, sin parallax |
| Final | Regla de cierre | Scene timeline | `transform: scaleX`, `opacity` | 0.96 → 1; 0.5 → 0.85 | `cover 20% → 76%` |
| Especímenes | Parallax | View timeline | `translateY` | ±`--phylopic-drift` | `cover 8% → 92%`, máx. 14px |

- Las intensidades son deliberadamente bajas: el movimiento máximo de una lámina es de 20 px; la escala nunca supera 1.006 en scroll.
- El pulso de espécimen es de 1 → 1.03 → 1 en 420 ms; no se encadena con el scroll.
- No hay animación de fondo, ni bucles, ni contadores automáticos.

### 7.4 Reduced motion

Con `prefers-reduced-motion: reduce`:

- `scroll-behavior: auto`; los anclajes saltan con compensación de navbar.
- Todos los timelines y reveals quedan en estado final: `opacity: 1`, `transform: none`, `clip-path: none`.
- `.sc-pin` vuelve a `position: static`.
- LiquidFill salta al estado final sin olas; MorphToLoader no anima; GlowBorder no crea rAF; Shine no barre; Ripple no crea nodos.
- No hay sticky, ni parallax, ni progreso animado. La página es completamente legible y navegable.

### 7.5 Cero rAF en reposo

- El único `requestAnimationFrame` permitido es el de `GlowBorder`, y solo mientras el puntero se mueve. Se cancela cuando la distancia al objetivo es menor de `0.35px`.
- No hay `requestAnimationFrame` en scroll, reveals, navbar ni especies.
- Las animaciones de Anime.js terminan, se cancelan o se pausan; no queda ningún loop abierto.
- `LiquidFill` mantiene las olas solo mientras el control está activo (hover o focus). Al salir, se pausan.
- `Shine` no usa `autoPulse` en la landing; solo en el sandbox cuando el usuario lo enciende.
- `IntersectionObserver` se desconecta después de la primera entrada (`once: true`).

### 7.6 Excepciones de composición

1. `MorphToLoader` anima `width`, `border-radius` y `padding` para cumplir el morph de 56 px y la píldora de éxito. Es la única animación de layout de la landing; el wrapper de 56 px y la reserva de 144 px absorben cualquier cambio.
2. El FAQ no anima altura. Abre con un cambio instantáneo y un fade de 160 ms; se evita `grid-template-rows` y cualquier animación de layout.
3. Las olas de `LiquidFill` son SVG animados con `translateX`; no cambian layout.

---

## 8. Móvil 390 × 844

### 8.1 Ritmo y escala

- Contenedor 350 px, gutters 20 px, 12 columnas con gap 12 px.
- Padding de sección 64 px; cabecera → contenido 32 px; filas 20–24 px.
- H1 48 px; H2 36 px; H3 28 px; cuerpo 16 px; labels 11 px; metadatos 12 px. Nada por debajo de 11 px.
- La primera pantalla del Hero debe mostrar el H1, la entradilla y el CTA; la lámina puede continuar por debajo.
- Ninguna sección se convierte en un bloque interminable: cada una tiene un remate visual (regla, caption o control).

### 8.2 Objetivos táctiles

| Elemento | Mínimo |
| --- | --- |
| Enlaces de navbar | 44 × 44 px |
| CTA LiquidFill | 56 px de alto |
| MorphToLoader | 56 px de alto |
| Filas de pasos | 88 px de alto |
| Filas de FAQ | 64 px de alto |
| Enlaces de catálogo/footer | 44 px de alto |
| Cierre del sandbox | 44 × 44 px |
| Control `Reanimar` | 44 px de alto |

### 8.3 Hover, sticky y rail

- **Hover:** toda regla visual de hover en CSS propio va dentro de `@media (hover: hover) and (pointer: fine)`. Tailwind ya aplica esa condición a `hover:`; no se añaden estados `hover` fuera de ella. En táctil, el estado es `:active` o foco, nunca hover persistente.
- **Sticky:** solo a partir de `1024px`. En móvil, todas las columnas sticky degradan a flujo vertical. No se usa `position: sticky` fuera de la media query.
- **Rail:** `scroll-snap-type: x mandatory`, `scroll-padding-inline: 20px`, `gap: 12px`, fichas de `78%`, `snap-align: start`, barra de progreso de 1 px, sin scrollbar visible, con pista textual de 11 px.
- **Tap:** `-webkit-tap-highlight-color: transparent`; `touch-action: manipulation`; press `scale(0.985)` en 150 ms.

### 8.4 Composición móvil por sección

| Sección | Composición 390 | Tipografía | Notas táctiles |
| --- | --- | --- | --- |
| Navbar | 100 px: 56 + 44 | 20 px marca; 11 px enlaces | Sandbox 44; enlaces 44; subrayado activo |
| Hero | Apilado: H1, subtítulo, entradilla, CTA, métricas, lámina, cierre | 48 / 28 / 16 / 32 | CTA 56; `Reanimar` 44; sin sangrado que desborde |
| SocialProof | Cabecera, métricas 2×2, rail de 8 fichas | 36 / 32 / 16 / 11 | Rail con snap; enlaces 44; todas las fichas |
| Problem | Lámina estática, 3 filas | 28 / 16 / 11 | Filas 150+; sin sticky; sin hover |
| Benefits | Lámina, 6 celdas apiladas | 28 / 22 / 16 / 11 | Control `Activar pulso` 44; sin tarjetas |
| HowItWorks | Lámina, 3 filas | 56 numeral / 24 / 16 | Filas 88; Ripple táctil |
| FAQ | Cabecera + lámina, 5 ítems | 36 / 18 / 16 / 11 | Filas 64; Ripple táctil |
| Final | Centrado, CTA, accesos, footer | 36 / 16 / 11 | Reserva 144; enlaces 44; safe area |
| Sandbox | Columna única, tokens y effects | 36 / 24 / 16 / 11 | Cierre 44; sin overflow |

### 8.5 Overflow, safe areas y contenido

- `overflow-x: clip` en el shell; `overflow-x: auto` solo en el rail. Nunca `overflow-x: hidden` en `body`.
- `min-width: 0` en hijos de grid; `overflow-wrap: break-word` en metadatos largos.
- No se usa `100vw`; se usa `100%`. Para el overlay, `100svh`.
- Safe areas: `padding-left: max(20px, env(safe-area-inset-left))`, `padding-right: max(20px, env(safe-area-inset-right))`, `padding-bottom: max(24px, env(safe-area-inset-bottom))` en el footer y el cierre del sandbox.
- **Cero contenido clave oculto:** las 8 fichas, los 8 créditos, las etiquetas de navegación y las respuestas del FAQ se ven en móvil. Solo se ocultan elementos decorativos (numeral fantasma, descriptor de marca) y nunca información necesaria.
- `scroll-margin-top: 112px` en secciones; `100svh` en el sandbox.

---

## 9. Accesibilidad y rendimiento

### 9.1 Foco y contraste

- Foco visible en todos los controles: `outline: 2px solid #00DC82`, `outline-offset: 3px`. Sobre relleno mint, el outline es obsidiana.
- No se elimina `outline` sin reemplazo. No se usan sombras para el foco.
- Contrastes calculados (WCAG 2.1, sRGB):

| Combinación | Ratio | Veredicto |
| --- | --- | --- |
| `#F4F6F8` sobre `#090B10` | 18.17:1 | AA/AAA |
| `#9AA4B2` sobre `#090B10` | 7.80:1 | AA/AAA |
| `#9AA4B2` sobre `#0E1218` | 7.45:1 | AA/AAA |
| `#8A94A3` sobre `#090B10` | 6.42:1 | AA |
| `#647082` sobre `#090B10` | 3.92:1 | Solo decorativo; nunca texto informativo |
| `#00DC82` sobre `#090B10` | 10.83:1 | AA/AAA |
| `#A855F7` sobre `#090B10` | 4.97:1 | AA para texto normal |
| `#F4F6F8` sobre `#0D3B2E` | 11.52:1 | AA/AAA |
| `#A855F7` sobre `#0D3B2E` | 3.16:1 | Prohibido para texto; solo trazo de 1 px |
| `#00DC82` sobre `#0D3B2E` | 6.87:1 | AA/AAA |

**Decisión:** `#647082` se conserva como token de metadatos decorativos (reglas, puntos, numerales `aria-hidden`). El texto esencial de autor/licencia/origen usa `#8A94A3` o `#9AA4B2`. No se usa `#647082` para texto menor de 18.66 px en negrita o 24 px normal.

### 9.2 Semántica y ARIA

- Un solo `<h1>`; cada sección con `<h2>` y `aria-labelledby`; títulos de celda en `<h3>`.
- Navbar: `<header>`, `<nav aria-label>`, `aria-current="location"` en la sección activa.
- Skip link al inicio, visible al foco.
- Métricas en `<dl>`; catálogo en `<ol>` o tabla semántica; pasos en `<ol>`; FAQ con `<h3><button aria-expanded aria-controls>` y panel con `aria-hidden`.
- Siluetas decorativas con `aria-hidden="true"`; siluetas informativas con `role="img"` y nombre accesible.
- Estados de carga/éxito con `aria-live="polite"`; no se anuncia decoración.
- Sandbox: `role="dialog"`, `aria-modal="true"`, foco atrapado, `Esc`, scroll lock, retorno de foco.
- Enlaces externos con `rel="noreferrer"` y el `↗` como `aria-hidden`.
- Ningún `aria-hidden` sobre un elemento enfocable. Ningún `tabindex` positivo.

### 9.3 Atribuciones y licencias

- Las 8 especies, autores, licencias, UUID y URLs de origen se conservan exactamente como en `manifest.ts`.
- La atribución aparece en el índice de SocialProof, en los captions de espécimen y en el footer.
- `CC BY 4.0` exige autor + licencia + origen; los tres están enlazados.
- No se inventan autores, especies, licencias ni coordenadas.

### 9.4 Rendimiento y CLS

- **Cero imágenes raster:** solo SVG (favicon y siluetas). `npm run check:raster` debe pasar.
- **Cero filtros grandes:** el único desenfoque es el haz de `Shine` a 10 px. Se eliminan los `blur` de 150–170 px y los `filter: blur(26px)` de las siluetas.
- **Cero sombras:** no hay `box-shadow`, `drop-shadow` ni `text-shadow` en la landing.
- **Cero dependencias nuevas:** no se añaden librerías, iconos ni fuentes.
- **Fuentes:** Fontsource autoalojado, `font-display: swap`, precarga de los tres variables; métricas de fallback para evitar CLS.
- **CLS de carga 0:** `aspect-ratio` en todas las láminas; wrapper de 56 px y reserva de 144 px en el cierre; sin contenido inyectado que empuje el layout. La apertura del FAQ es un cambio de altura intencional por interacción del usuario; no cuenta como CLS de carga y no debe mover el foco.
- **Consola limpia:** 0 errores y 0 warnings en carga y tras recorrer la página y usar los efectos. Sin recursos 404.
- **Scroll:** sin listeners de `scroll`; IO para estados; CSS timelines para el resto.
- **Pintura:** `will-change` solo en capas que están animando; se retira al terminar. Sin `content-visibility` en secciones con sticky/timeline.

### 9.5 Matriz de pruebas

| Prueba | 1440 × 900 | 390 × 844 | Reduced motion |
| --- | --- | --- | --- |
| Build + lint + raster | Sí | Sí | — |
| Consola limpia | Sí | Sí | Sí |
| `scrollWidth <= innerWidth` | Sí | Sí | Sí |
| Sin `<img>` raster | Sí | Sí | Sí |
| Foco visible en todos los controles | Sí | Sí | Sí |
| Touch targets ≥ 44 px | — | Sí | — |
| Sticky solo en desktop | Sí | No sticky | No sticky |
| Hover solo en puntero fino | Sí | No | — |
| 0 rAF en reposo | Sí | Sí | Sí |
| Sin `opacity: 0` atrapado | Sí | Sí | Sí |
| Morph centrado y reserva 144 | Sí | Sí | Sí |
| Liquid interrumpible | Sí | — | Estado final |
| Atribuciones visibles | Sí | Sí | Sí |

---

## 10. Matriz de propiedad

### 10.1 Propiedad por archivo

| Agente | Archivos de propiedad exclusiva | Alcance permitido | Prohibido |
| --- | --- | --- | --- |
| **02 · type-grid** | `src/styles/typography.css` | Escala fluida, utilidades de medida, splits, `tabular-nums`, reglas de balance/pretty | `tokens.css`, `index.css`, componentes `.tsx`, animaciones |
| **03 · surface-tokens** | `src/styles/tokens.css`, `src/styles/index.css` | Tokens, hairlines, radios, foco, textura (receta), imports de `typography.css`/`motion.css`/`responsive.css`; recetas `.phylopic-tone-*` | `typography.css`, `motion.css`, `responsive.css`, archivos `.tsx` |
| **04 · hero-composer** | `src/sections/HeroSection.tsx`, `src/components/site/Navbar.tsx`, `src/components/site/ScaleBackdrop.tsx`, `src/App.tsx` (solo shell y skip link) | Portada asimétrica, navbar hairline, un solo CTA, enlace de repo, textura de fondo según la receta de 03 | Otras secciones, efectos, animales, estilos globales |
| **05 · narrative-sections** | `SocialProofSection.tsx`, `ProblemSection.tsx`, `BenefitsSection.tsx`, `FaqSection.tsx`, `src/components/ui/SectionHeading.tsx` | Franja/ledger, sticky/lista, bento, acordeón; API de `SectionHeading` | Hero, HowItWorks, FinalCTA, effects, animals, tokens |
| **06 · interaction-lab** | `src/components/effects/*`, `HowItWorksSection.tsx`, `FinalCtaSection.tsx`, `src/components/sandbox/SandboxView.tsx`, `src/components/site/SandboxOverlay.tsx` | Contratos de efectos, índice de pasos, cierre, sandbox, overlay accesible | Otras secciones, animales, tokens, tipografía |
| **07 · specimen-curator** | `src/components/animals/phylopic/*`, `src/components/ui/SpecimenStage.tsx` | Láminas, duotonos, rim, capas, manifest y licencias; API pública de silueta | Secciones, efectos, estilos globales |
| **08 · motion-engineer** | `src/animations/*`, `src/hooks/*`, `src/styles/motion.css` | Curvas, timelines, reveals, reduced motion, 0 rAF; traslado del bloque scroll-craft | Colores, tipografía, media queries de layout, `.tsx` visuales |
| **09 · mobile-craft** | `src/styles/responsive.css` | Ritmo 390, touch, hover gating, sticky, overflow, safe areas | Copy, tokens, animaciones JS, reescritura de secciones |
| **10 · slop-critic** | Solo lectura | `npm run verify`, Playwright, grep, veredicto | Cualquier edición |

**Archivos compartidos y su dueño:** `SectionHeading.tsx` → 05 (06 lo consume sin editar; si el cierre necesita otra jerarquía, compone su propio encabezado). `SpecimenStage.tsx` → 07 (04/05/06 lo consumen). `SandboxOverlay.tsx` → 06. `App.tsx` y `ScaleBackdrop.tsx` → 04 (solo skip link, shell y textura; nadie más los toca). `index.css`, `tokens.css` → 03. Estas asignaciones son la extensión mínima para que cada archivo tenga un dueño único; no añaden funcionalidades.

**Fuera de alcance de las oleadas:** `README.md`, `package.json`, `vite.config.ts`, `.github/workflows/deploy.yml`, `scripts/check-no-raster.mjs` y `index.html` (salvo que 02 necesite añadir un peso de fuente que falte). No se añaden dependencias ni se cambia el pipeline.

### 10.2 Oleadas

| Oleada | Agentes | Foco | Criterio de cierre |
| --- | --- | --- | --- |
| **1 · Fundación** | 03 → 02 | Tokens, imports vacíos, textura (receta), tipografía y retícula | `index.css` importa los 4 archivos; la escala y los splits existen; la base mate y los tokens están definidos (la textura final llega con 04 en la oleada 3) |
| **2 · Componentes base** | 07 + 06 | Especímenes y efectos | Las 8 siluetas se ven como láminas; los 5 efectos respetan sus contratos en reposo/activo |
| **3 · Composición** | 04 + 05 + 06 | Navbar, Hero, SocialProof, Problem, Benefits, FAQ, HowItWorks, FinalCTA y Sandbox | Cada sección tiene su familia de layout; no hay tarjetas iguales; el copy está corregido; 06 monta sus secciones con los efectos ya ajustados |
| **4 · Movimiento y móvil** | 08 + 09 | Scroll, reduced motion, 390 | 0 rAF en reposo; sin overflow; sticky degradado; touch 44 |
| **5 · Auditoría** | 10 | Verificación binaria | `APROBADO` o tickets por agente dueño |

**Regla de conflicto:** si dos agentes necesitan el mismo archivo, escribe primero el dueño; el otro consume o pide una modificación. No se edita un archivo ajeno «de paso». El bloque scroll-craft legacy de `index.css` se conserva hasta la oleada 4: 03 crea el import de `motion.css` y deja el bloque intacto; 08 implementa su versión en `motion.css`; cuando 08 confirma, 03 elimina el bloque legacy de `index.css` en una edición única. Después, 03 no vuelve a tocar `motion.css` y 08 no toca `index.css`.

---

## 11. Criterios de aceptación del crítico

El veredicto es binario: **APROBADO** solo si todas las comprobaciones pasan. Cualquier fallo es **RECHAZADO** con ticket al agente dueño.

### 11.1 Puerta de build y runtime

| ID | Comprobación | Método | Pasa si |
| --- | --- | --- | --- |
| A01 | Build, lint y raster | `npm run verify` | Exit 0; 0 errores; 0 warnings |
| A02 | Cero rásters | `npm run check:raster` + `find public src -iname '*.png' ...` | 0 archivos raster; todo `<img>` es SVG |
| A03 | Consola | Playwright en 1440 y 390 | 0 errores y 0 warnings; 0 recursos 404 |
| A04 | Overflow | `document.documentElement.scrollWidth <= window.innerWidth` | Verdadero en 1440 y 390 |
| A05 | Imágenes | `document.querySelectorAll('img')` | Solo favicon SVG; 0 siluetas en `<img>` |
| A06 | Contenido atrapado | Scroll 0 → 100% y revisar `opacity` | Ningún bloque esencial queda en `opacity: 0` |
| A07 | Reduced motion | Emular `prefers-reduced-motion: reduce` | Todo visible, sin parallax, sin sticky, sin animaciones |
| A08 | 0 rAF en reposo | Instrumentar `requestAnimationFrame` tras 1 s sin interacción | 0 callbacks; GlowBorder solo se activa con puntero |

### 11.2 Puerta de grep

| ID | Patrón | Esperado |
| --- | --- | --- |
| B01 | `animate-pulse` \| `animate-bounce` | 0 |
| B02 | `bg-clip-text` \| `text-transparent` | 0 |
| B03 | `transition-all` | 0 |
| B04 | `grid-cols-3` | 0 en `src/` |
| B05 | `text-[8px]` \| `text-[9px]` \| `text-[10px]` | 0 |
| B06 | `rounded-2xl` \| `rounded-3xl` \| `rounded-lg` \| `rounded-xl` \| `rounded-md` | 0 en la landing; `rounded-sm` (4 px) y `rounded-xs` (2 px) solo según §2.4 |
| B07 | `rounded-full` | Máx. 4 en `src/`, solo Ripple (2), switch del sandbox (2); 0 en etiquetas, chips, CTAs, tarjetas, FAQ, navbar |
| B08 | `shadow-` \| `drop-shadow` \| `text-shadow` | 0 decorativos; `shadow-none` permitido; sin sombras neón |
| B09 | `rgba(0, 220, 130` \| `rgba(168, 85, 247` dentro de `box-shadow`/`drop-shadow` | 0 |
| B10 | `backdrop-blur` | 0 |
| B11 | `blur-[` | Solo `blur-[10px]` del haz de Shine; 0 blurs de 150–170 px |
| B12 | `scale-x-0` | 0; la barra usa `transform: scaleX()` |
| B13 | `addEventListener('scroll'` | 0 |
| B14 | `requestAnimationFrame` | Solo en `GlowBorder.tsx`; ningún otro archivo |
| B15 | `grid-cols-3` / tres tarjetas iguales | 0; ninguna sección narrativa con 3 cajas simétricas |
| B16 | `translate-` / `scale-` en `.phylopic-motion` | 0; el transform de Anime.js no se mezcla con utilidades de Tailwind |
| B17 | `overflow-x: hidden` en `body` | 0; se usa `clip` en el shell |
| B18 | `100vh` | 0; se usa `svh`/`dvh` |
| B19 | `!` en texto visible / emojis | 0; sin signos de admiración ni emojis |
| B20 | Palabras prohibidas (§1.3) | 0 en copy renderizado |

### 11.3 Puerta visual por sección

| Sección | Debe verse | No debe verse |
| --- | --- | --- |
| Navbar | Hairline de 1 px, enlaces sin píldora, activo con subrayado, progreso de 1 px | Blur, sombra, puntos glow, pills, texto < 11 px |
| Hero | Portada asimétrica, H1 masivo, tortuga abierta en espacio negativo, un solo LiquidFill, repo como texto | Badge sobre H1, dos botones, tarjeta con borde, halos, retícula HUD |
| SocialProof | Franja de 4 métricas con reglas verticales, ledger de 8 filas, rail en móvil | 4 tarjetas, 8 cards, badges live, 8 px |
| Problem | Escenario sticky 5/7, 3 filas con reglas de 1 px, GlowBorder fino | 3 tarjetas simétricas, aura violeta permanente, coordenadas falsas |
| Benefits | Bento 4/8 + 5/4/3, lámina integrada, jerarquía desigual | 6 cajas iguales, aura mint, microcopy 8 px |
| HowItWorks | Índice de 3 pasos, numerales grandes, raíl de 1 px, Gekko | Tarjetas con badge circular, flechas decorativas, glow |
| FAQ | Acordeón de líneas horizontales, sin cajas, Testudo en rail | Ítems redondeados, bordes neón, fondos de tarjeta |
| Final | Cierre centrado, un CTA, reserva 144, footer con 8 créditos | Tarjeta redondeada, watermark, sombra, píldoras |
| Sandbox | Banco de pruebas, tablas, effect rack, sin tarjetas | Feria de tarjetas, blur, semáforos, badges brillantes |

### 11.4 Puerta de efectos

| ID | Comprobación | Pasa si |
| --- | --- | --- |
| C01 | LiquidFill interrumpible | Hover in/out a mitad de subida; el nivel continúa desde la altura computada, sin salto |
| C02 | LiquidFill foco | `:focus-visible` llena el tanque; `:focus` de ratón no lo deja pegado |
| C03 | Morph centrado | Centro del botón a ±1 px del centro del wrapper en idle/loading/success |
| C04 | Reserva 144 | El panel de accesos mide 144 px y no desplaza el footer |
| C05 | GlowBorder 0 rAF | Sin rAF en reposo; rAF solo al mover el puntero; retorna al centro |
| C06 | Shine 18% | Haz de 18% (±1%), un barrido, sin bucle en la landing, sin residuo |
| C07 | Ripple exacto | El centro de la onda coincide con el punto de clic (±2 px); nodos eliminados a los 800 ms |
| C08 | Reduced motion | Los 5 efectos quedan en estado final sin animación |

### 11.5 Puerta de accesibilidad y móvil

| ID | Comprobación | Pasa si |
| --- | --- | --- |
| D01 | Touch targets | Todos los controles ≥ 44 × 44 px a 390 |
| D02 | Hover | Todo hover propio dentro de `@media (hover: hover) and (pointer: fine)` |
| D03 | Sticky | `position: sticky` solo ≥ 1024 px |
| D04 | Foco | Foco visible en todos los controles; sin `outline: none` sin reemplazo |
| D05 | Contraste | Texto esencial ≥ 4.5:1; display ≥ 3:1; `#647082` solo decorativo |
| D06 | Semántica | Un `h1`; `aria-labelledby`; FAQ con `aria-expanded`/`controls`; nav con `aria-current` |
| D07 | Sandbox | Foco atrapado, `Esc`, scroll lock, retorno de foco |
| D08 | Atribuciones | 8 especies, 8 autores, licencias y orígenes visibles y enlazados |
| D09 | CLS | Sin CLS al cargar o hacer morph; la apertura del FAQ es intencional y no mueve el foco |
| D10 | Copy | Sin emojis, sin `!`, sin palabras prohibidas, sin «cyber» visible |

### 11.6 Veredicto

- **APROBADO** solo con A01–A08, B01–B20, C01–C08 y D01–D10 en verde.
- **Puntaje Anti-Slop:** 0 hallazgos.
- Cualquier hallazgo se convierte en ticket `[archivo:línea] → [agente dueño 02–09] → [corrección exacta]`.
- El crítico no edita: solo lee, ejecuta `npm run verify`, Playwright y grep. Si genera capturas temporales, las borra antes del veredicto.

---

## 12. Decisiones y tensiones que los implementadores deben resolver

1. **Metadatos vs. contraste:** `#647082` no pasa AA como texto pequeño. Se conserva como token decorativo; el texto esencial usa `#8A94A3`. 03 debe añadir `--color-ink-meta-text` y 09 verificar que no quede texto informativo en `#647082`.
2. **GlowBorder de tarjeta a fila:** 06 cambia la superficie y el aura, pero conserva la API. 05 lo usa solo en Problem, como acento de fila; no debe verse como una caja en reposo.
3. **FAQ sin animación de altura:** la regla de solo compositor choca con el acordeón suave. Se resuelve con apertura instantánea y fade de 160 ms. 05 elimina `grid-template-rows`.
4. **MorphToLoader anima width:** es la única animación de layout permitida. 06 mantiene el wrapper de 56 px y la reserva de 144 px para que el CLS sea 0.
5. **Sangrado del Hero:** la tortuga sangra 64 px en desktop, pero el shell usa `overflow-x: clip`. 04 debe comprobar 1440 y 390; en móvil el sangrado se anula si provoca overflow.
6. **Alias de tokens:** `pure-white` cambia a `#F4F6F8` y `neon-mint`/`ultraviolet` se mantienen como alias. 03 actualiza los valores sin renombrar todas las utilidades de golpe; 04–06 limpian las clases que ya no correspondan.
7. **Archivos compartidos sin dueño en los briefs:** `SpecimenStage`, `SectionHeading`, `SandboxOverlay`, `ScaleBackdrop` y `App.tsx` se asignan en §10.1. Nadie los edita fuera de su dueño.
8. **La textura actual incumple el umbral:** los trazos mint/violeta de `ScaleBackdrop` (0.055/0.032) se sustituyen por una sola tinta al 0.028; los blobs de 150–170 px se eliminan. 04 implementa el archivo con la receta de 03; 03 no toca `.tsx`.
