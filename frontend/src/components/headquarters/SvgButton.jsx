/** A group inside the SVG that behaves like a button, for mouse and keyboard. */
export default function SvgButton({ label, onPress, grow = false, pressed, children }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={pressed}
      onClick={onPress}
      onKeyDown={(event) => (event.key === 'Enter' || event.key === ' ') && onPress()}
      style={{ cursor: 'pointer', transformBox: 'fill-box', transformOrigin: 'center' }}
      className={grow ? 'transition-transform hover:scale-110' : undefined}
    >
      {children}
    </g>
  )
}
