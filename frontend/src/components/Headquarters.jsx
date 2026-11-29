import { useRef, useState } from 'react'
import useFetch from '../hooks/useFetch'
import useConsole from '../hooks/useConsole'
import useMemoryDelivery from '../hooks/useMemoryDelivery'
import { getPlaces, getEmotions } from '../services/api'
import RileyView from './RileyView'
import Loader from './Loader'
import ErrorMessage from './ErrorMessage'
import SceneDefs from './headquarters/SceneDefs'
import IslandSign from './headquarters/IslandSign'
import IslandWindow from './headquarters/IslandWindow'
import ActiveEmotion from './headquarters/ActiveEmotion'
import ConsoleDeck from './headquarters/ConsoleDeck'
import { SendButton, FeatureKeys, AlarmButton, EmotionButtons } from './headquarters/ConsoleControls'
import { IdeaBulb, SleepOverlay, AlarmOverlay } from './headquarters/SceneEffects'
import FeatureBar from './headquarters/FeatureBar'
import IslandPicker from './headquarters/IslandPicker'
import MemoryTray from './headquarters/MemoryTray'
import IslandInfo from './headquarters/IslandInfo'
import MemoryFlight from './headquarters/MemoryFlight'
import { TITLE_HEIGHT, WINDOWS } from './headquarters/layout'
import { t } from '../i18n'

/**
 * The control room of Mind World: windows to the islands of personality, the
 * console, and the tray for sending memories. This component loads the data and
 * connects the parts in ./headquarters; the behavior lives in two hooks.
 */
export default function Headquarters() {
  const places = useFetch(() => getPlaces({ limit: 50 }), [])
  const feelings = useFetch(() => getEmotions({ limit: 50 }), [])
  const emotions = feelings.data?.results || []

  const [index, setIndex] = useState(0) // island in the middle window
  const sceneRef = useRef(null)
  const room = useConsole(emotions)
  const delivery = useMemoryDelivery(sceneRef)

  if (places.loading || feelings.loading) return <Loader text={t('Powering up Headquarters…')} />
  if (places.error || feelings.error) return <ErrorMessage message={places.error || feelings.error} />

  const islands = places.data.results.filter((p) => p.id.endsWith('-island'))
  const count = islands.length
  const wrap = (i) => (i + count) % count
  const pick = (i) => setIndex(wrap(i))
  const current = islands[index]
  const tint = room.active?.color
  const ready = !!delivery.selected && !delivery.flight

  const emotionColor = (id) => emotions.find((e) => e.id === id)?.color || '#ffffff'
  /** The memories living on an island, as the little orbs drawn on it. */
  const orbsOf = (islandId) =>
    delivery.memories.filter((m) => m.island === islandId).map((m) => ({ color: emotionColor(m.dominant), core: m.core }))
  const send = () => delivery.send(current, (memory) => room.active?.color || emotionColor(memory.dominant))

  return (
    <section
      aria-label={t('Headquarters control room')}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') pick(index - 1)
        if (event.key === 'ArrowRight') pick(index + 1)
      }}
      className="outline-none"
    >
      <div
        className={`overflow-hidden rounded-3xl ring-1 ring-white/10 ${room.shaking ? 'animate-shake' : ''}`}
        style={{ background: 'linear-gradient(180deg, var(--color-panel), var(--color-night))' }}
      >
        <svg
          ref={sceneRef}
          viewBox={`0 ${-TITLE_HEIGHT} 1000 ${600 + TITLE_HEIGHT}`}
          className="block h-auto w-full"
          role="img"
          aria-label={t('Headquarters console with windows to the islands of personality')}
        >
          <SceneDefs />

          {/* floor */}
          <rect x="0" y="430" width="1000" height="170" fill="url(#floor)" />
          <line x1="0" y1="430" x2="1000" y2="430" stroke="#fff" strokeOpacity=".15" />

          <IslandSign key={current.id} island={current} />

          {/* the three windows to the islands: previous, current and next */}
          {WINDOWS.map((def, position) => {
            const offset = position - 1
            const island = islands[wrap(index + offset)]
            const middle = offset === 0
            return (
              <IslandWindow
                key={def.key}
                def={def}
                island={island}
                orbs={orbsOf(island.id)}
                dim={middle ? 0 : 0.35}
                tint={tint}
                alive={middle && !room.asleep}
                pulse={middle && delivery.pulse?.id === island.id ? delivery.pulse : null}
                onClick={middle ? undefined : () => pick(index + offset)}
              />
            )
          })}

          {room.active && <ActiveEmotion key={room.active.id} emotion={room.active} />}

          <ConsoleDeck />
          <SendButton
            ready={ready}
            title={
              delivery.selected
                ? t('Send "{title}" to {island}', { title: delivery.selected.title, island: current.name })
                : t('Pick a memory first')
            }
            onPress={send}
          />
          {room.idea && <IdeaBulb key={room.idea.key} color={room.idea.emotion.color} />}
          <FeatureKeys isOn={(id) => (id === 'sleep' && room.asleep) || (id === 'idea' && !!room.idea)} onPress={room.pressKey} />
          <AlarmButton onPress={room.pressAlarm} />
          <EmotionButtons emotions={emotions} activeId={room.active?.id} onPress={room.pressEmotion} />

          {room.asleep && <SleepOverlay />}
          {room.alarm && <AlarmOverlay />}
        </svg>

        <FeatureBar asleep={room.asleep} idea={room.idea} onKey={room.pressKey} onAlarm={room.pressAlarm} />
        <IslandPicker islands={islands} selectedIndex={index} countOf={(id) => orbsOf(id).length} onPick={pick} />
      </div>

      <MemoryTray
        memories={delivery.memories}
        emotions={emotions}
        islands={islands}
        island={current}
        selectedId={delivery.selectedId}
        flyingId={delivery.flight?.memory.id}
        ready={ready}
        note={delivery.note}
        onSelect={delivery.setSelectedId}
        onSend={send}
        orbRef={delivery.orbRef}
      />

      <IslandInfo island={current} memoryCount={orbsOf(current.id).length} activeEmotion={room.active} />

      {room.watching && (
        <RileyView emotions={emotions} memories={delivery.memories} startEmotionId={room.active?.id} onClose={room.stopWatching} />
      )}
      {delivery.flight && <MemoryFlight flight={delivery.flight} emotions={emotions} onArrive={delivery.land} />}
    </section>
  )
}
