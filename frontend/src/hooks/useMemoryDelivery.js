import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import useFetch from './useFetch'
import { getMemories, setMemoryIsland } from '../utils/memoryStore'
import { unlockAudio, playButton, playWhoosh, playChime } from '../utils/sounds'
import { TITLE_HEIGHT, WINDOWS } from '../components/headquarters/layout'
import { t } from '../i18n'

/**
 * Sending memories from the tray to an island: which memory is chosen, its
 * flight across the screen and saving where it landed.
 * `sceneRef` points at the SVG scene, so the landing spot can be measured.
 */
export default function useMemoryDelivery(sceneRef) {
  const [reload, setReload] = useState(0) // bump to re-read memories after one is sent
  const { data } = useFetch(getMemories, [reload])
  const [params] = useSearchParams() // /places?send=<memory id> preselects a memory
  const [selectedId, setSelectedId] = useState(params.get('send'))
  const [flight, setFlight] = useState(null) // memory currently flying to an island
  const [pulse, setPulse] = useState(null) // island that just received a memory
  const [note, setNote] = useState('')
  const trayOrbs = useRef({})
  const launching = useRef(false) // true while waiting for the scroll before a launch

  const memories = data || []
  const selected = memories.find((m) => m.id === selectedId) || null

  /** Remember where the orb of each memory is in the tray. */
  function orbRef(id, element) {
    trayOrbs.current[id] = element
  }

  /** Bring the scene into view, then launch the chosen memory at `island`. */
  function send(island, color) {
    unlockAudio()
    if (flight || launching.current) return
    if (!selected) {
      playButton(120, 0.2)
      setNote(t('Pick one of your memories in the tray first.'))
      return
    }
    launching.current = true
    setNote('')
    sceneRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    // wait for the scroll, then measure and launch
    setTimeout(() => {
      launching.current = false
      const orb = trayOrbs.current[selected.id]?.getBoundingClientRect()
      const scene = sceneRef.current?.getBoundingClientRect()
      if (!orb || !scene) return
      const k = scene.width / 1000 // screen pixels per SVG unit
      // if the tray is below the screen, the orb rises in from the bottom edge
      const startY = Math.min(orb.top + orb.height / 2, window.innerHeight + orb.width)
      playWhoosh()
      setFlight({
        memory: selected,
        islandId: island.id,
        islandName: island.name,
        color: color(selected),
        from: { x: orb.left + orb.width / 2, y: startY, size: orb.width },
        to: {
          x: scene.left + 500 * k,
          y: scene.top + (TITLE_HEIGHT + WINDOWS[1].y + WINDOWS[1].originY + 6) * k,
          size: Math.max(14, 18 * k),
        },
      })
    }, 500)
  }

  /** The orb arrived: remember it on the island and celebrate. */
  async function land(arrived) {
    await setMemoryIsland(arrived.memory.id, arrived.islandId)
    playChime()
    setReload((r) => r + 1)
    setPulse((previous) => ({ id: arrived.islandId, key: (previous?.key || 0) + 1 }))
    setTimeout(() => setPulse(null), 2600)
    setFlight(null)
    setSelectedId(null)
    setNote(t('"{title}" now lives on {island}.', { title: arrived.memory.title, island: arrived.islandName }))
  }

  return { memories, selected, selectedId, setSelectedId, flight, pulse, note, orbRef, send, land }
}
