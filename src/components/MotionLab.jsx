import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { Grid3X3, Move, Layers, Activity, RotateCcw } from 'lucide-react'
import SpotlightCard from './SpotlightCard'

const TABS = [
  { id: 'grid', label: 'Spring Grid', icon: Grid3X3 },
  { id: 'tether', label: 'Elastic Tether', icon: Move },
  { id: 'prism', label: '3D Prism Deck', icon: Layers },
  { id: 'waves', label: 'Harmonic Synth', icon: Activity },
]

/* --- EXPERIMENT 1: SPRING WAVE GRID --- */
function SpringWaveGrid() {
  const cols = 6
  const total = 36
  const [pulseOrigin, setPulseOrigin] = useState({ idx: 14, seq: 0 })

  const triggerRipple = (idx) => {
    setPulseOrigin((prev) => ({ idx, seq: prev.seq + 1 }))
  }

  const originRow = Math.floor(pulseOrigin.idx / cols)
  const originCol = pulseOrigin.idx % cols

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex w-full flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-300">
          Hover tiles for local elevation. <span className="text-white font-medium">Click any tile</span> to launch a spring-delayed neon shockwave across the matrix.
        </p>
        <span className="font-mono-tech text-xs text-slate-400">
          PULSE #{pulseOrigin.seq} · ORIGIN [{originRow},{originCol}]
        </span>
      </div>

      <div className="grid w-full max-w-xl grid-cols-6 gap-2.5 sm:gap-3.5">
        {Array.from({ length: total }, (_, idx) => {
          const r = Math.floor(idx / cols)
          const c = idx % cols
          const dist = Math.hypot(r - originRow, c - originCol)
          const isA = (r + c) % 2 === 0

          return (
            <motion.button
              key={`${idx}-${pulseOrigin.seq}`}
              type="button"
              data-interactive="true"
              onClick={() => triggerRipple(idx)}
              initial={{ scale: 1 }}
              animate={
                pulseOrigin.seq > 0
                  ? {
                      scale: [1, 1.22, 0.92, 1],
                      rotate: [0, isA ? 8 : -8, 0],
                      borderColor: [
                        'rgba(255,255,255,0.1)',
                        isA ? 'var(--neon-a)' : 'var(--neon-b)',
                        'rgba(255,255,255,0.1)',
                      ],
                    }
                  : {}
              }
              transition={{
                duration: 0.65,
                delay: dist * 0.055,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{
                scale: 1.14,
                y: -4,
                boxShadow: isA
                  ? '0 0 24px rgba(var(--neon-a-rgb), 0.55)'
                  : '0 0 24px rgba(var(--neon-b-rgb), 0.55)',
              }}
              whileTap={{ scale: 0.9 }}
              className="aspect-square rounded-2xl border border-white/10 bg-white/[0.04] cursor-pointer flex items-center justify-center relative overflow-hidden"
            >
              <span
                className="h-2 w-2 rounded-full opacity-80"
                style={{
                  background: isA ? 'var(--neon-a)' : 'var(--neon-b)',
                  boxShadow: isA ? '0 0 10px var(--neon-a)' : '0 0 10px var(--neon-b)',
                }}
              />
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

/* --- EXPERIMENT 2: ELASTIC TETHER CONSTELLATION --- */
const SATELLITES = [
  { id: 'ALPHA', baseX: -125, baseY: -72, polarity: 'a' },
  { id: 'BETA', baseX: 125, baseY: -64, polarity: 'b' },
  { id: 'GAMMA', baseX: -110, baseY: 82, polarity: 'b' },
  { id: 'DELTA', baseX: 118, baseY: 76, polarity: 'a' },
]

function ElasticTetherLab() {
  const [stiffness, setStiffness] = useState(260)
  const [damping, setDamping] = useState(14)
  const [positions, setPositions] = useState(() =>
    SATELLITES.map((s) => ({ x: s.baseX, y: s.baseY }))
  )

  const updatePos = (idx, x, y) => {
    setPositions((prev) => {
      const next = [...prev]
      next[idx] = { x, y }
      return next
    })
  }

  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4 space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Elastic Spring Satellites</h3>
          <p className="mt-1.5 text-sm text-slate-300">
            Grab any glowing node and sling it across the arena. Adjust spring stiffness and damping live to feel how elastic recoil changes.
          </p>
        </div>

        <div className="space-y-4 rounded-2xl border border-white/10 bg-black/40 p-4 font-mono-tech text-xs">
          <div>
            <div className="mb-2 flex justify-between">
              <span className="text-slate-400">STIFFNESS</span>
              <span style={{ color: 'var(--neon-a)' }}>{stiffness}</span>
            </div>
            <input
              type="range"
              min="80"
              max="600"
              value={stiffness}
              onChange={(e) => setStiffness(Number(e.target.value))}
              className="neon-slider"
            />
          </div>
          <div>
            <div className="mb-2 flex justify-between">
              <span className="text-slate-400">DAMPING</span>
              <span style={{ color: 'var(--neon-b)' }}>{damping}</span>
            </div>
            <input
              type="range"
              min="4"
              max="40"
              value={damping}
              onChange={(e) => setDamping(Number(e.target.value))}
              className="neon-slider"
            />
          </div>
        </div>
      </div>

      {/* Arena */}
      <div className="relative flex h-[340px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-black/50 lg:col-span-8">
        <div className="neon-grid-overlay pointer-events-none absolute inset-0" />

        {/* Live SVG laser filaments */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="-260 -170 520 340">
          {positions.map((pos, idx) => {
            const sat = SATELLITES[idx]
            const strokeColor = sat.polarity === 'a' ? 'var(--neon-a)' : 'var(--neon-b)'
            return (
              <line
                key={sat.id}
                x1="0"
                y1="0"
                x2={pos.x}
                y2={pos.y}
                stroke={strokeColor}
                strokeWidth="2"
                strokeOpacity="0.65"
                strokeDasharray="4 4"
              />
            )
          })}
        </svg>

        {/* Center anchor */}
        <div
          className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-slate-950 font-mono-tech text-[10px] font-bold tracking-widest text-white"
          style={{
            boxShadow:
              '0 0 32px rgba(var(--neon-a-rgb), 0.45), inset 0 0 18px rgba(var(--neon-b-rgb), 0.35)',
          }}
        >
          CORE
        </div>

        {/* Draggable nodes */}
        {SATELLITES.map((sat, idx) => {
          const isA = sat.polarity === 'a'
          return (
            <motion.div
              key={`${sat.id}-${stiffness}-${damping}`}
              data-interactive="true"
              drag
              dragSnapToOrigin
              dragElastic={0.7}
              dragTransition={{ bounceStiffness: stiffness, bounceDamping: damping }}
              onDrag={(_, info) => {
                updatePos(idx, sat.baseX + info.offset.x, sat.baseY + info.offset.y)
              }}
              onDragEnd={() => {
                updatePos(idx, sat.baseX, sat.baseY)
              }}
              whileHover={{ scale: 1.15 }}
              whileDrag={{ scale: 1.22 }}
              style={{
                left: `calc(50% + ${sat.baseX}px - 28px)`,
                top: `calc(50% + ${sat.baseY}px - 28px)`,
                borderColor: isA ? 'var(--neon-a)' : 'var(--neon-b)',
                boxShadow: isA
                  ? '0 0 24px rgba(var(--neon-a-rgb), 0.5)'
                  : '0 0 24px rgba(var(--neon-b-rgb), 0.5)',
              }}
              className="absolute z-20 flex h-14 w-14 cursor-grab items-center justify-center rounded-2xl border bg-slate-950/90 font-mono-tech text-[10px] font-bold tracking-wider text-white active:cursor-grabbing select-none"
            >
              {sat.id}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

/* --- EXPERIMENT 3: 3D PRISM DECK --- */
const PRISM_CARDS = [
  {
    code: '01',
    title: 'Magnetic Pull',
    metric: 'k = 320 · ζ = 20',
    desc: 'Pointer vectors translate smoothly into damped spring attraction around the resting centroid.',
    backSpec: 'useMotionValue + useSpring(320, 20)',
    accent: 'a',
  },
  {
    code: '02',
    title: 'Specular Glare',
    metric: '1200px Perspective',
    desc: 'Dual-axis tilt rotates Z-layered glass planes while a radial specular highlight tracks your cursor.',
    backSpec: 'rotateX[-16..16deg] · rotateY[-16..16deg]',
    accent: 'b',
  },
  {
    code: '03',
    title: 'Twin Polarity',
    metric: 'Dual Chromatic Lock',
    desc: 'Every interactive element harmonizes across two live CSS custom properties updated globally.',
    backSpec: 'var(--neon-a) × var(--neon-b)',
    accent: 'c',
  },
]

function TiltDeckCard({ card }) {
  const [flipped, setFlipped] = useState(false)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 260, damping: 24 })
  const sry = useSpring(ry, { stiffness: 260, damping: 24 })

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width - 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5
    rx.set(-ny * 22)
    ry.set(nx * 22)
  }

  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  const colorVar = card.accent === 'b' ? 'var(--neon-b)' : card.accent === 'c' ? 'var(--neon-c)' : 'var(--neon-a)'

  return (
    <div style={{ perspective: 1100 }}>
      <motion.div
        data-interactive="true"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={() => setFlipped((f) => !f)}
        style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}
        className="h-64 cursor-pointer select-none"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 22 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="glass-panel relative h-full w-full rounded-3xl p-6"
        >
          {/* Front */}
          <div
            className="flex h-full flex-col justify-between"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="flex items-center justify-between font-mono-tech text-xs">
              <span
                className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-bold"
                style={{ color: colorVar }}
              >
                {card.code}
              </span>
              <span className="text-slate-400">CLICK TO FLIP</span>
            </div>
            <div>
              <h4 className="text-xl font-bold text-white">{card.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{card.desc}</p>
            </div>
            <div className="font-mono-tech text-xs" style={{ color: colorVar }}>
              {card.metric}
            </div>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 flex flex-col justify-between rounded-3xl p-6"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              background: 'linear-gradient(145deg, rgba(16, 22, 38, 0.96), rgba(6, 8, 16, 0.96))',
            }}
          >
            <div className="flex items-center justify-between font-mono-tech text-xs text-slate-400">
              <span>ENGINE SPEC</span>
              <RotateCcw className="h-3.5 w-3.5" style={{ color: colorVar }} />
            </div>
            <div className="rounded-xl border border-white/10 bg-black/50 p-3.5 font-mono-tech text-xs leading-relaxed text-slate-200">
              {card.backSpec}
            </div>
            <span className="font-mono-tech text-[11px] uppercase tracking-widest" style={{ color: colorVar }}>
              Hardware Accelerated
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

function PrismDeckLab() {
  return (
    <div className="space-y-5">
      <p className="text-sm text-slate-300">
        Move your cursor over any card for 3D perspective tilt. <span className="font-medium text-white">Click a card</span> to flip it and inspect its motion rig.
      </p>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {PRISM_CARDS.map((card) => (
          <TiltDeckCard key={card.code} card={card} />
        ))}
      </div>
    </div>
  )
}

/* --- EXPERIMENT 4: HARMONIC WAVE SYNTHESIZER --- */
function HarmonicWaveSynth({ spectrum }) {
  const canvasRef = useRef(null)
  const [freq, setFreq] = useState(2.6)
  const [amp, setAmp] = useState(52)
  const [split, setSplit] = useState(0.85)
  const paramsRef = useRef({ freq, amp, split, spectrum })

  useEffect(() => {
    paramsRef.current = { freq, amp, split, spectrum }
  }, [freq, amp, split, spectrum])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const render = (time) => {
      const rect = canvas.getBoundingClientRect()
      const w = rect.width
      const h = rect.height
      const { freq: f, amp: a, split: s, spectrum: spec } = paramsRef.current

      ctx.clearRect(0, 0, w, h)

      const waves = [
        { rgb: spec.aRgb, phaseOffset: 0, mult: 1.0, width: 2.5 },
        { rgb: spec.bRgb, phaseOffset: s * 2.2, mult: 0.85, width: 2.5 },
        { rgb: spec.cRgb, phaseOffset: s * 1.1, mult: 0.55, width: 1.5 },
      ]

      const t = time * 0.0024

      for (const wave of waves) {
        ctx.beginPath()
        ctx.strokeStyle = `rgba(${wave.rgb.join(',')}, 0.92)`
        ctx.lineWidth = wave.width
        ctx.shadowBlur = 16
        ctx.shadowColor = `rgba(${wave.rgb.join(',')}, 0.75)`

        for (let x = 0; x <= w; x += 3) {
          const norm = x / w
          const envelope = Math.sin(norm * Math.PI)
          const y =
            h / 2 +
            Math.sin(norm * Math.PI * 2 * f + t + wave.phaseOffset) *
              a *
              wave.mult *
              envelope +
            Math.cos(norm * Math.PI * 4 * f - t * 1.4) * (a * 0.22) * envelope
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      }
      ctx.shadowBlur = 0

      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-4">
        <div>
          <h3 className="text-lg font-semibold text-white">Twin Harmonic Oscillator</h3>
          <p className="mt-1 text-sm text-slate-300">
            Modulate phase interference between both neon polarities in real time.
          </p>
        </div>
        <div className="space-y-4 rounded-2xl border border-white/10 bg-black/40 p-4 font-mono-tech text-xs">
          <div>
            <div className="mb-1.5 flex justify-between">
              <span className="text-slate-400">FREQUENCY</span>
              <span style={{ color: 'var(--neon-a)' }}>{freq.toFixed(1)} Hz</span>
            </div>
            <input
              type="range"
              min="1"
              max="6"
              step="0.1"
              value={freq}
              onChange={(e) => setFreq(Number(e.target.value))}
              className="neon-slider"
            />
          </div>
          <div>
            <div className="mb-1.5 flex justify-between">
              <span className="text-slate-400">AMPLITUDE</span>
              <span style={{ color: 'var(--neon-b)' }}>{amp} px</span>
            </div>
            <input
              type="range"
              min="16"
              max="100"
              value={amp}
              onChange={(e) => setAmp(Number(e.target.value))}
              className="neon-slider"
            />
          </div>
          <div>
            <div className="mb-1.5 flex justify-between">
              <span className="text-slate-400">PHASE SPLIT</span>
              <span style={{ color: 'var(--neon-c)' }}>{split.toFixed(2)} rad</span>
            </div>
            <input
              type="range"
              min="0"
              max="2.5"
              step="0.05"
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              className="neon-slider"
            />
          </div>
        </div>
      </div>

      <div className="relative h-[280px] overflow-hidden rounded-3xl border border-white/10 bg-black/55 lg:col-span-8">
        <div className="neon-grid-overlay pointer-events-none absolute inset-0" />
        <canvas ref={canvasRef} className="relative z-10 h-full w-full" />
      </div>
    </div>
  )
}

export default function MotionLab({ spectrum }) {
  const [activeTab, setActiveTab] = useState('grid')

  return (
    <section id="lab" className="relative z-10 px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 font-mono-tech text-xs font-semibold tracking-[0.2em]">
              <span
                className="rounded border border-white/15 bg-white/5 px-2 py-0.5"
                style={{ color: 'var(--neon-a)' }}
              >
                01
              </span>
              <span className="text-slate-400">INTERACTIVE MOTION LAB</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Touch the physics.
            </h2>
          </div>

          {/* Animated Tab Bar */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-black/50 p-1.5 backdrop-blur-md">
            {TABS.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-interactive="true"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer sm:text-sm ${
                    isActive ? 'text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="lab-tab-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl"
                      style={{
                        background: 'linear-gradient(110deg, var(--neon-a), var(--neon-b))',
                      }}
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Lab Panel */}
        <SpotlightCard className="p-6 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              {activeTab === 'grid' && <SpringWaveGrid />}
              {activeTab === 'tether' && <ElasticTetherLab />}
              {activeTab === 'prism' && <PrismDeckLab />}
              {activeTab === 'waves' && <HarmonicWaveSynth spectrum={spectrum} />}
            </motion.div>
          </AnimatePresence>
        </SpotlightCard>
      </div>
    </section>
  )
}
