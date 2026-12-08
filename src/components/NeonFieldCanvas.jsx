import { useEffect, useRef } from 'react'

export default function NeonFieldCanvas({ spectrum, hyperdrive, burstSignal }) {
  const canvasRef = useRef(null)
  const spectrumRef = useRef(spectrum)
  const hyperRef = useRef(hyperdrive)
  const shockwavesRef = useRef([])

  useEffect(() => {
    spectrumRef.current = spectrum
  }, [spectrum])

  useEffect(() => {
    hyperRef.current = hyperdrive
  }, [hyperdrive])

  // Trigger a center shockwave whenever burstSignal increments
  useEffect(() => {
    if (!burstSignal) return
    const w = window.innerWidth
    const h = window.innerHeight
    shockwavesRef.current.push(
      { x: w * 0.5, y: h * 0.45, radius: 10, maxRadius: Math.max(w, h) * 0.65, alpha: 0.9, polarity: 0 },
      { x: w * 0.5, y: h * 0.45, radius: 2, maxRadius: Math.max(w, h) * 0.5, alpha: 0.75, polarity: 1 }
    )
  }, [burstSignal])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationId = 0
    let width = window.innerWidth
    let height = window.innerHeight

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const pointer = {
      x: width * 0.5,
      y: height * 0.4,
      vx: 0,
      vy: 0,
      active: false,
    }

    const particleCount = width < 768 ? 48 : 88
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.65,
      vy: (Math.random() - 0.5) * 0.65,
      size: 1.2 + Math.random() * 2.2,
      polarity: i % 2, // Twin Gemini polarity: 0 = neon A, 1 = neon B
      phase: Math.random() * Math.PI * 2,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onPointerMove = (e) => {
      pointer.vx = e.clientX - pointer.x
      pointer.vy = e.clientY - pointer.y
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
    }

    const onPointerLeave = () => {
      pointer.active = false
    }

    const onClick = (e) => {
      if (prefersReduced) return
      // Spawn twin counter-polarized plasma ripples on click
      shockwavesRef.current.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: hyperRef.current ? 420 : 280,
        alpha: 0.72,
        polarity: Math.random() > 0.5 ? 0 : 1,
      })
      // Push nearby particles radially
      for (const p of particles) {
        const dx = p.x - e.clientX
        const dy = p.y - e.clientY
        const dist = Math.hypot(dx, dy) || 1
        if (dist < 240) {
          const impulse = ((240 - dist) / 240) * 6.5
          p.vx += (dx / dist) * impulse
          p.vy += (dy / dist) * impulse
        }
      }
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('click', onClick)

    const draw = (time) => {
      const spec = spectrumRef.current
      const isHyper = hyperRef.current
      const speedMult = prefersReduced ? 0.15 : isHyper ? 2.4 : 1.0
      const scrollY = window.scrollY || 0
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - height)
      const scrollRatio = scrollY / maxScroll

      // Clear with deep obsidian veil for kinetic trail persistence
      ctx.fillStyle = isHyper ? 'rgba(4, 5, 10, 0.22)' : 'rgba(4, 5, 10, 0.34)'
      ctx.fillRect(0, 0, width, height)

      // Twin Ambient Chromatic Orbs orbiting subtly with scroll
      const orb1X = width * (0.22 + 0.16 * Math.sin(time * 0.00035 + scrollRatio * Math.PI))
      const orb1Y = height * (0.28 + 0.14 * Math.cos(time * 0.0003))
      const orb2X = width * (0.78 - 0.16 * Math.cos(time * 0.0003 + scrollRatio * Math.PI))
      const orb2Y = height * (0.66 - 0.14 * Math.sin(time * 0.00035))

      const grad1 = ctx.createRadialGradient(orb1X, orb1Y, 0, orb1X, orb1Y, Math.max(width, height) * 0.42)
      grad1.addColorStop(0, `rgba(${spec.aRgb.join(',')}, ${isHyper ? 0.14 : 0.09})`)
      grad1.addColorStop(1, 'rgba(4, 5, 10, 0)')
      ctx.fillStyle = grad1
      ctx.fillRect(0, 0, width, height)

      const grad2 = ctx.createRadialGradient(orb2X, orb2Y, 0, orb2X, orb2Y, Math.max(width, height) * 0.44)
      grad2.addColorStop(0, `rgba(${spec.bRgb.join(',')}, ${isHyper ? 0.14 : 0.085})`)
      grad2.addColorStop(1, 'rgba(4, 5, 10, 0)')
      ctx.fillStyle = grad2
      ctx.fillRect(0, 0, width, height)

      // Update & draw particles
      const linkDist = width < 768 ? 105 : 138
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        // Pointer gravity well & vortex swirl
        if (pointer.active && !prefersReduced) {
          const dx = pointer.x - p.x
          const dy = pointer.y - p.y
          const dist = Math.hypot(dx, dy) || 1
          if (dist < 220) {
            const force = ((220 - dist) / 220) * (isHyper ? 0.16 : 0.085)
            // Gentle tangential swirl + slight attraction
            p.vx += (dx / dist) * force * 0.65 - (dy / dist) * force * 0.45
            p.vy += (dy / dist) * force * 0.65 + (dx / dist) * force * 0.45
          }
        }

        // Gentle orbital drift
        p.vx += Math.cos(time * 0.0005 + p.phase) * 0.006 * speedMult
        p.vy += Math.sin(time * 0.0005 + p.phase) * 0.006 * speedMult

        // Velocity damping
        p.vx *= isHyper ? 0.988 : 0.978
        p.vy *= isHyper ? 0.988 : 0.978

        p.x += p.vx * speedMult
        p.y += p.vy * speedMult

        // Wrap viewport edges cleanly
        if (p.x < -20) p.x = width + 20
        if (p.x > width + 20) p.x = -20
        if (p.y < -20) p.y = height + 20
        if (p.y > height + 20) p.y = -20

        // Connect neighboring particles with chromatic filaments
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const d = Math.hypot(dx, dy)
          if (d < linkDist) {
            const alpha = (1 - d / linkDist) * (isHyper ? 0.34 : 0.2)
            const rgb = p.polarity === q.polarity
              ? (p.polarity === 0 ? spec.aRgb : spec.bRgb)
              : spec.cRgb
            ctx.strokeStyle = `rgba(${rgb.join(',')}, ${alpha})`
            ctx.lineWidth = 0.85
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.stroke()
          }
        }

        // Draw luminous particle core
        const rgb = p.polarity === 0 ? spec.aRgb : spec.bRgb
        const glowPulse = 0.75 + 0.25 * Math.sin(time * 0.003 + p.phase)
        ctx.fillStyle = `rgba(${rgb.join(',')}, ${0.85 * glowPulse})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }

      // Draw shockwaves
      const waves = shockwavesRef.current
      for (let i = waves.length - 1; i >= 0; i--) {
        const wv = waves[i]
        wv.radius += isHyper ? 9 : 6.2
        wv.alpha *= 0.945
        const rgb = wv.polarity === 0 ? spec.aRgb : spec.bRgb
        ctx.strokeStyle = `rgba(${rgb.join(',')}, ${wv.alpha})`
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(wv.x, wv.y, wv.radius, 0, Math.PI * 2)
        ctx.stroke()

        if (wv.alpha < 0.02 || wv.radius > wv.maxRadius) {
          waves.splice(i, 1)
        }
      }

      animationId = requestAnimationFrame(draw)
    }

    animationId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('click', onClick)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full pointer-events-none"
    />
  )
}
