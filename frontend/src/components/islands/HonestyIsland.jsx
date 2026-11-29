/** Honesty Island: a courthouse on a hill with scales and a gavel. */
export default function HonestyIsland() {
  return (
    <g>
      {/* hill */}
      <path d="M-84 20 Q-30 -22 0 -24 Q30 -22 84 20 Z" fill="#c26dd6" opacity=".55" />
      {/* courthouse */}
      <rect x="-44" y="-8" width="88" height="7" fill="#e9e4f5" />
      <rect x="-38" y="-15" width="76" height="7" fill="#f4eefb" />
      {[-30, -15, 0, 15, 30].map((x) => (
        <g key={x}>
          <rect x={x - 4} y="-52" width="8" height="37" fill="#fdf7ff" />
          <rect x={x + 1} y="-52" width="3" height="37" fill="#000" opacity=".07" />
        </g>
      ))}
      <rect x="-40" y="-60" width="80" height="9" fill="#f0e6ff" />
      <polygon points="-45,-60 0,-86 45,-60" fill="#fff" />
      <polygon points="-45,-60 0,-86 0,-60" fill="#c084fc" opacity=".25" />
      <circle cx="0" cy="-68" r="5" fill="#e879f9" />
      <path d="M-7 -15 V-30 A7 7 0 0 1 7 -30 V-15 Z" fill="#7e22ce" opacity=".6" />
      {/* floating scales of justice */}
      <g className="isl-tilt">
        <line x1="0" y1="-120" x2="0" y2="-98" stroke="#fde68a" strokeWidth="3" />
        <line x1="-26" y1="-112" x2="26" y2="-112" stroke="#fde68a" strokeWidth="3" strokeLinecap="round" />
        <circle cx="0" cy="-122" r="4" fill="#fde68a" />
        {[-26, 26].map((x) => (
          <g key={x}>
            <line x1={x} y1="-112" x2={x - 9} y2="-96" stroke="#fde68a" strokeWidth="1.2" />
            <line x1={x} y1="-112" x2={x + 9} y2="-96" stroke="#fde68a" strokeWidth="1.2" />
            <path d={`M${x - 11} -96 H${x + 11} Q${x + 9} -88 ${x} -88 Q${x - 9} -88 ${x - 11} -96 Z`} fill="#fbbf24" />
          </g>
        ))}
      </g>
      {/* gavel */}
      <g transform="translate(58 -2) rotate(-25)">
        <g className="isl-gavel">
          <rect x="-14" y="-4" width="28" height="8" rx="2" fill="#92400e" />
          <rect x="-4" y="-14" width="8" height="22" rx="2" fill="#b45309" transform="rotate(90) translate(0 -22)" />
        </g>
      </g>
    </g>
  )
}
