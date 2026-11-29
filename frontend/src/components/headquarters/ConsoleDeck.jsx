import { PALETTE, back } from './layout'

/** Small decorative buttons in blocks, like the film's console. */
const SMALL_BUTTONS = (() => {
  const buttons = []
  const block = (x0, x1, step, rows, dy, r, offset) => {
    for (let x = x0; x <= x1; x += step) {
      for (let k = 0; k < rows; k++) {
        buttons.push({ x, y: back(x) + 22 + k * dy, r, c: PALETTE[(Math.round(x / step) + k * 3 + offset) % PALETTE.length] })
      }
    }
  }
  block(128, 260, 18, 3, 17, 6, 0) // kept clear of the left edge of the console
  block(778, 806, 14, 2, 17, 5, 1) // between the SLEEP key and the red button
  return buttons
})()

/** The console itself: pedestal, table top and the parts that are only decoration. */
export default function ConsoleDeck() {
  return (
    <g>
      {/* pedestal */}
      <ellipse cx="500" cy="592" rx="130" ry="9" fill="#000" opacity=".3" />
      <path d="M468 540 L532 540 L546 584 L616 596 L384 596 L454 584 Z" fill="url(#stem)" />

      {/* thickness first, then the top surface */}
      <path d="M60 416 C190 366 350 376 500 380 C650 376 810 366 940 416 C930 492 770 556 500 562 C230 556 70 492 60 416 Z" fill="#c9bc9c" />
      <path
        d="M60 402 C190 352 350 362 500 366 C650 362 810 352 940 402 C930 478 770 542 500 548 C230 542 70 478 60 402 Z"
        fill="url(#console)"
        stroke="#fff"
        strokeOpacity=".7"
        strokeWidth="2"
      />

      {SMALL_BUTTONS.map((b, i) => (
        <g key={i}>
          <circle cx={b.x} cy={b.y + 1.5} r={b.r} fill="#000" opacity=".18" />
          <circle cx={b.x} cy={b.y} r={b.r} fill={b.c} stroke="#00000030" strokeWidth="1" />
          <circle cx={b.x - b.r * 0.3} cy={b.y - b.r * 0.3} r={b.r * 0.3} fill="#fff" opacity=".6" />
        </g>
      ))}

      {/* white knobs and levers in the middle */}
      {[468, 532].map((x) => (
        <g key={x}>
          <circle cx={x} cy={back(x) + 28} r="15" fill="#000" opacity=".15" />
          <circle cx={x} cy={back(x) + 26} r="13" fill="url(#knob)" stroke="#9a9a9a" />
          <circle cx={x} cy={back(x) + 26} r="5" fill="#d4d4d4" />
        </g>
      ))}
      {[
        { x: 420, y: 440 },
        { x: 538, y: 444 },
      ].map((lever) => (
        <g key={lever.x}>
          <rect x={lever.x} y={lever.y} width="42" height="12" rx="6" fill="#6b6b6b" />
          <circle cx={lever.x + 10} cy={lever.y + 6} r="9" fill="#8a8a8a" stroke="#555" />
        </g>
      ))}
    </g>
  )
}
