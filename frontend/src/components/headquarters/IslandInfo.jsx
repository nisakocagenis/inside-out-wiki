import EmotionAvatar from '../EmotionAvatar'
import { t } from '../../i18n'

/** Two cards under the scene: the selected island and the emotion at the controls. */
export default function IslandInfo({ island, memoryCount, activeEmotion }) {
  const card = 'rounded-2xl bg-panel/80 p-5 ring-1 ring-white/10'

  return (
    <div className="mt-4 grid gap-4 md:grid-cols-2">
      <div className={card}>
        <p className="text-xs font-bold uppercase tracking-wider" style={{ color: island.color }}>
          {island.type}
        </p>
        <h2 className="mt-1 text-2xl font-extrabold">{island.name}</h2>
        <p className="mt-2 text-sm text-white/75">{island.description}</p>
        <p className="mt-2 text-xs font-bold text-white/60">
          {memoryCount === 1 ? t('1 memory on this island') : t('{n} memories on this island', { n: memoryCount })}
        </p>
      </div>

      <div className={card}>
        {activeEmotion ? (
          <div className="flex items-center gap-4">
            <EmotionAvatar key={activeEmotion.id} emotion={activeEmotion} size={72} />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white/50">{t('At the controls')}</p>
              <h3 className="text-xl font-extrabold" style={{ color: activeEmotion.color }}>
                {t('{name} takes over!', { name: activeEmotion.name })}
              </h3>
              <p className="text-sm text-white/70">
                {activeEmotion.role} · {activeEmotion.traits.join(', ')}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-white/60">
            {t(
              "Press an emotion's button on the console and it will pop up to take the controls. Click an island's name (or a side window) to visit another island of personality.",
            )}
          </p>
        )}
      </div>
    </div>
  )
}
