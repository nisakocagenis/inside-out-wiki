import { Link } from 'react-router-dom'
import MemoryOrb from '../MemoryOrb'
import { t } from '../../i18n'

/**
 * The memory tray under the console: pick an orb, choose an island, send it.
 * `orbRef(id, element)` tells the parent where each orb is, so it can fly from there.
 */
export default function MemoryTray({ memories, emotions, islands, island, selectedId, flyingId, ready, note, onSelect, onSend, orbRef }) {
  const islandName = (id) => islands.find((p) => p.id === id)?.name

  return (
    <div className="mt-4 rounded-2xl bg-panel/80 p-5 ring-1 ring-white/10">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold">{t('Send a memory to an island')}</h3>
          <p className="text-sm text-white/60">
            {t('1. Pick a memory orb · 2. Choose an island by its name · 3. Press the green SEND button')}
          </p>
        </div>
        <button
          onClick={onSend}
          disabled={!!flyingId}
          className={`rounded-full px-5 py-2 font-extrabold transition ${
            ready ? 'bg-green-500 text-night hover:bg-green-400' : 'bg-white/10 text-white/60'
          }`}
        >
          {t('Send to {island}', { island: island.name })}
        </button>
      </div>

      {memories.length === 0 ? (
        <p className="mt-4 text-sm text-white/70">
          {t('You have no memories yet.')}{' '}
          <Link to="/memories/new" className="font-bold text-yellow-400 underline">
            {t('Create one')}
          </Link>{' '}
          {t('and it will appear here.')}
        </p>
      ) : (
        <div className="mt-3 flex gap-4 overflow-x-auto px-1 py-3">
          {memories.map((m) => (
            <button
              key={m.id}
              ref={(element) => orbRef(m.id, element)}
              onClick={() => onSelect(selectedId === m.id ? null : m.id)}
              title={m.title}
              aria-pressed={selectedId === m.id}
              className="flex w-20 shrink-0 flex-col items-center gap-1 transition hover:-translate-y-1"
              style={{ opacity: flyingId === m.id ? 0.25 : 1 }}
            >
              <div
                className="rounded-full p-1"
                style={{ boxShadow: selectedId === m.id ? '0 0 0 3px #4ade80, 0 0 18px #4ade80' : 'none' }}
              >
                <MemoryOrb percentages={m.percentages} emotions={emotions} core={m.core} size="56px" />
              </div>
              <span className="w-full truncate text-center text-[11px] text-white/80">{m.title}</span>
              {m.island && (
                <span className="w-full truncate text-center text-[10px] text-green-300">
                  {t('on {island}', { island: islandName(m.island) })}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
      {note && <p className="mt-2 text-sm font-bold text-yellow-300">{note}</p>}
    </div>
  )
}
