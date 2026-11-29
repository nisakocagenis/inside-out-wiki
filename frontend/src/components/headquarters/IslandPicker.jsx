import { t } from '../../i18n'

/** Every island by name: click one to bring it to the middle window. */
export default function IslandPicker({ islands, selectedIndex, countOf, onPick }) {
  return (
    <div className="p-4">
      <p className="mb-2 text-center text-xs font-bold uppercase tracking-wider text-white/60">{t('Choose an island')}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {islands.map((island, i) => {
          const chosen = i === selectedIndex
          const count = countOf(island.id)
          return (
            <button
              key={island.id}
              onClick={() => onPick(i)}
              aria-pressed={chosen}
              className={`flex items-center gap-2 rounded-full border-2 px-4 py-1.5 text-sm font-bold transition ${
                chosen ? 'scale-105 text-night' : 'bg-night/60 text-white hover:-translate-y-0.5 hover:bg-night'
              }`}
              style={{
                borderColor: island.color,
                background: chosen ? island.color : undefined,
                boxShadow: chosen ? `0 0 18px ${island.color}` : 'none',
              }}
            >
              {!chosen && <span className="h-3 w-3 rounded-full" style={{ background: island.color }} />}
              {island.name}
              {count > 0 && (
                <span className="rounded-full bg-black/25 px-1.5 text-xs" title={t('{n} memories on this island', { n: count })}>
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
