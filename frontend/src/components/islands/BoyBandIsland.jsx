/** Boy Band Island: a stage with spotlights, speakers and microphones. */
export default function BoyBandIsland() {
  return (
    <g>
      {/* spotlights */}
      {[-50, -18, 18, 50].map((x, i) => (
        <polygon
          key={x}
          points={`${x},-84 ${x - 12},14 ${x + 12},14`}
          fill={['#f472b6', '#60a5fa', '#fde047', '#34d399'][i]}
          opacity=".25"
          className="isl-sweep"
          style={{ animationDelay: `${i * -0.45}s` }}
        />
      ))}
      {/* stage */}
      <rect x="-68" y="4" width="136" height="14" rx="3" fill="#312e81" />
      <rect x="-68" y="4" width="136" height="4" fill="#818cf8" />
      {/* speakers */}
      {[-70, 54].map((x) => (
        <g key={x} className="isl-thump">
          <rect x={x} y="-34" width="18" height="40" rx="2" fill="#1f2937" />
          <circle cx={x + 9} cy="-22" r="5" fill="#374151" />
          <circle cx={x + 9} cy="-6" r="6.5" fill="#374151" />
        </g>
      ))}
      {/* mic stands */}
      {[-30, 0, 30].map((x, i) => (
        <g key={x} className="isl-hop" style={{ animationDelay: `${i * 0.18}s` }}>
          <line x1={x} y1="4" x2={x} y2="-26" stroke="#e5e7eb" strokeWidth="2.5" />
          <ellipse cx={x} cy="-30" rx="4" ry="5.5" fill="#fb7185" />
        </g>
      ))}
      {/* neon heart and star */}
      <g className="isl-beat">
        <path d="M0 -62 c-11 -15 -32 4 0 24 c32 -20 11 -39 0 -24z" fill="#fb7185" />
      </g>
      <polygon points="0,-96 5,-84 18,-84 8,-76 12,-64 0,-71 -12,-64 -8,-76 -18,-84 -5,-84" fill="#fde047" className="isl-star" />
    </g>
  )
}
