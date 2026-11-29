import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import MemoryOrb from './MemoryOrb'
import { unlockAudio, playButton } from '../utils/sounds'
import EmotionAvatar from './EmotionAvatar'
import { t, getLocale } from '../i18n'

/**
 * Opens a memory: the glass orb grows from its place on the shelf to the middle
 * of the screen and the photo fades in inside it. `fromRect` is the orb's
 * position on the shelf (from getBoundingClientRect).
 */
export default function MemoryViewer({ memory, emotions, fromRect, islandName, onClose, onDelete }) {
  const slotRef = useRef(null) // an empty box that marks where the big orb ends up
  const [target, setTarget] = useState(null)
  const [open, setOpen] = useState(false) // false = orb sits on the shelf, true = big
  const [fading, setFading] = useState(false) // after "Delete": the orb turns gray
  const fadeTimer = useRef(null)

  // Size of the big orb; smaller on phones
  const S = Math.round(Math.min(340, window.innerWidth * 0.7, window.innerHeight * 0.42))

  useLayoutEffect(() => {
    setTarget(slotRef.current.getBoundingClientRect())
  }, [])

  // Wait two frames so the browser paints the start position before animating
  useEffect(() => {
    if (!target) return
    let second
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setOpen(true))
    })
    return () => {
      cancelAnimationFrame(first)
      cancelAnimationFrame(second)
    }
  }, [target])

  function close() {
    if (fadeTimer.current) return // already on its way to the dump
    setOpen(false) // shrinks back to the shelf
    setTimeout(onClose, 450)
  }

  /** Let the colors drain out of the orb, then hand it over to fly to the dump. */
  function fadeAway() {
    if (fadeTimer.current || !target) return
    unlockAudio()
    playButton(220, 0.6)
    setFading(true)
    fadeTimer.current = setTimeout(() => onDelete(memory, target), 1500)
  }

  useEffect(() => () => clearTimeout(fadeTimer.current), [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const rect = open && target ? target : fromRect
  const sorted = Object.entries(memory.percentages).sort((a, b) => b[1] - a[1])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-night/85 p-4 backdrop-blur-sm"
      style={{ opacity: open ? 1 : 0, transition: 'opacity .35s ease' }}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="flex max-h-full w-full max-w-4xl flex-col items-center gap-6 md:flex-row">
        {/* where the big orb will be */}
        <div ref={slotRef} className="shrink-0" style={{ width: S, height: S }} />

        <div
          className="max-h-[46vh] w-full flex-1 overflow-y-auto rounded-3xl bg-panel/90 p-6 ring-1 ring-white/10 md:max-h-[75vh]"
          style={{ opacity: open && !fading ? 1 : 0, transition: `opacity .4s ease ${fading ? '0s' : '.3s'}` }}
        >
          {memory.core && <p className="text-sm font-bold text-yellow-300">{t('🌟 Core memory')}</p>}
          <h2 className="text-2xl font-extrabold">{memory.title}</h2>
          <p className="text-xs text-white/50">{new Date(memory.createdAt).toLocaleString(getLocale())}</p>
          {islandName && <p className="mt-2 text-sm font-bold text-green-300">{t('🏝️ Lives on {island}', { island: islandName })}</p>}
          {memory.note && <p className="mt-3 whitespace-pre-line text-white/85">{memory.note}</p>}

          <div className="mt-4 space-y-2.5">
            {sorted.map(([id, pct]) => {
              const e = emotions.find((x) => x.id === id)
              if (!e) return null
              return (
                <div key={id}>
                  <div className="flex justify-between text-sm font-bold">
                    <span className="flex items-center gap-2" style={{ color: e.color }}>
                      <EmotionAvatar emotion={e} size={22} /> {e.name}
                    </span>
                    <span>{pct}%</span>
                  </div>
                  <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: e.color }} />
                  </div>
                </div>
              )
            })}
          </div>

          {/* stays visible at the bottom when the details need scrolling (small screens) */}
          <div className="sticky -bottom-6 -mx-6 -mb-6 mt-3 flex gap-3 bg-panel px-6 py-4">
            <button onClick={close} className="rounded-full bg-yellow-400 px-5 py-2 font-bold text-night">
              {t('Close')}
            </button>
            <button
              onClick={fadeAway}
              disabled={fading}
              className="rounded-full bg-red-500/20 px-5 py-2 text-sm font-bold text-red-200 hover:bg-red-500/30"
            >
              {t('Delete')}
            </button>
          </div>
        </div>
      </div>

      {/* the big orb: fixed on screen and animated between the shelf and the middle */}
      {rect && (
        <div
          className={`pointer-events-none fixed ${fading ? 'memory-faded' : ''}`}
          style={{
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
            transition: 'left .55s cubic-bezier(.2,.8,.2,1), top .55s cubic-bezier(.2,.8,.2,1), width .55s cubic-bezier(.2,.8,.2,1), height .55s cubic-bezier(.2,.8,.2,1), filter 1.2s ease',
          }}
        >
          <MemoryOrb
            image={memory.image}
            showPhoto={open && !fading}
            percentages={memory.percentages}
            emotions={emotions}
            core={memory.core && !fading}
            size="100%"
          />
        </div>
      )}
      {fading && (
        <p className="animate-fade-in absolute inset-x-0 bottom-8 text-center text-sm uppercase tracking-widest text-slate-300">
          {t('This memory is fading…')}
        </p>
      )}
    </div>
  )
}
