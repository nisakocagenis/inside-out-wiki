import SvgButton from './SvgButton'
import { KEYS, front } from './layout'
import { t } from '../../i18n'

/** The big green button that sends the chosen memory to the island. */
export function SendButton({ ready, title, onPress }) {
  return (
    <SvgButton label={t('Send the selected memory to this island')} onPress={onPress}>
      <title>{title}</title>
      {ready && <circle cx="500" cy="436" r="30" fill="none" stroke="#4ade80" strokeWidth="3" className="animate-pulse" />}
      <circle cx="500" cy="436" r="26" fill="#e8e0cf" stroke="#b9ad92" strokeWidth="2" />
      <circle cx="500" cy="436" r="20" fill={ready ? 'url(#sendGreen)' : 'url(#sendGray)'} />
      <polygon points="500,426 511,441 489,441" fill="#fff" opacity={ready ? 1 : 0.7} />
      <text x="500" y="471" fontSize="9" fontWeight="800" textAnchor="middle" fill="#5b4a8a">
        {t('SEND')}
      </text>
    </SvgButton>
  )
}

/** The labeled keys. `isOn(id)` marks the ones that are switched on. */
export function FeatureKeys({ isOn, onPress }) {
  return KEYS.map((k) => (
    <SvgButton key={k.id} label={t(k.label)} onPress={() => onPress(k.id)} grow>
      <title>{t(k.label)}</title>
      <rect x={k.x} y="404" width={k.w} height="40" rx="10" fill="#000" opacity=".2" />
      <rect x={k.x} y="400" width={k.w} height="40" rx="10" fill={k.color} stroke="#fff" strokeWidth={isOn(k.id) ? 4 : 2} />
      <text x={k.x + k.w / 2} y="419" fontSize="15" textAnchor="middle">
        {k.icon}
      </text>
      <text x={k.x + k.w / 2} y="434" fontSize="10" fontWeight="800" textAnchor="middle" fill="#1d1250">
        {t(k.label)}
      </text>
    </SvgButton>
  ))
}

/** The big red button. */
export function AlarmButton({ onPress }) {
  return (
    <SvgButton label={t('Puberty alarm')} onPress={onPress}>
      <title>{t("Puberty alarm. Don't press it!")}</title>
      <circle cx="850" cy="420" r="27" fill="#e8e0cf" stroke="#b9ad92" strokeWidth="2" />
      <circle cx="850" cy="420" r="21" fill="url(#dome)" />
      <ellipse cx="843" cy="412" rx="8" ry="5" fill="#fff" opacity=".5" />
    </SvgButton>
  )
}

/** One big button per emotion, with the character's face. */
export function EmotionButtons({ emotions, activeId, onPress }) {
  return emotions.map((e, i) => {
    const x = 250 + (i * 500) / Math.max(emotions.length - 1, 1)
    const y = front(x) - 34
    const isActive = activeId === e.id
    return (
      <SvgButton key={e.id} label={t('{name} button', { name: e.name })} pressed={isActive} onPress={() => onPress(e, i)} grow>
        <title>{e.name}</title>
        <clipPath id={`face-${e.id}`}>
          <circle cx={x} cy={y} r="17" />
        </clipPath>
        {isActive && <circle cx={x} cy={y} r="25" fill={e.color} opacity=".45" className="animate-pulse" />}
        <circle cx={x} cy={y + 3} r="19" fill="#000" opacity=".2" />
        <circle cx={x} cy={y} r="19" fill={e.color} stroke="#fff" strokeWidth="2.5" />
        <image
          href={`/emotions/${e.id}.png`}
          x={x - 17}
          y={y - 17}
          width="34"
          height="34"
          preserveAspectRatio="xMidYMin slice"
          clipPath={`url(#face-${e.id})`}
        />
      </SvgButton>
    )
  })
}
