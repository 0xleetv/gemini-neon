import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Copy, Check, Shuffle } from 'lucide-react'
import SpotlightCard from './SpotlightCard'
import { SPECTRUM_LIST } from '../data/spectrums'

const PHRASES = [
  'TWIN CHROMATIC FLUX',
  'ZERO LATENCY MOTION',
  'KINETIC LIGHT ENGINE',
  'GEMINI NEON STUDIO',
]
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789✦◆◈'

export default function BentoShowcase({ spectrum, spectrumId, onSelectSpectrum }) {
  // Spring Impulse Launcher state
  const [stiffness, setStiffness] = useState(280)
  const [damping, setDamping] = useState(12)
  const [atRight, setAtRight] = useState(false)

  // Kinetic Scrambler state
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [displayText, setDisplayText] = useState(PHRASES[0])

  // Copy tokens confirmation
  const [copied, setCopied] = useState(false)

  const triggerScramble = () => {
    const nextIdx = (phraseIdx + 1) % PHRASES.length
    setPhraseIdx(nextIdx)
    const target = PHRASES[nextIdx]
    let frame = 0
    const interval = setInterval(() => {
      frame += 1
      const output = target
        .split('')
        .map((char, i) => {
          if (char === ' ') return ' '
          if (i < frame / 2) return char
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        })
        .join('')
      setDisplayText(output)
      if (frame >= target.length * 2 + 2) {
        clearInterval(interval)
        setDisplayText(target)
      }
    }, 28)
  }

  const copyTokens = async () => {
    const css = `:root {\n  --neon-a: ${spectrum.a};\n  --neon-b: ${spectrum.b};\n  --neon-c: ${spectrum.c};\n}`
    try {
      await navigator.clipboard.writeText(css)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }

  return (
    <section id="matrix" className="relative z-10 px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.2em]">
            <span
              className="rounded border border-white/15 bg-white/5 px-2 py-0.5"
              style={{ color: 'var(--neon-a)' }}
            >
              03
            </span>
            <span className="text-slate-400">KINETIC BENTO MATRIX</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Tactile micro-instruments.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: Spring Impulse Track */}
          <SpotlightCard accent="a" className="p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-mono-tech text-[11px] tracking-[0.18em] text-slate-400">
                  SPRING IMPULSE PAD
                </div>
                <h3 className="mt-1 text-xl font-bold text-white">Live Overshoot Tuner</h3>
              </div>
              <button
                type="button"
                data-interactive="true"
                onClick={() => setAtRight((v) => !v)}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 font-mono-tech text-xs font-semibold text-white transition-all hover:bg-white/20 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" style={{ color: 'var(--neon-a)' }} />
                FIRE IMPULSE
              </button>
            </div>

            {/* Track */}
            <div
              data-interactive="true"
              onClick={() => setAtRight((v) => !v)}
              className="relative my-7 flex h-20 cursor-pointer items-center rounded-2xl border border-white/10 bg-black/50 px-5"
            >
              <div
                aria-hidden="true"
                className="h-[2px] w-full rounded-full opacity-35"
                style={{ background: 'linear-gradient(90deg, var(--neon-a), var(--neon-b))' }}
              />
              <motion.div
                animate={{ left: atRight ? 'calc(100% - 56px)' : '16px' }}
                transition={{ type: 'spring', stiffness, damping, mass: 0.9 }}
                className="absolute h-10 w-10 rounded-full"
                style={{
                  background: 'linear-gradient(135deg, var(--neon-a), var(--neon-b))',
                  boxShadow:
                    '0 0 28px rgba(var(--neon-a-rgb), 0.75), 0 0 50px rgba(var(--neon-b-rgb), 0.4)',
                }}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 font-mono-tech text-xs">
              <div>
                <div className="mb-1.5 flex justify-between">
                  <span className="text-slate-400">STIFFNESS</span>
                  <span style={{ color: 'var(--neon-a)' }}>{stiffness}</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="600"
                  value={stiffness}
                  onChange={(e) => setStiffness(Number(e.target.value))}
                  className="neon-slider"
                />
              </div>
              <div>
                <div className="mb-1.5 flex justify-between">
                  <span className="text-slate-400">DAMPING</span>
                  <span style={{ color: 'var(--neon-b)' }}>{damping}</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="35"
                  value={damping}
                  onChange={(e) => setDamping(Number(e.target.value))}
                  className="neon-slider"
                />
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: Kinetic Glyph Scrambler */}
          <SpotlightCard accent="b" className="flex flex-col justify-between p-7 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[11px] tracking-[0.18em] text-slate-400">
                TYPOGRAPHY DECODER
              </span>
              <button
                type="button"
                data-interactive="true"
                onClick={triggerScramble}
                className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono-tech text-[11px] text-slate-200 transition-colors hover:bg-white/15 cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5" style={{ color: 'var(--neon-b)' }} />
                SCRAMBLE
              </button>
            </div>

            <button
              type="button"
              data-interactive="true"
              onClick={triggerScramble}
              className="my-8 text-left cursor-pointer"
            >
              <div className="font-mono-tech text-2xl font-bold tracking-tight text-neon-gradient sm:text-3xl">
                {displayText}
              </div>
              <p className="mt-2 text-xs text-slate-400">
                Click text to cycle randomized glyph lock-in.
              </p>
            </button>

            <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono-tech text-[11px] text-slate-400">
              <span>FRAME INTERVAL</span>
              <span className="text-slate-200">28 ms / STEP</span>
            </div>
          </SpotlightCard>

          {/* Card 3: Full-width Spectrum Mixer & Token Exporter */}
          <SpotlightCard accent="c" className="p-7 lg:col-span-12">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <div className="font-mono-tech text-[11px] tracking-[0.18em] text-slate-400">
                  LIVE CHROMATIC ENGINE
                </div>
                <h3 className="mt-1 text-xl font-bold text-white">
                  Hot-swap twin neon presets across the entire canvas
                </h3>
              </div>

              <button
                type="button"
                data-interactive="true"
                onClick={copyTokens}
                className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 font-mono-tech text-xs text-slate-100 transition-colors hover:bg-white/15 cursor-pointer md:self-auto"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    COPIED CSS TOKENS
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" style={{ color: 'var(--neon-a)' }} />
                    COPY CSS VARIABLES
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {SPECTRUM_LIST.map((item) => {
                const active = item.id === spectrumId
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    data-interactive="true"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSelectSpectrum(item.id)}
                    className={`flex items-center justify-between rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-white/40 bg-white/[0.09]'
                        : 'border-white/10 bg-black/35 hover:border-white/25'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-semibold text-white">{item.name}</div>
                      <div className="mt-0.5 font-mono-tech text-[10px] tracking-widest text-slate-400">
                        {item.tag}
                      </div>
                    </div>
                    <div className="flex items-center -space-x-1.5">
                      <span
                        className="h-6 w-6 rounded-full border border-black"
                        style={{ background: item.a, boxShadow: `0 0 12px ${item.a}` }}
                      />
                      <span
                        className="h-6 w-6 rounded-full border border-black"
                        style={{ background: item.b, boxShadow: `0 0 12px ${item.b}` }}
                      />
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  )
}
