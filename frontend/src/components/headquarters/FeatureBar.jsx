import { KEYS } from './layout'
import { t } from '../../i18n'

/**
 * The console features as large buttons, easier to tap on a phone, with the
 * latest idea written under them.
 */
export default function FeatureBar({ asleep, idea, onKey, onAlarm }) {
  const labels = {
    eyes: t("See through Riley's eyes"),
    idea: t('Get an idea'),
    sleep: asleep ? t('Wake Riley up') : t('Put Riley to sleep'),
  }

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2 border-t border-white/10 px-4 pt-4">
        {KEYS.map((k) => (
          <button
            key={k.id}
            onClick={() => onKey(k.id)}
            className="rounded-full px-4 py-2 text-sm font-extrabold text-night transition hover:scale-105"
            style={{ background: k.color }}
          >
            {k.icon} {labels[k.id]}
          </button>
        ))}
        <button onClick={onAlarm} className="rounded-full bg-red-500 px-4 py-2 text-sm font-extrabold text-white transition hover:scale-105">
          🚨 {t('Puberty alarm')}
        </button>
      </div>
      {idea && (
        <p key={idea.key} className="animate-fade-in mx-4 mt-3 rounded-2xl bg-white px-4 py-2 text-center font-bold text-night">
          💡 {t("{name}'s idea: {idea}", { name: idea.emotion.name, idea: idea.emotion.idea })}
        </p>
      )}
    </>
  )
}
