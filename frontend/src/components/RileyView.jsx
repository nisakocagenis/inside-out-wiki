import { useEffect, useState } from 'react'
import useFetch from '../hooks/useFetch'
import { getScenes, getFilmMoments, IMG_BASE } from '../services/api'
import { unlockAudio, playButton } from '../utils/sounds'
import RileyScene from './RileyScene'
import EmotionAvatar from './EmotionAvatar'
import Loader from './Loader'
import ErrorMessage from './ErrorMessage'
import { t } from '../i18n'

const SOURCES = [
  { id: 'film', label: '🎞 Film scenes' },
  { id: 'video', label: '▶ Trailers & clips' },
  { id: 'moment', label: "✏️ Riley's day" },
  { id: 'memory', label: '🔮 My memories' },
]

/**
 * "Through Riley's eyes": the big screen of Headquarters. It shows pictures and
 * official trailers of the films (TMDB), drawn moments from Riley's day (our
 * API) or the user's own memories. The chosen emotion changes the colors, the
 * movement and the thought. (Trailers play without any effect on top.)
 */
export default function RileyView({ emotions, memories, startEmotionId, onClose }) {
  const film = useFetch(getFilmMoments, [])
  const day = useFetch(getScenes, [])
  const [source, setSource] = useState('film')
  const [index, setIndex] = useState(0) // which item of the current source is on screen
  const [emotionId, setEmotionId] = useState(startEmotionId || 'joy')
  const [blinks, setBlinks] = useState(0) // changing it replays the eyelid animation

  const lists = {
    film: film.data?.stills || [],
    video: film.data?.videos || [],
    moment: day.data?.results || [],
    memory: memories,
  }
  const list = lists[source]
  const item = list[index]
  const request = source === 'moment' ? day : source === 'memory' ? null : film
  const emotion = emotions.find((e) => e.id === emotionId) || emotions[0]

  let thought = emotion.says
  if (source === 'moment' && item) thought = item.thoughts[emotion.id]
  if (source === 'memory' && item) thought = t('I remember this: "{title}".', { title: item.title })

  const blink = () => setBlinks((n) => n + 1)

  function show(i) {
    setIndex((i + list.length) % list.length)
    blink()
  }

  function chooseSource(id) {
    setSource(id)
    setIndex(0)
    blink()
  }

  function chooseEmotion(e, i) {
    unlockAudio()
    playButton(330 + i * 70)
    setEmotionId(e.id)
    blink()
  }

  // Esc closes the screen, the arrow keys move through the pictures
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (!list.length) return
      if (event.key === 'ArrowLeft') setIndex((i) => (i - 1 + list.length) % list.length)
      if (event.key === 'ArrowRight') setIndex((i) => (i + 1) % list.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, list.length])

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-black/90 p-3"
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div role="dialog" aria-modal="true" aria-label={t("Through Riley's eyes")} className="my-auto w-full max-w-3xl">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold sm:text-2xl">👁 {t("Through Riley's eyes")}</h2>
          <button onClick={onClose} aria-label={t('Close')} className="rounded-full bg-white/15 px-3 py-1.5 font-bold hover:bg-white/30">
            ✕
          </button>
        </div>

        <div className="mb-3 flex flex-wrap gap-2">
          {SOURCES.map((s) => (
            <button
              key={s.id}
              onClick={() => chooseSource(s.id)}
              aria-pressed={source === s.id}
              className={`rounded-full px-4 py-1.5 text-sm font-bold ${
                source === s.id ? 'bg-yellow-400 text-night' : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              {t(s.label)}
            </button>
          ))}
        </div>

        {request?.error && <ErrorMessage message={request.error} />}
        {request?.loading && !item && <Loader text={t("Opening Riley's eyes…")} />}
        {source === 'memory' && !item && <p className="py-10 text-center text-white/70">{t('Create a memory first, then watch it here.')}</p>}

        {item && (
          <>
            {/* the screen */}
            <div
              className="relative aspect-video overflow-hidden rounded-3xl bg-black"
              style={{ boxShadow: `0 0 0 4px ${emotion.color}, 0 0 60px ${emotion.color}88` }}
            >
              {source === 'video' ? (
                <iframe
                  key={item.id}
                  src={`https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&rel=0`}
                  title={item.name}
                  className="h-full w-full"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <>
                  <div className={`absolute inset-0 eyes-${emotion.id}`}>
                    {source === 'film' && (
                      <img src={`${IMG_BASE}/w1280${item.path}`} alt={t('Scene {n}', { n: index + 1 })} className="h-full w-full object-cover" />
                    )}
                    {source === 'memory' && <img src={item.image} alt={item.title} className="h-full w-full object-contain" />}
                    {source === 'moment' && (
                      <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label={item.name}>
                        <RileyScene id={item.id} />
                      </svg>
                    )}
                  </div>
                  {/* color of the emotion, the soft edge of Riley's view and her eyelids */}
                  <div className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: emotion.color }} />
                  <div className="eyes-vignette pointer-events-none absolute inset-0" />
                  <div key={blinks} aria-hidden="true">
                    <div className="eyelid eyelid-top" />
                    <div className="eyelid eyelid-bottom" />
                  </div>
                </>
              )}
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <button onClick={() => show(index - 1)} className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold hover:bg-white/20">
                {t('← Previous')}
              </button>
              <p className="min-w-0 truncate text-center text-sm text-white/70">
                {source === 'film' && t(item.movie === '2' ? 'Inside Out 2' : 'Inside Out')}
                {source === 'video' && item.name}
                {source === 'moment' && item.name}
                {source === 'memory' && item.title} · {index + 1}/{list.length}
              </p>
              <button onClick={() => show(index + 1)} className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold hover:bg-white/20">
                {t('Next →')}
              </button>
            </div>

            {/* small pictures to jump to any item */}
            <div className="mt-2 flex gap-2 overflow-x-auto p-1">
              {list.map((x, i) => (
                <button
                  key={x.id}
                  onClick={() => show(i)}
                  title={x.name || x.title || t('Scene {n}', { n: i + 1 })}
                  aria-label={x.name || x.title || t('Scene {n}', { n: i + 1 })}
                  className={`h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-white/10 text-[11px] font-bold transition ${
                    i === index ? 'ring-3 ring-yellow-400' : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  {source === 'film' && <img src={`${IMG_BASE}/w300${x.path}`} alt="" loading="lazy" className="h-full w-full object-cover" />}
                  {source === 'video' && <img src={`https://img.youtube.com/vi/${x.id}/mqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />}
                  {source === 'memory' && <img src={x.image} alt="" className="h-full w-full object-cover" />}
                  {source === 'moment' && <span className="block p-1">{x.name}</span>}
                </button>
              ))}
            </div>
          </>
        )}

        {/* what the emotion at the controls thinks about it */}
        <div className="mt-3 flex items-center gap-3">
          <EmotionAvatar key={emotion.id} emotion={emotion} size={52} />
          <p key={`${emotion.id}-${thought}`} className="animate-fade-in rounded-2xl bg-white px-4 py-2 text-sm font-bold text-night">
            {thought}
          </p>
        </div>

        <p className="mt-3 text-xs font-bold uppercase tracking-wider text-white/60">{t('Who is at the controls?')}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {emotions.map((e, i) => (
            <button
              key={e.id}
              onClick={() => chooseEmotion(e, i)}
              title={e.name}
              aria-label={e.name}
              aria-pressed={e.id === emotion.id}
              className="rounded-full p-0.5 transition hover:scale-110"
              style={{ boxShadow: e.id === emotion.id ? `0 0 0 3px #fff, 0 0 16px ${e.color}` : 'none' }}
            >
              <EmotionAvatar emotion={e} size={38} />
            </button>
          ))}
          {source !== 'video' && (
            <button onClick={blink} className="ml-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold hover:bg-white/20">
              {t('Blink')}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
