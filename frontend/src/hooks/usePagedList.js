import { useEffect, useEffectEvent, useState } from 'react'

/**
 * "Load more" list. `fetchPage(page)` must resolve to { results, totalPages }.
 * It starts over at page 1 whenever `deps` (search text, filters) change.
 */
export default function usePagedList(fetchPage, deps = []) {
  const filters = JSON.stringify(deps)
  const [wanted, setWanted] = useState({ filters, page: 1 })
  const [result, setResult] = useState({ key: null, filters: null, items: [], totalPages: 1, error: null })

  // new filters: go back to the first page (state adjusted during rendering)
  if (wanted.filters !== filters) setWanted({ filters, page: 1 })
  const page = wanted.filters === filters ? wanted.page : 1
  const key = `${filters}#${page}`
  const runFetch = useEffectEvent(() => fetchPage(page))

  useEffect(() => {
    let cancelled = false
    runFetch()
      .then((data) => {
        if (cancelled) return
        setResult((previous) => ({
          key,
          filters,
          items: page === 1 ? data.results : [...previous.items, ...data.results],
          totalPages: data.totalPages,
          error: null,
        }))
      })
      .catch((err) => {
        if (cancelled) return
        setResult((previous) => ({ ...previous, key, error: err.message }))
      })
    return () => {
      cancelled = true
    }
  }, [key, filters, page])

  const loading = result.key !== key
  const current = result.filters === filters // do the items belong to these filters?

  return {
    items: current ? result.items : [],
    loading,
    error: loading ? null : result.error,
    hasMore: current && page < result.totalPages,
    loadMore: () => setWanted({ filters, page: page + 1 }),
  }
}
