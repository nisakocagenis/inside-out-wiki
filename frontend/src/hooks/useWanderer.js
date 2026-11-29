import { useEffect, useRef } from 'react'

const TOP_SPEED = 65 // px per second
const BUBBLE_ROOM = 44 // space kept on the right so the speech bubble stays on screen
const ACCELERATION = 55 // px per second², used for both speeding up and braking

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
/** Move `from` a part of the way to `to`; the same speed on every screen refresh rate. */
const ease = (from, to, rate, dt) => from + (to - from) * (1 - Math.exp(-rate * dt))

/**
 * Makes a character stroll along the bottom of the screen. Everything is computed
 * on each animation frame and written straight to the DOM, so walking, turning,
 * stopping and dancing blend into each other without jumps or React re-renders.
 *  - wrapRef: element that moves horizontally
 *  - bodyRef: element that hops, sways and turns around
 *  - keepClearRef: element in the lower left corner the character stays to the right of
 */
export default function useWanderer({ wrapRef, bodyRef, keepClearRef, playing, hidden, size }) {
  const sim = useRef({ x: 16, speed: 0, target: null, restUntil: 1, phase: 0, walk: 0, dance: 0, face: 1, faceTo: 1 })
  const playingRef = useRef(playing)
  const hoveredRef = useRef(false)

  useEffect(() => {
    playingRef.current = playing
    if (!playing) sim.current.restUntil = performance.now() + 600
  }, [playing])

  useEffect(() => {
    if (hidden) return
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame
    let last = performance.now()

    const tick = (now) => {
      const s = sim.current
      const dt = Math.min((now - last) / 1000, 0.05) // avoid jumps after a hidden tab
      last = now
      const minX = (keepClearRef.current?.offsetWidth || 0) + 20
      const maxX = Math.max(minX, window.innerWidth - size() - BUBBLE_ROOM)

      // choose a new spot after resting (not while dancing or being pointed at)
      const free = !playingRef.current && !hoveredRef.current && !calm
      if (free && s.target === null && now > s.restUntil) s.target = minX + Math.random() * (maxX - minX)

      // speed up gently, and brake early enough to stop exactly on the target
      let wanted = 0
      const stopped = hoveredRef.current && !playingRef.current
      if (s.target !== null && !stopped) {
        const distance = clamp(s.target, minX, maxX) - s.x
        wanted = Math.sign(distance) * Math.min(TOP_SPEED, Math.sqrt(2 * ACCELERATION * Math.abs(distance)))
        if (Math.abs(distance) < 0.8 && Math.abs(s.speed) < 6) {
          s.target = null
          s.speed = 0
          wanted = 0
          s.restUntil = now + 1800 + Math.random() * 2500
        }
      }
      s.speed += clamp(wanted - s.speed, -ACCELERATION * 2 * dt, ACCELERATION * 2 * dt)
      s.x = clamp(s.x + s.speed * dt, minX, maxX)

      // body movement
      s.walk = ease(s.walk, Math.min(Math.abs(s.speed) / 45, 1), 6, dt)
      s.dance = ease(s.dance, playingRef.current && !calm ? 1 : 0, 3, dt)
      s.phase += Math.abs(s.speed) * dt * 0.085 // steps follow the distance walked
      if (Math.abs(s.speed) > 4) s.faceTo = Math.sign(s.speed)
      s.face = ease(s.face, s.faceTo, 8, dt)

      const t = now / 1000
      const step = Math.sin(s.phase)
      const beat = Math.sin(t * 4)
      const hop = -(step * step) * 6 * s.walk - beat * beat * 10 * s.dance
      const sway = step * 2.5 * s.walk + beat * 7 * s.dance
      const breath = calm ? 1 : 1 + Math.sin(t * 2) * 0.012

      if (wrapRef.current) wrapRef.current.style.transform = `translate3d(${s.x}px, 0, 0)`
      if (bodyRef.current) {
        bodyRef.current.style.transform = `translate3d(0, ${hop}px, 0) rotate(${sway}deg) scale(${s.face}, ${breath})`
      }

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [hidden, wrapRef, bodyRef, keepClearRef, size])

  return {
    /** Walk (smoothly) to a given distance from the left edge. */
    goTo: (x) => {
      sim.current.target = Math.max(8, Math.min(x, sim.current.x))
    },
    /** While the pointer is over the character it slows down and waits to be clicked. */
    setHovered: (value) => {
      hoveredRef.current = value
    },
  }
}
