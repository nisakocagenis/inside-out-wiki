/** The emotion whose button was pressed rises up behind the console and speaks. */
export default function ActiveEmotion({ emotion }) {
  const picture = { x: 442, y: 254, width: 116, height: 136 }
  return (
    <g className="char-rise" style={{ pointerEvents: 'none' }}>
      <clipPath id="char-clip">
        <rect {...picture} rx="14" />
      </clipPath>
      <rect x="430" y="242" width="140" height="160" rx="22" fill={emotion.color} opacity=".4" />
      <rect {...picture} rx="14" fill={emotion.color} />
      <image href={`/emotions/${emotion.id}.png`} {...picture} preserveAspectRatio="xMidYMin slice" clipPath="url(#char-clip)" />
      <rect {...picture} rx="14" fill="none" stroke="#fff" strokeWidth="4" />
      {/* speech bubble, as wide as the sentence */}
      <polygon points="574,276 562,288 574,294" fill="#fff" />
      <rect x="572" y="262" width={emotion.says.length * 7.6 + 28} height="38" rx="12" fill="#fff" />
      <text x="586" y="286" fontSize="14" fontWeight="700" fill="#2b1a5e">
        {emotion.says}
      </text>
    </g>
  )
}
