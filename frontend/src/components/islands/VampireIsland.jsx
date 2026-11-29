/** Tragic Vampire Romance Island: a moonlit castle with bats. */
export default function VampireIsland() {
  return (
    <g>
      {/* moon and bats */}
      <circle cx="44" cy="-72" r="17" fill="#fff3c4" />
      <circle cx="50" cy="-76" r="14" fill="#6d4bb5" opacity=".35" />
      {[
        [-56, -70],
        [-34, -88],
        [62, -44],
      ].map(([x, y], i) => (
        <path key={i} className="isl-bat" style={{ animationDelay: `${i * -0.9}s` }} d={`M${x - 8} ${y} Q${x - 4} ${y - 6} ${x} ${y} Q${x + 4} ${y - 6} ${x + 8} ${y} Q${x + 4} ${y + 2} ${x} ${y + 5} Q${x - 4} ${y + 2} ${x - 8} ${y} Z`} fill="#1f1535" />
      ))}
      {/* castle */}
      <rect x="-34" y="-30" width="68" height="46" fill="#3b2a58" />
      <rect x="-50" y="-46" width="20" height="62" fill="#2e2048" />
      <rect x="30" y="-46" width="20" height="62" fill="#2e2048" />
      <rect x="-12" y="-66" width="24" height="46" fill="#34244f" />
      <polygon points="-54,-46 -40,-76 -26,-46" fill="#1a1030" />
      <polygon points="26,-46 40,-76 54,-46" fill="#1a1030" />
      <polygon points="-16,-66 0,-100 16,-66" fill="#1a1030" />
      {[
        [0, -48],
        [-40, -26],
        [40, -26],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x - 4} ${y + 10} V${y} A4 4 0 0 1 ${x + 4} ${y} V${y + 10} Z`} fill="#f87171" className="room-twinkle isl-light" style={{ animationDelay: `${i * 0.5}s` }} />
      ))}
      <path d="M-8 16 V4 A8 8 0 0 1 8 4 V16 Z" fill="#150c28" />
      <g className="isl-beat">
        <path d="M0 -112 c-5 -7 -14 2 0 11 c14 -9 5 -18 0 -11z" fill="#dc2626" />
      </g>
    </g>
  )
}
