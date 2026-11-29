import { useState } from 'react'
import { t } from '../i18n'

/**
 * The official trailers of a film: a YouTube player on the left and, next to it,
 * the list to switch between them (under it on narrow screens).
 * `videos` come from TMDB: [{ key, name }], best one first.
 */
export default function Trailers({ videos }) {
  const [index, setIndex] = useState(0)
  const [autoplay, setAutoplay] = useState(false) // only after the visitor picks one
  const video = videos[index]
  const hasList = videos.length > 1

  function choose(i) {
    setIndex(i)
    setAutoplay(true)
  }

  return (
    <section id="trailer" className="mt-10 scroll-mt-24">
      <h2 className="text-2xl font-extrabold">{t('Trailer')}</h2>

      <div className={`mt-4 grid gap-4 ${hasList ? 'lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]' : 'max-w-3xl'}`}>
        <div>
          <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/15">
            <iframe
              key={video.key}
              src={`https://www.youtube-nocookie.com/embed/${video.key}?rel=0${autoplay ? '&autoplay=1' : ''}`}
              title={video.name}
              className="h-full w-full"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <p className="mt-2 text-sm text-white/70">{video.name}</p>
        </div>

        {hasList && (
          // on wide screens the list is as tall as the player column and scrolls inside it
          <div className="relative">
            <ul className="max-h-80 space-y-2 overflow-y-auto rounded-2xl bg-panel/80 p-2 ring-1 ring-white/10 lg:absolute lg:inset-0 lg:max-h-none">
              {videos.map((v, i) => (
                <li key={v.key}>
                  <button
                    onClick={() => choose(i)}
                    aria-pressed={i === index}
                    className={`flex w-full items-center gap-3 rounded-xl p-2 text-left transition ${
                      i === index ? 'bg-white/15 ring-2 ring-yellow-400' : 'hover:bg-white/10'
                    }`}
                  >
                    <img
                      src={`https://img.youtube.com/vi/${v.key}/mqdefault.jpg`}
                      alt=""
                      loading="lazy"
                      className="aspect-video w-28 shrink-0 rounded-lg object-cover"
                    />
                    <span className="line-clamp-3 text-sm font-bold">{v.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
