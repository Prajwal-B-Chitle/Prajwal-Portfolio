import { useState } from 'react'
import { skills } from '../data/content.js'
import Reveal from '../components/Reveal.jsx'

function SkillCard({ skill, delay, groupIndex }) {
  const [hovered, setHovered] = useState(false)

  return (
    <Reveal delay={groupIndex * 0.05 + delay * 0.03}>
      <div
        className="relative px-4 py-4 rounded-xl border border-paper-border dark:border-ink-border bg-paper-soft dark:bg-ink-soft flex items-center gap-3.5 cursor-default overflow-hidden"
        style={{
          borderColor: hovered ? skill.color : undefined,
          backgroundColor: hovered ? `${skill.color}1A` : undefined,
          boxShadow: hovered ? `0 8px 24px ${skill.color}30` : 'none',
          transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Glow background on hover */}
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-300 pointer-events-none"
          style={{
            opacity: hovered ? 0.06 : 0,
            background: `radial-gradient(circle at 30% 50%, ${skill.color}, transparent 70%)`,
          }}
        />

        <div
          className="relative shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300"
          style={{
            backgroundColor: hovered ? `${skill.color}20` : 'transparent',
          }}
        >
          <img
            src={skill.icon}
            alt={skill.name}
            className={`w-7 h-7 object-contain transition-transform duration-300${
              hovered ? ' scale-110' : ''
            }${skill.darkInvert ? ' dark:invert' : ''}`}
            loading="lazy"
          />
        </div>

        <p
          className="relative font-display font-semibold text-sm sm:text-base transition-colors duration-300"
          style={{
            color: hovered ? skill.color : undefined,
          }}
        >
          {skill.name}
        </p>
      </div>
    </Reveal>
  )
}

export default function SkillsPage() {
  const total = skills.groups.reduce((sum, g) => sum + g.items.length, 0)

  return (
    <section className="relative overflow-hidden">
      <div className="relative container-px max-w-4xl mx-auto py-20">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono text-xs sm:text-sm text-violet-600 dark:text-violet-300 mb-2">
                ~/skills
              </p>
              <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
                What I work with
              </h1>
            </div>
            <div className="px-5 py-3 rounded-xl border border-paper-border dark:border-ink-border bg-paper-soft dark:bg-ink-soft text-center">
              <p className="text-2xl font-display font-bold bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
                {total}
              </p>
              <p className="font-mono text-xs text-slate-500">technologies</p>
            </div>
          </div>
        </Reveal>

        <div className="space-y-12">
          {skills.groups.map((group, gi) => (
            <div key={group.label}>
              <Reveal delay={gi * 0.05}>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-4">
                  {group.label}
                </p>
              </Reveal>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {group.items.map((item, ii) => (
                  <SkillCard
                    key={item.name}
                    skill={item}
                    delay={ii}
                    groupIndex={gi}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
