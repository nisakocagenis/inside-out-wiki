import { EMOTION_EFFECTS } from '../utils/emotionEffects'

/** Soft signs of the theme's emotion drifting across the background. */
export default function ThemeAmbience({ theme }) {
  const effect = EMOTION_EFFECTS[theme]
  if (!effect) return null
  const falls = effect.motion === 'fx-fall'

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {Array.from({ length: 16 }, (_, i) => (
        <span
          key={`${theme}-${i}`}
          className={`ambience font-bold text-yellow-300 ${falls ? 'ambience-fall' : ''}`}
          style={{
            left: `${(i * 61 + 7) % 100}%`,
            fontSize: 16 + ((i * 7) % 22),
            animationDuration: `${11 + ((i * 3) % 9)}s`,
            animationDelay: `${-((i * 17) % 13)}s`, // negative: already on screen at the start
          }}
        >
          {effect.symbol}
        </span>
      ))}
    </div>
  )
}
