/** A plain castle, for an island that has no drawing of its own. */
export default function DefaultIsland({ color }) {
  return (
    <g>
      <rect x="-30" y="-30" width="60" height="50" fill="#e8dcc8" />
      <rect x="-36" y="-44" width="14" height="64" fill="#d9c9ae" />
      <rect x="22" y="-44" width="14" height="64" fill="#d9c9ae" />
      <polygon points="-38,-44 -29,-62 -20,-44" fill={color} />
      <polygon points="20,-44 29,-62 38,-44" fill={color} />
    </g>
  )
}
