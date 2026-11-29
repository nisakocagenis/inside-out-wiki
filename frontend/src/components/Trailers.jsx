import { useState } from 'react'
import { t } from '../i18n'

/**
 * The official trailers of a film in a YouTube player, with buttons to switch
 * between them. `videos` come from TMDB: [{ key, name }], best one first.
 */
export default function Trailers({ videos }) {
  const [index, setIndex] = useState(0)
  const [autoplay, setAutoplay] = useState(false) // only after the visitor picks one
  const video = videos[index]

  return (
    <section id="trailer" className="mt-10 scroll-mt-24">
      <h2 className="text-2xl font-extrabold">{t('Trailer')}</h2>

      <div className="mt-4 aspect-video w-full max-w-3xl overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/15">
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

      {videos.length > 1 && (
        <div className="mt-3 flex max-w-3xl gap-3 overflow-x-auto p-1">
          {videos.map((v, i) => (
            <button
              key={v.key}
              onClick={() => {
                setIndex(i)
                setAutoplay(true)
              }}
              title={v.name}
              aria-label={v.name}
              aria-pressed={i === index}
              className={`w-36 shrink-0 overflow-hidden rounded-lg transition ${
                i === index ? 'ring-3 ring-yellow-400' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img src={`https://img.youtube.com/vi/${v.key}/mqdefault.jpg`} alt="" loading="lazy" className="aspect-video w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
