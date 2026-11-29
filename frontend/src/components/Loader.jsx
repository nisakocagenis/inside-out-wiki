import { t } from '../i18n'

/** Three bouncing orbs shown while data loads. */
export default function Loader({ text = t('Loading…') }) {
  return (
    <div className="flex flex-col items-center gap-3 py-16" role="status">
      <div className="flex gap-2">
        {['bg-yellow-400', 'bg-blue-500', 'bg-red-500'].map((c, i) => (
          <span
            key={c}
            className={`h-4 w-4 animate-bounce rounded-full ${c}`}
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
      <p className="text-white/70">{text}</p>
    </div>
  )
}
