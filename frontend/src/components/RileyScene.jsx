import { t } from '../i18n'

/**
 * What Riley sees: simple first-person SVG drawings (800 x 450), one per scene
 * of the API. Riley's own hands are at the bottom of the picture.
 */

function Person({ x, y, s = 1, skin = '#f3c9a5', hair, shirt, long = false, wave = false, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="riley-idle" style={{ animationDelay: `${delay}s` }}>
        {long && <path d="M-42 -8 Q-52 60 -30 74 H30 Q52 60 42 -8 Z" fill={hair} />}
        <path d="M-58 150 Q-56 62 0 58 Q56 62 58 150 Z" fill={shirt} />
        <rect x="-11" y="34" width="22" height="30" rx="9" fill={skin} />
        <circle cx="0" cy="0" r="42" fill={skin} />
        <path d="M-43 -2 Q-46 -52 0 -48 Q46 -52 43 -2 Q20 -30 -43 -2 Z" fill={hair} />
        <circle cx="-15" cy="2" r="5" fill="#2b2140" />
        <circle cx="15" cy="2" r="5" fill="#2b2140" />
        <path d="M-16 20 Q0 34 16 20" fill="none" stroke="#7a2e3a" strokeWidth="4" strokeLinecap="round" />
        {wave && (
          <g className="riley-wave">
            <path d="M44 92 L84 28" stroke={shirt} strokeWidth="17" strokeLinecap="round" />
            <circle cx="89" cy="18" r="13" fill={skin} />
          </g>
        )}
      </g>
    </g>
  )
}

/** One of Riley's hands, reaching in from the bottom edge. */
function Hand({ x, flip = false, sleeve = '#e5544b' }) {
  return (
    <g transform={`translate(${x} 450) scale(${flip ? -1 : 1} 1)`}>
      <path d="M-60 10 L-18 -66 L32 -46 L22 10 Z" fill={sleeve} />
      <ellipse cx="14" cy="-70" rx="30" ry="24" fill="#f6cfae" />
      <ellipse cx="40" cy="-60" rx="17" ry="9" fill="#f6cfae" transform="rotate(30 40 -60)" />
    </g>
  )
}

function Hockey() {
  return (
    <g>
      <rect width="800" height="450" fill="#9fd4f5" />
      <rect width="800" height="150" fill="#3a4a8c" />
      {Array.from({ length: 40 }, (_, i) => (
        <circle key={i} cx={10 + i * 20} cy={70 + (i % 3) * 22} r="9" fill={['#f87171', '#fde047', '#a7f3d0', '#f9a8d4'][i % 4]} />
      ))}
      <rect y="140" width="800" height="22" fill="#fff" />
      <ellipse cx="400" cy="330" rx="150" ry="44" fill="none" stroke="#ef4444" strokeWidth="5" opacity=".6" />
      {/* goal and goalie */}
      <path d="M270 262 V150 H530 V262" fill="#fff" fillOpacity=".35" stroke="#e11d48" strokeWidth="9" />
      <Person x="400" y="176" s="0.75" hair="#5b3a29" shirt="#16a34a" />
      <g className="riley-puck">
        <ellipse cx="400" cy="345" rx="30" ry="12" fill="#111827" />
      </g>
      {/* Riley's stick */}
      <g className="riley-stick">
        <path d="M640 460 L462 362 L392 370" fill="none" stroke="#a16b3e" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Hand x={640} flip sleeve="#2563eb" />
    </g>
  )
}

