import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import PortraitSection from '../components/PortraitSection.jsx'
import SkillsSection from '../components/SkillsSection.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { projects } from '../data/content.js'

export default function Home() {
  return (
    <>
      <Hero />

      {/* about */}
      <PortraitSection />

      {/* skills */}
      <SkillsSection />

      {/* projects */}
      <section className="container-px max-w-5xl mx-auto py-24">
        <Reveal>
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="font-mono text-xs sm:text-sm text-violet-600 dark:text-violet-300 mb-2">
                ~/projects
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                Featured work
              </h2>
            </div>
            <Link
              to="/projects"
              className="hidden sm:inline-block font-mono text-sm text-slate-500 hover:text-violet-500 dark:hover:text-violet-300 transition-colors"
            >
              view all ↗
            </Link>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.items.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.1}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
