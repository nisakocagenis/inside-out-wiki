import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import useFetch from '../hooks/useFetch'
import { getEmotions, getPlaces } from '../services/api'
import { getMemories, getFadedMemories, fadeMemory, restoreMemory, deleteMemory } from '../utils/memoryStore'
import MemoryDump from '../components/MemoryDump'
import FadingOrb from '../components/FadingOrb'
import ForgetDialog from '../components/ForgetDialog'
import Bookshelf from '../components/Bookshelf'
import MemoryViewer from '../components/MemoryViewer'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import EmotionAvatar from '../components/EmotionAvatar'
import { t } from '../i18n'

export default function Memories() {
  const [reload, setReload] = useState(0) // bump to re-read memories after a change
  const { data: emotionData, loading: loadingE, error } = useFetch(() => getEmotions({ limit: 50 }), [])
  const { data: placeData } = useFetch(() => getPlaces({ limit: 50 }), [])
  const { data: memories, loading: loadingM } = useFetch(getMemories, [reload])
  const { data: faded } = useFetch(getFadedMemories, [reload])
  const [fading, setFading] = useState(null) // { memory, from } of the orb flying to the dump
  const dumpRef = useRef(null)
  const [forgetting, setForgetting] = useState(null) // memories shown in the last warning
  const [filter, setFilter] = useState('') // '' = show all
  const [viewer, setViewer] = useState(null) // { memory, rect } of the opened orb

  // Loader only the first time: while re-reading after a change, the page (and
  // any running delete or forget animation) has to stay on screen
  if ((loadingE && !emotionData) || (loadingM && !memories)) return <Loader text={t('Opening the library…')} />
  if (error) return <ErrorMessage message={error} />

  const emotions = emotionData.results
  // Library order = order they were added (oldest first)
  const ordered = [...memories].sort((a, b) => a.createdAt - b.createdAt)

  const refresh = () => setReload((n) => n + 1)

  /** Delete: the memory fades right away, then its gray orb travels to the dump. */
  async function handleDelete(memory, from) {
    await fadeMemory(memory.id)
    setViewer(null)
    setFading({ memory, from })
    refresh()
  }

  async function handleRestore(id) {
    await restoreMemory(id)
    refresh()
  }

  /** Confirmed in the warning: remove the memories for good. */
  async function handleForget() {
    await Promise.all(forgetting.map((m) => deleteMemory(m.id)))
    refresh()
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">{t('My memory library')}</h1>
          <p className="mt-1 text-white/70">
            {memories.length === 1
              ? t('1 memory on the shelves. Click an orb to open it.')
              : t('{n} memories on the shelves. Click an orb to open it.', { n: memories.length })}
          </p>
        </div>
        <Link to="/memories/new" className="rounded-full bg-yellow-400 px-6 py-2.5 font-extrabold text-night">
          {t('+ New memory')}
        </Link>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-sm text-white/50">{t('Highlight:')}</span>
        <FilterChip active={filter === ''} onClick={() => setFilter('')}>
          {t('All')}
        </FilterChip>
        {/* every emotion of both films can be highlighted */}
        {emotions.map((c) => (
          <FilterChip key={c.id} active={filter === c.id} onClick={() => setFilter(c.id)} color={c.color}>
            <span className="flex items-center gap-1.5">
              <EmotionAvatar emotion={c} size={20} ring={false} /> {c.name}
            </span>
          </FilterChip>
        ))}
      </div>

      <div className="mt-6">
        <Bookshelf
          memories={ordered}
          emotions={emotions}
          dimId={filter}
          onOpen={(memory, rect) => setViewer({ memory, rect })}
        />
      </div>

      <MemoryDump
        ref={dumpRef}
        // the orb that is still flying has not landed yet
        memories={(faded || []).filter((m) => m.id !== fading?.memory.id)}
        emotions={emotions}
        onRestore={handleRestore}
        onForget={setForgetting}
      />

      {forgetting && (
        <ForgetDialog
          memories={forgetting}
          emotions={emotions}
          onConfirm={handleForget}
          onClose={() => setForgetting(null)}
        />
      )}

      {fading && (
        <FadingOrb
          memory={fading.memory}
          emotions={emotions}
          from={fading.from}
          targetRef={dumpRef}
          onArrive={() => setFading(null)}
        />
      )}

      {viewer && (
        <MemoryViewer
          memory={viewer.memory}
          emotions={emotions}
          fromRect={viewer.rect}
          islandName={placeData?.results.find((p) => p.id === viewer.memory.island)?.name}
          onClose={() => setViewer(null)}
          onDelete={handleDelete}
        />
      )}
    </div>
  )
}

function FilterChip({ active, onClick, color, children }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-1.5 text-sm font-bold transition ${
        active ? 'text-night' : 'bg-white/10 hover:bg-white/20'
      }`}
      style={active ? { background: color || 'var(--color-yellow-400)' } : undefined}
    >
      {children}
    </button>
  )
}