function Dinner() {
  return (
    <g>
      <rect width="800" height="450" fill="#f4d9b0" />
      <rect x="320" y="40" width="160" height="120" rx="6" fill="#1e3a8a" stroke="#8a5a3c" strokeWidth="10" />
      <circle cx="445" cy="75" r="17" fill="#fef3c7" />
      <Person x="210" y="170" s="1.15" hair="#5b3a29" shirt="#7c3aed" long />
      <Person x="590" y="170" s="1.2" hair="#3b2a20" shirt="#0f766e" delay={1.2} />
      <path d="M70 290 H730 L800 450 H0 Z" fill="#a9673d" />
      <ellipse cx="400" cy="385" rx="150" ry="48" fill="#fff" />
      <ellipse cx="400" cy="382" rx="112" ry="33" fill="#e5e7eb" />
      {/* broccoli */}
      {[360, 405, 445].map((x, i) => (
        <g key={x}>
          <rect x={x - 6} y={372 + i * 3} width="12" height="22" rx="4" fill="#65a30d" />
          <circle cx={x - 10} cy={368 + i * 3} r="13" fill="#15803d" />
          <circle cx={x + 9} cy={368 + i * 3} r="13" fill="#16a34a" />
          <circle cx={x} cy={358 + i * 3} r="14" fill="#22c55e" />
        </g>
      ))}
      <Hand x={165} />
      <path d="M208 380 L282 350" stroke="#9ca3af" strokeWidth="9" strokeLinecap="round" />
      <Hand x={635} flip />
    </g>
  )
}

function School() {
  return (
    <g>
      <rect width="800" height="450" fill="#cfe3d4" />
      <rect x="170" y="36" width="460" height="170" rx="8" fill="#14532d" stroke="#92602f" strokeWidth="12" />
      <text x="400" y="100" textAnchor="middle" fontSize="34" fontWeight="700" fill="#fff">
        {t('Welcome!')}
      </text>
      <text x="400" y="145" textAnchor="middle" fontSize="20" fill="#d1fae5">
        {t('Tell us about yourself, Riley')}
      </text>
      {/* classmates turning around to look */}
      <Person x="130" y="260" s="0.85" hair="#111827" shirt="#f59e0b" />
      <Person x="305" y="285" s="0.75" skin="#c68a62" hair="#1f130c" shirt="#db2777" long delay={0.6} />
      <Person x="505" y="285" s="0.75" skin="#8d5b3e" hair="#111827" shirt="#2563eb" delay={1.4} />
      <Person x="675" y="260" s="0.85" hair="#f2c14e" shirt="#10b981" long delay={0.3} />
      <path d="M90 372 H710 L770 450 H30 Z" fill="#c08457" />
      <rect x="310" y="384" width="180" height="56" rx="6" fill="#fff" transform="rotate(-3 400 410)" />
      {[398, 412, 426].map((y) => (
        <line key={y} x1="326" y1={y + 3} x2="470" y2={y - 4} stroke="#93c5fd" strokeWidth="3" />
      ))}
      <Hand x={225} />
      <Hand x={585} flip />
      <path d="M545 388 L496 420" stroke="#facc15" strokeWidth="10" strokeLinecap="round" />
    </g>
  )
}

function Bridge() {
  return (
    <g>
      <defs>
        <linearGradient id="riley-sunset" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6d4bc4" />
          <stop offset=".6" stopColor="#f472b6" />
          <stop offset="1" stopColor="#fdba74" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill="url(#riley-sunset)" />
      <circle cx="610" cy="150" r="50" fill="#fde68a" />
      <rect y="240" width="800" height="210" fill="#3b6fb6" />
      {/* the bridge */}
      <path d="M0 150 Q120 235 220 70 Q400 290 580 70 Q680 235 800 150" fill="none" stroke="#c2410c" strokeWidth="6" />
      {[220, 580].map((x) => (
        <rect key={x} x={x - 11} y="60" width="22" height="220" fill="#ea580c" />
      ))}
      <rect y="228" width="800" height="16" fill="#c2410c" />
      <path d="M0 360 Q400 320 800 360 V450 H0 Z" fill="#4d7c3a" />
      <Person x="240" y="265" s="1.1" skin="#c68a62" hair="#1f130c" shirt="#f59e0b" long wave />
      <Person x="545" y="275" s="1.1" hair="#f2c14e" shirt="#14b8a6" long wave delay={0.7} />
      <Hand x={150} />
    </g>
  )
}

const SCENES = { hockey: Hockey, dinner: Dinner, school: School, bridge: Bridge }

export default function RileyScene({ id }) {
  const Scene = SCENES[id]
  return Scene ? <Scene /> : <rect width="800" height="450" fill="#312e81" />
}
