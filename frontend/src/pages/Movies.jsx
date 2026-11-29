import { useState } from 'react'
import useFetch from '../hooks/useFetch'
import { getMainMovies } from '../services/api'
import MovieCard from '../components/MovieCard'
import SearchBar from '../components/SearchBar'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import { t, getLocale } from '../i18n'

export default function Movies() {
  const { data: movies, loading, error } = useFetch(getMainMovies, [])
  const [query, setQuery] = useState('')
  const [year, setYear] = useState('')

  if (loading) return <Loader text={t('Loading movies…')} />
  if (error) return <ErrorMessage message={error} />

  // Only two movies, so search and year filtering happen right here in the browser
  const years = [...new Set(movies.map((m) => m.release_date.slice(0, 4)))].sort().reverse()
  const visible = movies.filter(
    (m) =>
      m.title.toLocaleLowerCase(getLocale()).includes(query.trim().toLocaleLowerCase(getLocale())) &&
      (!year || m.release_date.startsWith(year)),
  )

  return (
    <div>
      <h1 className="text-3xl font-extrabold">{t('Movies')}</h1>
      <p className="mt-1 text-white/70">{t('The two Disney/Pixar films about Riley and her emotions.')}</p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <SearchBar value={query} onChange={setQuery} placeholder={t('Search movies by title…')} delay={200} />
        </div>
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="rounded-full border border-white/20 bg-night-2 px-4 py-2.5"
          aria-label={t('Filter by year')}
        >
          <option value="">{t('All years')}</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      {visible.length === 0 && <p className="py-16 text-center text-white/60">{t('No movies found. Try another search.')}</p>}

      <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {visible.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </div>
  )
}
