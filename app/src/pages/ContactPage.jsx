import { contact, profile } from '../data/content.js'
import Reveal from '../components/Reveal.jsx'

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden min-h-[70vh] flex items-center">
      <div className="relative container-px max-w-4xl mx-auto py-20 text-center w-full">
        <Reveal className="max-w-xl mx-auto">
          <p className="font-mono text-xs sm:text-sm text-violet-600 dark:text-violet-300 mb-2">
            {contact.eyebrow}
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-4">
            {contact.heading}
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mb-8">{contact.sub}</p>

          <a
            href={`mailto:${profile.email}`}
            className="inline-block px-6 py-3 rounded-md bg-gradient-to-r from-blue-500 to-violet-500 text-white font-medium hover:brightness-110 transition-all shadow-lg shadow-violet-500/25 mb-10"
          >
            {profile.email}
          </a>

          <div className="flex items-center justify-center gap-6 font-mono text-sm">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-violet-500 dark:hover:text-violet-300 transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-violet-500 dark:hover:text-violet-300 transition-colors"
            >
              LinkedIn ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
