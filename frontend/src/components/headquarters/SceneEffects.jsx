import { TITLE_HEIGHT } from './layout'
import { t } from '../../i18n'

const fullScene = { x: 0, y: -TITLE_HEIGHT, width: 1000, height: 600 + TITLE_HEIGHT }

/** The light bulb of a new idea popping up over the console. */
export function IdeaBulb({ color }) {
  return (
    <g className="char-rise" style={{ pointerEvents: 'none' }}>
      <circle cx="637" cy="338" r="46" fill="#fde047" opacity=".35" className="animate-pulse" />
      <circle cx="637" cy="334" r="27" fill="#fef08a" stroke="#fff" strokeWidth="3" />
      <path d="M628 338 l5 -14 4 10 4 -10 5 14" fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" />
      <rect x="624" y="360" width="26" height="18" rx="4" fill="#9ca3af" />
      <line x1="624" y1="366" x2="650" y2="366" stroke="#4b5563" strokeWidth="2" />
      <line x1="624" y1="372" x2="650" y2="372" stroke="#4b5563" strokeWidth="2" />
    </g>
  )
}

/** Night time: the room goes dark while Riley sleeps. */
export function SleepOverlay() {
  return (
    <g className="animate-fade-in" style={{ pointerEvents: 'none' }}>
      <rect {...fullScene} fill="#05021a" opacity=".72" />
      <text x="500" y="150" fontSize="30" fontWeight="800" textAnchor="middle" fill="#ddd6fe">
        {t('Riley is asleep…')}
      </text>
      <text x="500" y="182" fontSize="16" textAnchor="middle" fill="#a78bfa">
        {t('Dream Productions is on air. Press SLEEP again to wake up.')}
      </text>
      {[0, 1, 2, 3].map((i) => (
        <text key={i} x={560 + i * 34} y={290 - i * 22} fontSize={22 + i * 8} fontWeight="800" fill="#c4b5fd" className="animate-pulse" style={{ animationDelay: `${i * 0.35}s` }}>
          z
        </text>
      ))}
    </g>
  )
}

/** Flashing red lights of the puberty alarm. */
export function AlarmOverlay() {
  return (
    <g style={{ pointerEvents: 'none' }}>
      <rect {...fullScene} fill="#ef4444" className="hq-alarm" />
      <rect x="270" y="150" width="460" height="76" rx="16" fill="#7f1d1d" stroke="#fecaca" strokeWidth="4" />
      <text x="500" y="198" fontSize="32" fontWeight="800" textAnchor="middle" fill="#fff">
        {t('⚠ PUBERTY ALARM ⚠')}
      </text>
    </g>
  )
}
