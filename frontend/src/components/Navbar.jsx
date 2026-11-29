import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import ThemePicker from './ThemePicker'
import { t } from '../i18n'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/movies', label: 'Movies' },
  { to: '/emotions', label: 'Emotions' },
  { to: '/places', label: 'Mind World' },
  { to: '/memories', label: 'My Memories' },
]

export default function Navbar({ language, onLanguageChange, theme, onThemeChange }) {
  const [open, setOpen] = useState(false) // mobile menu

  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive ? 'bg-yellow-400 text-night' : 'text-white/80 hover:bg-white/10 hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 whitespace-nowrap text-base font-extrabold sm:text-lg">
          {/* the dot is left out on the narrowest phones so the name stays on one line */}
          <span className="hidden h-6 w-6 rounded-full bg-gradient-to-br from-yellow-300 to-blue-500 min-[360px]:block" />
          {t('Inside Out Wiki')}
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden gap-1 lg:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                {t(l.label)}
              </NavLink>
            ))}
          </div>

          <ThemePicker theme={theme} onChange={onThemeChange} />
          <LanguageSwitch language={language} onChange={onLanguageChange} />

          <button
            className="rounded-lg px-1 py-2 text-2xl lg:hidden sm:px-2"
            onClick={() => setOpen(!open)}
            aria-label={t('Toggle menu')}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {open && (
        <div className="flex flex-col gap-1 px-4 pb-3 lg:hidden">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass} onClick={() => setOpen(false)}>
              {t(l.label)}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}

/** The EN / TR buttons. */
function LanguageSwitch({ language, onChange }) {
  return (
    <div role="group" aria-label={t('Language')} className="flex rounded-full bg-white/10 p-0.5">
      {['en', 'tr'].map((code) => (
        <button
          key={code}
          onClick={() => onChange(code)}
          aria-pressed={language === code}
          title={code === 'en' ? 'English' : 'Türkçe'}
          className={`rounded-full px-2.5 py-1 text-xs font-extrabold uppercase transition ${
            language === code ? 'bg-white text-night' : 'text-white/70 hover:text-white'
          }`}
        >
          {/* written in capitals so Turkish rules never change them */}
          {code === 'en' ? 'EN' : 'TR'}
        </button>
      ))}
    </div>
  )
}
