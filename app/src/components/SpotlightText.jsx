import { useRef } from 'react'

// Large background wordmark. Sits dim/muted by default; a soft spotlight
// mask follows the cursor and reveals a bright layer underneath it,
// like a flashlight passing over the text.
export default function SpotlightText({ text, className = '' }) {
  const ref = useRef(null)

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    el.style.setProperty('--spot-x', `${x}%`)
    el.style.setProperty('--spot-y', `${y}%`)
    el.style.setProperty('--spot-opacity', '1')
  }

  const handleLeave = () => {
    ref.current?.style.setProperty('--spot-opacity', '0')
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative select-none ${className}`}
      style={{ '--spot-x': '50%', '--spot-y': '50%', '--spot-opacity': 0 }}
    >
      {/* dim base layer — fully invisible; only the spotlight layer reveals text */}
      <p
        aria-hidden="true"
        className="font-name font-extrabold leading-none tracking-tight text-[13vw] sm:text-[6vw] whitespace-nowrap opacity-0"
      >
        {text}
      </p>
      {/* bright layer, revealed only inside the spotlight mask as the cursor moves */}
      <p
        aria-hidden="true"
        className="absolute inset-0 font-name font-extrabold leading-none tracking-tight text-[13vw] sm:text-[6vw] whitespace-nowrap text-white/85 dark:text-white/90 transition-opacity duration-300"
        style={{
          opacity: 'var(--spot-opacity)',
          WebkitMaskImage:
            'radial-gradient(circle 160px at var(--spot-x) var(--spot-y), black 0%, transparent 100%)',
          maskImage:
            'radial-gradient(circle 160px at var(--spot-x) var(--spot-y), black 0%, transparent 100%)',
        }}
      >
        {text}
      </p>
    </div>
  )
}
