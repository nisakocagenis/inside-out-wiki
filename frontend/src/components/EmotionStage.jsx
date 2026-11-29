import { useState } from 'react'
import { t } from '../i18n'

// The effect that floats around each character, and how it moves
const EFFECTS = {
  joy: { symbol: '✦', motion: 'fx-rise' },
  sadness: { symbol: '💧', motion: 'fx-fall' },
  anger: { symbol: '🔥', motion: 'fx-rise' },
  fear: { symbol: '❗', motion: 'fx-flash' },
  disgust: { symbol: '〰️', motion: 'fx-drift' },
  anxiety: { symbol: '⚡', motion: 'fx-flash' },
  envy: { symbol: '✨', motion: 'fx-flash' },
  ennui: { symbol: 'z', motion: 'fx-drift' },
  embarrassment: { symbol: '💗', motion: 'fx-rise' },
}

// Fixed positions (in %) around the picture so the effects do not cover the face
const SPOTS = [
  [2, 18], [86, 10], [6, 62], [90, 52], [18, 4], [72, 76], [-4, 40], [96, 30],
]

/**
 * A big animated portrait of an emotion. It moves according to its personality;
 * clicking it makes it react and say its line.
 */
export default function EmotionStage({ emotion }) {
  const [reactions, setReactions] = useState(0) // restarts the "pop" on every click
  const effect = EFFECTS[emotion.id]

  return (
    <div className="relative mx-auto w-[200px] shrink-0 sm:w-[240px]">
      {effect &&
        SPOTS.map(([left, top], i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`pointer-events-none absolute z-10 text-2xl font-bold ${effect.motion}`}
            style={{ left: `${left}%`, top: `${top}%`, color: emotion.color, animationDelay: `${i * 0.27}s` }}
          >
            {effect.symbol}
          </span>
        ))}

      <button
        onClick={() => setReactions((n) => n + 1)}
        aria-label={t('Make {name} react', { name: emotion.name })}
        className="block w-full cursor-pointer"
      >
        <span key={reactions} className={`block ${reactions > 0 ? 'react-pop' : ''}`}>
          <span className={`block emo-${emotion.id}`}>
            <img
              src={`/emotions/${emotion.id}.png`}
              alt={emotion.name}
              draggable="false"
              className="aspect-square w-full rounded-[2rem] object-cover"
              style={{ boxShadow: `0 0 0 4px ${emotion.color}, 0 0 50px ${emotion.color}99` }}
            />
          </span>
        </span>
      </button>

      <p className="mt-4 min-h-10 text-center">
        {reactions > 0 ? (
          <span key={reactions} className="animate-fade-in inline-block rounded-2xl bg-white px-4 py-1.5 text-sm font-bold text-night">
            “{emotion.says}”
          </span>
        ) : (
          <span className="text-xs text-white/60">{t('Tap the character')}</span>
        )}
      </p>
    </div>
  )
}
