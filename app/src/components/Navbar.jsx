import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { profile } from '../data/content.js'

const links = [
  { to: '/', label: 'home' },
  { to: '/skills', label: 'skills' },
  { to: '/projects', label: 'projects' },
  { to: '/about', label: 'about' },
  { to: '/contact', label: 'contact' },
]

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md transition-colors ${
      isActive
        ? 'text-violet-600 dark:text-violet-300'
        : 'text-slate-500 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-300'
    }`

  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-paper/80 dark:bg-ink/70 border-b border-paper-border dark:border-ink-border">
      <nav className="container-px max-w-6xl mx-auto flex items-center justify-between h-16">
        <Link
          to="/"
          className="font-display font-bold text-lg bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent"
        >
          &lt;PC/&gt;
        </Link>

        <div className="hidden md:flex items-center gap-1 font-mono text-sm">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="w-9 h-9 rounded-md border border-paper-border dark:border-ink-border flex items-center justify-center hover:border-violet-400/60 transition-colors text-slate-500 dark:text-slate-300"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-block px-4 py-2 rounded-md bg-gradient-to-r from-blue-500 to-violet-500 text-white text-sm font-medium hover:brightness-110 transition-all"
          >
            Resume
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-9 h-9 rounded-md border border-paper-border dark:border-ink-border flex items-center justify-center text-slate-500 dark:text-slate-300"
            aria-label="Toggle menu"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-paper-border dark:border-ink-border font-mono text-sm bg-paper dark:bg-ink">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-6 py-3 ${
                  isActive ? 'text-violet-600 dark:text-violet-300' : 'text-slate-500 dark:text-slate-400'
                }`
              }
              end={link.to === '/'}
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block px-6 py-3 text-violet-600 dark:text-violet-300"
          >
            resume ↗
          </a>
        </div>
      )}
    </header>
  )
}

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 12h18M3 6h18M3 18h18" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  )
}
