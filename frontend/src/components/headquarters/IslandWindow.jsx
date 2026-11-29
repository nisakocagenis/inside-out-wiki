import { useMemo } from 'react'
import IslandArt from '../IslandArt'
import { PALETTE } from './layout'

/** Tiny distant lights (far away memory orbs). Seeded so they never jump around. */
function makeLights(seed, w, h) {
  let s = seed
  const random = () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
  return Array.from({ length: 34 }, () => ({
    x: random() * w,
    y: h * 0.62 + random() * h * 0.34,
    r: 1.2 + random() * 2.2,
    c: PALETTE[Math.floor(random() * PALETTE.length)],
  }))
}

const archPath = ({ x, y, w, h }) =>
  `M ${x} ${y + h} V ${y + w / 2} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V ${y + h} Z`

/** Ripples and sparkles when a memory lands on the island. */
function Celebration({ color }) {
  return (
    <g>
      <circle className="ripple" cx="0" cy="20" r="80" fill="none" stroke="#fff" strokeWidth="5" />
      <circle className="ripple" cx="0" cy="20" r="80" fill="none" stroke={color} strokeWidth="5" style={{ animationDelay: '.25s' }} />
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2
        return (
          <circle
            key={i}
            className="sparkle"
            cx="0"
            cy="20"
            r="4"
            fill={i % 2 ? '#fde68a' : color}
            style={{ '--dx': `${Math.cos(angle) * 110}px`, '--dy': `${Math.sin(angle) * 70}px`, transformBox: 'fill-box', transformOrigin: 'center' }}
          />
        )
      })}
    </g>
  )
}

/**
 * One arched window of Headquarters with an island floating in it.
 *  - `tint` washes the view in the color of the emotion at the controls
 *  - `alive` makes the island move; `dim` darkens the side windows
 *  - `pulse` changes each time a memory arrives
 */
export default function IslandWindow({ def, island, orbs, dim = 0, tint, pulse, alive = false, onClick }) {
  const lights = useMemo(() => makeLights(def.x + 7, def.w, def.h), [def])
  const cx = def.x + def.w / 2
  const power = Math.min(orbs.length / 6, 1)
  const frame = { x: def.x, y: def.y, width: def.w, height: def.h }

  return (
    <g onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <clipPath id={`clip-${def.key}`}>
        <path d={archPath(def)} />
      </clipPath>
      <g clipPath={`url(#clip-${def.key})`}>
        <rect {...frame} fill="url(#sky)" />
        <g transform={`translate(${def.x} ${def.y})`}>
          {lights.map((l, i) => (
            <circle key={i} cx={l.x} cy={l.y} r={l.r} fill={l.c} opacity=".75" />
          ))}
        </g>
        <rect x={def.x} y={def.y + def.h - 60} width={def.w} height="60" fill="#5b2f8f" opacity=".75" />
        <g transform={`translate(${cx} ${def.y + def.originY}) scale(${def.scale})`}>
          {/* the selected island flies in and comes alive, the neighbors stay asleep */}
          <g key={island.id} className={alive ? 'isl-arrive' : 'animate-fade-in'}>
            <g className={alive ? 'island-bob' : ''}>
              <IslandArt id={island.id} color={island.color} glow={tint || island.color} orbs={orbs} power={power} alive={alive} />
            </g>
          </g>
          {pulse && <Celebration key={pulse.key} color={island.color} />}
        </g>
        {/* color wash when an emotion takes the controls */}
        <rect {...frame} fill={tint || 'transparent'} opacity={tint ? 0.25 : 0} style={{ transition: 'fill .4s, opacity .4s' }} />
        {dim > 0 && <rect {...frame} fill="#120a2e" opacity={dim} />}
        {/* glass reflection */}
        <polygon
          points={`${def.x + def.w * 0.1},${def.y + def.h} ${def.x + def.w * 0.35},${def.y} ${def.x + def.w * 0.5},${def.y} ${def.x + def.w * 0.25},${def.y + def.h}`}
          fill="#fff"
          opacity=".07"
        />
      </g>
      <path d={archPath(def)} fill="none" stroke="#1a0f36" strokeWidth="14" />
      <path d={archPath(def)} fill="none" stroke="#fff" strokeOpacity=".2" strokeWidth="2" />
      {/* name plate on the side windows (the middle one has the big sign above it) */}
      {def.key !== 'center' && (
        <g>
          <rect x={def.x + 12} y={def.y + def.h - 40} width={def.w - 24} height="30" rx="15" fill="#120a2e" opacity=".9" stroke={island.color} strokeWidth="2" />
          <text x={cx} y={def.y + def.h - 20} fontSize="13" fontWeight="800" textAnchor="middle" fill="#fff">
            {def.key === 'left' ? `‹ ${island.name}` : `${island.name} ›`}
          </text>
        </g>
      )}
    </g>
  )
}
