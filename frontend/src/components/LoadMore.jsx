import { t } from '../i18n'

/** "Load more" button shown under paged lists. */
export default function LoadMore({ hasMore, loading, onClick }) {
  if (!hasMore) return null
  return (
    <div className="mt-8 text-center">
      <button
        onClick={onClick}
        disabled={loading}
        className="rounded-full bg-yellow-400 px-6 py-2.5 font-bold text-night transition hover:bg-yellow-300 disabled:opacity-50"
      >
        {loading ? t('Loading…') : t('Load more')}
      </button>
    </div>
  )
}
