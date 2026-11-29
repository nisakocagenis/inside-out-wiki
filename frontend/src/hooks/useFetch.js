import { useEffect, useEffectEvent, useState } from 'react'

/**
 * Runs an async function whenever `deps` change and tracks its state.
 * Returns { data, loading, error }. While a new request runs, the previous data
 * stays available. `deps` must be plain values (strings, numbers).
 */
export default function useFetch(fetcher, deps = []) {
  const key = JSON.stringify(deps)
  const [result, setResult] = useState({ key: null, data: null, error: null })
  const runFetcher = useEffectEvent(() => fetcher()) // always the latest function

  useEffect(() => {
    let cancelled = false // ignore stale responses after a newer request starts
    runFetcher()
      .then((data) => !cancelled && setResult({ key, data, error: null }))
      .catch((err) => !cancelled && setResult({ key, data: null, error: err.message }))
    return () => {
      cancelled = true
    }
  }, [key])

  // the result on hand belongs to another request: the new one is still loading
  const loading = result.key !== key
  return { data: result.data, loading, error: loading ? null : result.error }
}
