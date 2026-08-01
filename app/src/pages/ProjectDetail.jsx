import { useParams, Link, Navigate } from 'react-router-dom'
import { useState } from 'react'
import { projects } from '../data/content.js'
import Reveal from '../components/Reveal.jsx'
import { GithubIcon } from '../components/icons.jsx'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projects.items.find((p) => p.id === id)

  if (!project) return <Navigate to="/projects" replace />

  return (
    <section className="relative overflow-hidden">
      <div className="relative container-px max-w-4xl mx-auto py-16">
        <Reveal>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-slate-500 hover:text-violet-500 dark:hover:text-violet-300 transition-colors mb-8"
          >
            ← back to projects
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <span className="font-mono text-xs text-blue-600 dark:text-blue-300">
            {project.tag}
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mt-2 mb-6">
            {project.name}
          </h1>
        </Reveal>

        {project.image && (
          <Reveal delay={0.1}>
            <div className="rounded-2xl overflow-hidden border border-paper-border dark:border-ink-border mb-10 shadow-lg shadow-violet-500/10">
              <img src={project.image} alt={project.name} className="w-full h-auto" />
            </div>
          </Reveal>
        )}

        <Reveal delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 rounded-md font-mono text-xs bg-paper-alt dark:bg-ink-soft text-slate-600 dark:text-slate-300 border border-paper-border dark:border-ink-border"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base sm:text-lg mb-12">
            {project.longDescription || project.description}
          </p>
        </Reveal>

        {project.features && project.features.length > 0 && (
          <div className="mb-12">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-5">
                Key features
              </p>
            </Reveal>
            <div className="space-y-3">
              {project.features.map((f, i) => (
                <Reveal key={f.title} delay={i * 0.05}>
                  <FeatureAccordionItem feature={f} />
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {(project.github || project.demo) && (
          <Reveal className="flex flex-wrap gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-paper-border dark:border-ink-border text-sm font-medium hover:border-violet-400/60 hover:text-violet-500 dark:hover:text-violet-300 transition-colors"
              >
                <GithubIcon /> View code
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-md bg-gradient-to-r from-blue-500 to-violet-500 text-white text-sm font-medium hover:brightness-110 transition-all"
              >
                Live demo ↗
              </a>
            )}
          </Reveal>
        )}
      </div>
    </section>
  )
}

function FeatureAccordionItem({ feature }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="rounded-lg border border-paper-border dark:border-ink-border bg-paper-soft dark:bg-ink-soft overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="font-display font-medium">{feature.title}</span>
        <span
          className={`font-mono text-violet-500 dark:text-violet-300 transition-transform duration-300 ${
            open ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {feature.detail}
          </p>
        </div>
      </div>
    </div>
  )
}
