/** Friendship Island: a fairground with a stage and string lights. */
export default function FriendshipIsland() {
  return (
    <g>
      {/* string lights */}
      <path d="M-84 -34 Q-42 -6 0 -34 Q42 -6 84 -34" fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="1.5" />
      {[-72, -56, -40, -22, -6, 12, 30, 46, 62, 76].map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={-34 + 22 * Math.sin(((x + 84) / 168) * Math.PI * 2 + Math.PI / 2) * 0.55 + (Math.abs(x) < 40 ? 6 : 0)}
          r="3.6"
          fill={['#ef4444', '#facc15', '#3b82f6', '#22c55e', '#f472b6'][i % 5]}
          className="room-twinkle isl-light"
          style={{ animationDelay: `${i * 0.3}s` }}
        />
      ))}
      {/* stage */}
      <rect x="-46" y="2" width="92" height="16" rx="2" fill="#b9804a" />
      <rect x="-42" y="-42" width="84" height="46" fill="#fde7f3" />
      <path d="M-42 -42 Q-26 -26 -24 4 H-42 Z" fill="#e11d48" />
      <path d="M42 -42 Q26 -26 24 4 H42 Z" fill="#e11d48" />
      <rect x="-46" y="-50" width="92" height="9" rx="2" fill="#be123c" />
      {[-38, -26, -14, -2, 10, 22, 34].map((x) => (
        <circle key={x} cx={x + 4} cy="-40" r="5" fill="#be123c" />
      ))}
      {/* three friends' statues on the stage */}
      {[
        { x: -14, c: '#fcd9b6' },
        { x: 0, c: '#ffd1e3' },
        { x: 14, c: '#cfe6ff' },
      ].map((p, i) => (
        <g key={p.x} className="isl-hop" style={{ animationDelay: `${i * 0.25}s` }}>
          <rect x={p.x - 5} y="-8" width="10" height="12" rx="3" fill={p.c} />
          <circle cx={p.x} cy="-14" r="6.5" fill={p.c} />
          <circle cx={p.x - 2.2} cy="-14.5" r=".9" fill="#475569" />
          <circle cx={p.x + 2.2} cy="-14.5" r=".9" fill="#475569" />
          <path d={`M${p.x - 2.5} -11.5 Q${p.x} -9.5 ${p.x + 2.5} -11.5`} fill="none" stroke="#475569" strokeWidth=".9" />
        </g>
      ))}
      {/* a little carousel */}
      <rect x="59" y="-4" width="4" height="20" fill="#fff" />
      <g className="isl-carousel">
        <polygon points="46,-4 76,-4 61,-24" fill="#fb7185" />
        <polygon points="46,-4 56,-4 61,-24" fill="#fde047" />
        <circle cx="49" cy="7" r="4.5" fill="#60a5fa" />
        <circle cx="73" cy="7" r="4.5" fill="#facc15" />
      </g>
      <circle cx="61" cy="-26" r="3" fill="#facc15" />
    </g>
  )
}
