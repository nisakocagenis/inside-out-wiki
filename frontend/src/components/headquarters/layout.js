// Layout of the Headquarters scene. Everything is drawn in a 1000 x 600 SVG.

// Extra room above the windows for the big sign with the selected island's name
export const TITLE_HEIGHT = 64

// Three arched windows. The middle one shows the selected island, the sides show its neighbors.
export const WINDOWS = [
  { key: 'left', x: 36, y: 34, w: 244, h: 300, scale: 0.62, originY: 170 },
  { key: 'center', x: 330, y: 20, w: 340, h: 330, scale: 1, originY: 190 },
  { key: 'right', x: 720, y: 34, w: 244, h: 300, scale: 0.62, originY: 170 },
]

// The curved console is a "smile" shape. These two functions give the y of its back and
// front edge at a given x, so buttons can be placed on the surface.
export const back = (x) => 366 + 36 * ((x - 500) / 440) ** 2
export const front = (x) => 548 - 146 * ((x - 500) / 440) ** 2

export const PALETTE = ['#ef4444', '#facc15', '#3b82f6', '#22c55e', '#a855f7', '#f97316', '#ec4899', '#14b8a6', '#ffffff']

// The labeled keys on the console that switch the special features
export const KEYS = [
  { id: 'eyes', x: 290, w: 108, label: "RILEY'S EYES", icon: '👁', color: '#22d3ee' },
  { id: 'idea', x: 602, w: 70, label: 'IDEA', icon: '💡', color: '#facc15' },
  { id: 'sleep', x: 686, w: 70, label: 'SLEEP', icon: '🌙', color: '#a78bfa' },
]
