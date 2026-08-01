import { useState } from 'react'
import { profile } from '../data/content.js'
import { SendIcon } from './icons.jsx'

export default function MessageForm({ compact = false }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [focused, setFocused] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name || 'a visitor'}`)
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name || 'Anonymous'}${form.email ? ` (${form.email})` : ''}`
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const fieldClass = (name) =>
    `w-full px-3.5 py-2.5 rounded-lg bg-paper dark:bg-ink border text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none transition-all duration-200 ${
      focused === name
        ? 'border-violet-400/70 shadow-[0_0_0_3px_rgba(139,92,246,0.15)]'
        : 'border-paper-border dark:border-ink-border'
    }`

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-2.5 p-3.5 rounded-xl border border-paper-border dark:border-ink-border bg-gradient-to-b from-paper-soft to-paper dark:from-ink-soft dark:to-ink/60"
    >
      <div className={compact ? 'grid gap-2.5' : 'grid sm:grid-cols-2 gap-2.5'}>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          onFocus={() => setFocused('name')}
          onBlur={() => setFocused('')}
          placeholder="Your name"
          className={fieldClass('name')}
        />
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          onFocus={() => setFocused('email')}
          onBlur={() => setFocused('')}
          placeholder="Your email"
          className={fieldClass('email')}
        />
      </div>
      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        onFocus={() => setFocused('message')}
        onBlur={() => setFocused('')}
        placeholder="Say hello, ask a question, or just leave a note…"
        rows={compact ? 2 : 2}
        required
        className={`${fieldClass('message')} resize-none`}
      />
      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500 bg-[length:200%_auto] text-white text-sm font-medium hover:bg-right hover:shadow-lg hover:shadow-violet-500/25 transition-all duration-500"
      >
        <SendIcon /> Send message
      </button>
      {!compact && (
        <p className="text-xs text-slate-400 dark:text-slate-500">
          Opens your email app with this pre-filled — nothing is stored or sent from here directly.
        </p>
      )}
    </form>
  )
}
