import { useEffect, useState } from 'react'
import { t } from '../i18n'

/**
 * Controlled text search. The parent only hears about changes after the user
 * stops typing for `delay` ms, so we do not call the API on every keystroke.
 */
export default function SearchBar({ value, onChange, placeholder = t('Search…'), delay = 400 }) {
  const [text, setText] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => onChange(text), delay)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])

  return (
    <input
      type="search"
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-white placeholder-white/50 outline-none focus:border-yellow-400"
    />
  )
}
