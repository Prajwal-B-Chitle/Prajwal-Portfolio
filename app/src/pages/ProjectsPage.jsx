import { projects } from '../data/content.js'
import ProjectCard from '../components/ProjectCard.jsx'
import Reveal from '../components/Reveal.jsx'

export default function ProjectsPage() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative container-px max-w-5xl mx-auto py-20">
        <Reveal>
          <p className="font-mono text-xs sm:text-sm text-violet-600 dark:text-violet-300 mb-2">
            ~/projects
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-3">
            Things I've built
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mb-12 max-w-xl">
            A graduation project, a PGCP-MC project, and a personal Android build. Tap a card for
            the full breakdown.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.items.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.1}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
