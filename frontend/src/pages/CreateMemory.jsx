import { useState } from 'react'
import useFetch from '../hooks/useFetch'
import { getEmotions } from '../services/api'
import { resizeImage, suggestEmotion } from '../utils/imageUtils'
import { normalize, getDominant, isCoreMemory } from '../utils/emotionUtils'
import { newMemory, saveMemory } from '../utils/memoryStore'
import { unlockAudio } from '../utils/sounds'
import MemoryOrb from '../components/MemoryOrb'
import MemoryJourney from '../components/MemoryJourney'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import EmotionAvatar from '../components/EmotionAvatar'
import { t } from '../i18n'

const CORE_FIVE = ['joy', 'sadness', 'anger', 'fear', 'disgust']

export default function CreateMemory() {
  const { data, loading, error } = useFetch(() => getEmotions({ limit: 50 }), [])
  const emotions = data?.results || []

  const [image, setImage] = useState(null) // resized data URL
  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')
  const [weights, setWeights] = useState({}) // raw slider values per emotion id
  const [showMore, setShowMore] = useState(false)
  const [formError, setFormError] = useState('')
  const [dragging, setDragging] = useState(false)
  const [draft, setDraft] = useState(null) // memory being sent; shows the animation

  const percentages = normalize(weights)
  const hasEmotion = Object.keys(percentages).length > 0

  async function handleFile(file) {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setFormError(t('Please choose an image file.'))
      return
    }
    try {
      setFormError('')
      setImage(await resizeImage(file))
    } catch (err) {
      setFormError(err.message)
    }
  }

  /** Guess an emotion from the photo's colors and set it on the sliders. */
  async function handleSuggest() {
    const id = await suggestEmotion(image)
    setWeights((w) => ({ ...w, [id]: Math.max(w[id] || 0, 70) }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!image) return setFormError(t('Add a photo first.'))
    if (!hasEmotion) return setFormError(t('Move at least one emotion slider.'))

    unlockAudio() // browsers only allow sound after a click like this one
    setFormError('')
    // The memory is saved later, when the user drops the orb into the tube
    setDraft(
      newMemory({
        title: title.trim() || t('Untitled memory'),
        note: note.trim(),
        image,
        percentages,
        dominant: getDominant(percentages),
        core: isCoreMemory(percentages),
      }),
    )
  }

  function reset() {
    setDraft(null)
    setImage(null)
    setTitle('')
    setNote('')
    setWeights({})
  }

  if (loading) return <Loader text={t('Opening Headquarters…')} />
  if (error) return <ErrorMessage message={error} />

  const visible = emotions.filter((e) => CORE_FIVE.includes(e.id) || showMore)

  return (
    <div>
      <h1 className="text-3xl font-extrabold">{t('Create a memory')}</h1>
      <p className="mt-1 text-white/70">
        {t('Upload a photo and choose how it felt. It will turn into a glass orb that you send to your library.')}
      </p>

      <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Left: photo + details */}
        {/* solid panel so the room picture behind does not show through the fields */}
        <div className="space-y-4 self-start rounded-3xl bg-panel p-4 shadow-xl ring-1 ring-white/10 sm:p-5">
          <label
            onDragOver={(e) => {
              e.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragging(false)
              handleFile(e.dataTransfer.files[0])
            }}
            className={`flex min-h-64 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-4 text-center transition ${
              dragging ? 'border-yellow-400 bg-yellow-400/10' : 'border-white/25 bg-night-2 hover:border-white/50'
            }`}
          >
            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files[0])} />
            {image ? (
              <>
                <img src={image} alt={t('Your memory')} className="max-h-56 rounded-2xl object-contain shadow-xl" />
                <span className="text-xs text-white/50">{t('Click to choose a different photo')}</span>
              </>
            ) : (
              <>
                <span className="text-5xl">📷</span>
                <p className="font-bold">{t('Drop a photo here or click to choose')}</p>
                <p className="text-sm text-white/55">{t('Stays in your browser. Nothing is uploaded.')}</p>
              </>
            )}
          </label>

          {image && (
            <button type="button" onClick={handleSuggest} className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold hover:bg-white/20">
              {t('✨ Suggest an emotion from the photo')}
            </button>
          )}

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={60}
            placeholder={t('Memory title (e.g. Beach day with friends)')}
            className="w-full rounded-xl border border-white/20 bg-night-2 px-4 py-2.5 outline-none focus:border-yellow-400"
          />
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            maxLength={300}
            placeholder={t('Write a short note (optional)')}
            className="block w-full rounded-xl border border-white/20 bg-night-2 px-4 py-2.5 outline-none focus:border-yellow-400"
          />
        </div>

        {/* Right: emotion sliders with a live glass orb preview */}
        <div>
          <div className="flex items-center gap-4">
            <MemoryOrb percentages={percentages} emotions={emotions} core={isCoreMemory(percentages)} size="96px" />
            <div>
              <h2 className="text-xl font-extrabold">{t('How did it feel?')}</h2>
              <p className="text-sm text-white/60">
                {t('Your orb takes the color of your feelings. Reach 80% in one emotion for a golden core memory!')}
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {visible.map((e) => (
              <div key={e.id} className="flex items-center gap-3">
                {/* wide enough for the longest name, "Embarrassment" */}
                <span className="flex w-40 shrink-0 items-center gap-2 text-sm font-bold" style={{ color: e.color }}>
                  <EmotionAvatar emotion={e} size={26} /> {e.name}
                </span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={weights[e.id] || 0}
                  onChange={(ev) => setWeights({ ...weights, [e.id]: Number(ev.target.value) })}
                  className="emotion-slider min-w-0 flex-1"
                  style={{ '--slider-color': e.color, '--slider-value': `${weights[e.id] || 0}%` }}
                  aria-label={t('{name} amount', { name: e.name })}
                />
                <span className="w-12 text-right font-mono text-sm">{percentages[e.id] || 0}%</span>
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={() => setShowMore(!showMore)} className="text-sm text-yellow-400 hover:underline">
              {showMore ? t('Show fewer emotions') : t('Show Inside Out 2 emotions too')}
            </button>
            {/* sets every slider back to 0, including the hidden ones */}
            <button
              type="button"
              onClick={() => setWeights({})}
              disabled={!hasEmotion}
              className="rounded-full bg-white px-4 py-1.5 text-sm font-bold text-night transition hover:bg-white/85 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {t('↺ Reset')}
            </button>
          </div>

          {formError && <p className="mt-4 rounded-xl bg-red-500/15 px-4 py-2 text-sm text-red-200">{formError}</p>}

          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-yellow-400 py-3 text-lg font-extrabold text-night shadow-lg shadow-yellow-400/30 transition hover:scale-[1.02]"
          >
            {t('Make it a memory ✨')}
          </button>
        </div>
      </form>

      {draft && (
        <MemoryJourney
          memory={draft}
          emotions={emotions}
          onSave={saveMemory}
          onClose={() => setDraft(null)}
          onCreateAnother={reset}
        />
      )}
    </div>
  )
}
