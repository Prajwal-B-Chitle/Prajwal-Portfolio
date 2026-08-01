import { useMemo, useEffect, useRef } from 'react'

const WANDER = ['animate-wanderA', 'animate-wanderB', 'animate-wanderC']

/**
 * Fireflies Canvas Component for Footer
 */
function FooterFirefliesCanvas({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId

    let width = (canvas.width = canvas.parentElement.clientWidth)
    let height = (canvas.height = canvas.parentElement.clientHeight)

    const handleResize = () => {
      if (!canvas.parentElement) return
      width = canvas.width = canvas.parentElement.clientWidth
      height = canvas.height = canvas.parentElement.clientHeight
      initParticles()
    }

    window.addEventListener('resize', handleResize)

    const PARTICLE_COUNT = 320
    let particles = []

    function initParticles() {
      particles = []
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const u1 = Math.random()
        const u2 = Math.random()
        const randStdNormal = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2)
        const x = width / 2 + (randStdNormal * width) / 4.5
        const yBias = Math.pow(Math.random(), 1.6)
        const y = yBias * height * 0.85

        particles.push({
          x,
          y,
          radius: Math.random() * 0.9 + 0.5,
          alpha: Math.random() * 0.75 + 0.2,
          baseAlpha: Math.random() * 0.75 + 0.2,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.25,
          phase: Math.random() * Math.PI * 2,
        })
      }
    }

    initParticles()

    let time = 0
    function render() {
      time += 0.02
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx + Math.sin(time + p.phase) * 0.2
        p.y += p.vy + Math.cos(time * 0.8 + p.phase) * 0.15

        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height * 0.85
        if (p.y > height * 0.9) p.y = 0

        p.alpha = p.baseAlpha + Math.sin(time * 2 + p.phase) * 0.25
        const currentAlpha = Math.max(0.1, Math.min(1, p.alpha))

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)

        if (i % 7 === 0) {
          ctx.fillStyle = `rgba(56, 189, 248, ${currentAlpha})`
        } else if (i % 11 === 0) {
          ctx.fillStyle = `rgba(196, 181, 253, ${currentAlpha})`
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha})`
        }

        ctx.fill()
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {/* Light Beam */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] z-10 flex justify-center">
        <div
          className="w-full max-w-5xl h-full"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(0, 210, 255, 0.2) 15%, #00d2ff 40%, #a855f7 50%, #00d2ff 60%, rgba(0, 210, 255, 0.2) 85%, transparent 100%)',
            boxShadow:
              '0 0 12px 2px rgba(0, 210, 255, 0.9), 0 0 30px 8px rgba(168, 85, 247, 0.5), 0 0 60px 15px rgba(0, 210, 255, 0.3)',
          }}
        />
      </div>

      {/* Light Aura */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[220px] rounded-full blur-3xl pointer-events-none opacity-80"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(0, 210, 255, 0.3) 0%, rgba(168, 85, 247, 0.18) 40%, transparent 75%)',
        }}
      />

      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  )
}

/**
 * Original Floating Fireflies Component for Hero / Header
 */
function OriginalHeroFireflies({
  count = 22,
  className = '',
  glowPosition = { top: '30%', left: '14%' },
  glow = true,
}) {
  const flies = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const angle = Math.random() * Math.PI * 2
      const radius = 8 + Math.random() * 32
      const top = `calc(${glowPosition.top} + ${Math.sin(angle) * radius}%)`
      const left = `calc(${glowPosition.left} + ${Math.cos(angle) * radius}%)`
      return {
        id: i,
        top,
        left,
        size: Math.random() * 2 + 1.5,
        delay: Math.random() * 6,
        wander: WANDER[i % WANDER.length],
      }
    })
  }, [count, glowPosition.top, glowPosition.left])

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {glow && (
        <div
          className="absolute w-56 h-56 rounded-full blur-3xl animate-glowDrift"
          style={{
            top: glowPosition.top,
            left: glowPosition.left,
            background:
              'radial-gradient(circle, rgba(196,181,253,0.5) 0%, rgba(139,92,246,0.22) 45%, transparent 75%)',
          }}
        />
      )}
      {flies.map((f) => (
        <span
          key={f.id}
          className={`absolute rounded-full bg-violet-200 dark:bg-violet-100 shadow-[0_0_6px_2px_rgba(196,181,253,0.6)] ${f.wander}`}
          style={{
            top: f.top,
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

export default function Fireflies(props) {
  if (props.mode === 'footer' || props.mode === 'street-light') {
    return <FooterFirefliesCanvas {...props} />
  }
  return <OriginalHeroFireflies {...props} />
}
