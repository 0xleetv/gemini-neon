import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function NeonCursor() {
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const haloX = useSpring(mouseX, { stiffness: 260, damping: 26, mass: 0.5 })
  const haloY = useSpring(mouseY, { stiffness: 260, damping: 26, mass: 0.5 })
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 38, mass: 0.2 })
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 38, mass: 0.2 })

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!isFine || reduced) return

    const onMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!visible) setVisible(true)
      const target = e.target
      const interactive = Boolean(
        target?.closest('button, a, input, [data-interactive="true"]')
      )
      setHovering(interactive)
    }

    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)
    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.addEventListener('mouseleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [mouseX, mouseY, visible])

  if (!visible) return null

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 -translate-x-1/2 -translate-y-1/2 rounded-full border mix-blend-screen"
        style={{
          x: haloX,
          y: haloY,
          borderColor: hovering ? 'var(--neon-b)' : 'var(--neon-a)',
          boxShadow: hovering
            ? '0 0 24px rgba(var(--neon-b-rgb), 0.55)'
            : '0 0 18px rgba(var(--neon-a-rgb), 0.4)',
        }}
        animate={{
          width: pressed ? 24 : hovering ? 50 : 34,
          height: pressed ? 24 : hovering ? 50 : 34,
          opacity: hovering ? 0.95 : 0.65,
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          x: dotX,
          y: dotY,
          backgroundColor: hovering ? 'var(--neon-b)' : 'var(--neon-a)',
          boxShadow: '0 0 12px var(--neon-a)',
        }}
      />
    </>
  )
}
