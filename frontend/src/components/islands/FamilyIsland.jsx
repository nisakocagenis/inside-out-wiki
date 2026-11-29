/** Family Island: a cozy house with the family around it. */
export default function FamilyIsland() {
  return (
    <g>
      {/* tree */}
      <g className="isl-sway">
        <rect x="-77" y="-4" width="6" height="22" rx="2" fill="#7a4a2b" />
        <circle cx="-74" cy="-14" r="15" fill="#3fa86a" />
        <circle cx="-64" cy="-6" r="10" fill="#4fbf7c" />
        <circle cx="-84" cy="-6" r="10" fill="#37965f" />
      </g>
      {/* house */}
      <rect x="-28" y="-24" width="56" height="40" rx="3" fill="#fbe9cf" />
      <rect x="4" y="-24" width="24" height="40" rx="3" fill="#000" opacity=".07" />
      <polygon points="-37,-24 0,-58 37,-24" fill="#d94f4f" />
      <polygon points="-37,-24 0,-58 0,-24" fill="#fff" opacity=".12" />
      <rect x="14" y="-54" width="9" height="20" fill="#b0483f" />
      <g className="isl-smoke">
        <circle cx="19" cy="-62" r="5" fill="#fff" opacity=".55" />
        <circle cx="24" cy="-72" r="4" fill="#fff" opacity=".4" />
      </g>
      <rect x="-21" y="-14" width="13" height="13" rx="1.5" fill="#ffe08a" />
      <line x1="-14.5" y1="-14" x2="-14.5" y2="-1" stroke="#c98a2b" strokeWidth="1.2" />
      <rect x="9" y="-14" width="13" height="13" rx="1.5" fill="#ffe08a" />
      <rect x="-6" y="-2" width="12" height="18" rx="2" fill="#8a5a3c" />
      <circle cx="3" cy="8" r="1.3" fill="#f3d37a" />
      {/* picket fence */}
      {[-52, -46, -40, 34, 40, 46, 52].map((x) => (
        <rect key={x} x={x - 1.5} y="4" width="3" height="13" fill="#fff" />
      ))}
      <rect x="-54" y="8" width="20" height="2" fill="#fff" />
      <rect x="32" y="8" width="22" height="2" fill="#fff" />
      {/* the family */}
      {[
        { x: 62, h: 12, c: '#5aa9f0' },
        { x: 71, h: 9, c: '#ef6c8a' },
        { x: 79, h: 6, c: '#facc15' },
      ].map((p, i) => (
        <g key={p.x} className="isl-hop" style={{ animationDelay: `${i * 0.2}s` }}>
          <rect x={p.x - 3} y={16 - p.h} width="6" height={p.h} rx="3" fill={p.c} />
          <circle cx={p.x} cy={16 - p.h - 4} r="3.6" fill="#fcd9b6" />
        </g>
      ))}
      <g className="isl-beat">
        <path d="M0 -70 c-9 -12 -26 3 0 19 c26 -16 9 -31 0 -19z" fill="#ff6b8b" />
      </g>
    </g>
  )
}
