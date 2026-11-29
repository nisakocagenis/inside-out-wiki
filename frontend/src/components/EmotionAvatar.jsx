import { useState } from 'react'

/**
 * Round picture of an emotion or character. Pictures live in public/<folder>/<id>.png
 * (folder is "emotions" or "characters"). If a picture is missing, it falls back to
 * the emoji from the API. `size` is in px; the colored ring uses the item's color.
 */
export default function EmotionAvatar({ emotion, folder = 'emotions', size = 24, ring = true, className = '' }) {
  const [failed, setFailed] = useState(false)
  const style = {
    width: size,
    height: size,
    boxShadow: ring ? `0 0 0 2px ${emotion.color}, 0 0 ${Math.round(size / 3)}px ${emotion.color}88` : undefined,
    background: emotion.color,
  }

  if (failed) {
    return (
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-full ${className}`}
        style={{ ...style, fontSize: size * 0.55 }}
        aria-hidden="true"
      >
        {emotion.emoji}
      </span>
    )
  }

  return (
    <img
      src={`/${folder}/${emotion.id}.png`}
      alt=""
      loading="lazy"
      draggable="false"
      onError={() => setFailed(true)}
      className={`inline-block shrink-0 rounded-full object-cover object-top ${className}`}
      style={style}
    />
  )
}
