import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { SPECTRUMS } from './data/spectrums'
import NeonFieldCanvas from './components/NeonFieldCanvas'
import NeonCursor from './components/NeonCursor'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import VelocityMarquee from './components/VelocityMarquee'
import MotionLab from './components/MotionLab'
import ChoreographySection from './components/ChoreographySection'
import BentoShowcase from './components/BentoShowcase'
import PortalFooter from './components/PortalFooter'

export default function App() {
  const [spectrumId, setSpectrumId] = useState('gemini')
  const [hyperdrive, setHyperdrive] = useState(false)
  const [burstSignal, setBurstSignal] = useState(0)

  const spectrum = SPECTRUMS[spectrumId] || SPECTRUMS.gemini

  // Cascade live twin-neon tokens to root CSS variables
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--neon-a', spectrum.a)
    root.style.setProperty('--neon-b', spectrum.b)
    root.style.setProperty('--neon-c', spectrum.c)
    root.style.setProperty('--neon-a-rgb', spectrum.aRgb.join(', '))
    root.style.setProperty('--neon-b-rgb', spectrum.bRgb.join(', '))
    root.style.setProperty('--neon-c-rgb', spectrum.cRgb.join(', '))
  }, [spectrum])

  const triggerBurst = () => setBurstSignal((n) => n + 1)

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#04050a] text-slate-100">
        {/* Reactive Twin-Spectrum Particle & Shockwave Canvas */}
        <NeonFieldCanvas
          spectrum={spectrum}
          hyperdrive={hyperdrive}
          burstSignal={burstSignal}
        />

        {/* Subtle cyber coordinate grid overlay */}
        <div
          aria-hidden="true"
          className="neon-grid-overlay pointer-events-none fixed inset-0 z-[1]"
        />

        {/* Custom Spring Neon Cursor (desktop fine pointer only) */}
        <NeonCursor />

        {/* Floating Masthead with Scroll Beam & Live Spectrum Switcher */}
        <Navbar
          spectrumId={spectrumId}
          onSelectSpectrum={setSpectrumId}
          hyperdrive={hyperdrive}
          onToggleHyperdrive={() => setHyperdrive((h) => !h)}
        />

        {/* Main Scroll Showcase */}
        <main className="relative z-10">
          <HeroSection
            spectrum={spectrum}
            hyperdrive={hyperdrive}
            onTriggerBurst={triggerBurst}
          />
          <VelocityMarquee hyperdrive={hyperdrive} />
          <MotionLab spectrum={spectrum} />
          <ChoreographySection />
          <BentoShowcase
            spectrum={spectrum}
            spectrumId={spectrumId}
            onSelectSpectrum={setSpectrumId}
          />
        </main>

        <PortalFooter
          hyperdrive={hyperdrive}
          onToggleHyperdrive={() => setHyperdrive((h) => !h)}
          onTriggerBurst={triggerBurst}
        />
      </div>
    </MotionConfig>
  )
}
