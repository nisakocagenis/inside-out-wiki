import { useLayoutEffect, useRef } from 'react'
import MemoryOrb from './MemoryOrb'
import { playWhoosh, playButton } from '../utils/sounds'

/**
 * The gray orb of a deleted memory on its way to the Memory Dump. It starts
 * where the big orb was (`from`), scrolls the dump into view, flies there along
 * an arc while shrinking, and calls `onArrive`.
 */
export default function FadingOrb({ memory, emotions, from, targetRef, onArrive }) {
  const orbRef = useRef(null)
  const arrive = useRef(onArrive)

  useLayoutEffect(() => {
    arrive.current = onArrive
  })

  useLayoutEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let animation
    targetRef.current?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' })

    // wait for the scroll to finish, then measure where the dump is
    const timer = setTimeout(
      () => {
        const target = targetRef.current?.getBoundingClientRect()
        const orb = orbRef.current
        if (!target || !orb) return arrive.current()
        playWhoosh()
        const start = { x: from.left + from.width / 2, y: from.top + from.height / 2 }
        const end = { x: target.left + target.width / 2, y: target.top + target.height / 2 }
        const control = { x: (start.x + end.x) / 2 + 160, y: Math.min(start.y, end.y) - 120 }
        const endScale = 56 / from.width // as small as the orbs lying in the dump
        const frames = Array.from({ length: 31 }, (_, i) => {
          const s = i / 30
          const x = (1 - s) ** 2 * start.x + 2 * (1 - s) * s * control.x + s ** 2 * end.x
          const y = (1 - s) ** 2 * start.y + 2 * (1 - s) * s * control.y + s ** 2 * end.y
          const scale = 1 + (endScale - 1) * s
          return {
            offset: s,
            transform: `translate(${x - start.x}px, ${y - start.y}px) scale(${scale}) rotate(${s * 540}deg)`,
          }
        })
        animation = orb.animate(frames, { duration: calm ? 1 : 2000, easing: 'ease-in', fill: 'forwards' })
        animation.onfinish = () => {
          playButton(110, 0.35) // a dull thud at the bottom of the pit
          arrive.current()
        }
      },
      calm ? 0 : 650,
    )

    return () => {
      clearTimeout(timer)
      animation?.cancel()
    }
    // the flight is started once; onArrive is read through a ref
  }, [from, targetRef])

  return (
    <div
      ref={orbRef}
      className="memory-faded pointer-events-none fixed z-[60]"
      style={{ left: from.left, top: from.top, width: from.width, height: from.height }}
    >
      <MemoryOrb percentages={memory.percentages} emotions={emotions} size="100%" />
    </div>
  )
}
