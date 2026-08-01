import { Link } from 'react-router-dom'
import { profile, projects } from '../data/content.js'
import { GithubIcon, LinkedinIcon, MailIcon } from './icons.jsx'
import MessageForm from './MessageForm.jsx'
import Fireflies from './Fireflies.jsx'
import SpotlightText from './SpotlightText.jsx'
import Reveal from './Reveal.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-paper-border dark:border-ink-border bg-[#0a0a14] dark:bg-[#030308] overflow-hidden">
      {/* High-density street-light beam + particle swarm canvas (Footer only) */}
      <Fireflies mode="footer" />

      <div className="relative container-px max-w-7xl mx-auto pt-6">
        <Reveal>
          <p className="font-name font-extrabold text-3xl sm:text-4xl tracking-tight bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
            {profile.name}
          </p>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1 mb-8">
            {profile.roles.join(' · ')}
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8">
          {/* navigation */}
          <Reveal delay={0.05}>
            <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-3">
              Navigation
            </p>
            <div className="flex flex-col gap-2 text-sm">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-slate-600 dark:text-slate-400 hover:text-violet-500 dark:hover:text-violet-300 hover:translate-x-1 transition-all w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </Reveal>

          {/* projects */}
          <Reveal delay={0.1}>
            <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-3">
              Projects
            </p>
            <div className="flex flex-col gap-2 text-sm">
              {projects.items.map((p) => (
                <Link
                  key={p.id}
                  to={`/projects/${p.id}`}
                  className="text-slate-600 dark:text-slate-400 hover:text-violet-500 dark:hover:text-violet-300 hover:translate-x-1 transition-all w-fit"
                >
                  {p.name}
                </Link>
              ))}
            </div>
          </Reveal>

          {/* contact info */}
          <Reveal delay={0.15}>
            <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-3">
              Contact Info
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-violet-500 dark:hover:text-violet-300 transition-colors w-fit"
              >
                <LinkedinIcon className="shrink-0" /> LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-violet-500 dark:hover:text-violet-300 transition-colors w-fit"
              >
                <GithubIcon className="shrink-0" /> GitHub
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-violet-500 dark:hover:text-violet-300 transition-colors break-all w-fit"
              >
                <MailIcon className="shrink-0" /> {profile.email}
              </a>
            </div>
          </Reveal>

          {/* leave a message — now shares the same row */}
          <Reveal delay={0.2} className="sm:col-span-2 lg:col-span-1">
            <p className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-3">
              Leave a message
            </p>
            <MessageForm compact />
          </Reveal>
        </div>
      </div>

      {/* full-name wordmark — sits right under the row above, invisible until the cursor sweeps over it */}
      <div className="relative mt-6 h-16 sm:h-20 flex items-center overflow-hidden">
        <SpotlightText text={profile.name} className="w-full text-center" />
      </div>

      <div className="relative container-px max-w-7xl mx-auto pb-4">
        <div className="pt-4 border-t border-paper-border dark:border-ink-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex items-center gap-2 h-9 px-3 rounded-md border border-paper-border dark:border-ink-border text-slate-500 hover:text-violet-500 dark:hover:text-violet-300 hover:border-violet-400/60 hover:-translate-y-0.5 transition-all"
            >
              <GithubIcon />
              <span className="text-xs font-mono">GitHub</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-md border border-paper-border dark:border-ink-border flex items-center justify-center text-slate-500 hover:text-violet-500 dark:hover:text-violet-300 hover:border-violet-400/60 hover:-translate-y-0.5 transition-all"
            >
              <LinkedinIcon />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="w-9 h-9 rounded-md border border-paper-border dark:border-ink-border flex items-center justify-center text-slate-500 hover:text-violet-500 dark:hover:text-violet-300 hover:border-violet-400/60 hover:-translate-y-0.5 transition-all"
            >
              <MailIcon />
            </a>
          </div>

          <p className="font-mono text-xs text-slate-400 dark:text-slate-500 text-center">
            © {new Date().getFullYear()} {profile.name} · built with react + tailwind
          </p>
        </div>
      </div>
    </footer>
  )
}
