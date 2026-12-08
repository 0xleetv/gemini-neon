import { useRef } from 'react'
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from 'framer-motion'

const ITEMS = [
  'SPRING PHYSICS',
  'TWIN SPECTRUM',
  'REACTIVE CANVAS',
  '3D PERSPECTIVE',
  'MAGNETIC FIELDS',
  'SCROLL CHOREOGRAPHY',
  'HARMONIC WAVES',
  'GEMINI NEON',
]

function wrap(min, max, v) {
  const rangeSize = max - min
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min
}

export default function VelocityMarquee({ hyperdrive }) {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4.5], {
    clamp: false,
  })

  const directionFactor = useRef(1)
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`)

  useAnimationFrame((_, delta) => {
    const baseSpeed = hyperdrive ? -5.5 : -2.6
    let moveBy = directionFactor.current * baseSpeed * (delta / 1000)

    const vf = velocityFactor.get()
    if (vf < 0) directionFactor.current = -1
    else if (vf > 0) directionFactor.current = 1

    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vf), 6)
    baseX.set(baseX.get() + moveBy)
  })

  return (
    <div className="relative z-10 overflow-hidden border-y border-white/10 bg-black/45 py-4 backdrop-blur-md">
      <motion.div
        style={{ x }}
        className="flex w-max items-center gap-10 whitespace-nowrap"
      >
        {[...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS].map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-10">
            <span className="font-mono-tech text-xs font-semibold tracking-[0.28em] text-slate-200 sm:text-sm">
              {label}
            </span>
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                background: idx % 2 === 0 ? 'var(--neon-a)' : 'var(--neon-b)',
                boxShadow:
                  idx % 2 === 0
                    ? '0 0 12px var(--neon-a)'
                    : '0 0 12px var(--neon-b)',
              }}
            />
          </div>
        ))}
      </motion.div>
    </div>
  )
}
