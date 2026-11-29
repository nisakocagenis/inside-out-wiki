import FamilyIsland from './islands/FamilyIsland'
import GoofballIsland from './islands/GoofballIsland'
import HockeyIsland from './islands/HockeyIsland'
import FriendshipIsland from './islands/FriendshipIsland'
import HonestyIsland from './islands/HonestyIsland'
import BoyBandIsland from './islands/BoyBandIsland'
import VampireIsland from './islands/VampireIsland'
import DefaultIsland from './islands/DefaultIsland'

/**
 * Hand-drawn SVG islands of personality, floating in the windows of Headquarters.
 * The landmark on each island (one file per island in ./islands) follows the
 * movie as closely as we could find:
 *  - Family: a cozy house with the family around it
 *  - Goofball: toys and a big clown face
 *  - Hockey: hockey equipment (goal, sticks, puck)
 *  - Friendship: a fairground with a stage and string lights
 *  - Honesty: a courthouse on a hill with scales and a gavel
 *  - Boy Band / Tragic Vampire Romance: the islands that pop up at the end of the first movie
 *
 * The drawing is centered on (0, 0), the middle of the grass; the rock hangs
 * below it and the landmark stands above. Parent <g> elements move and scale it.
 *  - `color` tints the grass and the glow
 *  - `orbs` are memories that were sent here: [{ color, core }]
 *  - `power` (0 to 1) makes the island glow brighter the more memories it has
 *  - `alive` wakes the island up: its parts move (the `isl-*` classes in
 *    islands.css) and light rises around it
 */

const LANDMARKS = {
  'family-island': FamilyIsland,
  'goofball-island': GoofballIsland,
  'hockey-island': HockeyIsland,
  'friendship-island': FriendshipIsland,
  'honesty-island': HonestyIsland,
  'boy-band-island': BoyBandIsland,
  'tragic-vampire-romance-island': VampireIsland,
}

/** Small glass orbs standing on the grass: the memories that were sent to this island. */
function IslandOrbs({ orbs }) {
  const shown = orbs.slice(0, 7)
  return (
    <g>
      {shown.map((o, i) => {
        const x = -66 + i * 22
        const y = 20 + 26 * Math.sqrt(Math.max(0, 1 - (x / 96) ** 2)) - 9
        return (
          <g key={i} className="animate-fade-in">
            <circle cx={x} cy={y} r="13" fill={o.core ? '#FACC15' : o.color} opacity=".35" />
            <circle cx={x} cy={y} r="8.5" fill={o.color} stroke={o.core ? '#FACC15' : '#fff'} strokeWidth={o.core ? 2 : 1} strokeOpacity={o.core ? 1 : 0.7} />
            <circle cx={x - 2.5} cy={y - 3} r="2.6" fill="#fff" opacity=".75" />
          </g>
        )
      })}
      {orbs.length > 7 && (
        <text x="88" y="24" fontSize="11" fontWeight="700" fill="#fff" textAnchor="middle">
          +{orbs.length - 7}
        </text>
      )}
    </g>
  )
}

/** Sparks of energy rising around an island that is awake. */
function Sparks({ color }) {
  return (
    <g>
      {[-92, -70, -48, 46, 68, 90, -20, 24].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={i > 5 ? -96 : 6}
          r={i % 2 ? 3.5 : 2.5}
          fill={i % 3 ? '#fff' : color}
          className="isl-spark"
          style={{ animationDelay: `${i * 0.35}s` }}
        />
      ))}
    </g>
  )
}

export default function IslandArt({ id, color, glow = color, orbs = [], power = 0, alive = false }) {
  const Landmark = LANDMARKS[id] || DefaultIsland
  return (
    <g className={alive ? 'island-alive' : ''}>
      <defs>
        <linearGradient id={`${id}-rock`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a5cb0" />
          <stop offset=".55" stopColor="#4d2d70" />
          <stop offset="1" stopColor="#2b1745" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor={glow} stopOpacity=".75" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-grass`} cx=".5" cy=".3" r=".8">
          <stop offset="0" stopColor="#fff" stopOpacity=".5" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* glow around the island: stronger when it holds more memories */}
      <g className="isl-glow">
        <circle cx="0" cy="0" r={125 + power * 25} fill={`url(#${id}-glow)`} opacity={(alive ? 0.6 : 0.35) + power * 0.4} style={{ transition: 'opacity .6s' }} />
      </g>

      {/* floating rock with crystals */}
      <path d="M-96 22 Q-92 60 -62 90 L-46 84 L-36 120 L-14 106 L0 142 L16 108 L32 124 L46 88 Q88 62 96 22 Z" fill={`url(#${id}-rock)`} />
      <path d="M-60 40 Q-40 84 0 112 Q30 80 38 40 Z" fill="#000" opacity=".12" />
      <polygon points="-52,50 -44,70 -60,68" fill={color} opacity=".85" />
      <polygon points="34,58 44,80 26,76" fill={color} opacity=".7" />
      <polygon points="-8,90 0,112 -14,108" fill="#fff" opacity=".55" />
      <ellipse cx="-72" cy="150" rx="9" ry="6" fill="#4d2d70" />
      <ellipse cx="60" cy="160" rx="6" ry="4" fill="#4d2d70" />

      {/* grassy top */}
      <ellipse cx="0" cy="22" rx="98" ry="27" fill="#000" opacity=".2" />
      <ellipse cx="0" cy="20" rx="96" ry="26" fill={color} />
      <ellipse cx="0" cy="20" rx="96" ry="26" fill={`url(#${id}-grass)`} />
      <ellipse cx="0" cy="20" rx="96" ry="26" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />

      <Landmark color={color} />
      <IslandOrbs orbs={orbs} />
      {alive && <Sparks color={color} />}
    </g>
  )
}
