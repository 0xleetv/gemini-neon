import { motion, useScroll, useSpring } from 'framer-motion'
import { Sparkles, Zap } from 'lucide-react'
import { SPECTRUM_LIST } from '../data/spectrums'

export default function Navbar({
  spectrumId,
  onSelectSpectrum,
  hyperdrive,
  onToggleHyperdrive,
}) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Scroll-linked twin-neon beam */}
      <motion.div
        aria-hidden="true"
        className="h-[2px] origin-left"
        style={{
          scaleX,
          background: 'linear-gradient(90deg, var(--neon-a), var(--neon-c), var(--neon-b))',
          boxShadow: '0 0 14px rgba(var(--neon-a-rgb), 0.85)',
        }}
      />

      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6">
        <nav className="glass-panel flex items-center justify-between gap-3 rounded-full px-4 py-2.5 sm:px-6">
          {/* Brand */}
          <a
            href="#top"
            data-interactive="true"
            className="flex items-center gap-2.5 text-sm font-bold tracking-[0.22em] text-white"
          >
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full"
              style={{
                background: 'linear-gradient(135deg, var(--neon-a), var(--neon-b))',
                boxShadow: '0 0 16px rgba(var(--neon-a-rgb), 0.55)',
              }}
            >
              <Sparkles className="h-3.5 w-3.5 text-slate-950" />
            </span>
            <span>GEMINI NEON</span>
          </a>

          {/* Navigation links */}
          <div className="hidden items-center gap-6 text-xs font-medium tracking-[0.14em] text-slate-300 md:flex">
            <a href="#lab" data-interactive="true" className="transition-colors hover:text-white">
              MOTION LAB
            </a>
            <a href="#choreography" data-interactive="true" className="transition-colors hover:text-white">
              CHOREOGRAPHY
            </a>
            <a href="#matrix" data-interactive="true" className="transition-colors hover:text-white">
              KINETIC MATRIX
            </a>
          </div>

          {/* Spectrum switcher & Hyperdrive toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 p-1">
              {SPECTRUM_LIST.map((item) => {
                const active = item.id === spectrumId
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-interactive="true"
                    onClick={() => onSelectSpectrum(item.id)}
                    title={`Switch spectrum: ${item.name}`}
                    aria-label={`Switch spectrum to ${item.name}`}
                    className="relative flex h-6 w-6 items-center justify-center rounded-full cursor-pointer transition-transform hover:scale-110"
                  >
                    {active && (
                      <motion.span
                        layoutId="spectrum-ring"
                        className="absolute inset-0 rounded-full border border-white/90"
                        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                      />
                    )}
                    <span
                      className="h-3.5 w-3.5 rounded-full"
                      style={{
                        background: `linear-gradient(135deg, ${item.a}, ${item.b})`,
                        boxShadow: active ? `0 0 12px ${item.a}` : 'none',
                      }}
                    />
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              data-interactive="true"
              onClick={onToggleHyperdrive}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono-tech text-[11px] font-semibold tracking-wider transition-all cursor-pointer ${
                hyperdrive
                  ? 'border-white/40 bg-white/15 text-white shadow-[0_0_20px_rgba(var(--neon-b-rgb),0.45)]'
                  : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              <Zap
                className="h-3.5 w-3.5"
                style={{ color: hyperdrive ? 'var(--neon-b)' : 'var(--neon-a)' }}
              />
              <span className="hidden sm:inline">{hyperdrive ? 'HYPER ON' : 'HYPER'}</span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
