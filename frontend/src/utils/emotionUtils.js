// Helpers for turning slider values into percentages, colors and a dominant emotion.

/** Turn raw slider weights into whole-number percentages that add up to 100. */
export function normalize(weights) {
  const entries = Object.entries(weights).filter(([, v]) => v > 0)
  const total = entries.reduce((sum, [, v]) => sum + v, 0)
  if (total === 0) return {}

  const result = {}
  let used = 0
  entries.forEach(([id, v]) => {
    result[id] = Math.floor((v / total) * 100)
    used += result[id]
  })
  // Give the rounding leftover to the largest emotion so the sum is exactly 100
  const biggest = entries.sort((a, b) => b[1] - a[1])[0][0]
  result[biggest] += 100 - used
  return result
}

/** Emotion id with the highest percentage. */
export function getDominant(percentages) {
  return Object.entries(percentages).sort((a, b) => b[1] - a[1])[0]?.[0]
}

/** A memory becomes a "core memory" when one emotion is 80% or more. */
export const CORE_THRESHOLD = 80
export const isCoreMemory = (percentages) =>
  Object.values(percentages).some((v) => v >= CORE_THRESHOLD)

/**
 * Build a conic-gradient that shows each emotion's share of the orb's ring.
 * `emotions` is the list from the API (needed for colors).
 */
export function buildGradient(percentages, emotions) {
  const colorOf = (id) => emotions.find((e) => e.id === id)?.color || '#ffffff'
  if (Object.keys(percentages).length === 0) return 'conic-gradient(#cbd5e1, #cbd5e1)'
  let start = 0
  const stops = Object.entries(percentages).map(([id, pct]) => {
    const stop = `${colorOf(id)} ${start}% ${start + pct}%`
    start += pct
    return stop
  })
  return `conic-gradient(${stops.join(', ')})`
}
