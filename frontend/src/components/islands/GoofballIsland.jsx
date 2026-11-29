/** Goofball Island: toys and a big clown face. */
export default function GoofballIsland() {
  return (
    <g>
      {/* toys: stacked blocks and a balloon */}
      <rect x="-82" y="4" width="18" height="14" rx="2" fill="#ef4444" />
      <rect x="-78" y="-9" width="14" height="14" rx="2" fill="#3b82f6" className="isl-hop" />
      <rect x="-74" y="-20" width="10" height="11" rx="2" fill="#facc15" className="isl-hop" style={{ animationDelay: '.15s' }} />
      <g className="isl-balloon">
        <line x1="68" y1="16" x2="64" y2="-26" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" />
        <ellipse cx="64" cy="-38" rx="11" ry="14" fill="#f472b6" />
        <ellipse cx="60" cy="-43" rx="3" ry="5" fill="#fff" opacity=".5" />
      </g>
      {/* big clown face */}
      <rect x="-11" y="4" width="22" height="14" rx="3" fill="#c084fc" />
      <g className="isl-wobble">
      <circle cx="-38" cy="-54" r="11" fill="#ef4444" />
      <circle cx="38" cy="-54" r="11" fill="#3b82f6" />
      <circle cx="-44" cy="-34" r="11" fill="#facc15" />
      <circle cx="44" cy="-34" r="11" fill="#22c55e" />
      <circle cx="0" cy="-30" r="38" fill="#fff3e0" />
      <polygon points="-20,-64 0,-98 20,-64" fill="#6366f1" />
      <circle cx="0" cy="-100" r="6" fill="#facc15" />
      <circle cx="-14" cy="-40" r="7" fill="#fff" />
      <circle cx="14" cy="-40" r="7" fill="#fff" />
      <circle cx="-13" cy="-39" r="3.4" fill="#2563eb" />
      <circle cx="15" cy="-39" r="3.4" fill="#2563eb" />
      <circle cx="-24" cy="-24" r="6" fill="#fda4af" opacity=".7" />
      <circle cx="24" cy="-24" r="6" fill="#fda4af" opacity=".7" />
      <circle cx="0" cy="-28" r="8" fill="#ef4444" />
      <circle cx="-2" cy="-30" r="2.5" fill="#fff" opacity=".6" />
      <path d="M-20 -14 Q0 4 20 -14" fill="none" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
      </g>
    </g>
  )
}
