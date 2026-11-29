import { t } from '../i18n'

/** Shown when a request fails; `message` says what went wrong. */
export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="mx-auto my-10 max-w-md rounded-2xl border border-red-400/40 bg-red-500/10 p-6 text-center">
      <p className="text-lg font-bold">{t('Failed to load data')}</p>
      {message && <p className="mt-1 text-sm text-white/70">{message}</p>}
      {onRetry && (
        <button onClick={onRetry} className="mt-4 rounded-full bg-red-500 px-4 py-2 text-sm font-bold">
          {t('Try again')}
        </button>
      )}
    </div>
  )
}
