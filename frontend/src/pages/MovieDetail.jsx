import { Link, useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { getMovie, getEmotions, pickTrailers, IMG_BASE, MOVIE_IDS } from '../services/api'
import Trailers from '../components/Trailers'
import Loader from '../components/Loader'
import { formatDate } from '../utils/formatDate'
import ErrorMessage from '../components/ErrorMessage'
import EmotionAvatar from '../components/EmotionAvatar'
import { t } from '../i18n'

export default function MovieDetail() {
  const { id } = useParams()
  const { data: movie, loading, error } = useFetch(() => getMovie(id), [id])

  // Emotions that appear in this movie (from our own API, matched by TMDB id)
  const { data: emotionData, loading: loadingEmotions, error: emotionError } = useFetch(() => getEmotions({ limit: 50 }), [])
  const related = (emotionData?.results || []).filter((e) => e.movies.some((n) => MOVIE_IDS[n] === Number(id)))


  if (loading) return <Loader text={t('Loading movie…')} />
  if (error) return <ErrorMessage message={error} />

  const director = movie.credits?.crew.find((c) => c.job === 'Director')
  const cast = movie.credits?.cast.slice(0, 12) || []
  const trailers = pickTrailers(movie)

  return (
    <div>
      <Link to="/movies" className="text-sm text-yellow-400 hover:underline">
        {t('← All movies')}
      </Link>

      <div className="mt-4 grid gap-8 md:grid-cols-[280px_1fr]">
        {movie.poster_path ? (
          <img
            src={`${IMG_BASE}/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full max-w-xs rounded-2xl shadow-2xl"
          />
        ) : (
          <div className="flex aspect-[2/3] items-center justify-center rounded-2xl bg-night-2">{t('No poster')}</div>
        )}

        <div>
          <h1 className="text-4xl font-extrabold">{movie.title}</h1>
          {movie.tagline && <p className="mt-1 italic text-white/60">{movie.tagline}</p>}

          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            {movie.release_date && <Badge>{formatDate(movie.release_date)}</Badge>}
            {movie.runtime > 0 && <Badge>{t('{n} min', { n: movie.runtime })}</Badge>}
            {movie.vote_average > 0 && <Badge>⭐ {movie.vote_average.toFixed(1)}</Badge>}
            {movie.genres.map((g) => (
              <Badge key={g.id}>{g.name}</Badge>
            ))}
          </div>

          <p className="mt-5 leading-relaxed text-white/80">{movie.overview || t('No description available.')}</p>
          {director && (
            <p className="mt-4 text-sm text-white/70">
              {t('Directed by')} <strong className="text-white">{director.name}</strong>
            </p>
          )}
          {trailers.length > 0 && (
            <button
              onClick={() => document.getElementById('trailer')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
              className="mt-5 rounded-full bg-yellow-400 px-6 py-2.5 font-extrabold text-night transition hover:scale-105"
            >
              {t('▶ Watch the trailer')}
            </button>
          )}
        </div>
      </div>

      {/* the key starts the player over when another film is opened */}
      {trailers.length > 0 && <Trailers key={movie.id} videos={trailers} />}

      {loadingEmotions && <Loader text={t('Loading emotions…')} />}
      {emotionError && <ErrorMessage message={emotionError} />}

      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="text-2xl font-extrabold">{t('Emotions in this movie')}</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {related.map((e) => (
              <Link
                key={e.id}
                to={`/emotions/${e.id}`}
                className="flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 font-bold text-night"
                style={{ background: e.color }}
              >
                <EmotionAvatar emotion={e} size={32} ring={false} /> {e.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      {cast.length > 0 && (
        <section className="mt-10">
          <h2 className="text-2xl font-extrabold">{t('Cast')}</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
            {cast.map((c) => (
              <div key={c.credit_id} className="overflow-hidden rounded-xl bg-panel/80 text-center">
                {c.profile_path ? (
                  <img src={`${IMG_BASE}/w185${c.profile_path}`} alt={c.name} loading="lazy" className="aspect-[2/3] w-full object-cover" />
                ) : (
                  <div className="flex aspect-[2/3] items-center justify-center bg-night-2 text-3xl">👤</div>
                )}
                <div className="p-2">
                  <p className="text-sm font-bold leading-tight">{c.name}</p>
                  <p className="text-xs text-white/55">{c.character?.replace('(voice)', t('(voice)'))}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

function Badge({ children }) {
  return <span className="rounded-full bg-white/10 px-3 py-1">{children}</span>
}
