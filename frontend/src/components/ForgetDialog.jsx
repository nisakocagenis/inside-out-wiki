import { useEffect, useRef, useState } from 'react'
import MemoryOrb from './MemoryOrb'
import { unlockAudio, playButton, playWhoosh } from '../utils/sounds'
import { t } from '../i18n'

const FALL_MS = 3200

/**
 * Last warning before memories are forgotten for good. After "Forget forever"
 * the gray orbs spiral down into the black hole at the bottom of the screen and
 * turn into dust.
 *  - `memories`: the faded memories about to be forgotten
 *  - `onConfirm`: deletes them
 *  - `onClose`: closes the dialog (after cancel, or after the fall)
 */
export default function ForgetDialog({ memories, emotions, onConfirm, onClose }) {
  const [falling, setFalling] = useState(false)
  const timer = useRef(null)
  const many = memories.length > 1
  const shown = memories.slice(0, 7) // enough orbs to see, even with a full dump

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && !falling && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [falling, onClose])

  useEffect(() => () => clearTimeout(timer.current), [])

  function forget() {
    unlockAudio()
    playWhoosh()
    setFalling(true)
    onConfirm()
    timer.current = setTimeout(() => {
      playButton(70, 0.6) // gone
      onClose()
    }, FALL_MS)
  }

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="forget-title"
      className="animate-fade-in fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden bg-black/90 p-4"
    >
      {!falling ? (
        <div className="animate-shake max-h-full w-full max-w-md overflow-y-auto rounded-3xl bg-night-2 p-6 text-center shadow-2xl ring-4 ring-red-500">
          <p className="text-5xl" aria-hidden="true">⚠️</p>
          <h2 id="forget-title" className="mt-2 text-2xl font-extrabold text-red-300">
            {many
              ? t('These {n} memories can never be brought back!', { n: memories.length })
              : t('This memory can never be brought back!')}
          </h2>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {shown.map((m) => (
              <div key={m.id} className="memory-faded">
                <MemoryOrb percentages={m.percentages} emotions={emotions} size="64px" />
              </div>
            ))}
          </div>
          {!many && <p className="mt-2 font-bold text-slate-300">“{memories[0].title}”</p>}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button autoFocus onClick={onClose} className="rounded-full bg-white px-6 py-2.5 font-extrabold text-night">
              {t('Cancel')}
            </button>
            <button onClick={forget} className="rounded-full bg-red-500 px-6 py-2.5 font-extrabold text-white hover:bg-red-400">
              {t('Forget forever')}
            </button>
          </div>
        </div>
      ) : (
        <>
          <p id="forget-title" className="absolute top-10 px-4 text-center text-lg font-bold uppercase tracking-widest text-slate-300">
            {t('Gone forever…')}
          </p>

          {/* the black hole */}
          <div className="forget-hole" aria-hidden="true" />

          {shown.map((m, i) => (
            <div
              key={m.id}
              className="forget-orb"
              style={{ '--x': `${(i - (shown.length - 1) / 2) * 96}px`, animationDelay: `${i * 0.12}s` }}
            >
              <div className="memory-faded">
                <MemoryOrb percentages={m.percentages} emotions={emotions} size="96px" />
              </div>
            </div>
          ))}

          {/* the dust that is left of them */}
          {Array.from({ length: 36 }, (_, i) => (
            <span
              key={i}
              className="forget-dust"
              aria-hidden="true"
              style={{
                '--dx': `${Math.cos(i * 2.4) * (60 + (i % 5) * 34)}px`,
                '--dy': `${-40 - (i % 7) * 30}px`,
                animationDelay: `${1.7 + (i % 9) * 0.07}s`,
              }}
            />
          ))}
        </>
      )}
    </div>
  )
}
