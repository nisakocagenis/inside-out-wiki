import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import MemoryOrb from './MemoryOrb'
import { unlockAudio, setMuted, playGlassClink, playWhoosh, playChime } from '../utils/sounds'
import { t } from '../i18n'

const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

/** Sizes and positions of the orb, floor and tube for the current screen. */
function measureScene() {
  const W = window.innerWidth
  const H = window.innerHeight
  const orb = Math.round(clamp(Math.min(W, H) * 0.22, 96, 150))
  const floorY = H - 56
  const tubeW = orb + 28
  const tubeX = W - tubeW - clamp(W * 0.04, 12, 48)
  return {
    W,
    H,
    orb,
    floorY,
    restY: floorY - orb / 2,
    startX: W < 640 ? W * 0.3 : W * 0.4,
    startY: Math.max(H * 0.3, 110 + orb / 2),
    tube: { x: tubeX, w: tubeW, cx: tubeX + tubeW / 2, chamberH: orb + 36 },
  }
}

/**
 * Full-screen scene played after "Make it a memory":
 *  1. morph - the photo turns into a see-through glass orb in the emotion colors
 *  2. fall  - the orb drops to the floor, bounces and the glass clinks
 *  3. rest  - the user grabs the orb with the pointer
 *  4. the user drops it into the tube on the right; the tube sucks it up
 *     to the library and the memory is saved (onSave)
 * Phases: morph -> fall -> rest <-> dragging -> sending -> sent
 */
