import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function MagneticButton({
  children,
  onClick,
  variant = 'primary',
  className = '',
  strength = 0.28,
  ...props
}) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 320, damping: 20, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 320, damping: 20, mass: 0.4 })

  const handleMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    x.set(dx * strength)
    y.set(dy * strength)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  const isPrimary = variant === 'primary'

  return (
    <motion.button
      ref={ref}
      type="button"
      data-interactive="true"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.95 }}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
        isPrimary
          ? 'text-slate-950'
          : 'border border-white/15 bg-white/[0.04] text-slate-100 hover:border-white/30 hover:bg-white/[0.08]'
      } ${className}`}
      {...props}
    >
      {isPrimary && (
        <span
          aria-hidden="true"
          className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
          style={{
            background: 'linear-gradient(115deg, var(--neon-a) 0%, #e0f2fe 52%, var(--neon-b) 100%)',
          }}
        />
      )}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-full translate-x-[-120%] rotate-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]"
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  )
}
