import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { getEmotion, getEmotions } from '../services/api'
import MovieBadge from '../components/MovieBadge'
import EmotionStage from '../components/EmotionStage'
import EmotionAvatar from '../components/EmotionAvatar'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import { t } from '../i18n'

/**
 * Details of one emotion (route /emotions/:id). It opens as a window on top of
 * the Emotions list, so the list keeps its search and filter underneath.
 */
export default function EmotionDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data, loading, error } = useFetch(() => getEmotion(id), [id])
  const { data: all } = useFetch(() => getEmotions({ limit: 50 }), [])
  const e = data?.id === id ? data : null // ignore the previous emotion while loading

  const list = all?.results || []
  const index = list.findIndex((x) => x.id === id)
  const previous = index >= 0 ? list[(index - 1 + list.length) % list.length] : null
  const next = index >= 0 ? list[(index + 1) % list.length] : null

  const close = () => navigate('/emotions')

  // Esc closes the window, arrow keys switch between emotions
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') navigate('/emotions')
      if (event.key === 'ArrowLeft' && previous) navigate(`/emotions/${previous.id}`)
      if (event.key === 'ArrowRight' && next) navigate(`/emotions/${next.id}`)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate, previous, next])

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-night/80 p-3 backdrop-blur-sm"
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={e ? e.name : t('Emotion details')}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 ring-1 ring-white/15 sm:p-8"
        style={{ background: `linear-gradient(145deg, ${e?.color || '#6d5bd0'}55, var(--color-panel) 60%, var(--color-night-2))` }}
      >
        <button
          onClick={close}
          aria-label={t('Close')}
          className="absolute right-4 top-4 z-20 rounded-full bg-black/30 px-3 py-1.5 font-bold hover:bg-black/50"
        >
          ✕
        </button>

        {error && <ErrorMessage message={error} />}
        {!error && !e && loading && <Loader text={t('Loading emotion…')} />}

        {e && (
          <div key={e.id} className="animate-fade-in">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <EmotionStage emotion={e} />

              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-4xl font-extrabold sm:text-5xl" style={{ color: e.color }}>
                  {e.name}
                </h2>
                <p className="mt-1 text-lg font-bold text-white/85">{e.role}</p>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:justify-start">
                  <MovieBadge movies={e.movies} />
                  <span className="text-sm text-white/60">{t('voiced by {name}', { name: e.voicedBy })}</span>
                </div>
                <p className="mt-4 leading-relaxed text-white/90">{e.description}</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                  {e.traits.map((trait) => (
                    <span key={trait} className="rounded-full px-3 py-1 text-sm font-bold text-night" style={{ background: e.color }}>
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <InfoBox title={t('What they do for Riley')} color={e.color} className="sm:col-span-2">
                {e.job}
              </InfoBox>
              <InfoBox title={t('How they look')} color={e.color}>
                {e.appearance}
              </InfoBox>
              <InfoBox title={t('Takes the controls when…')} color={e.color}>
                <ul className="list-inside list-disc space-y-1">
                  {e.takesOverWhen.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </InfoBox>
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link to={`/movies/${e.movieTmdbId}`} className="rounded-full bg-white/15 px-5 py-2 font-bold hover:bg-white/25">
                {t('See the movie')}
              </Link>
              <Link to="/memories/new" className="rounded-full bg-yellow-400 px-5 py-2 font-bold text-night">
                {t('Create a memory')}
              </Link>
            </div>

            {previous && next && (
              <div className="mt-6 flex justify-between border-t border-white/10 pt-4">
                <NeighborLink emotion={previous} direction="←" />
                <NeighborLink emotion={next} direction="→" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function InfoBox({ title, color, className = '', children }) {
  return (
    <section className={`rounded-2xl bg-black/25 p-4 ${className}`}>
      <h3 className="text-sm font-extrabold uppercase tracking-wider" style={{ color }}>
        {title}
      </h3>
      <div className="mt-1.5 text-sm leading-relaxed text-white/85">{children}</div>
    </section>
  )
}

function NeighborLink({ emotion, direction }) {
  return (
    <Link to={`/emotions/${emotion.id}`} className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-bold hover:bg-white/20">
      {direction === '←' && direction}
      <EmotionAvatar key={emotion.id} emotion={emotion} size={24} />
      {emotion.name}
      {direction === '→' && direction}
    </Link>
  )
}
