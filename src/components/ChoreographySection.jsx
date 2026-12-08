import { useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { Cpu, Compass, Waves, Sparkles, X, ArrowUpRight } from 'lucide-react'
import SpotlightCard from './SpotlightCard'

const PILLARS = [
  {
    id: 'springs',
    num: '01',
    title: 'Spring Physics',
    subtitle: 'DAMPED KINETICS',
    icon: Cpu,
    accent: 'a',
    summary:
      'Every drag, magnetic pull, and layout morph resolves via real spring integration instead of rigid linear eases.',
    details:
      'Continuous pointer velocity feeds directly into Framer Motion spring solvers, ensuring interruptions mid-flight remain fluid with zero snapping artifacts.',
    snippet: 'transition={{ type: "spring", stiffness: 320, damping: 22, mass: 0.5 }}',
  },
  {
    id: 'scroll',
    num: '02',
    title: 'Scroll Choreography',
    subtitle: 'TIMELINE COUPLED',
    icon: Compass,
    accent: 'b',
    summary:
      'Viewport scroll position drives parallax elevation, velocity-reactive marquees, and twin-orb field drift.',
    details:
      'Scroll offsets map straight to GPU-composited transforms and opacity channels without forcing layout reflows across mobile or desktop viewports.',
    snippet: 'const y = useTransform(scrollYProgress, [0, 1], [60, -60])',
  },
  {
    id: 'canvas',
    num: '03',
    title: 'Reactive Fields',
    subtitle: '60FPS CANVAS ENGINE',
    icon: Waves,
    accent: 'c',
    summary:
      'Counter-polarized particles swirl around your cursor and scatter radially whenever plasma shockwaves fire.',
    details:
      'Retina-scaled DPR canvas rendering combines additive chromatic filaments, gentle velocity damping, and automatic reduced-motion throttling.',
    snippet: 'ctx.strokeStyle = `rgba(${rgb.join(",")}, ${alpha})`',
  },
  {
    id: 'optics',
    num: '04',
    title: 'Chromatic Optics',
    subtitle: 'TWIN-SPECTRUM TOKENS',
    icon: Sparkles,
    accent: 'a',
    summary:
      'Dual-polarity CSS custom properties cascade live across glass refraction, spotlight borders, and canvas shaders.',
    details:
      'Switching presets updates every neon hairline, radial specular flare, and orbital glow instantaneously with zero page reload.',
    snippet: 'document.documentElement.style.setProperty("--neon-a", spectrum.a)',
  },
]

export default function ChoreographySection() {
  const sectionRef = useRef(null)
  const [selected, setSelected] = useState(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const leftColY = useTransform(scrollYProgress, [0, 1], [48, -48])
  const rightColY = useTransform(scrollYProgress, [0, 1], [-32, 54])

  return (
    <section
      id="choreography"
      ref={sectionRef}
      className="relative z-10 px-4 py-24 sm:px-6 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.2em]">
            <span
              className="rounded border border-white/15 bg-white/5 px-2 py-0.5"
              style={{ color: 'var(--neon-b)' }}
            >
              02
            </span>
            <span className="text-slate-400">MOTION ARCHITECTURE</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Scroll-coupled depth.
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Counter-scrolling parallax columns respond to viewport momentum. Click any pillar to expand its live motion specification.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left column moves upward on scroll */}
          <motion.div style={{ y: leftColY }} className="space-y-6">
            {PILLARS.filter((_, i) => i % 2 === 0).map((item) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.id}
                  layoutId={`pillar-${item.id}`}
                  data-interactive="true"
                  onClick={() => setSelected(item)}
                  whileHover={{ y: -4 }}
                  className="cursor-pointer"
                >
                  <SpotlightCard accent={item.accent} className="p-7 sm:p-8">
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04]"
                          style={{
                            color: item.accent === 'b' ? 'var(--neon-b)' : item.accent === 'c' ? 'var(--neon-c)' : 'var(--neon-a)',
                          }}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="font-mono-tech text-[11px] tracking-[0.18em] text-slate-400">
                          {item.num} · {item.subtitle}
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.summary}</p>
                  </SpotlightCard>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Right column counter-drifts on scroll */}
          <motion.div style={{ y: rightColY }} className="space-y-6 md:mt-14">
            {PILLARS.filter((_, i) => i % 2 === 1).map((item) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.id}
                  layoutId={`pillar-${item.id}`}
                  data-interactive="true"
                  onClick={() => setSelected(item)}
                  whileHover={{ y: -4 }}
                  className="cursor-pointer"
                >
                  <SpotlightCard accent={item.accent} className="p-7 sm:p-8">
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04]"
                          style={{
                            color: item.accent === 'b' ? 'var(--neon-b)' : item.accent === 'c' ? 'var(--neon-c)' : 'var(--neon-a)',
                          }}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="font-mono-tech text-[11px] tracking-[0.18em] text-slate-400">
                          {item.num} · {item.subtitle}
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.summary}</p>
                  </SpotlightCard>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>

      {/* Shared-element layoutId Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              layoutId={`pillar-${selected.id}`}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-lg rounded-3xl p-7 sm:p-9"
            >
              <button
                type="button"
                data-interactive="true"
                onClick={() => setSelected(null)}
                aria-label="Close detail"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="font-mono-tech text-xs tracking-[0.2em]" style={{ color: 'var(--neon-a)' }}>
                {selected.num} · {selected.subtitle}
              </div>
              <h3 className="mt-2 text-3xl font-bold text-white">{selected.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{selected.details}</p>

              <div className="mt-6 rounded-2xl border border-white/10 bg-black/60 p-4 font-mono-tech text-xs text-cyan-200 overflow-x-auto">
                <code>{selected.snippet}</code>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
