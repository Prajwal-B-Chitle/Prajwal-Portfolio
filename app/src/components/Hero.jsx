import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { profile } from '../data/content.js'
import Fireflies from './Fireflies.jsx'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % profile.roles.length)
    }, 2600)
    return () => clearInterval(id)
  }, [])

  const tabSlugs = ['software.dev', 'android.dev', 'fullstack.dev']

  return (
    <section className="relative overflow-hidden pt-20 pb-24">
      <Fireflies count={26} glow={false} glowPosition={{ top: '20%', left: '50%' }} />

      {/* faint dot grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035] dark:opacity-[0.05]"
        style={{
          backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* soft ambient glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-3xl opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.5) 0%, rgba(59,130,246,0.3) 50%, transparent 75%)',
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative container-px max-w-5xl mx-auto w-full"
      >
        <div className="flex flex-col items-center text-center gap-7">
          {/* badge */}
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-paper-border dark:border-ink-border bg-paper-soft/80 dark:bg-ink-soft/80 backdrop-blur-sm font-mono text-xs"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-600 dark:text-slate-300">{profile.badge}</span>
          </motion.div>

          {/* giant gradient name */}
          <motion.h1
            variants={item}
            className="font-name font-extrabold text-6xl sm:text-7xl lg:text-8xl tracking-tighter bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent leading-[1.05]"
          >
            {profile.name}
          </motion.h1>

          {/* editor-style role tab bar */}
          <motion.div
            variants={item}
            className="inline-flex items-center rounded-lg border border-ink-border bg-ink-soft/90 backdrop-blur-sm overflow-hidden font-mono text-xs sm:text-sm shadow-lg shadow-violet-500/10"
          >
            {tabSlugs.map((slug, i) => (
              <div
                key={slug}
                className={`px-4 py-2.5 border-r border-ink-border last:border-r-0 transition-colors duration-300 ${
                  i === active ? 'bg-violet-500/15 text-violet-300' : 'text-slate-500'
                }`}
              >
                <span className={i === active ? 'text-blue-400' : 'opacity-50'}>●</span> {slug}
              </div>
            ))}
          </motion.div>

          <motion.p variants={item} className="max-w-xl text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            {profile.tagline}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              to="/projects"
              className="px-5 py-2.5 rounded-md bg-gradient-to-r from-blue-500 to-violet-500 text-white font-medium text-sm hover:brightness-110 transition-all shadow-lg shadow-violet-500/25"
            >
              View Projects
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-md border border-paper-border dark:border-ink-border text-sm font-medium hover:border-violet-400/60 hover:text-violet-500 dark:hover:text-violet-300 transition-colors"
            >
              Get in Touch
            </Link>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-md border border-paper-border dark:border-ink-border text-sm font-medium hover:border-violet-400/60 hover:text-violet-500 dark:hover:text-violet-300 transition-colors"
            >
              Resume ↗
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
