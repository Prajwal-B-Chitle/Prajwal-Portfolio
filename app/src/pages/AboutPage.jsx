import { about, education } from '../data/content.js'
import Reveal from '../components/Reveal.jsx'

export default function AboutPage() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative container-px max-w-3xl mx-auto py-20">
        <Reveal>
          <p className="font-mono text-xs sm:text-sm text-violet-600 dark:text-violet-300 mb-2">
            {about.eyebrow}
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-8">
            A bit about me
          </h1>
        </Reveal>

        <div className="space-y-5 text-base sm:text-lg leading-relaxed mb-20">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-slate-600 dark:text-slate-300">{p}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Education — full width alternating timeline */}
      <div id="education" className="relative container-px max-w-5xl mx-auto pb-24 scroll-mt-24">
        <Reveal className="text-center mb-16">
          <p className="font-mono text-xs sm:text-sm text-violet-600 dark:text-violet-300 mb-2">
            {education.eyebrow}
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
            Education
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
            Two milestones — an engineering degree, and a specialization built right on top of it.
          </p>
        </Reveal>

        <div className="relative">
          {/* center line — desktop only */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-blue-400 via-violet-400 to-fuchsia-400 opacity-40" />

          <div className="space-y-12 md:space-y-0">
            {education.items.map((item, i) => (
              <TimelineItem key={item.degree} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TimelineItem({ item, index }) {
  const isLeft = item.side === 'left'

  return (
    <div className="relative md:grid md:grid-cols-2 md:gap-12 md:py-8">
      {/* center dot — desktop only */}
      <div className="hidden md:flex absolute left-1/2 top-9 -translate-x-1/2 z-10 w-4 h-4 rounded-full bg-gradient-to-br from-blue-400 to-violet-500 ring-4 ring-paper dark:ring-ink" />

      {/* mobile dot + connecting line */}
      <div className="md:hidden absolute left-[7px] top-2 bottom-0 w-px bg-gradient-to-b from-blue-400 to-violet-400 opacity-40" />

      <Reveal
        x={isLeft ? -40 : 40}
        y={0}
        className={isLeft ? 'md:pr-4' : 'md:col-start-2 md:pl-4'}
        delay={index * 0.1}
      >
        <div className={`relative pl-8 md:pl-0 ${isLeft ? '' : ''}`}>
          <div className="md:hidden absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-blue-400 to-violet-500" />

          <div
            className={`rounded-xl border border-paper-border dark:border-ink-border bg-paper-soft dark:bg-ink-soft p-6 hover:border-violet-400/50 transition-colors ${
              isLeft ? 'md:text-right' : ''
            }`}
          >
            {item.period && (
              <p className="font-mono text-xs text-violet-600 dark:text-violet-300 mb-1">
                {item.period}
              </p>
            )}
            <h3 className="font-display font-semibold text-lg sm:text-xl mb-1">{item.degree}</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-4">{item.institution}</p>

            {item.highlights && item.highlights.length > 0 && (
              <ul className={`space-y-2 text-sm text-slate-600 dark:text-slate-400 ${isLeft ? 'md:text-right' : ''}`}>
                {item.highlights.map((h, hi) => (
                  <li key={hi} className="leading-relaxed">
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Reveal>
    </div>
  )
}
