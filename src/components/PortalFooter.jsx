import { motion } from 'framer-motion'
import { Zap, Sparkles, ArrowUp } from 'lucide-react'
import MagneticButton from './MagneticButton'

export default function PortalFooter({ hyperdrive, onToggleHyperdrive, onTriggerBurst }) {
  return (
    <footer className="relative z-10 px-4 pb-16 pt-12 sm:px-6 lg:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="glass-panel relative overflow-hidden rounded-[2.25rem] px-6 py-16 text-center sm:px-12 sm:py-20">
          {/* Luminous portal rings */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, ease: 'linear', duration: hyperdrive ? 10 : 28 }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed opacity-25"
            style={{ borderColor: 'var(--neon-a)' }}
          />
          <motion.div
            aria-hidden="true"
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, ease: 'linear', duration: hyperdrive ? 8 : 20 }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border opacity-20"
            style={{ borderColor: 'var(--neon-b)' }}
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 font-mono-tech text-[11px] tracking-[0.2em] text-slate-300">
              <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--neon-a)' }} />
              GEMINI NEON · INTERACTIVE SHOWCASE
            </div>
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Push the field into <span className="text-neon-gradient">hyperdrive.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
              Accelerate particle dynamics, amplify orbital velocities, or fire a full-viewport chromatic shockwave.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton onClick={onToggleHyperdrive}>
                <Zap className="h-4 w-4" />
                <span>{hyperdrive ? 'Disable Hyperdrive' : 'Engage Hyperdrive'}</span>
              </MagneticButton>
              <MagneticButton variant="secondary" onClick={onTriggerBurst}>
                <Sparkles className="h-4 w-4" style={{ color: 'var(--neon-b)' }} />
                <span>Detonate Shockwave</span>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 px-2 font-mono-tech text-xs text-slate-400">
          <span>0xleetv · GEMINI NEON</span>
          <button
            type="button"
            data-interactive="true"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3.5 w-3.5" style={{ color: 'var(--neon-a)' }} />
          </button>
        </div>
      </div>
    </footer>
  )
}
