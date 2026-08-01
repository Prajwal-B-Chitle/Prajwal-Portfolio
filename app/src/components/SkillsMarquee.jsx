import { skills } from '../data/content.js'

const allSkills = skills.groups.flatMap((g) => g.items)
// duplicate the list so the marquee loop scrolls seamlessly
const loopItems = [...allSkills, ...allSkills]

export default function SkillsMarquee() {
  return (
    <div className="relative w-full overflow-hidden py-3">
      {/* Side Fade Mask Gradients */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-ink to-transparent z-10 hidden dark:block" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-ink to-transparent z-10 hidden dark:block" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-paper to-transparent z-10 dark:hidden" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-paper to-transparent z-10 dark:hidden" />

      {/* Marquee Track (52s for slow, clear, comfortable reading) */}
      <div className="flex w-max gap-3.5 animate-marquee hover:[animation-play-state:paused]">
        {loopItems.map((item, i) => (
          <div
            key={`${item.name}-${i}`}
            className="shrink-0 p-[1.5px] rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 via-blue-500 via-cyan-400 via-emerald-400 to-pink-500 animate-rgb-border shadow-sm shadow-violet-500/10 hover:shadow-lg hover:shadow-violet-500/25 transition-all duration-300 hover:scale-105"
          >
            <div className="px-4 py-2 rounded-[10px] bg-paper-soft dark:bg-ink-soft font-mono text-sm text-slate-700 dark:text-slate-200 flex items-center gap-2.5">
              <img
                src={item.icon}
                alt=""
                className={`w-5 h-5 object-contain${item.darkInvert ? ' dark:invert' : ''}`}
                loading="lazy"
              />
              <span className="font-medium">{item.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
