import { useRef, useState } from 'react'
import SoundtrackPlayer from './SoundtrackPlayer'
import useWanderer from '../hooks/useWanderer'
import { t } from '../i18n'

const characterSize = () => (window.innerWidth < 640 ? 88 : 132)

/**
 * Bing Bong wanders along the bottom of every page. Click him and the movie's
 * soundtrack opens while he dances; close the player and he walks on.
 * The button in the lower left corner hides him and brings him back.
 */
export default function BingBong() {
  const [playing, setPlaying] = useState(false)
  const [hidden, setHidden] = useState(false)
  const wrapRef = useRef(null) // moves left and right
  const bodyRef = useRef(null) // hops, sways and turns
  const toggleRef = useRef(null) // the hide / bring back button he does not walk over
  const { goTo, setHovered } = useWanderer({ wrapRef, bodyRef, keepClearRef: toggleRef, playing, hidden, size: characterSize })

  /** Start the music; on wide screens glide aside so the player does not cover him. */
  function startMusic() {
    if (window.innerWidth >= 640) goTo(window.innerWidth - 400 - characterSize())
    setPlaying(true)
  }

  function toggle() {
    setPlaying(false) // hiding him also stops the music
    setHidden(!hidden)
  }

  const toggleButton = (
    <button
      ref={toggleRef}
      onClick={toggle}
      className="fixed bottom-3 left-3 z-40 rounded-full bg-pink-400 px-4 py-2 text-sm font-bold text-night shadow-lg transition hover:bg-pink-300"
    >
      {hidden ? t('Bring Bing Bong back') : t('Hide Bing Bong')}
    </button>
  )

  if (hidden) return toggleButton

  return (
    <>
      {toggleButton}

      <div
        ref={wrapRef}
        className="fixed bottom-1 left-0 z-40 w-[88px] will-change-transform sm:w-[132px]"
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        {/* says what a click does; it peeks out again and again, also while he walks */}
        {!playing && (
          <span className="bubble-peek pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-bold text-night shadow">
            {t('Click me for music! 🎵')}
          </span>
        )}
        {playing &&
          ['♪', '♫', '♪'].map((note, i) => (
            <span
              key={i}
              className="animate-note pointer-events-none absolute top-2 text-2xl font-bold text-pink-300"
              style={{ left: `${10 + i * 35}%`, animationDelay: `${i * 0.5}s` }}
            >
              {note}
            </span>
          ))}

        <button
          onClick={startMusic}
          aria-label={t('Bing Bong: play the Inside Out soundtrack')}
          className="block w-full cursor-pointer transition-transform duration-300 hover:scale-105"
        >
          <span ref={bodyRef} className="block origin-bottom will-change-transform">
            <img
              src="/bing-bong.png"
              alt="Bing Bong"
              draggable="false"
              className="w-full drop-shadow-[0_8px_10px_rgba(0,0,0,.45)]"
            />
          </span>
        </button>
      </div>

      {playing && (
        <div className="animate-fade-in fixed right-4 top-20 z-[45] max-h-[calc(100svh-6rem)] w-[min(360px,calc(100vw-2rem))] overflow-y-auto rounded-2xl bg-panel p-3 shadow-2xl ring-2 ring-pink-400 sm:bottom-4 sm:top-auto sm:max-h-[calc(100svh-2rem)]">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-sm font-extrabold">{t('🎵 Inside Out soundtrack')}</p>
            <button
              onClick={() => setPlaying(false)}
              className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold hover:bg-white/20"
            >
              {t('Stop ✕')}
            </button>
          </div>
          <SoundtrackPlayer />
          <p className="mt-2 text-xs text-white/60">{t('If the music does not start by itself, press ▶ in the player.')}</p>
        </div>
      )}
    </>
  )
}
