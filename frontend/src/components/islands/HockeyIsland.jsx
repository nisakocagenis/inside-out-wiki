/** Hockey Island: a rink with a goal, sticks and a puck. */
export default function HockeyIsland() {
  return (
    <g>
      {/* ice rink */}
      <ellipse cx="0" cy="14" rx="76" ry="17" fill="#e2f6ff" />
      <ellipse cx="0" cy="14" rx="76" ry="17" fill="none" stroke="#7cc4ec" strokeWidth="3" />
      <ellipse cx="0" cy="14" rx="14" ry="4" fill="none" stroke="#ef4444" strokeWidth="1.5" opacity=".7" />
      {/* goal with net */}
      <path d="M-68 14 V-22 H-30 V14" fill="none" stroke="#ef4444" strokeWidth="4" strokeLinejoin="round" />
      {[-60, -52, -44, -36].map((x) => (
        <line key={x} x1={x} y1="-22" x2={x} y2="12" stroke="#fff" strokeOpacity=".6" strokeWidth="1" />
      ))}
      {[-12, -2, 8].map((y) => (
        <line key={y} x1="-66" y1={y} x2="-32" y2={y} stroke="#fff" strokeOpacity=".6" strokeWidth="1" />
      ))}
      {/* crossed giant sticks */}
      {[
        { stick: 'M22 -60 L52 8', blade: 'M52 8 l12 4', side: 'isl-stick-a' },
        { stick: 'M52 -60 L22 8', blade: 'M22 8 l-12 4', side: 'isl-stick-b' },
      ].map((h) => (
        <g key={h.side} className={h.side}>
          <path d={h.stick} stroke="#a16b3e" strokeWidth="6" strokeLinecap="round" />
          <path d={h.blade} stroke="#6b4423" strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}
      {/* pennant */}
      <line x1="0" y1="14" x2="0" y2="-56" stroke="#e5e7eb" strokeWidth="3" />
      <g className="isl-flag">
        <polygon points="0,-56 30,-46 0,-36" fill="#3b82f6" />
        <polygon points="9,-46 11,-42 15,-42 12,-39 13,-35 9,-37 5,-35 6,-39 3,-42 7,-42" fill="#fff" />
      </g>
      {/* puck and helmet */}
      <g className="isl-puck">
        <ellipse cx="-8" cy="19" rx="10" ry="4" fill="#111827" />
        <ellipse cx="-8" cy="17.5" rx="10" ry="3.2" fill="#374151" />
      </g>
    </g>
  )
}
