import { t } from '../i18n'

/**
 * Shows in which of the two films something appears: the title followed by the
 * numbers 1 and 2, lit for the films it is in. `movies` is e.g. [1] or [1, 2].
 */
export default function MovieBadge({ movies = [], className = '' }) {
  const titles = movies.map((n) => (n === 2 ? t('Inside Out 2') : t('Inside Out')))
  const label = t('Appears in: {films}', { films: titles.join(', ') })

  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={`inline-flex items-center gap-1.5 rounded-full bg-black/30 py-0.5 pl-2.5 pr-1 text-[11px] font-bold normal-case tracking-wide text-white/80 ring-1 ring-white/15 ${className}`}
    >
      {t('Inside Out')}
      {[1, 2].map((n) => (
        <span
          key={n}
          className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-extrabold ${
            movies.includes(n) ? 'bg-yellow-400 text-night' : 'text-white/35 ring-1 ring-white/20'
          }`}
        >
          {n}
        </span>
      ))}
    </span>
  )
}
