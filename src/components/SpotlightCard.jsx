import { useRef, useState } from 'react'

export default function SpotlightCard({
  children,
  className = '',
  accent = 'a',
  onClick,
}) {
  const cardRef = useRef(null)
  const [pos, setPos] = useState({ x: 50, y: 50, active: false })

  const handleMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    })
  }

  const rgbVar = accent === 'b' ? 'var(--neon-b-rgb)' : accent === 'c' ? 'var(--neon-c-rgb)' : 'var(--neon-a-rgb)'

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      onClick={onClick}
      className={`glass-panel group relative overflow-hidden rounded-3xl transition-colors duration-300 ${className}`}
    >
      {/* Dynamic pointer-tracked neon spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, rgba(${rgbVar}, 0.22), transparent 68%)`,
        }}
      />
      {/* Top chromatic accent hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-70"
        style={{
          background: `linear-gradient(90deg, transparent, rgba(${rgbVar}, 0.9), transparent)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
