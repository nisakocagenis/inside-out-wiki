import { useEffect, useRef, useState } from 'react'
import useFetch from '../hooks/useFetch'
import { getEmotions } from '../services/api'
import EmotionAvatar from './EmotionAvatar'
import { t } from '../i18n'

/** Navbar button that opens the list of themes: the original one or an emotion. */
export default function ThemePicker({ theme, onChange }) {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const { data } = useFetch(() => getEmotions({ limit: 50 }), [])
  const emotions = data?.results || []
  const active = emotions.find((e) => e.id === theme)

  // close with Esc or a click anywhere else
  useEffect(() => {
    if (!open) return
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    const onPointer = (event) => !box.current.contains(event.target) && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  function choose(id) {
    onChange(id)
    setOpen(false)
  }

  return (
    <div ref={box}>
      <button
        onClick={() => setOpen(!open)}
        aria-label={t('Theme')}
        aria-expanded={open}
        title={t('Theme')}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-base hover:bg-white/20"
      >
        {active ? <EmotionAvatar key={active.id} emotion={active} size={28} /> : '🎨'}
      </button>

      {open && (
        <div className="animate-fade-in absolute right-3 top-full z-50 mt-2 max-h-[calc(100svh-6rem)] w-[min(320px,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl bg-panel p-3 shadow-2xl ring-1 ring-white/20">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-white/60">{t('Choose a theme')}</p>
          <div className="grid grid-cols-3 gap-2">
            <Option selected={!theme} onClick={() => choose('')} label={t('Original')}>
              <span className="h-11 w-11 rounded-full" style={{ background: 'linear-gradient(135deg, #5a3fa3, #1d1250)' }} />
            </Option>
            {emotions.map((e) => (
              <Option key={e.id} selected={theme === e.id} onClick={() => choose(e.id)} label={e.name}>
                <EmotionAvatar emotion={e} size={44} />
              </Option>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function Option({ selected, onClick, label, children }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={selected}
      className={`flex flex-col items-center gap-1.5 rounded-xl p-2 text-xs font-bold transition hover:bg-white/10 ${
        selected ? 'bg-white/15 ring-2 ring-yellow-400' : ''
      }`}
    >
      {children}
      <span className="w-full truncate">{label}</span>
    </button>
  )
}
