import { useState } from 'react'
import usePagedList from '../hooks/usePagedList'
import { getPlaces } from '../services/api'
import PlaceCard from '../components/PlaceCard'
import Headquarters from '../components/Headquarters'
import SearchBar from '../components/SearchBar'
import LoadMore from '../components/LoadMore'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import { t } from '../i18n'

/** Mind World: the control room on top, then every place as a searchable list. */
export default function Places() {
  const [query, setQuery] = useState('')
  const [movie, setMovie] = useState('')

  const { items, loading, error, hasMore, loadMore } = usePagedList(
    (page) => getPlaces({ q: query, movie, page, limit: 6 }),
    [query, movie],
  )

  return (
    <div>
      <h1 className="text-3xl font-extrabold">{t('Mind World')}</h1>
      <p className="mt-1 text-white/70">{t("Places inside Riley's head, from Headquarters to the Memory Dump.")}</p>

      <div className="mt-5">
        <Headquarters />
      </div>

      <h2 className="mt-12 text-2xl font-extrabold">{t('All places')}</h2>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <SearchBar value={query} onChange={setQuery} placeholder={t('Search places…')} />
        </div>
        <select
          value={movie}
          onChange={(e) => setMovie(e.target.value)}
          className="rounded-full border border-white/20 bg-night-2 px-4 py-2.5"
          aria-label={t('Filter by movie')}
        >
          <option value="">{t('Both movies')}</option>
          <option value="1">{t('Inside Out')}</option>
          <option value="2">{t('Inside Out 2')}</option>
        </select>
      </div>

      {error && <ErrorMessage message={error} />}
      {!error && loading && items.length === 0 && <Loader text={t('Loading places…')} />}
      {!error && !loading && items.length === 0 && (
        <p className="py-16 text-center text-white/60">{t('No places match your search.')}</p>
      )}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {items.map((p) => (
          <PlaceCard key={p.id} place={p} />
        ))}
      </div>

      {!error && <LoadMore hasMore={hasMore} loading={loading && items.length > 0} onClick={loadMore} />}
    </div>
  )
}
