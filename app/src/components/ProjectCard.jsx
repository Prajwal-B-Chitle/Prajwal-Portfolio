import { Link } from 'react-router-dom'

export default function ProjectCard({ project }) {
  const handleGithubClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    window.open(project.github, '_blank', 'noopener,noreferrer')
  }

  return (
    <Link
      to={`/projects/${project.id}`}
      className="group h-full flex flex-col rounded-xl border border-paper-border dark:border-ink-border bg-paper-soft dark:bg-ink-soft overflow-hidden hover:border-violet-400/50 dark:hover:border-violet-400/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300"
    >
      <div className="relative aspect-[16/10] overflow-hidden shrink-0 bg-paper-alt dark:bg-ink">
        {project.image && (
          <>
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          </>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <span className="font-mono text-[11px] text-blue-600 dark:text-blue-300 h-4">
          {project.tag}
        </span>
        <h3 className="font-display font-semibold text-lg mt-1 mb-2 line-clamp-1">{project.name}</h3>

        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4 line-clamp-3 min-h-[3.75rem]">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4 h-6 overflow-hidden">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 h-fit rounded font-mono text-[11px] bg-paper-alt dark:bg-ink text-slate-600 dark:text-slate-400 border border-paper-border dark:border-ink-border"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-paper-border dark:border-ink-border">
          <span className="font-mono text-xs text-violet-600 dark:text-violet-300 group-hover:underline">
            more info →
          </span>

          {project.github && (
            <button
              onClick={handleGithubClick}
              aria-label={`${project.name} on GitHub`}
              className="flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-paper-border dark:border-ink-border text-slate-500 hover:text-violet-500 dark:hover:text-violet-300 hover:border-violet-400/60 transition-colors"
            >
              <GithubIcon />
              <span className="font-mono text-[11px]">GitHub</span>
            </button>
          )}
        </div>
      </div>
    </Link>
  )
}

function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.77.12 3.06.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.4-5.28 5.69.42.36.78 1.07.78 2.17 0 1.56-.02 2.82-.02 3.2 0 .31.2.66.79.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}
