import { Link } from 'react-router-dom'
import EmotionAvatar from './EmotionAvatar'
import MovieBadge from './MovieBadge'
import { t } from '../i18n'

/** One emotion in the list; clicking it opens its details. */
export default function EmotionCard({ emotion }) {
  return (
    <Link
      to={`/emotions/${emotion.id}`}
      className="group relative overflow-hidden rounded-2xl p-5 ring-1 ring-white/10 transition hover:-translate-y-1"
      style={{ background: `linear-gradient(145deg, ${emotion.color}33, var(--color-panel) 70%)` }}
    >
      <div className="mb-3 w-fit">
        <div className={`emo-${emotion.id}`}>
          <EmotionAvatar emotion={emotion} size={96} />
        </div>
      </div>
      <h3 className="text-xl font-extrabold" style={{ color: emotion.color }}>
        {emotion.name}
      </h3>
      <p className="text-sm text-white/60">{emotion.role}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
        <MovieBadge movies={emotion.movies} />
        <span className="text-xs text-white/50">{t('voiced by {name}', { name: emotion.voicedBy })}</span>
      </div>
    </Link>
  )
}
