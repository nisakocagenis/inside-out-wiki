import { useState } from 'react'
import { unlockAudio, playButton, playChime } from '../utils/sounds'

/**
 * State of the console buttons: which emotion is at the controls, the idea bulb,
 * sleep, the puberty alarm and the "Riley's eyes" screen.
 */
export default function useConsole(emotions) {
  const [active, setActive] = useState(null) // emotion that is "at the controls"
  const [watching, setWatching] = useState(false) // "through Riley's eyes" screen
  const [idea, setIdea] = useState(null) // idea bulb plugged into the console
  const [asleep, setAsleep] = useState(false)
  const [alarm, setAlarm] = useState(false) // puberty alarm (the red button)
  const [shaking, setShaking] = useState(false)

  function pressEmotion(emotion, i) {
    unlockAudio()
    playButton(330 + i * 70)
    setAsleep(false)
    setIdea(null)
    setActive(active?.id === emotion.id ? null : emotion)
  }

  /** The red button sets off the puberty alarm from the second film. */
  function pressAlarm() {
    if (alarm) return
    unlockAudio()
    setAsleep(false)
    setShaking(true)
    setAlarm(true)
    const beeps = [0, 450, 900, 1350, 1800, 2250]
    beeps.forEach((delay, i) => setTimeout(() => playButton(i % 2 ? 440 : 620, 0.3), delay))
    setTimeout(() => setShaking(false), 500)
    setTimeout(() => setAlarm(false), 2800)
  }

  /** The labeled keys: 'eyes', 'idea' and 'sleep'. */
  function pressKey(id) {
    unlockAudio()
    if (id === 'eyes') {
      playChime()
      setAsleep(false)
      setWatching(true)
    }
    if (id === 'idea') {
      playChime()
      setAsleep(false)
      // the idea comes from whoever is at the controls, otherwise from a random emotion
      const others = emotions.filter((e) => e.id !== idea?.emotion.id)
      const from = active || others[Math.floor(Math.random() * others.length)]
      setIdea((previous) => ({ emotion: from, key: (previous?.key || 0) + 1 }))
    }
    if (id === 'sleep') {
      playButton(asleep ? 520 : 220, 0.4)
      setIdea(null)
      setActive(null)
      setAsleep(!asleep)
    }
  }

  return {
    active,
    idea,
    asleep,
    alarm,
    shaking,
    watching,
    stopWatching: () => setWatching(false),
    pressEmotion,
    pressAlarm,
    pressKey,
  }
}