export default function MemoryJourney({ memory, emotions, onSave, onClose, onCreateAnother }) {
  const [g] = useState(measureScene) // geometry of the scene, measured once
  const [pos, setPos] = useState(() => ({ x: g.startX, y: g.startY })) // orb center in px
  const [anim, setAnim] = useState('none') // CSS transition for the orb's position
  const [phase, setPhase] = useState('morph')
  const [morphed, setMorphed] = useState(false) // photo -> glass crossfade
  const [impact, setImpact] = useState(0) // counts floor hits (restarts the squash animation)
  const [over, setOver] = useState(false) // orb is above the tube opening
  const [suck, setSuck] = useState(false) // orb is travelling up the tube
  const [muted, setMutedState] = useState(false)
  const [error, setError] = useState('')
  const drag = useRef(null)
  const timers = useRef([])
  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))

  const color = memory.core ? '#FACC15' : emotions.find((e) => e.id === memory.dominant)?.color || '#ffffff'

  // Intro timeline: morph, then fall
  useEffect(() => {
    later(() => setMorphed(true), 150)
    later(() => dropTo(g.startX, g.restY, g.restY - pos.y), 1700)
    const pending = timers.current
    return () => pending.forEach(clearTimeout)
    // runs once, when the scene opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /** Let the orb fall to (x, y) with gravity-like easing, then bounce on the floor. */
  function dropTo(x, y, distance) {
    if (distance < 4) {
      setPhase('rest')
      return
    }
    const ms = clamp(250 + distance * 1.1, 250, 800)
    setPhase('fall')
    setAnim(`top ${ms}ms cubic-bezier(.55,0,1,.6), left ${ms}ms ease-out`)
    setPos({ x, y })
    later(() => {
      playGlassClink(1)
      setImpact((n) => n + 1)
      // one small bounce
      setAnim('top 240ms cubic-bezier(0,.6,.5,1)')
      setPos((p) => ({ ...p, y: y - 34 }))
    }, ms)
    later(() => {
      setAnim('top 240ms cubic-bezier(.55,0,1,.6)')
      setPos((p) => ({ ...p, y }))
    }, ms + 240)
    later(() => {
      playGlassClink(0.4)
      setImpact((n) => n + 1)
      setAnim('none')
      setPhase('rest')
    }, ms + 480)
  }

  // ----- dragging -----
  /** The orb is "in the tube" when it is low and horizontally over the tube. */
  const inZone = (x, y) =>
    x > g.tube.x - g.orb * 0.3 && x < g.tube.x + g.tube.w + g.orb * 0.3 && y > g.restY - g.orb * 1.2

  function onPointerDown(e) {
    if (phase !== 'rest') return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { dx: pos.x - e.clientX, dy: pos.y - e.clientY }
    setError('')
    setAnim('none')
    setPhase('dragging')
  }

  function onPointerMove(e) {
    if (!drag.current) return
    const x = clamp(e.clientX + drag.current.dx, g.orb / 2, g.W - g.orb / 2)
    const y = clamp(e.clientY + drag.current.dy, g.orb / 2 + 60, g.restY)
    setPos({ x, y })
    setOver(inZone(x, y))
  }

  function onPointerUp() {
    if (!drag.current) return
    drag.current = null
    if (over) send()
    else dropTo(pos.x, g.restY, g.restY - pos.y)
    setOver(false)
  }

  /** Slide into the tube, save the memory, then get sucked up and away. */
  async function send() {
    setPhase('sending')
    setAnim('left 350ms ease-out, top 350ms ease-out')
    setPos({ x: g.tube.cx, y: g.restY })
    try {
      await onSave(memory)
    } catch {
      setError(t('Could not save the memory in this browser.'))
      setAnim('left 400ms ease')
      setPos({ x: g.startX, y: g.restY })
      later(() => {
        setAnim('none')
        setPhase('rest')
      }, 420)
      return
    }
    later(() => {
      playWhoosh()
      setSuck(true)
      setAnim('top 1100ms cubic-bezier(.5,0,.9,.4)')
      setPos({ x: g.tube.cx, y: -g.orb })
    }, 380)
    later(() => {
      playChime()
      setPhase('sent')
    }, 380 + 1200)
  }

  // Clean up any timers if the scene closes early
  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach(clearTimeout)
  }, [])

  function toggleMute() {
    setMuted(!muted)
    setMutedState(!muted)
    unlockAudio()
  }

  const canCancel = phase === 'rest' || phase === 'dragging'
  const sucking = suck && phase === 'sending' // tube lights up only while the orb travels
  const hint = {
    morph: t('Your memory is turning into glass…'),
    fall: t('Careful…'),
    rest: t('Grab the orb and drop it into the tube →'),
    dragging: over ? t('Let go!') : t('Drop it into the tube →'),
    sending: t('Sending it to your library…'),
    sent: t('Memory sent to your library ✨'),
  }[phase]

  const transition = [anim !== 'none' && anim, 'scale 1.1s ease-in'].filter(Boolean).join(', ')
  const heightAboveFloor = g.restY - pos.y
  const shadowOpacity = phase === 'morph' ? 0 : clamp(0.6 - heightAboveFloor / (g.H * 0.6), 0.08, 0.6)

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-night/95 backdrop-blur-sm select-none">
      {/* top bar: hint, buttons */}
      <div className="absolute inset-x-0 top-5 z-10 px-14 text-center">
        <p className="text-sm uppercase tracking-widest text-white/60">{hint}</p>
        {error && <p className="mt-2 text-sm text-red-300">{error}</p>}
        {phase === 'sent' && (
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link to="/memories" className="rounded-full bg-yellow-400 px-6 py-2 font-bold text-night">
              {t('Open my library')}
            </Link>
            <Link to={`/places?send=${memory.id}`} className="rounded-full bg-green-500 px-6 py-2 font-bold text-night">
              {t('Send it to an island 🏝️')}
            </Link>
            <button onClick={onCreateAnother} className="rounded-full bg-white/15 px-6 py-2 font-bold">
              {t('Create another')}
            </button>
          </div>
        )}
      </div>
      <button
        onClick={toggleMute}
        className="absolute left-4 top-4 z-10 rounded-full bg-white/10 px-3 py-1.5 text-lg"
        aria-label={muted ? t('Turn sound on') : t('Turn sound off')}
      >
        {muted ? '🔇' : '🔊'}
      </button>
      {canCancel && (
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/10 px-3 py-1.5 text-lg"
          aria-label={t('Cancel')}
        >
          ✕
        </button>
      )}

      {/* floor */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          top: g.floorY,
          borderTop: '2px solid rgba(255,255,255,.25)',
          background: 'linear-gradient(180deg, rgba(255,255,255,.12), rgba(255,255,255,.02))',
        }}
      />

      {/* the tube on the right */}
      <div className="absolute" style={{ left: g.tube.x, top: -10, width: g.tube.w, height: g.floorY + 10 }}>
        <div
          className="absolute inset-0 rounded-b-[2rem] border-x-2 border-white/30"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,255,255,.22), rgba(255,255,255,.04) 35%, rgba(255,255,255,.04) 65%, rgba(255,255,255,.18))',
            boxShadow: `inset 0 0 26px ${color}${sucking ? 'aa' : '33'}, 0 0 ${sucking ? 44 : 12}px ${color}${sucking ? 'aa' : '33'}`,
            transition: 'box-shadow .4s ease',
          }}
        />
        {sucking && (
          <div
            className="animate-tube-flow absolute inset-x-1 inset-y-0"
            style={{ background: `repeating-linear-gradient(0deg, transparent 0 24px, ${color}66 24px 30px)` }}
          />
        )}
        {/* opening at the bottom where the orb is dropped */}
        <div
          className={`absolute inset-x-0 bottom-0 flex items-start justify-center rounded-b-[2rem] border-2 ${
            phase === 'rest' ? 'animate-pulse' : ''
          }`}
          style={{
            height: g.tube.chamberH,
            borderStyle: over ? 'solid' : 'dashed',
            borderColor: over ? color : 'rgba(255,255,255,.45)',
            background: over ? `${color}33` : 'rgba(255,255,255,.06)',
            transition: 'background .2s, border-color .2s',
          }}
        >
          <span className="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/70">{t('To library ↑')}</span>
        </div>
      </div>

      {/* contact shadow under the orb */}
      <div
        className="absolute rounded-full bg-black blur-md"
        style={{
          left: pos.x,
          top: g.floorY + 4,
          width: g.orb * 0.85,
          height: 14,
          translate: '-50% 0',
          opacity: shadowOpacity,
          transition: [anim !== 'none' && anim, 'opacity .3s'].filter(Boolean).join(', '),
        }}
      />

      {/* the orb */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={`absolute touch-none ${phase === 'rest' ? 'cursor-grab' : phase === 'dragging' ? 'cursor-grabbing' : ''}`}
        style={{
          left: pos.x,
          top: pos.y,
          width: g.orb,
          height: g.orb,
          translate: '-50% -50%',
          scale: suck ? 0.5 : 1,
          transition,
        }}
      >
        <div
          key={impact}
          className={`relative h-full w-full ${impact > 0 ? 'animate-squash' : ''}`}
          style={{ transformOrigin: '50% 100%' }}
        >
          {/* the photo fades away... */}
          <img
            src={memory.image}
            alt=""
            draggable="false"
            className="absolute inset-0 h-full w-full rounded-full object-cover shadow-2xl"
            style={{
              opacity: morphed ? 0 : 1,
              transform: morphed ? 'scale(.75)' : 'scale(1)',
              transition: 'opacity .9s ease, transform .9s ease',
            }}
          />
          {/* ...while the glass orb appears in the emotion colors */}
          <div
            className="absolute inset-0"
            style={{
              opacity: morphed ? 1 : 0,
              transform: morphed ? 'scale(1)' : 'scale(.6)',
              transition: 'opacity .9s ease, transform .9s cubic-bezier(.3,1.4,.5,1)',
            }}
          >
            <MemoryOrb percentages={memory.percentages} emotions={emotions} core={memory.core} size="100%" />
          </div>
          {phase === 'morph' && morphed && (
            <span className="animate-ring absolute inset-0 rounded-full border-4 border-white/70" />
          )}
        </div>
      </div>
    </div>
  )
}
