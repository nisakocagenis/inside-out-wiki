import { forwardRef } from 'react'
import MemoryOrb from './MemoryOrb'
import { t } from '../i18n'

/**
 * The Memory Dump: the dark pit where deleted memories lie as gray orbs. They
 * can still be brought back, or forgotten for good (`onForget` gets the list of
 * memories). The ref marks the place the falling orb flies to.
 */
const MemoryDump = forwardRef(function MemoryDump({ memories, emotions, onRestore, onForget }, pitRef) {
  return (
    <section
      aria-label={t('The Memory Dump')}
      className="mt-10 overflow-hidden rounded-3xl ring-1 ring-white/10"
      style={{ background: 'radial-gradient(ellipse at 50% 100%, #000 0%, #171321 45%, #3a3449 100%)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-200">🕳️ {t('The Memory Dump')}</h2>
          <p className="mt-1 text-sm text-slate-400">{t('Faded memories end up here. You can still call one back.')}</p>
        </div>
        {memories.length > 0 && (
          <button onClick={() => onForget(memories)} className="rounded-full bg-red-500/20 px-4 py-2 text-sm font-bold text-red-200 hover:bg-red-500/30">
            {t('Forget them all forever')}
          </button>
        )}
      </div>

      <div ref={pitRef} className="flex min-h-36 flex-wrap items-end justify-center gap-4 px-5 pb-6">
        {memories.length === 0 && <p className="self-center text-sm text-slate-500">{t('Nothing has faded yet.')}</p>}
        {memories.map((m) => (
          <div key={m.id} className="animate-fade-in flex w-24 flex-col items-center gap-1">
            <div className="memory-faded">
              <MemoryOrb percentages={m.percentages} emotions={emotions} size="56px" />
            </div>
            <span className="w-full truncate text-center text-xs text-slate-400" title={m.title}>
              {m.title}
            </span>
            <button onClick={() => onRestore(m.id)} className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold hover:bg-white/25">
              {t('↺ Bring back')}
            </button>
            <button onClick={() => onForget([m])} className="rounded-full bg-red-500/20 px-2.5 py-0.5 text-[11px] font-bold text-red-200 hover:bg-red-500/35">
              {t('Forget forever')}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
})

export default MemoryDump
