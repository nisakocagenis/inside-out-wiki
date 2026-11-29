import { getLocale } from '../../i18n'

/** The big lit sign with the name of the island we are looking at. */
export default function IslandSign({ island }) {
  return (
    <g className="isl-sign">
      <rect x="210" y="-54" width="580" height="48" rx="24" fill="#120a2e" stroke={island.color} strokeWidth="3" />
      {[236, 258, 742, 764].map((x, i) => (
        <circle key={x} cx={x} cy="-30" r="5" fill={island.color} className="room-twinkle" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
      <text x="500" y="-21.5" fontSize="24" fontWeight="800" letterSpacing="1" textAnchor="middle" fill="#fff">
        {island.name.toLocaleUpperCase(getLocale())}
      </text>
    </g>
  )
}
