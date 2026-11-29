import { useMemo } from 'react'

/**
 * A fixed, full-screen picture of the inside of Headquarters that sits behind
 * every page: curved purple walls, arched windows to the sunset sky, shelves of
 * glowing memory orbs on the left, a mushroom-shaped tower on the right and a
 * stepped floor with a pedestal. A soft dark vignette keeps the text readable.
 */

const ORB_COLORS = ['#fbbf24', '#f59e0b', '#fcd34d', '#60a5fa', '#38bdf8', '#fb923c', '#a78bfa', '#34d399', '#f472b6']
const SHELF_ROWS = 7
const WINDOWS = [520, 668, 816, 964] // left edge of each arched window

/** Where a shelf row sits at horizontal position x (rows slope down to the right and curve). */
const shelfY = (row, x) => 150 + row * 64 + 0.2 * x - 0.00035 * x * x

export default function RoomBackground() {
  // Orbs on the shelves. Seeded random numbers so the picture never changes between renders.
  const shelfOrbs = useMemo(() => {
    let s = 12345
    const rand = () => {
      s = (s * 16807) % 2147483647
      return s / 2147483647
    }
    const out = []
    for (let row = 0; row < SHELF_ROWS; row++) {
      for (let x = 24; x < 440; x += 27) {
        out.push({ x, y: shelfY(row, x), c: ORB_COLORS[Math.floor(rand() * ORB_COLORS.length)], twinkle: rand() < 0.15, delay: rand() * 4 })
      }
    }
    return out
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 isolate overflow-hidden" style={{ background: '#1b1040' }}>
      <svg className="h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="room-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2c1d66" />
            <stop offset=".5" stopColor="#5a3fa3" />
            <stop offset="1" stopColor="#7d62bb" />
          </linearGradient>
          <linearGradient id="room-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8c9cf0" />
            <stop offset=".55" stopColor="#bba7e8" />
            <stop offset="1" stopColor="#f4b6cc" />
          </linearGradient>
          <linearGradient id="room-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a70c6" />
            <stop offset="1" stopColor="#4a3590" />
          </linearGradient>
          <linearGradient id="room-shelf" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#3a2778" />
            <stop offset="1" stopColor="#6347ad" />
          </linearGradient>
          <linearGradient id="room-mushroom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7a5cc4" />
            <stop offset="1" stopColor="#3f2c82" />
          </linearGradient>
          <linearGradient id="room-ray" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".16" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="room-vignette" cx=".5" cy=".5" r=".75">
            <stop offset="0" stopColor="#0c0624" stopOpacity=".5" />
            <stop offset=".6" stopColor="#0c0624" stopOpacity=".3" />
            <stop offset="1" stopColor="#0c0624" stopOpacity=".05" />
          </radialGradient>
          <clipPath id="room-shelf-clip">
            <path d="M-120 20 Q260 -40 440 110 Q500 420 400 760 L-120 760 Z" />
          </clipPath>
          {WINDOWS.map((x) => (
            <clipPath key={x} id={`room-win-${x}`}>
              <path d={`M${x} 330 V${110 + 65} A65 65 0 0 1 ${x + 130} ${110 + 65} V330 Z`} />
            </clipPath>
          ))}
        </defs>

        {/* back wall */}
        <rect width="1600" height="900" fill="url(#room-wall)" />
        <path d="M0 0 H1600 V120 Q800 40 0 120 Z" fill="#1f1348" opacity=".5" />

        {/* band of arched windows */}
        <rect x="490" y="96" width="660" height="250" rx="34" fill="#2a1a5a" />
        {WINDOWS.map((x) => (
          <g key={x}>
            <g clipPath={`url(#room-win-${x})`}>
              <rect x={x} y="100" width="130" height="240" fill="url(#room-sky)" />
              <path d={`M${x} 290 Q${x + 40} 250 ${x + 80} 280 T${x + 130} 262 V340 H${x} Z`} fill="#8f7fc0" opacity=".7" />
              <path d={`M${x} 310 Q${x + 60} 280 ${x + 130} 300 V340 H${x} Z`} fill="#6e5aa8" opacity=".8" />
            </g>
            <path d={`M${x} 330 V175 A65 65 0 0 1 ${x + 130} 175 V330 Z`} fill="none" stroke="#1d1245" strokeWidth="9" />
            <path d={`M${x} 330 V175 A65 65 0 0 1 ${x + 130} 175 V330 Z`} fill="none" stroke="#fff" strokeOpacity=".15" strokeWidth="2" />
          </g>
        ))}
        {/* light spilling from the windows onto the floor */}
        <polygon points="540,346 650,346 800,700" fill="url(#room-ray)" />
        <polygon points="700,346 780,346 800,700" fill="url(#room-ray)" />
        <polygon points="880,346 960,346 800,700" fill="url(#room-ray)" />
        <polygon points="990,346 1100,346 800,700" fill="url(#room-ray)" />

        {/* left: curved wall of shelves full of memory orbs */}
        <path d="M-120 20 Q260 -40 440 110 Q500 420 400 760 L-120 760 Z" fill="url(#room-shelf)" />
        <g clipPath="url(#room-shelf-clip)">
          {Array.from({ length: SHELF_ROWS }, (_, row) => {
            const pts = Array.from({ length: 18 }, (_, i) => `${i === 0 ? 'M' : 'L'}${-20 + i * 28} ${shelfY(row, -20 + i * 28) + 14}`).join(' ')
            return <path key={row} d={pts} fill="none" stroke="#1f1348" strokeWidth="7" strokeLinecap="round" />
          })}
          {shelfOrbs.map((o, i) => (
            <g key={i} className={o.twinkle ? 'room-twinkle' : undefined} style={o.twinkle ? { animationDelay: `${o.delay}s` } : undefined}>
              <circle cx={o.x} cy={o.y} r="17" fill={o.c} opacity=".18" />
              <circle cx={o.x} cy={o.y} r="10" fill={o.c} />
              <circle cx={o.x - 3} cy={o.y - 3} r="3" fill="#fff" opacity=".6" />
            </g>
          ))}
        </g>

        {/* right: mushroom-shaped tower with wires on top */}
        <g>
          <path d="M1280 330 Q1310 520 1240 760 L1580 760 Q1500 520 1510 330 Z" fill="url(#room-mushroom)" />
          <ellipse cx="1395" cy="330" rx="270" ry="82" fill="url(#room-mushroom)" />
          <ellipse cx="1395" cy="312" rx="240" ry="58" fill="#fff" opacity=".08" />
          {[
            [1340, 500, 18, 9],
            [1400, 540, 14, 8],
            [1450, 470, 12, 7],
            [1370, 600, 10, 6],
          ].map(([x, y, rx, ry], i) => (
            <g key={i}>
              <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#1b1040" opacity=".7" />
              <ellipse cx={x} cy={y + 2} rx={rx * 0.5} ry={ry * 0.4} fill="#fbbf24" opacity=".5" />
            </g>
          ))}
          <path d="M1180 250 Q1250 190 1320 235 T1460 220 T1600 240" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
          <path d="M1200 280 Q1280 220 1350 262 T1500 250" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" />
          <line x1="1400" y1="250" x2="1400" y2="120" stroke="#cfc3f0" strokeWidth="4" />
        </g>

        {/* floor with curved steps */}
        <path d="M0 650 Q800 590 1600 650 V900 H0 Z" fill="url(#room-floor)" />
        {[690, 740, 800].map((y, i) => (
          <path key={y} d={`M0 ${y} Q800 ${y - 70 + i * 8} 1600 ${y}`} fill="none" stroke="#c2aef0" strokeOpacity={0.32 - i * 0.07} strokeWidth="3" />
        ))}

        {/* the pedestal in the middle of the room */}
        <g>
          <ellipse cx="800" cy="720" rx="190" ry="30" fill="#6a52ab" />
          <ellipse cx="800" cy="710" rx="190" ry="30" fill="#9a82d4" />
          <ellipse cx="800" cy="690" rx="70" ry="16" fill="#7f66bd" />
          <rect x="730" y="660" width="140" height="30" fill="#8d74ca" />
          <ellipse cx="800" cy="660" rx="70" ry="16" fill="#b4a1e2" />
          <ellipse cx="800" cy="650" rx="34" ry="10" fill="#cdbdf0" />
        </g>

        {/* keeps text readable */}
        <rect width="1600" height="900" fill="url(#room-vignette)" />
      </svg>
      <div className="room-tint" /> {/* color of the emotion theme */}
    </div>
  )
}
