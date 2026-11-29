// Tiny sound effects made with the Web Audio API (no audio files needed).
// Browsers only allow sound after a user gesture, so call unlockAudio()
// from a click handler (we do it when the user presses "Make it a memory").

let ctx = null
let muted = false

export function unlockAudio() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    ctx = ctx || new AudioCtx()
    if (ctx.state === 'suspended') ctx.resume()
  } catch {
    // sound is optional: ignore errors
  }
}

export function setMuted(value) {
  muted = value
}

/** A buffer of random noise, the raw material for clicks and whooshes. */
function noiseBuffer(seconds) {
  const length = Math.floor(ctx.sampleRate * seconds)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1
  return buffer
}

/** Glass hitting the floor: a sharp click plus a few ringing high tones. */
export function playGlassClink(strength = 1) {
  if (!ctx || muted) return
  const t = ctx.currentTime
  const master = ctx.createGain()
  master.gain.value = 0.45 * strength
  master.connect(ctx.destination)

  // Ringing partials that fade out at different speeds
  ;[1, 2.32, 4.25, 6.63].forEach((ratio, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = 1750 * ratio * (0.97 + Math.random() * 0.06)
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(0.35 / (i + 1), t + 0.004)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.15 + 0.9 / (i + 1))
    osc.connect(gain)
    gain.connect(master)
    osc.start(t)
    osc.stop(t + 1.2)
  })

  // The initial "tick" of impact
  const click = ctx.createBufferSource()
  click.buffer = noiseBuffer(0.05)
  const highpass = ctx.createBiquadFilter()
  highpass.type = 'highpass'
  highpass.frequency.value = 3500
  const clickGain = ctx.createGain()
  clickGain.gain.setValueAtTime(0.6, t)
  clickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.05)
  click.connect(highpass)
  highpass.connect(clickGain)
  clickGain.connect(master)
  click.start(t)
}

/** Air being sucked up the tube: filtered noise that sweeps upward. */
export function playWhoosh() {
  if (!ctx || muted) return
  const t = ctx.currentTime
  const source = ctx.createBufferSource()
  source.buffer = noiseBuffer(1.4)
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.Q.value = 1.5
  filter.frequency.setValueAtTime(300, t)
  filter.frequency.exponentialRampToValueAtTime(2600, t + 1.2)
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(0.5, t + 0.35)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.3)
  source.connect(filter)
  filter.connect(gain)
  gain.connect(ctx.destination)
  source.start(t)
}

/** A soft three-note chime when the memory arrives. */
export function playChime() {
  if (!ctx || muted) return
  const t = ctx.currentTime
  ;[880, 1175, 1568].forEach((freq, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = freq
    const start = t + i * 0.13
    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.exponentialRampToValueAtTime(0.18, start + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.7)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(start)
    osc.stop(start + 0.8)
  })
}

/** A short "button press" blip for the Headquarters console. */
export function playButton(freq = 660, volume = 0.15) {
  if (!ctx || muted) return
  const t = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(freq, t)
  osc.frequency.exponentialRampToValueAtTime(freq * 0.7, t + 0.12)
  gain.gain.setValueAtTime(volume, t)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.15)
  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(t)
  osc.stop(t + 0.18)
}
