import { useEffectEvent, useLayoutEffect, useRef } from 'react'
import MemoryOrb from '../MemoryOrb'

/**
 * The orb flying from the tray to the island along a curve (Web Animations API),
 * followed by a few fainter copies. `flight` = { memory, color, from, to };
 * `onArrive(flight)` is called when the orb lands.
 */
export default function MemoryFlight({ flight, emotions, onArrive }) {
  const orbRef = useRef(null)
  const trailRefs = useRef([])
  const arrive = useEffectEvent(() => onArrive(flight))

  useLayoutEffect(() => {
    const { from, to } = flight
    const control = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 150 }
    const frames = Array.from({ length: 31 }, (_, i) => {
      const s = i / 30
      const x = (1 - s) ** 2 * from.x + 2 * (1 - s) * s * control.x + s ** 2 * to.x
      const y = (1 - s) ** 2 * from.y + 2 * (1 - s) * s * control.y + s ** 2 * to.y
      const scale = 1 + (to.size / from.size - 1) * s
      return { offset: s, transform: `translate(${x - from.size / 2}px, ${y - from.size / 2}px) scale(${scale})` }
    })
    const elements = [orbRef.current, ...trailRefs.current].filter(Boolean)
    const animations = elements.map((el, i) => el.animate(frames, { duration: 1800, delay: i * 70, easing: 'ease-in-out', fill: 'both' }))
    animations[0].onfinish = () => arrive()
    return () => animations.forEach((a) => a.cancel())
  }, [flight])

  const size = { width: flight.from.size, height: flight.from.size }

  return (
    <>
      {[1, 2, 3, 4].map((step, i) => (
        <div
          key={step}
          ref={(element) => {
            trailRefs.current[i] = element
          }}
          className="pointer-events-none fixed left-0 top-0 z-[70]"
          style={{ ...size, opacity: 0.4 / step, filter: 'blur(1px)' }}
        >
          <div className="h-full w-full rounded-full" style={{ background: flight.color, boxShadow: `0 0 22px ${flight.color}` }} />
        </div>
      ))}
      <div
        ref={orbRef}
        className="pointer-events-none fixed left-0 top-0 z-[71]"
        style={{ ...size, filter: `drop-shadow(0 0 14px ${flight.color})` }}
      >
        <MemoryOrb percentages={flight.memory.percentages} emotions={emotions} core={flight.memory.core} size="100%" />
      </div>
    </>
  )
}
