import { useCallback, useState } from 'react'
import { Navbar } from './components/site/Navbar'
import { SandboxOverlay } from './components/site/SandboxOverlay'
import { ScaleBackdrop } from './components/site/ScaleBackdrop'
import {
  BenefitsSection,
  FaqSection,
  FinalCtaSection,
  HeroSection,
  HowItWorksSection,
  ProblemSection,
  SocialProofSection,
} from './sections'

function App() {
  const [sandboxOpen, setSandboxOpen] = useState(false)
  const openSandbox = useCallback(() => setSandboxOpen(true), [])
  const closeSandbox = useCallback(() => setSandboxOpen(false), [])

  return (
    <div className="relative min-h-svh overflow-x-hidden bg-obsidian text-pure-white">
      <ScaleBackdrop />

      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:absolute focus:top-24 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-neon-mint focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-obsidian max-sm:focus:top-32"
      >
        Saltar al contenido
      </a>

      <div
        inert={sandboxOpen || undefined}
        aria-hidden={sandboxOpen || undefined}
        className="relative z-10"
      >
        <Navbar onOpenSandbox={openSandbox} />

        <main>
          <HeroSection />
          <SocialProofSection />
          <ProblemSection />
          <BenefitsSection />
          <HowItWorksSection />
          <FaqSection />
          <FinalCtaSection />
        </main>
      </div>

      <SandboxOverlay open={sandboxOpen} onClose={closeSandbox} />
    </div>
  )
}

export default App
