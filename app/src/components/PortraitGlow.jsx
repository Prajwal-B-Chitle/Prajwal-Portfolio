import { profile } from '../data/content.js'

export default function PortraitGlow({ className = '' }) {
  return (
    <div className={`relative ${className}`}>
      {/* blurred gradient glow sitting behind the frame */}
      <div
        className="absolute -inset-4 sm:-inset-6 rounded-[2rem] blur-2xl animate-glowPulse"
        style={{
          background:
            'linear-gradient(135deg, rgba(59,130,246,0.45) 0%, rgba(139,92,246,0.4) 50%, rgba(217,70,239,0.3) 100%)',
        }}
      />

      {/* gradient-border frame: outer div paints the gradient, inner div masks it down to a thin ring */}
      <div className="relative rounded-[1.75rem] p-[2px] bg-gradient-to-br from-blue-400 via-violet-500 to-fuchsia-500">
        <div className="rounded-[1.7rem] overflow-hidden aspect-[4/5]">
          <img
            src={profile.portraitSrc}
            alt={profile.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  )
}
