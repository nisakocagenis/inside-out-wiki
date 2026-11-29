import { useLayoutEffect, useRef, useState } from 'react'
import MemoryOrb from './MemoryOrb'
import { t } from '../i18n'

const ORB = 76 // orb size in px
const GAP = 16 // space between orbs
const MIN_SHELVES = 3 // a library always shows a few shelves, even empty ones

/** How many orbs fit on one shelf, measured from the shelf's real width. */
function useShelfCapacity(ref) {
  const [capacity, setCapacity] = useState(4)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setCapacity(Math.max(1, Math.floor((el.clientWidth + GAP) / (ORB + GAP))))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])
  return capacity
}

/**
 * A wooden bookshelf for memory orbs. Orbs are placed in the order they were
 * added (first memory top-left) and wrap onto the next shelf when one is full.
 * `dimId` softly fades orbs whose dominant emotion is not that id (filtering).
 */
export default function Bookshelf({ memories, emotions, dimId, onOpen }) {
  const firstShelf = useRef(null)
  const capacity = useShelfCapacity(firstShelf)

  // Split the memories into shelves of `capacity` orbs
  const shelfCount = Math.max(MIN_SHELVES, Math.ceil(memories.length / capacity))
  const shelves = Array.from({ length: shelfCount }, (_, i) => memories.slice(i * capacity, (i + 1) * capacity))

  return (
    <div
      className="overflow-hidden rounded-2xl"
      style={{
        border: '12px solid #6b4423',
        borderImage: 'linear-gradient(135deg, #8b5a2b, #4a2c14) 1',
        background: 'linear-gradient(180deg, #1a0f33, #0e0820)',
        boxShadow: 'inset 0 0 70px rgba(0,0,0,.65), 0 24px 48px rgba(0,0,0,.45)',
      }}
    >
      {shelves.map((shelf, i) => (
        <div key={i}>
          {/* the back panel with a warm light from above */}
          <div className="px-4 pt-5" style={{ background: 'linear-gradient(180deg, rgba(255,190,110,.07), transparent 70%)' }}>
            <div
              ref={i === 0 ? firstShelf : undefined}
              className="flex items-end"
              style={{ gap: GAP, minHeight: ORB + 14 }}
            >
              {shelf.map((m) => (
                <button
                  key={m.id}
                  onClick={(e) => onOpen(m, e.currentTarget.getBoundingClientRect())}
                  title={m.title}
                  aria-label={t('Open memory: {title}', { title: m.title })}
                  className="group relative shrink-0 cursor-pointer transition-all duration-200 hover:-translate-y-2"
                  style={{ width: ORB, height: ORB, opacity: dimId && m.dominant !== dimId ? 0.22 : 1 }}
                >
                  <MemoryOrb percentages={m.percentages} emotions={emotions} core={m.core} size="100%" />
                  {/* contact shadow on the plank */}
                  <span className="absolute -bottom-2 left-1/2 -z-10 h-2.5 w-[75%] -translate-x-1/2 rounded-full bg-black/60 blur-[3px]" />
                </button>
              ))}
              {i === 0 && memories.length === 0 && (
                <p className="self-center text-sm text-white/40">{t('The shelves are empty. Your first memory will go here.')}</p>
              )}
            </div>
          </div>
          {/* the wooden plank */}
          <div
            className="h-4"
            style={{
              background: 'linear-gradient(180deg, #a56e32 0%, #6b4423 55%, #3d2412 100%)',
              boxShadow: '0 6px 10px rgba(0,0,0,.55)',
            }}
          />
        </div>
      ))}
    </div>
  )
}
