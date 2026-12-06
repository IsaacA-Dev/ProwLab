import { effectCatalog } from './components/effects'
import { sectionRegistry } from './sections'

const stack = [
  { name: 'Vite', version: '8.4' },
  { name: 'React', version: '19.3' },
  { name: 'TypeScript', version: '7.0' },
  { name: 'Tailwind CSS', version: '4.3' },
  { name: 'anime.js', version: '5.0' },
] as const

const metrics = [
  { value: '07', label: 'Secciones' },
  { value: '05', label: 'Efectos' },
  { value: '03', label: 'Técnicas SVG' },
  { value: '00', label: 'Rásters' },
] as const

function App() {
  return (
    <div className="relative min-h-svh overflow-hidden bg-ink-950 text-bone-50">
      <div aria-hidden="true" className="blueprint-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-72 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-acid-300/[0.07] blur-[120px]"
      />

      <div className="relative mx-auto flex min-h-svh w-full max-w-[90rem] flex-col px-6 sm:px-10 lg:px-16">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-bone-50/10 py-6">
          <div className="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}favicon.svg`}
              width="36"
              height="36"
              alt=""
              className="size-9 rounded-[10px] ring-1 ring-bone-50/10"
            />
            <div>
              <p className="font-display text-lg font-semibold tracking-tight">ProwLab</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-fog-400">
                Fauna / código / movimiento
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-acid-300/25 bg-acid-300/[0.06] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-acid-300">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-acid-300 shadow-[0_0_12px_#c9f77a]"
            />
            Setup 01 · pendiente de confirmación
          </div>
        </header>

        <main className="flex-1">
          <section
            aria-labelledby="checkpoint-title"
            className="grid gap-12 py-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)] lg:items-start lg:py-20"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-acid-300">
                Arquitectura base / checkpoint
              </p>
              <h1
                id="checkpoint-title"
                className="mt-5 max-w-3xl font-display text-5xl leading-[0.96] font-semibold tracking-[-0.03em] text-balance sm:text-6xl lg:text-7xl"
              >
                Cimientos listos.
                <br />
                <span className="text-acid-300">La fauna, después.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-bone-200 sm:text-lg sm:leading-8">
                ProwLab ya tiene stack, despliegue y fronteras de código. Este paso deja
                deliberadamente vacías las siete secciones: primero acordamos la arquitectura, luego
                construimos el catálogo.
              </p>

              <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-bone-50/10 bg-bone-50/10 sm:grid-cols-4">
                {metrics.map((metric) => (
                  <div key={metric.label} className="bg-ink-950/95 px-4 py-5">
                    <dt className="font-mono text-[8px] uppercase tracking-[0.18em] text-fog-400">
                      {metric.label}
                    </dt>
                    <dd className="mt-2 font-display text-3xl font-semibold tracking-tight">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <aside
              aria-label="Ficha técnica del scaffold"
              className="relative isolate overflow-hidden rounded-3xl border border-bone-50/10 bg-ink-900/85 p-6"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                className="pointer-events-none absolute -top-10 -right-12 size-52 text-acid-300/20"
              >
                <circle cx="100" cy="100" r="72" fill="none" stroke="currentColor" strokeWidth="1" />
                <circle cx="100" cy="100" r="48" fill="none" stroke="currentColor" strokeWidth="1" />
                <path d="M100 8v184M8 100h184" fill="none" stroke="currentColor" strokeWidth="1" />
                <polygon
                  points="100,58 136,78 136,122 100,142 64,122 64,78"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>

              <div className="relative flex items-center justify-between border-b border-bone-50/10 pb-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-fog-400">
                  Ficha técnica
                </p>
                <p className="font-mono text-[9px] text-acid-300">BUILD 001</p>
              </div>

              <ul className="relative mt-2">
                {stack.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-4 border-b border-bone-50/[0.07] py-3 last:border-b-0"
                  >
                    <span className="text-sm text-bone-200">{item.name}</span>
                    <span className="font-mono text-[10px] text-fog-400">{item.version}</span>
                  </li>
                ))}
              </ul>

              <div className="relative mt-6 rounded-2xl border border-dashed border-bone-50/15 bg-ink-950/60 p-4">
                <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-amber-400">
                  Restricción activa
                </p>
                <p className="mt-2 text-xs leading-5 text-bone-200">
                  Cero JPG, PNG o WebP. La fauna se dibuja con{' '}
                  <code className="font-mono text-[10px] text-acid-300">polygon</code>,{' '}
                  <code className="font-mono text-[10px] text-acid-300">path</code> y SVG vectorial
                  de PhyloPic.
                </p>
              </div>
            </aside>
          </section>

          <section aria-labelledby="sections-title" className="border-t border-bone-50/10 py-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-fog-400">
                  Estructura
                </p>
                <h2
                  id="sections-title"
                  className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  Siete secciones, siete placeholders
                </h2>
              </div>
              <p className="max-w-sm font-mono text-[9px] leading-5 uppercase tracking-[0.14em] text-fog-400">
                Sin copy ni UI final. Solo los puntos de montaje.
              </p>
            </div>

            <ol className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-bone-50/10 bg-bone-50/10 sm:grid-cols-2 xl:grid-cols-4">
              {sectionRegistry.map((section, index) => (
                <li
                  key={section.id}
                  className={`group flex min-h-44 flex-col bg-ink-950/95 p-5 transition-colors duration-200 hover:bg-ink-900 ${
                    index === sectionRegistry.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-acid-300">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="rounded-full border border-bone-50/10 px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.16em] text-fog-400">
                      Placeholder
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-xl font-medium tracking-tight">
                    {section.label}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-fog-400">{section.purpose}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="effects-title" className="border-t border-bone-50/10 py-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-fog-400">
                  Micro-interacciones
                </p>
                <h2
                  id="effects-title"
                  className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  Cinco efectos reservados
                </h2>
              </div>
              <p className="max-w-sm font-mono text-[9px] leading-5 uppercase tracking-[0.14em] text-fog-400">
                API preparada · implementación pendiente
              </p>
            </div>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {effectCatalog.map((effect) => (
                <li
                  key={effect.id}
                  className="rounded-2xl border border-bone-50/10 bg-ink-900/55 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-medium tracking-tight">
                      {effect.name}
                    </span>
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-amber-400" />
                  </div>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-fog-400">
                    <span>{effect.file}</span>
                    <span className="text-amber-400">{effect.status}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="next-title" className="pb-16 pt-4">
            <div className="relative overflow-hidden rounded-3xl border border-acid-300/20 bg-acid-300/[0.05] px-6 py-8 sm:px-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-16 size-64 rounded-full bg-acid-300/10 blur-3xl"
              />
              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-acid-300">
                    Siguiente hito · paso 02
                  </p>
                  <h2
                    id="next-title"
                    className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
                  >
                    Esperando tu confirmación.
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-bone-200">
                    No se ha construido ningún contenido de landing ni animación final. Al aprobar
                    esta base, el siguiente paso es el sistema de animales SVG y los cinco efectos
                    experimentales.
                  </p>
                </div>
                <p className="shrink-0 rounded-full border border-acid-300/25 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-acid-300">
                  Animales + efectos
                </p>
              </div>
            </div>
          </section>
        </main>

        <footer className="flex flex-col justify-between gap-3 border-t border-bone-50/10 py-6 font-mono text-[8px] uppercase tracking-[0.18em] text-fog-400 sm:flex-row">
          <p>ProwLab · scaffold checkpoint</p>
          <p>100% SVG · TypeScript · anime.js</p>
        </footer>
      </div>
    </div>
  )
}

export default App
