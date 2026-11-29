import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import usePagedList from '../hooks/usePagedList'
import { getEmotions } from '../services/api'
import EmotionCard from '../components/EmotionCard'
import SearchBar from '../components/SearchBar'
import LoadMore from '../components/LoadMore'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import { t } from '../i18n'

export default function Emotions() {
  const [query, setQuery] = useState('')
  const [movie, setMovie] = useState('') // '' = all, '1' or '2'

  const { items, loading, error, hasMore, loadMore } = usePagedList(
    (page) => getEmotions({ q: query, movie, page, limit: 6 }),
    [query, movie],
  )

  const tabs = [
    { value: '', label: t('All') },
    { value: '1', label: t('Inside Out') },
    { value: '2', label: t('Inside Out 2') },
  ]

  return (
    <div>
      <h1 className="text-3xl font-extrabold">{t('Emotions')}</h1>
      <p className="mt-1 text-white/70">{t("The feelings that run Riley's Headquarters. Click one to get to know them.")}</p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex-1">
          <SearchBar value={query} onChange={setQuery} placeholder={t('Search emotions…')} />
        </div>
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setMovie(tab.value)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                movie === tab.value ? 'bg-yellow-400 text-night' : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {error && <ErrorMessage message={error} />}
      {!error && loading && items.length === 0 && <Loader text={t('Loading emotions…')} />}
      {!error && !loading && items.length === 0 && (
        <p className="py-16 text-center text-white/60">{t('No emotions match your search.')}</p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((e) => (
          <EmotionCard key={e.id} emotion={e} />
        ))}
      </div>

      {!error && <LoadMore hasMore={hasMore} loading={loading && items.length > 0} onClick={loadMore} />}

      {/* the selected emotion (/emotions/:id) opens here */}
      <Outlet />
    </div>
  )
}
