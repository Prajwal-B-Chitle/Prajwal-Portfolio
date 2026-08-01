import { Link } from 'react-router-dom'
import PortraitGlow from './PortraitGlow.jsx'
import Reveal from './Reveal.jsx'
import { profile } from '../data/content.js'

export default function PortraitSection() {
  return (
    <section className="relative border-y border-paper-border dark:border-ink-border overflow-hidden">
      <div className="container-px max-w-6xl mx-auto py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal x={-24} y={0}>
            <PortraitGlow className="mx-auto w-full max-w-[220px] sm:max-w-[260px]" />
          </Reveal>

          <Reveal x={24} y={0} delay={0.1} className="space-y-5 text-center md:text-left">
            <p className="font-mono text-xs sm:text-sm text-violet-600 dark:text-violet-300">
              ~/whoami
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
              Hey, I'm {profile.displayName.split(' ')[0]}.
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {profile.tagline} I move between native Android, iOS, and the web without losing
              momentum — and I like keeping the backend just as tight as the interface on top of
              it. Right now I'm deep into mobile computing through CDAC's PGCP-MC programme,
              sharpening exactly that: apps and APIs that are built to work together from day one.
            </p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
              <Link
                to="/about#education"
                className="px-4 py-2 rounded-md border border-paper-border dark:border-ink-border text-sm font-mono hover:border-violet-400/60 hover:text-violet-500 dark:hover:text-violet-300 transition-colors"
              >
                education ↗
              </Link>
              <Link
                to="/about"
                className="px-4 py-2 rounded-md border border-paper-border dark:border-ink-border text-sm font-mono hover:border-violet-400/60 hover:text-violet-500 dark:hover:text-violet-300 transition-colors"
              >
                more about me ↗
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
