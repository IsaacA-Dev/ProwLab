import { useCallback, useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from './animations'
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

const OVERLAY_EXIT_MS = 160

function App() {
  const [sandboxOpen, setSandboxOpen] = useState(false)
  const [sandboxMounted, setSandboxMounted] = useState(false)
  const closeTimer = useRef(0)

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current)
    }
  }, [])

  const openSandbox = useCallback(() => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = 0
    }
    setSandboxMounted(true)
    setSandboxOpen(true)
  }, [])

  const closeSandbox = useCallback(() => {
    setSandboxOpen(false)
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(
      () => {
        setSandboxMounted(false)
        closeTimer.current = 0
      },
      prefersReducedMotion() ? 0 : OVERLAY_EXIT_MS,
    )
  }, [])

  return (
    <div className="relative min-h-svh overflow-x-clip bg-obsidian text-pure-white">
      <ScaleBackdrop />

      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[120] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-[2px] focus:bg-mint focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:text-obsidian focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-obsidian"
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

      <SandboxOverlay
        open={sandboxOpen}
        mounted={sandboxMounted}
        onClose={closeSandbox}
      />
    </div>
  )
}

export default App
