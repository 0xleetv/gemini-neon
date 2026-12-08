import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion'
import { ArrowDownRight, Radio, Sparkles } from 'lucide-react'
import MagneticButton from './MagneticButton'

const HEADLINE_WORDS = ['LIGHT', 'IN', 'MOTION.']

export default function HeroSection({ spectrum, hyperdrive, onTriggerBurst }) {
  const sectionRef = useRef(null)
  const prismRef = useRef(null)
  const [coords, setCoords] = useState({ x: 0, y: 0 })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25])

  // 3D Spring Tilt for Twin-Orb Prism
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [18, -18]), { stiffness: 220, damping: 22 })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-18, 18]), { stiffness: 220, damping: 22 })
  const glareX = useSpring(useTransform(mx, [-0.5, 0.5], [15, 85]), { stiffness: 220, damping: 26 })
  const glareY = useSpring(useTransform(my, [-0.5, 0.5], [15, 85]), { stiffness: 220, damping: 26 })

  const handlePrismMove = (e) => {
    const rect = prismRef.current?.getBoundingClientRect()
    if (!rect) return
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    mx.set(nx)
    my.set(ny)
    setCoords({ x: Math.round(nx * 100), y: Math.round(ny * 100) })
  }

  const handlePrismLeave = () => {
    mx.set(0)
    my.set(0)
    setCoords({ x: 0, y: 0 })
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative z-10 flex min-h-screen items-center px-4 pb-16 pt-28 sm:px-6 lg:pt-32"
    >
      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-12"
      >
        {/* Left editorial column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md"
          >
            <span
              className="h-2 w-2 rounded-full animate-pulse"
              style={{ backgroundColor: 'var(--neon-a)', boxShadow: '0 0 10px var(--neon-a)' }}
            />
            <span className="font-mono-tech text-[11px] font-medium tracking-[0.2em] text-slate-300">
              0XLEETV · {spectrum.tag}
            </span>
          </motion.div>

          <h1 className="mb-6 text-5xl font-bold leading-[0.94] tracking-[-0.04em] sm:text-7xl xl:text-[5.5rem]">
            {HEADLINE_WORDS.map((word, wi) => (
              <span key={word} className="mr-4 inline-block overflow-hidden align-top">
                <motion.span
                  initial={{ y: '108%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.08 * wi,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block ${wi === 2 ? 'text-neon-gradient text-neon-glow' : 'text-white'}`}
                >
                  {wi === 2 ? (
                    <>
                      MOTION<span className="-ml-[0.07em]">.</span>
                    </>
                  ) : (
                    word
                  )}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mb-9 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            An interactive twin-spectrum kinetic showcase built with spring physics, reactive canvas
            fields, and scroll-coupled choreography. Click anywhere to detonate neon shockwaves or
            bend the physics lab below.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={() => {
                document.getElementById('lab')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <span>Enter Motion Lab</span>
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton variant="secondary" onClick={onTriggerBurst}>
              <Radio className="h-4 w-4" style={{ color: 'var(--neon-a)' }} />
              <span>Pulse Field</span>
            </MagneticButton>
          </motion.div>

          {/* Compact telemetry strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6 font-mono-tech text-[13px] text-slate-200"
          >
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--neon-a)' }} />
              <span>SPECTRUM: <strong className="text-white">{spectrum.name.toUpperCase()}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--neon-b)' }} />
              <span>PHYSICS: <strong className="text-white">{hyperdrive ? 'HYPERDRIVE 2.4X' : 'SPRING 60FPS'}</strong></span>
            </div>
          </motion.div>
        </div>

        {/* Right 3D Interactive Twin-Orb Prism */}
        <div className="flex justify-center lg:col-span-5" style={{ perspective: 1200 }}>
          <motion.div
            ref={prismRef}
            data-interactive="true"
            onMouseMove={handlePrismMove}
            onMouseLeave={handlePrismLeave}
            onClick={onTriggerBurst}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-panel relative flex aspect-square w-full max-w-[420px] cursor-pointer flex-col justify-between overflow-hidden rounded-[2rem] p-6 sm:p-8"
          >
            {/* Specular glare tracking mouse */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-75"
              style={{
                background: useTransform(
                  [glareX, glareY],
                  ([gx, gy]) =>
                    `radial-gradient(280px circle at ${gx}% ${gy}%, rgba(var(--neon-a-rgb), 0.25), rgba(var(--neon-b-rgb), 0.12) 45%, transparent 72%)`
                ),
              }}
            />

            {/* Top card chrome */}
            <div className="relative z-10 flex items-center justify-between font-mono-tech text-xs tracking-widest text-slate-200">
              <span className="flex items-center gap-1.5 text-slate-100">
                <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--neon-a)' }} />
                RESONANCE CORE
              </span>
              <span>
                TILT [{coords.x >= 0 ? `+${coords.x}` : coords.x}, {coords.y >= 0 ? `+${coords.y}` : coords.y}]
              </span>
            </div>

            {/* Central Orbiting Twin Rings & Draggable Core */}
            <div
              className="relative z-10 my-auto flex items-center justify-center py-8"
              style={{ transform: 'translateZ(48px)' }}
            >
              {/* Outer orbital ring A */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  ease: 'linear',
                  duration: hyperdrive ? 6 : 16,
                }}
                className="absolute h-52 w-52 rounded-full border border-dashed sm:h-60 sm:w-60"
                style={{ borderColor: 'rgba(var(--neon-a-rgb), 0.45)' }}
              >
                <span
                  className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full"
                  style={{ background: 'var(--neon-a)', boxShadow: '0 0 18px var(--neon-a)' }}
                />
              </motion.div>

              {/* Counter-rotating orbital ring B */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  repeat: Infinity,
                  ease: 'linear',
                  duration: hyperdrive ? 4.5 : 11,
                }}
                className="absolute h-36 w-36 rounded-full border sm:h-40 sm:w-40"
                style={{ borderColor: 'rgba(var(--neon-b-rgb), 0.55)' }}
              >
                <span
                  className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full"
                  style={{ background: 'var(--neon-b)', boxShadow: '0 0 18px var(--neon-b)' }}
                />
              </motion.div>

              {/* Draggable elastic twin sphere */}
              <motion.div
                drag
                dragConstraints={{ top: -48, right: 48, bottom: 48, left: -48 }}
                dragElastic={0.4}
                dragTransition={{ bounceStiffness: 360, bounceDamping: 16 }}
                whileHover={{ scale: 1.12 }}
                whileDrag={{ scale: 1.18 }}
                onClick={(e) => e.stopPropagation()}
                className="relative flex h-20 w-20 cursor-grab items-center justify-center rounded-full active:cursor-grabbing"
                style={{
                  background: 'radial-gradient(circle at 30% 30%, #ffffff 0%, var(--neon-a) 42%, var(--neon-b) 100%)',
                  boxShadow:
                    '0 0 40px rgba(var(--neon-a-rgb), 0.65), 0 0 75px rgba(var(--neon-b-rgb), 0.45)',
                }}
              >
                <span className="font-mono-tech text-[10px] font-bold tracking-widest text-slate-950">
                  DRAG
                </span>
              </motion.div>
            </div>

            {/* Bottom card telemetry */}
            <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-4 font-mono-tech text-xs text-slate-200">
              <span>CLICK TO DETONATE</span>
              <span style={{ color: 'var(--neon-a)' }}>TWIN HARMONIC</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
