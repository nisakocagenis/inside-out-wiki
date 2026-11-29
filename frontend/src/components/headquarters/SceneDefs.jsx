const GRADIENTS = {
  vertical: [
    { id: 'sky', stops: [['0', '#5b3fb0'], ['.55', '#b45bc0'], ['1', '#f2a1c8']] },
    { id: 'floor', stops: [['0', '#3a55e0'], ['1', '#1d2a8c']] },
    { id: 'console', stops: [['0', '#fbf6ea'], ['1', '#e4dac6']] },
  ],
  horizontal: [{ id: 'stem', stops: [['0', '#d9cfba'], ['.5', '#fbf6ea'], ['1', '#cfc4ac']] }],
  radial: [
    { id: 'dome', stops: [['0', '#ff8a8a'], ['.6', '#dc2626'], ['1', '#7f1010']] },
    { id: 'sendGreen', stops: [['0', '#bbf7d0'], ['.6', '#22c55e'], ['1', '#14532d']] },
    { id: 'sendGray', stops: [['0', '#e5e7eb'], ['1', '#6b7280']] },
    { id: 'knob', stops: [['0', '#ffffff'], ['1', '#b8b8b8']] },
  ],
}

const stops = (list) => list.map(([offset, color]) => <stop key={offset} offset={offset} stopColor={color} />)

/** Color gradients used by the parts of the scene. */
export default function SceneDefs() {
  return (
    <defs>
      {GRADIENTS.vertical.map((g) => (
        <linearGradient key={g.id} id={g.id} x1="0" y1="0" x2="0" y2="1">
          {stops(g.stops)}
        </linearGradient>
      ))}
      {GRADIENTS.horizontal.map((g) => (
        <linearGradient key={g.id} id={g.id} x1="0" y1="0" x2="1" y2="0">
          {stops(g.stops)}
        </linearGradient>
      ))}
      {GRADIENTS.radial.map((g) => (
        <radialGradient key={g.id} id={g.id} cx=".4" cy=".35" r=".7">
          {stops(g.stops)}
        </radialGradient>
      ))}
    </defs>
  )
}
