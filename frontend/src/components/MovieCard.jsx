import { Link } from 'react-router-dom'
import { IMG_BASE } from '../services/api'
import { t } from '../i18n'

/** Poster card of one film, linking to its detail page. */
export default function MovieCard({ movie }) {
  const year = movie.release_date?.slice(0, 4) || t('TBA')
  return (
    <Link
      to={`/movies/${movie.id}`}
      className="group overflow-hidden rounded-2xl bg-panel/80 ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-yellow-400"
    >
      {movie.poster_path ? (
        <img
          src={`${IMG_BASE}/w342${movie.poster_path}`}
          alt={movie.title}
          loading="lazy"
          className="aspect-[2/3] w-full object-cover"
        />
      ) : (
        <div className="flex aspect-[2/3] items-center justify-center bg-night-2 text-white/40">
          {t('No poster')}
        </div>
      )}
      <div className="p-3">
        <h3 className="font-bold leading-tight">{movie.title}</h3>
        <p className="mt-1 text-sm text-white/60">
          {year} · ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : '–'}
        </p>
      </div>
    </Link>
  )
}
