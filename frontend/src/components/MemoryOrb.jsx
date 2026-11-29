import { buildGradient, getDominant } from '../utils/emotionUtils'

/**
 * A memory orb like the ones in the movie: a see-through glass sphere filled
 * with the swirling colors of the emotion mix.
 *  - `percentages` + `emotions` decide the colors
 *  - `image` is optional. When given, the photo glows inside the sphere while
 *    `showPhoto` is true (it fades in and out smoothly).
 *  - `core` adds a golden glow for core memories
 *  - `size` is any CSS length, e.g. "120px" or "100%"
 */
export default function MemoryOrb({
  image,
  showPhoto = true,
  percentages = {},
  emotions = [],
  core = false,
  size = '120px',
  className = '',
}) {
  const dominant = getDominant(percentages)
  const base = emotions.find((e) => e.id === dominant)?.color || '#cbd5e1'
  const glow = core ? '#FACC15' : base

  return (
    <div
      className={`relative shrink-0 rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        boxShadow: `0 0 ${core ? 38 : 22}px ${glow}${core ? 'cc' : '88'}`,
      }}
    >
      {/* glass body: clear in the middle, denser at the edge like real glass */}
      <div
        className="absolute inset-0 overflow-hidden rounded-full"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${base}22 0%, ${base}55 55%, ${base}bb 100%)`,
          boxShadow: `inset 0 -10px 18px rgba(0,0,0,.35), inset 0 8px 14px rgba(255,255,255,.45), inset 0 0 20px ${base}88`,
          border: '1px solid rgba(255,255,255,.35)',
        }}
      >
        {/* swirling emotion colors */}
        <div
          className="animate-orb-swirl absolute -inset-1/4"
          style={{ background: buildGradient(percentages, emotions), filter: 'blur(16px)', opacity: 0.85 }}
        />
        {/* bright heart of the glass */}
        <div
          className="absolute inset-[20%] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,.35), transparent 70%)' }}
        />
        {/* the photo, feathered so it looks like a glowing memory */}
        {image && (
          <img
            src={image}
            alt=""
            draggable="false"
            className="absolute inset-[12%] h-[76%] w-[76%] rounded-full object-cover"
            style={{
              opacity: showPhoto ? 0.95 : 0,
              transition: 'opacity 1s ease',
              WebkitMaskImage: 'radial-gradient(circle, #000 60%, transparent 100%)',
              maskImage: 'radial-gradient(circle, #000 60%, transparent 100%)',
            }}
          />
        )}
        {/* glass highlights */}
        <div className="absolute left-[17%] top-[11%] h-[20%] w-[34%] -rotate-[30deg] rounded-full bg-white/70 blur-[2px]" />
        <div className="absolute bottom-[10%] right-[16%] h-[9%] w-[16%] -rotate-[30deg] rounded-full bg-white/35 blur-[2px]" />
      </div>
    </div>
  )
}
