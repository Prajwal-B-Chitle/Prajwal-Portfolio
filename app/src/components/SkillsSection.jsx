import { Link } from 'react-router-dom'
import { skills, projects, profile } from '../data/content.js'
import SkillsMarquee from './SkillsMarquee.jsx'
import Reveal from './Reveal.jsx'

const statIcons = {
  technologies: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m18 16 4-4-4-4M6 8l-4 4 4 4M14.5 4l-5 16" />
    </svg>
  ),
  projects: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
    </svg>
  ),
  roles: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2 2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
}

export default function SkillsSection() {
  const techCount = skills.groups.reduce((sum, g) => sum + g.items.length, 0)

  const stats = [
    { key: 'technologies', value: `${techCount}+`, label: 'Technologies' },
    { key: 'projects', value: `${projects.items.length}+`, label: 'Projects Built' },
    { key: 'roles', value: `${profile.roles.length}`, label: 'Focus Areas' },
  ]

  return (
    <section className="relative border-b border-paper-border dark:border-ink-border overflow-hidden">
      <div className="relative container-px max-w-7xl mx-auto py-20">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs sm:text-sm text-violet-600 dark:text-violet-300 mb-2">
                ~/skills
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                What I work with
              </h2>
            </div>
            <Link
              to="/skills"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-blue-500 to-violet-500 text-white text-sm font-medium hover:brightness-110 hover:-translate-y-0.5 transition-all shadow-lg shadow-violet-500/20"
            >
              See All Skills →
            </Link>
          </div>
        </Reveal>

        {/* stat cards */}
        <div className="grid sm:grid-cols-3 gap-5 mb-10">
          {stats.map((s, i) => (
            <Reveal key={s.key} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-paper-border dark:border-ink-border bg-paper-soft dark:bg-ink-soft p-6 text-center hover:border-violet-400/50 hover:-translate-y-1 transition-all duration-300">
                <div className="mx-auto mb-4 w-11 h-11 rounded-xl flex items-center justify-center text-white bg-gradient-to-br from-blue-500 via-violet-500 to-fuchsia-500">
                  {statIcons[s.key]}
                </div>
                <p className="font-display font-extrabold text-3xl tracking-tight">{s.value}</p>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mt-1">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mb-10">
          <SkillsMarquee />
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.groups.map((group, gi) => (
            <Reveal key={group.label} delay={0.15 + gi * 0.08}>
              <div className="h-full rounded-xl border border-paper-border dark:border-ink-border bg-paper-soft dark:bg-ink-soft p-5 hover:border-violet-400/50 hover:-translate-y-1 transition-all duration-300">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-4">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item.name}
                      className="px-2.5 py-1 rounded-md font-mono text-[11px] bg-paper-alt dark:bg-ink text-slate-600 dark:text-slate-300 border border-paper-border dark:border-ink-border flex items-center gap-1.5"
                    >
                      <img
                        src={item.icon}
                        alt=""
                        className={`w-3.5 h-3.5 object-contain${item.darkInvert ? ' dark:invert' : ''}`}
                        loading="lazy"
                      />
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
